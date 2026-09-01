import React, { useState, useEffect, useRef } from 'react';

export default function IntroVideo({ onComplete }) {
  const [fading, setFading] = useState(false);
  const [useGif, setUseGif] = useState(false);
  const [gifSrc, setGifSrc] = useState('/logo_ani.gif');
  const videoRef = useRef(null);

  useEffect(() => {
    // Generate fresh timestamp so GIF plays from start once on every visit
    const freshSrc = `/logo_ani.gif?v=${Date.now()}`;
    const gifImg = new Image();
    gifImg.onload = () => {
      setGifSrc(freshSrc);
      setUseGif(true);
    };
    gifImg.onerror = () => {
      // Fallback to muted video if GIF not available
      if (videoRef.current) {
        videoRef.current.muted = true;
        videoRef.current.volume = 0;
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {});
        }
      }
    };
    gifImg.src = freshSrc;

    // Plays exactly 1 time (1.8s), then fades into website smoothly
    const timer = setTimeout(() => {
      setFading(true);
      setTimeout(onComplete, 600);
    }, 1800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        height: '100vh',
        height: '100dvh',
        backgroundColor: '#000000',
        zIndex: 999999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s ease',
        opacity: fading ? 0 : 1,
        transform: fading ? 'scale(1.04)' : 'scale(1)',
        pointerEvents: 'none',
        overflow: 'hidden',
        margin: 0,
        padding: '16px',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          width: '85%',
          maxWidth: '280px',
          margin: 'auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        {useGif ? (
          /* Single-play GIF centered perfectly */
          <img
            src={gifSrc}
            alt="5star Crackers Intro"
            style={{
              width: '100%',
              maxHeight: '260px',
              objectFit: 'contain',
              borderRadius: '20px',
              display: 'block',
              margin: '0 auto',
            }}
          />
        ) : (
          /* Fallback Muted MP4 video */
          <video
            ref={videoRef}
            src="/logo_ani.mp4"
            autoPlay
            muted
            playsInline
            loop={false}
            disablePictureInPicture
            disableRemotePlayback
            onEnded={() => {
              setFading(true);
              setTimeout(onComplete, 600);
            }}
            style={{
              width: '100%',
              maxHeight: '260px',
              objectFit: 'contain',
              border: 'none',
              outline: 'none',
              borderRadius: '20px',
              display: 'block',
              margin: '0 auto',
            }}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        )}
      </div>
    </div>
  );
}
