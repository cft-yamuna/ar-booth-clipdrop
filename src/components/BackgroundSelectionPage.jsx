import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setSelectedBackground } from '../features/appSlice';

const BACKGROUND_OPTIONS = [
  { id: 'bg', src: '/bg.png', previewSrc: '/bb.png', label: 'Background 1' },
  { id: 'bg1', src: '/bg1.png', previewSrc: '/bb1.png', label: 'Background 2' },
  { id: 'bg2', src: '/bg2.png', previewSrc: '/bb2.png', label: 'Background 3' }
];

function BackgroundSelectionPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [currentIndex, setCurrentIndex] = useState(1); // Start with middle item
  const [selectedBackground, setSelectedBackgroundLocal] = useState(BACKGROUND_OPTIONS[currentIndex]);
  const [error, setError] = useState(null);

  useEffect(() => {
    setSelectedBackgroundLocal(BACKGROUND_OPTIONS[currentIndex]);
  }, [currentIndex]);


  // Fullscreen functionality
  const goFullScreen = () => {
    const element = document.documentElement; // whole page
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) { // Safari
      element.webkitRequestFullscreen();
    }
  };

  // Handle carousel navigation
  const scrollLeft = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : BACKGROUND_OPTIONS.length - 1));
  };

  const scrollRight = () => {
    setCurrentIndex((prev) => (prev < BACKGROUND_OPTIONS.length - 1 ? prev + 1 : 0));
  };

  // Handle continue button click
  const handleContinue = () => {

    try {
      // Store selected background in Redux
      dispatch(setSelectedBackground(selectedBackground));

      // Navigate to photo capture
      navigate('/photo');
    } catch (error) {
      console.error("Error during navigation:", error);
      setError("Failed to proceed to photo capture. Please try again.");
    }
  };

  const visibleItems = [
    BACKGROUND_OPTIONS.at(currentIndex - 1),
    BACKGROUND_OPTIONS[currentIndex],
    BACKGROUND_OPTIONS.at((currentIndex + 1) % BACKGROUND_OPTIONS.length),
  ];

  return (
    <div className="background-selection-page">
      

      <div className="carousel-container"
        style={{
          marginTop: '45%',
        }}>
        <div className="carousel-track">
          {visibleItems.map((background, index) => (
            <div
              key={background.id}
              className={`carousel-item ${index === 1 ? 'center' : ''} ${selectedBackground?.id === background.id ? 'selected' : ''}`}
              onClick={() => {
                if (index === 0) {
                  scrollLeft();
                } else if (index === 2) {
                  scrollRight();
                }
              }}
            >
              <img
                src={background.previewSrc}
                alt={background.label}
                onError={(e) => {
                  e.target.src = '/bb.png';
                  e.target.alt = 'Background (fallback)';
                }}
              />
            </div>
          ))}
        </div>
        
        <div className="carousel-arrows"
        style={{
          marginTop: '15%',
        }}
        >
          <button className="arrow-btn left-arrow" onClick={scrollLeft}>
            <span>‹</span>
          </button>
          <button className="arrow-btn right-arrow" onClick={scrollRight}>
            <span>›</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={() => setError(null)}>Try Again</button>
        </div>
      )}

      <div className="action-buttons"
      style={{
        marginTop: '5%',
        
      }}>
        <button
          className="continue-button"
          style={{
            width: '840px',
            height: '70px',
            fontSize: '32px',
            backgroundColor: '#D1091BE5',
            color: '#fff',
            borderRadius: '0',
            border: 'none',
            display: 'flex',                                                                                                                                                                
            justifyContent: 'center',                                                                                                                                                       
            alignItems: 'center'
          }}
          onClick={handleContinue}
        >
          Continue
        </button>
      </div>

      {/* Invisible fullscreen button at bottom left */}
      <button
        onClick={goFullScreen}
        style={{
          position: 'fixed',
          bottom: '20px',
          left: '20px',
          width: '50px',
          height: '50px',
          backgroundColor: 'transparent',
          border: 'none',
          cursor: 'pointer',
          zIndex: 1000,
          opacity: 0
        }}
        aria-label="Go Fullscreen"
      />
    </div>
  );
}

export default BackgroundSelectionPage;
