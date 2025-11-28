const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const validate = require('../middlewares/validate');
const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('admin', 'client').default('client'),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

/**
 * @api {post} /auth/register Register a new user
 * @apiName Register
 * @apiGroup Auth
 *
 * @apiBody {String} name User's name.
 * @apiBody {String} email User's email.
 * @apiBody {String} password User's password (min 6 chars).
 * @apiBody {String} [role=client] User's role (admin or client).
 *
 * @apiSuccess {String} message Success message.
 * @apiSuccess {Number} userId Created user ID.
 */
router.post('/register', validate(registerSchema), authController.register);

/**
 * @api {post} /auth/login Login a user
 * @apiName Login
 * @apiGroup Auth
 *
 * @apiBody {String} email User's email.
 * @apiBody {String} password User's password.
 *
 * @apiSuccess {String} token JWT Token.
 * @apiSuccess {String} role User's role.
 */
router.post('/login', validate(loginSchema), authController.login);

module.exports = router;
