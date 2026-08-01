const express = require('express');
const router = express.Router();
const {
  toggleFavorite,
  getFavorites,
  checkFavorite
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.route('/favorites')
  .get(protect, getFavorites);

router.route('/favorites/:artifactId')
  .post(protect, toggleFavorite);

router.route('/favorites/:artifactId/check')
  .get(protect, checkFavorite);

module.exports = router;
