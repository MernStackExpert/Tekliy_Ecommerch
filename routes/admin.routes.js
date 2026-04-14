const express = require('express');
const router = express.Router();
const { 
  createAdminUser, 
  adminLogin, 
  updateAdminStatus, 
  getAllUsers,
  updateAdminProfile,
  getAdminProfile
} = require('../controllers/admin.controller');
const { verifyAdmin } = require('../middlewares/auth.middleware');

router.post('/register', createAdminUser);
router.post('/login', adminLogin);
router.patch('/update-status/:id', verifyAdmin, updateAdminStatus);
router.get('/all-users', getAllUsers);
router.put('/update-profile', verifyAdmin, updateAdminProfile);
router.get('/profile', verifyAdmin, getAdminProfile);

module.exports = router;