import React from 'react';
import './AnimatedBackground.css';

export default function AnimatedBackground() {
  return (
    <div className="animated-bg-container">
      <div className="gradient-blob blob-1"></div>
      <div className="gradient-blob blob-2"></div>
      <div className="gradient-blob blob-3"></div>
      <div className="noise-overlay"></div>
    </div>
  );
}
