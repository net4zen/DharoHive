const mongoose = require('mongoose');

const artifactSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  historicalPeriod: {
    type: String,
    required: true,
  },
  thumbnail: {
    type: String,
    required: true,
  },
  modelPath: {
    type: String,
    required: true,
    unique: true, // Ensuring each model has one unique entry
  },
  imagePath: {
    type: String,
  },
  scale: {
    type: [Number],
    default: [1, 1, 1],
  },
  rotation: {
    type: [Number],
    default: [0, 0, 0],
  },
  position: {
    type: [Number],
    default: [0, 0, 0],
  },
  audioGuide: {
    type: String,
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

module.exports = mongoose.model('Artifact', artifactSchema);
