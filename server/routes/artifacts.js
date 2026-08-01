const express = require('express');
const router = express.Router();
const {
  getArtifacts,
  getArtifactById,
  createArtifact,
  updateArtifact,
  deleteArtifact,
} = require('../controllers/artifactController');
const { protect, admin } = require('../middleware/auth');

router.route('/')
  .get(getArtifacts)
  .post(protect, admin, createArtifact);

router.route('/:id')
  .get(getArtifactById)
  .put(protect, admin, updateArtifact)
  .delete(protect, admin, deleteArtifact);

module.exports = router;
