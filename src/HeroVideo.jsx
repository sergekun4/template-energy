// src/components/HeroVideo.jsx
import React from 'react';
import './video.css';

import backgroundVideo from './image/2.mp4'; // Chemin relatif

const HeroVideo = () => {
  return (
    <div className="video-background">
      <video autoPlay muted loop playsInline>
        <source src={backgroundVideo} type="video/mp4" />
        Ton navigateur ne supporte pas la vidéo HTML5.
      </video>
    </div>
  );
};

export default HeroVideo;
