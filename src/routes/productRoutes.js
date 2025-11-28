const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const authenticate = require('../middlewares/auth');
const authorize = require('../middlewares/role');
const validate = require('../middlewares/validate');
const Joi = require('joi');

const productSchema = Joi.object({
  batchNumber: Joi.string().required(),
  name: Joi.string().required(),
  price: Joi.number().positive().required(),
  quantity: Joi.number().integer().min(0).required(),
  entryDate: Joi.date().iso().optional(),
});

/**
 * @api {post} /products Create a new product
 * @apiName CreateProduct
 * @apiGroup Product
 * @apiPermission admin
 *
 * @apiHeader {String} Authorization Bearer token.
 *
 * @apiBody {String} batchNumber Unique batch number.
 * @apiBody {String} name Product name.
 * @apiBody {Number} price Product price.
 * @apiBody {Number} quantity Available quantity.
 * @apiBody {Date} [entryDate] Entry date (YYYY-MM-DD).
 *
 * @apiSuccess {Object} product Created product.
 */
router.post('/', authenticate, authorize('admin'), validate(productSchema), productController.createProduct);

/**
 * @api {get} /products Get all products
 * @apiName GetAllProducts
 * @apiGroup Product
 * @apiPermission admin
 *
 * @apiHeader {String} Authorization Bearer token.
 *
 * @apiSuccess {Object[]} products List of products.
 */
router.get('/', authenticate, authorize('admin'), productController.getAllProducts);

/**
 * @api {get} /products/:id Get product by ID
 * @apiName GetProductById
 * @apiGroup Product
 * @apiPermission admin
 *
 * @apiHeader {String} Authorization Bearer token.
 *
 * @apiParam {Number} id Product ID.
 *
 * @apiSuccess {Object} product Product details.
 */
router.get('/:id', authenticate, authorize('admin'), productController.getProductById);

/**
 * @api {put} /products/:id Update a product
 * @apiName UpdateProduct
 * @apiGroup Product
 * @apiPermission admin
 *
 * @apiHeader {String} Authorization Bearer token.
 *
 * @apiParam {Number} id Product ID.
 *
 * @apiBody {String} [batchNumber] Unique batch number.
 * @apiBody {String} [name] Product name.
 * @apiBody {Number} [price] Product price.
 * @apiBody {Number} [quantity] Available quantity.
 * @apiBody {Date} [entryDate] Entry date.
 *
 * @apiSuccess {Object} product Updated product.
 */
router.put('/:id', authenticate, authorize('admin'), validate(productSchema), productController.updateProduct);

/**
 * @api {delete} /products/:id Delete a product
 * @apiName DeleteProduct
 * @apiGroup Product
 * @apiPermission admin
 *
 * @apiHeader {String} Authorization Bearer token.
 *
 * @apiParam {Number} id Product ID.
 *
 * @apiSuccess {String} message Success message.
 */
router.delete('/:id', authenticate, authorize('admin'), productController.deleteProduct);

module.exports = router;
