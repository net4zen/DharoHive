const Review = require('../models/Review');

// @desc    Fetch all reviews
// @route   GET /api/reviews
// @access  Public
const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({}).sort({ createdAt: -1 });
    res.json({ success: true, count: reviews.length, data: reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a review
// @route   POST /api/reviews
// @access  Private (Authenticated users)
const createReview = async (req, res) => {
  try {
    const { rating, review } = req.body;

    const newReview = new Review({
      username: req.user.name,
      rating: Number(rating),
      review,
    });

    const createdReview = await newReview.save();
    res.status(201).json({ success: true, data: createdReview });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private/Admin
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (review) {
      await Review.deleteOne({ _id: review._id });
      res.json({ success: true, message: 'Review removed' });
    } else {
      res.status(404).json({ success: false, message: 'Review not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getReviews,
  createReview,
  deleteReview,
};
