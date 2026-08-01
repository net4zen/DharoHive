const Artifact = require('../models/Artifact');

// @desc    Fetch all artifacts
// @route   GET /api/artifacts
// @access  Public
const getArtifacts = async (req, res) => {
  try {
    const { search, category, era, featured } = req.query;
    
    let query = {};
    
    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }
    
    if (category && category !== 'All') {
      query.category = category;
    }
    
    if (era && era !== 'All') {
      query.historicalPeriod = era;
    }
    
    if (featured === 'true') {
      query.isFeatured = true;
    }

    const artifacts = await Artifact.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: artifacts.length, data: artifacts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Fetch single artifact
// @route   GET /api/artifacts/:id
// @access  Public
const getArtifactById = async (req, res) => {
  try {
    const artifact = await Artifact.findById(req.params.id);

    if (artifact) {
      res.json({ success: true, data: artifact });
    } else {
      res.status(404).json({ success: false, message: 'Artifact not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create an artifact
// @route   POST /api/artifacts
// @access  Private/Admin
const createArtifact = async (req, res) => {
  try {
    const artifact = new Artifact({
      title: req.body.title || 'Sample Artifact',
      description: req.body.description || 'Sample description',
      category: req.body.category || 'General',
      historicalPeriod: req.body.historicalPeriod || 'Unknown',
      thumbnail: req.body.thumbnail || '/placeholder.png',
      modelPath: req.body.modelPath || '/placeholder.glb',
      imagePath: req.body.imagePath || '/placeholder.png',
      isFeatured: req.body.isFeatured || false,
    });

    const createdArtifact = await artifact.save();
    res.status(201).json({ success: true, data: createdArtifact });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update an artifact
// @route   PUT /api/artifacts/:id
// @access  Private/Admin
const updateArtifact = async (req, res) => {
  try {
    const { title, description, category, historicalPeriod, thumbnail, modelPath, imagePath, isFeatured } = req.body;

    const artifact = await Artifact.findById(req.params.id);

    if (artifact) {
      artifact.title = title || artifact.title;
      artifact.description = description || artifact.description;
      artifact.category = category || artifact.category;
      artifact.historicalPeriod = historicalPeriod || artifact.historicalPeriod;
      artifact.thumbnail = thumbnail || artifact.thumbnail;
      artifact.modelPath = modelPath || artifact.modelPath;
      artifact.imagePath = imagePath || artifact.imagePath;
      
      if (isFeatured !== undefined) {
         artifact.isFeatured = isFeatured;
      }

      const updatedArtifact = await artifact.save();
      res.json({ success: true, data: updatedArtifact });
    } else {
      res.status(404).json({ success: false, message: 'Artifact not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete an artifact (Metadata only, keeps GLB files intact)
// @route   DELETE /api/artifacts/:id
// @access  Private/Admin
const deleteArtifact = async (req, res) => {
  try {
    const artifact = await Artifact.findById(req.params.id);

    if (artifact) {
      await Artifact.deleteOne({ _id: artifact._id });
      res.json({ success: true, message: 'Artifact removed' });
    } else {
      res.status(404).json({ success: false, message: 'Artifact not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getArtifacts,
  getArtifactById,
  createArtifact,
  updateArtifact,
  deleteArtifact,
};
