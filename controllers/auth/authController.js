const bcrypt = require('bcrypt');
const User = require('../../models/auth/user');

const renderSignup = (req, res) => {
  res.render('auth/signup');
};

const renderLogin = (req, res) => {
  res.render('auth/login');
};

const renderResetPassword = async (req, res) => {
  const { userId } = req.cookies;

  const user = await User.findById(userId).select('name username avatar role -_id');

  res.render('auth/resetPassword', { user });
};

const signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await User.findOne({ $or: [{ username }, { email }] });

    if (existingUser) {
      console.log('Error: User already exists');
      return res.render('/auth/signup');
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await User.create({ ...req.body, password: passwordHash });

    res.redirect('/auth/login');
  } catch (error) {
    console.log(error);
  }
};

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const existingUser = await User.findOne({ username });

    if (!existingUser) {
      console.log('Error: User does not exist');
      return res.render('/auth/login');
    }

    const passwordVerified = await bcrypt.compare(password, existingUser.password);

    if (passwordVerified) {
      res.cookie('userId', existingUser.id);
      return res.redirect('/');
    } else {
      console.log('Error: Invalid Password');
      return res.redirect('/auth/login');
    }
  } catch (error) {
    console.log(error);
  }
};

const logout = async (req, res) => {
  res.clearCookie('userId').redirect('/auth/login');
};

const resetPassword = async (req, res) => {
  const { userId } = req.cookies;
  const { password: existingPassword } = await User.findById(userId).select('password -_id');

  const { password, passwordNew, passwordConfirm } = req.body;

  try {
    if (!password) {
      return res.redirect('/auth/resetPassword');
    }

    if (passwordNew !== passwordConfirm) {
      return res.redirect('/auth/resetPassword');
    }

    const currentPassValid = await bcrypt.compare(password, existingPassword);

    if (!currentPassValid) {
      return res.redirect('/auth/resetPassword');
    }

    const newPassHash = await bcrypt.hash(passwordNew, 12);

    await User.findByIdAndUpdate(userId, { password: newPassHash });
    console.log('Pass Update OK');

    return res.clearCookie('userId').redirect('/auth/login');
  } catch (error) {
    console.log(`Error: ${error}`);
  }
};

module.exports = { renderSignup, renderLogin, renderResetPassword, signup, login, logout, resetPassword };
