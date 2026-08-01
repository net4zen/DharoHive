const User = require('../models/User');

// @desc    Toggle favorite status of an artifact
// @route   POST /api/users/favorites/:artifactId
// @access  Private
const toggleFavorite = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const artifactId = req.params.artifactId;

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Check if already favorited
    const isFavorited = user.favorites.includes(artifactId);

    if (isFavorited) {
      // Remove from favorites
      user.favorites = user.favorites.filter(id => id.toString() !== artifactId);
    } else {
      // Add to favorites
      user.favorites.push(artifactId);
    }

    await user.save();
    
    res.json({ 
      success: true, 
      message: isFavorited ? 'Removed from favorites' : 'Added to favorites',
      isFavorited: !isFavorited
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get logged in user's favorite artifacts
// @route   GET /api/users/favorites
// @access  Private
const getFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('favorites');
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, count: user.favorites.length, data: user.favorites });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Check if an artifact is favorited
// @route   GET /api/users/favorites/:artifactId/check
// @access  Private
const checkFavorite = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    
    const isFavorited = user.favorites.includes(req.params.artifactId);
    res.json({ success: true, isFavorited });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  toggleFavorite,
  getFavorites,
  checkFavorite
};
