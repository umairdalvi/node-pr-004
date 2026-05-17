const auth = (requireAuth = true) => {
  return (req, res, next) => {
    const { userId } = req.cookies;

    if (requireAuth && !userId) return res.redirect('/auth/login');

    if (!requireAuth && userId) return res.redirect('/pages/dashboard');

    next();
  };
};

module.exports = auth;
