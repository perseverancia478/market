const express = require('express');
const router = express.Router();
const saleController = require('../controllers/saleController');
const authenticate = require('../middlewares/auth');
const authorize = require('../middlewares/role');
const validate = require('../middlewares/validate');
const Joi = require('joi');

const saleSchema = Joi.object({
  products: Joi.array().items(
    Joi.object({
      productId: Joi.number().integer().required(),
      quantity: Joi.number().integer().min(1).required(),
    })
  ).min(1).required(),
});

/**
 * @api {post} /sales Create a new purchase
 * @apiName CreateSale
 * @apiGroup Sale
 * @apiPermission client
 *
 * @apiHeader {String} Authorization Bearer token.
 *
 * @apiBody {Object[]} products List of products to buy.
 * @apiBody {Number} products.productId Product ID.
 * @apiBody {Number} products.quantity Quantity to buy.
 *
 * @apiSuccess {Object} sale Sale details (Invoice).
 */
router.post('/', authenticate, authorize('client'), validate(saleSchema), saleController.createSale);

/**
 * @api {get} /sales/history Get purchase history
 * @apiName GetMyPurchases
 * @apiGroup Sale
 * @apiPermission client
 *
 * @apiHeader {String} Authorization Bearer token.
 *
 * @apiSuccess {Object[]} sales List of past purchases.
 */
router.get('/history', authenticate, authorize('client'), saleController.getMyPurchases);

/**
 * @api {get} /sales/all Get all sales (Admin)
 * @apiName GetAllSales
 * @apiGroup Sale
 * @apiPermission admin
 *
 * @apiHeader {String} Authorization Bearer token.
 *
 * @apiSuccess {Object[]} sales List of all sales with details.
 */
router.get('/all', authenticate, authorize('admin'), saleController.getAllSales);

module.exports = router;
