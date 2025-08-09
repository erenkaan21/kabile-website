'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface ChiefIntroProps {
  onComplete: () => void;
}

const ChiefIntro: React.FC<ChiefIntroProps> = ({ onComplete }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      console.log('Video ref not found');
      // Fallback: proceed to main page after 2 seconds
      setTimeout(onComplete, 2000);
      return;
    }

    console.log('Video element found, setting up...');

    const handleVideoEnd = () => {
      console.log('Video ended, calling onComplete');
      setTimeout(onComplete, 500);
    };

    const handleVideoError = () => {
      console.error('Video failed to load');
      setVideoError(true);
      // Fallback: proceed to main page after 2 seconds
      setTimeout(onComplete, 2000);
    };

    const handleCanPlay = () => {
      console.log('Video can play');
      setIsLoading(false);
    };

    video.addEventListener('ended', handleVideoEnd);
    video.addEventListener('error', handleVideoError);
    video.addEventListener('canplay', handleCanPlay);

    // Try to load and play the video
    const loadAndPlay = async () => {
      try {
        video.currentTime = 0;
        video.load();
        
        await new Promise(resolve => setTimeout(resolve, 500));
        
        await video.play();
        console.log('Video playing successfully');
      } catch (error) {
        console.error('Play error:', error);
        setVideoError(true);
        setTimeout(onComplete, 2000);
      }
    };

    loadAndPlay();

    // Fallback timeout - if nothing happens in 5 seconds, proceed
    const fallbackTimeout = setTimeout(() => {
      console.log('Fallback timeout triggered');
      onComplete();
    }, 5000);

    return () => {
      video.removeEventListener('ended', handleVideoEnd);
      video.removeEventListener('error', handleVideoError);
      video.removeEventListener('canplay', handleCanPlay);
      clearTimeout(fallbackTimeout);
    };
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {videoError ? (
        // Fallback loading screen
        <div className="text-center text-white">
          <div className="text-4xl font-bold mb-4" style={{ fontFamily: "'Caesar Dressing', cursive" }}>
            KABILE
          </div>
          <div className="text-lg">Loading...</div>
        </div>
      ) : (
        <>
          <video
            ref={videoRef}
            key={Date.now()} // Force new instance each time
            className="w-full h-full object-cover"
            muted
            autoPlay
            playsInline
            preload="auto"
            controls={false}
          >
            <source src="/Entrance.webm" type="video/webm" />
            Your browser does not support the video tag.
          </video>
          
          {isLoading && (
            <div className="absolute inset-0 bg-black flex items-center justify-center">
              <div className="text-center text-white">
                <div className="text-4xl font-bold mb-4" style={{ fontFamily: "'Caesar Dressing', cursive" }}>
                  KABILE
                </div>
                <div className="text-lg">Loading...</div>
              </div>
            </div>
          )}
        </>
      )}
    </motion.div>
  );
};

export default ChiefIntro; 