import React, { useState, useRef, useEffect } from 'react';
import './VideoPlaceholder.css';

const VideoPlaceholder = ({ 
  src, 
  className = '', 
  autoPlay = false, 
  loop = false, 
  muted = true, 
  playsInline = true, 
  poster = undefined,
  preload = 'metadata',
  lazy = false, // true: no descarga el vídeo hasta que está cerca de la pantalla
  onLoad,
  onError,
  ...props 
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef(null);
  const [inView, setInView] = useState(!lazy);

  useEffect(() => {
    if (!lazy) return undefined;
    const video = videoRef.current;
    if (!video || !('IntersectionObserver' in window)) {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );
    io.observe(video);
    return () => io.disconnect();
  }, [lazy]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadStart = () => {
      setIsLoading(true);
      setHasError(false);
    };

    const handleCanPlay = () => {
      setIsLoading(false);
      if (onLoad) onLoad();
    };

    const handleError = () => {
      setIsLoading(false);
      setHasError(true);
      if (onError) onError();
    };

    video.addEventListener('loadstart', handleLoadStart);
    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('error', handleError);

    return () => {
      video.removeEventListener('loadstart', handleLoadStart);
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('error', handleError);
    };
  }, [onLoad, onError]);

  return (
    <div className={`video-placeholder ${className}`}>
      {isLoading && !hasError && (
        <div className="video-loading">
          <div className="loading-spinner"></div>
        </div>
      )}
      
      {hasError && (
        <div className="video-error">
          <p>Video could not be loaded</p>
        </div>
      )}

      <video
        ref={videoRef}
        src={inView ? src : undefined}
        autoPlay={autoPlay}
        loop={loop}
        muted={muted}
        playsInline={playsInline}
        poster={poster}
        preload={inView ? preload : 'none'}
        className={`video-element ${isLoading ? 'loading' : ''} ${hasError ? 'error' : ''}`}
        {...props}
      />
    </div>
  );
};

export default VideoPlaceholder; 