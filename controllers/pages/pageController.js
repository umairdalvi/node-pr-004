const User = require('../../models/auth/user');
const fs = require('fs');

const renderDashboard = async (req, res) => {
  const { userId } = req.cookies;

  const userRec = await User.findById(userId);

  const user = {
    name: userRec.name,
    username: userRec.username,
    avatar: userRec.avatar
  };

  res.render('pages/dashboard', { user });
};

const renderProfile = async (req, res) => {
  const { userId } = req.cookies;

  const userRec = await User.findById(userId);

  const user = {
    name: userRec.name,
    username: userRec.username,
    email: userRec.email,
    avatar: userRec.avatar,
    phone: userRec.phone,
    role: userRec.role,
    location: userRec.location,
    bio: userRec.bio
  };

  res.render('pages/profile', { user });
};

const uploadProfileImage = async (req, res) => {
  try {
    const { userId } = req.cookies;

    const { avatar: avatarPath } = await User.findById(userId).select('avatar -_id');

    if (avatarPath) {
      fs.unlink(`.${avatarPath}`, err => {
        if (err) console.log(err);
      });
    }

    const filePath = '/uploads/' + req.file.filename;

    await User.findByIdAndUpdate(userId, { avatar: filePath });

    res.redirect('/pages/profile');
  } catch (error) {
    console.log('Error:' + error);
  }
};

const updateUserInfo = async (req, res) => {
  try {
    const { userId } = req.cookies;

    await User.findByIdAndUpdate(userId, { ...req.body });

    res.redirect('/pages/profile');
  } catch (error) {
    console.log('Error:' + error);
  }
};

module.exports = { renderDashboard, renderProfile, uploadProfileImage, updateUserInfo };
