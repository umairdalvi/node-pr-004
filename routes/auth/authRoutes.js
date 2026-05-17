const {
  renderSignup,
  renderLogin,
  login,
  logout,
  signup,
  renderResetPassword,
  resetPassword
} = require('../../controllers/auth/authController');
const auth = require('../../middleware/auth/authMiddleware');

const authRouter = require('express').Router();

authRouter.get('/signup', auth(false), renderSignup);
authRouter.post('/signup', signup);

authRouter.get('/login', auth(false), renderLogin);
authRouter.post('/login', login);

authRouter.get('/logout', logout);

authRouter.get('/resetPassword', auth(true), renderResetPassword);
authRouter.post('/resetPassword', resetPassword);

module.exports = { authRouter };
