import React, { Suspense, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { useGLTF, Environment, Html, useProgress } from '@react-three/drei';
import { ARButton, XR } from '@react-three/xr';
import api from '../services/api';
import { ArrowLeft } from 'lucide-react';
import Viewer3D from './Viewer3D';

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

function ARModel({ url }) {
  const { scene } = useGLTF(url);
  // Scale down and position for AR placing (usually 0.1 scale and slight offset in front of camera)
  return <primitive object={scene} scale={0.1} position={[0, -0.2, -1]} />;
}

const ARViewer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [artifact, setArtifact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [xrSupported, setXrSupported] = useState(false);
  const [xrChecking, setXrChecking] = useState(true);

  useEffect(() => {
    // Basic check for WebXR support in navigator
    if (!navigator.xr) {
      setXrSupported(false);
      setXrChecking(false);
    } else {
      navigator.xr.isSessionSupported('immersive-ar').then((supported) => {
        setXrSupported(supported);
        setXrChecking(false);
      });
    }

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

  if (loading || xrChecking) {
    return (
      <div className="h-screen bg-museum-dark flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-museum-accent"></div>
      </div>
    );
  }

  if (!artifact) return <div className="text-white text-center pt-24">Artifact not found</div>;

  // Fallback to normal 3D viewer if WebXR AR is not supported on this device
  if (!xrSupported) {
    console.warn("WebXR AR not supported on this device, falling back to 3D Viewer");
    return <Viewer3D />;
  }

  return (
    <div className="bg-museum-dark h-screen relative flex flex-col pt-16">
      <div className="absolute top-20 left-6 z-10">
        <button onClick={() => navigate(-1)} className="bg-black/50 hover:bg-black/80 backdrop-blur text-white p-3 rounded-full transition border border-white/10">
          <ArrowLeft className="w-6 h-6" />
        </button>
      </div>
      
      <div className="absolute top-20 right-6 z-10 bg-black/60 backdrop-blur p-4 rounded-xl border border-white/10 max-w-xs text-center">
        <h2 className="text-xl font-bold text-museum-accent mb-2">AR Mode Enabled</h2>
        <p className="text-white/70 text-sm mb-4">Tap the "Enter AR" button below when you are ready to place the artifact in your room.</p>
      </div>

      <div className="flex-grow w-full h-full">
        <ARButton 
          className="btn-primary absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
        />
        <Canvas>
          <XR>
            <Suspense fallback={<Loader />}>
              <Environment preset="city" />
              <ambientLight intensity={0.5} />
              <directionalLight position={[10, 10, 10]} intensity={1} />
              <ARModel url={artifact.modelPath} />
            </Suspense>
          </XR>
        </Canvas>
      </div>
    </div>
  );
};

export default ARViewer;
