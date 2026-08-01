import React from 'react';

const About = () => {
  return (
    <div className="bg-museum-dark min-h-screen text-white pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-museum-accent mb-6">About DharoHive</h1>
        
        <div className="glass-card p-8 rounded-3xl space-y-6 text-lg text-white/80 leading-relaxed">
          <p>
            Welcome to <strong className="text-museum-accent">DharoHive</strong>, the world's premier digital museum designed for the modern age. Our mission is to democratize access to history by preserving and presenting the world's most valuable artifacts in stunning 3D and Augmented Reality.
          </p>
          
          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Our Vision</h2>
          <p>
            We believe that history should not be confined to glass cases. Through cutting-edge WebGL and WebXR technology, DharoHive allows anyone, anywhere, to bring history directly into their living room. From ancient Egyptian relics to Renaissance masterpieces, our digital twin technology ensures these artifacts are preserved forever.
          </p>
          
          <h2 className="text-2xl font-bold text-white mt-8 mb-4">The Technology</h2>
          <p>
            Powered by a robust MERN (MongoDB, Express, React, Node.js) architecture, DharoHive dynamically renders massive GLB files with optimal performance. The integration of React Three Fiber ensures smooth 60fps rendering, while our WebXR implementation allows you to view artifacts in Augmented Reality seamlessly from your mobile browser.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
