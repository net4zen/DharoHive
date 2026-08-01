import React, { Suspense, useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { 
  useGLTF, 
  OrbitControls, 
  Environment, 
  ContactShadows, 
  Stage,
  Html,
  useProgress
} from '@react-three/drei';
import api from '../services/api';
import { ArrowLeft, Maximize, RotateCcw } from 'lucide-react';

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-museum-accent mb-4"></div>
        <span className="text-museum-accent font-bold">{progress.toFixed(2)}% loaded</span>
      </div>
    </Html>
  );
}

function Model({ url }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

const Viewer3D = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [artifact, setArtifact] = useState(null);
  const [loading, setLoading] = useState(true);
  const controlsRef = useRef();

  useEffect(() => {
    const fetchArtifact = async () => {
      try {
        const { data } = await api.get(`/artifacts/${id}`);
        setArtifact(data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchArtifact();
  }, [id]);

  const handleResetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-museum-dark flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-museum-accent"></div>
      </div>
    );
  }

  if (!artifact) return <div className="text-white text-center pt-24">Artifact not found</div>;

  return (
    <div className="bg-museum-dark h-screen relative flex flex-col pt-16">
      
      {/* UI Overlay */}
      <div className="absolute top-20 left-6 z-10 flex space-x-4">
        <button onClick={() => navigate(-1)} className="bg-black/50 hover:bg-black/80 backdrop-blur text-white p-3 rounded-full transition border border-white/10">
          <ArrowLeft className="w-6 h-6" />
        </button>
      </div>

      <div className="absolute bottom-10 right-6 z-10 flex flex-col space-y-4">
        <button onClick={handleResetCamera} className="bg-black/50 hover:bg-black/80 backdrop-blur text-white p-3 rounded-full transition border border-white/10" title="Reset Camera">
          <RotateCcw className="w-6 h-6" />
        </button>
        <button onClick={toggleFullScreen} className="bg-black/50 hover:bg-black/80 backdrop-blur text-white p-3 rounded-full transition border border-white/10" title="Fullscreen">
          <Maximize className="w-6 h-6" />
        </button>
      </div>

      <div className="absolute top-20 right-6 z-10 bg-black/60 backdrop-blur p-4 rounded-xl border border-white/10 max-w-xs hidden md:block">
        <h2 className="text-xl font-bold text-museum-accent mb-1">{artifact.title}</h2>
        <p className="text-white/70 text-sm">Use your mouse or touch to rotate, zoom, and pan around the artifact.</p>
      </div>

      {/* 3D Canvas */}
      <div className="flex-grow w-full h-full cursor-grab active:cursor-grabbing">
        <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 4], fov: 50 }}>
          <Suspense fallback={<Loader />}>
            <Stage environment="city" intensity={0.5} contactShadow={{ opacity: 0.8, blur: 2 }}>
              <Model url={artifact.modelPath} />
            </Stage>
            <OrbitControls 
              ref={controlsRef} 
              autoRotate 
              autoRotateSpeed={0.5} 
              enableZoom={true} 
              makeDefault 
            />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
};

export default Viewer3D;
