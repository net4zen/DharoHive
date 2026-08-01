const fs = require('fs');
const path = require('path');
const Artifact = require('../models/Artifact');

const syncArtifacts = async () => {
  const artifactsDir = path.join(__dirname, '../../client/public/arteffects');

  console.log(`Checking for artifacts in: ${artifactsDir}`);

  if (!fs.existsSync(artifactsDir)) {
    console.log('Arteffects directory not found, skipping sync.');
    return;
  }

  try {
    const files = fs.readdirSync(artifactsDir);
    
    for (const file of files) {
      if (file.endsWith('.glb')) {
        const baseName = path.basename(file, '.glb');
        let imagePath = '';
        
        // Find corresponding thumbnail (a.png, a1.png, etc)
        // If file is artifact.glb -> a.png
        // If file is artifactX.glb -> aX.png
        const numMatch = baseName.match(/artifact(\d*)/);
        let thumbName = 'a';
        if (numMatch && numMatch[1]) {
            thumbName = `a${numMatch[1]}`;
        }
        
        const possibleExts = ['.png', '.jpg', '.jpeg'];
        for (const ext of possibleExts) {
            if (fs.existsSync(path.join(artifactsDir, thumbName + ext))) {
                imagePath = `/arteffects/${thumbName}${ext}`;
                break;
            }
        }
        
        const modelPath = `/arteffects/${file}`;
        
        const existing = await Artifact.findOne({ modelPath });
        
        if (!existing) {
          console.log(`New artifact detected: ${file}, creating database entry...`);
          
          let title = 'Museum Artifact';
          if (numMatch && numMatch[1]) {
             title = `Artifact ${numMatch[1]}`;
          }

          const newArtifact = new Artifact({
            title: title,
            description: `A stunning historical artifact discovered in the museum's virtual collection.`,
            category: 'Historical Artifact',
            historicalPeriod: 'Unknown Era',
            thumbnail: imagePath || '/placeholder.png',
            modelPath: modelPath,
            imagePath: imagePath || '/placeholder.png'
          });
          
          await newArtifact.save();
          console.log(`Successfully added ${title} to database.`);
        }
      }
    }
    console.log('Artifact synchronization complete.');
  } catch (err) {
    console.error('Error during artifact synchronization:', err);
  }
};

module.exports = syncArtifacts;
