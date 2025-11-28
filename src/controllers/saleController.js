const { Sale, SaleItem, Product, User, sequelize } = require('../models');
const logger = require('../utils/logger');

exports.createSale = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const { products } = req.body; // Array of { productId, quantity }
    const userId = req.user.id;
    let total = 0;
    const saleItemsData = [];

    for (const item of products) {
      const product = await Product.findByPk(item.productId, { transaction: t });
      if (!product) {
        throw new Error(`Product with ID ${item.productId} not found`);
      }
      if (product.quantity < item.quantity) {
        throw new Error(`Insufficient quantity for product ${product.name}`);
      }

      const itemTotal = product.price * item.quantity;
      total += itemTotal;

      // Deduct quantity
      await product.update({ quantity: product.quantity - item.quantity }, { transaction: t });

      saleItemsData.push({
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
      });
    }

    const sale = await Sale.create({ userId, total }, { transaction: t });

    for (const itemData of saleItemsData) {
      await SaleItem.create({ ...itemData, saleId: sale.id }, { transaction: t });
    }

    await t.commit();
    logger.info(`Sale created: ${sale.id} by user ${userId}`);
    
    // Fetch complete sale info for invoice
    const fullSale = await Sale.findByPk(sale.id, {
      include: [
        { model: SaleItem, include: [Product] },
        { model: User, attributes: ['name', 'email'] }
      ]
    });

    res.status(201).json(fullSale);
  } catch (error) {
    await t.rollback();
    res.status(400).json({ error: error.message });
  }
};

exports.getMyPurchases = async (req, res, next) => {
  try {
    const sales = await Sale.findAll({
      where: { userId: req.user.id },
      include: [
        { model: SaleItem, include: [Product] }
      ],
      order: [['date', 'DESC']]
    });
    res.json(sales);
  } catch (error) {
    next(error);
  }
};

exports.getAllSales = async (req, res, next) => {
  try {
    const sales = await Sale.findAll({
      include: [
        { model: User, attributes: ['id', 'name', 'email'] },
        { model: SaleItem, include: [Product] }
      ],
      order: [['date', 'DESC']]
    });
    res.json(sales);
  } catch (error) {
    next(error);
  }
};
