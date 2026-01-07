import React, { useState, useRef } from "react";
import Webcam from "react-webcam";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const CLIPDROP_API_KEY =
  "51eca5c745c8c30c8bce40840f1fe410892531e8ef825173a93a7361dfa71c45bcdae2bc7c9154d85af12489f6713448"; 

const DEFAULT_BACKGROUND_PATH = "/bg1.png";

const videoConstraints = {
  width: { ideal: 1920, min: 1280 },
  height: { ideal: 1080, min: 720 },
  facingMode: "user",
  frameRate: { ideal: 30, min: 24 },
  aspectRatio: 16/9,
  // Request highest quality
  video: {
    width: { ideal: 1920 },
    height: { ideal: 1080 },
    frameRate: { ideal: 30 }
  }
};

function PhotoPage() {
  const navigate = useNavigate();
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const [processing, setProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState("");
  
  // Get selected background from Redux store
  const selectedBackground = useSelector((state) => state.app.selectedBackground);

  // Handle change background navigation
  const handleChangeBackground = () => {
    navigate('/');
  };

  // Capture image from webcam
  const handleStartCapture = async () => {
    setProcessing(true);
    setProcessingStep("Capturing image...");
    
    // Use custom high-quality capture instead of default getScreenshot
    const imageSrc = await captureHighQualityImage();
    if (imageSrc) {
      console.log("Image captured:", imageSrc);
      setProcessingStep("Converting to portrait...");
      const portraitImage = await convertToPortrait(imageSrc);
      setProcessingStep("");
      processBackgroundRemoval(portraitImage);
    }
  };

  // Custom high-quality image capture
  const captureHighQualityImage = async () => {
    const video = webcamRef.current.video;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    // Log actual video resolution for debugging
    console.log(`Video resolution: ${video.videoWidth}x${video.videoHeight}`);
    
    // Set canvas to video's natural resolution for maximum quality
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    // Set high-quality rendering settings
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    
    // Draw video frame to canvas
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Return as PNG with maximum quality
    return canvas.toDataURL('image/png');
  };

  // Call local API to remove background and combine with selected background
  const processBackgroundRemoval = (imageSrc) => {
    setProcessingStep("");
    const blob = dataURLtoBlob(imageSrc);
    const formData = new FormData();
    formData.append("image_file", blob);

    fetch("https://clipdrop-api.co/remove-background/v1", {
      method: "POST",
      headers: {
        "x-api-key": CLIPDROP_API_KEY,
      },
      body: formData,
    })
      .then((response) => {
        if (!response.ok) throw new Error(`API error: ${response.status}`);
        return response.arrayBuffer();
      })
      .then((buffer) => {
        const base64Image = arrayBufferToBase64(buffer);
        const processedImageData = `data:image/png;base64,${base64Image}`;
        if (processedImageData) {
          console.log("Processed image:", processedImageData);
          setProcessingStep("Combining with background...");
          combineWithSelectedBackground(processedImageData);
        } else {
          setProcessing(false);
        }
      })
      .catch((error) => {
        console.error("Error during background removal:", error);
        setProcessingStep("Error removing background. Please try again.");
        setProcessing(false);
      });
  };

  // Combine processed image with selected background
  const combineWithSelectedBackground = async (processedImageData) => {
    try {
      // Fallback to default background if no background selected
      const backgroundSrc = selectedBackground?.src || DEFAULT_BACKGROUND_PATH;
      
      // Log warning if using fallback
      if (!selectedBackground) {
        console.warn("No background selected, using default background:", DEFAULT_BACKGROUND_PATH);
      }
      
      const combinedImage = await combineImages(backgroundSrc, processedImageData);
      
      setProcessingStep("Complete! Redirecting...");
      navigate("/result", { state: { combinedImage } });
    } catch (error) {
      console.error("Error combining images:", error);
      setProcessingStep("Error combining images. Please try again.");
      setProcessing(false);
    }
  };

  // Combine background and processed images
  const combineImages = async (backgroundImageSrc, foregroundImageSrc) => {
    return new Promise((resolve, reject) => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      
      // Set high-quality rendering settings
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      
      const background = new Image();
      const foreground = new Image();

      // Add timeout to prevent hanging
      const timeout = setTimeout(() => {
        reject(new Error("Image loading timeout"));
      }, 15000);

      background.crossOrigin = "anonymous";
      foreground.crossOrigin = "anonymous";

      background.onload = () => {
        console.log("Background image loaded successfully", background.width, "x", background.height);

        // Set canvas size to balanced resolution for better performance
        const maxWidth = 1080;
        const maxHeight = 1920;

        let canvasWidth = maxWidth;
        let canvasHeight = maxHeight;

        // If background is landscape, adjust to fit within max dimensions
        const backgroundAspectRatio = background.width / background.height;
        if (backgroundAspectRatio > (maxWidth / maxHeight)) {
          canvasHeight = canvasWidth / backgroundAspectRatio;
          if (canvasHeight < 800) {
            canvasHeight = 800;
            canvasWidth = canvasHeight * backgroundAspectRatio;
          }
        } else {
          canvasWidth = canvasHeight * backgroundAspectRatio;
          if (canvasWidth < 600) {
            canvasWidth = 600;
            canvasHeight = canvasWidth / backgroundAspectRatio;
          }
        }

        canvas.width = canvasWidth;
        canvas.height = canvasHeight;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(background, 0, 0, canvas.width, canvas.height);

        foreground.onload = () => {
          console.log("Foreground image loaded successfully", foreground.width, "x", foreground.height);
          clearTimeout(timeout);

          // Calculate scaling to fit the user image within canvas while maintaining aspect ratio
          // Reduce size to 80% of what it would normally be
          const foregroundAspectRatio = foreground.width / foreground.height;
          const canvasAspectRatio = canvas.width / canvas.height;
          const scaleFactor = 0.867; // Reduce image size to 80%

          let drawWidth, drawHeight, offsetX, offsetY;

          if (foregroundAspectRatio > canvasAspectRatio) {
            drawWidth = canvas.width * scaleFactor;
            drawHeight = (canvas.width * scaleFactor) / foregroundAspectRatio;
            offsetX = (canvas.width - drawWidth) / 2;
            offsetY = (canvas.height - drawHeight) / 2 - canvas.height * 0.042; // Move up by 5% of canvas height
          } else {
            drawHeight = canvas.height * scaleFactor;
            drawWidth = (canvas.height * scaleFactor) * foregroundAspectRatio;
            offsetX = (canvas.width - drawWidth) / 2;
            offsetY = -canvas.height * 0.042; // Move up by 5% of canvas height
          }

          ctx.drawImage(foreground, offsetX, offsetY, drawWidth, drawHeight);

          const combinedImage = canvas.toDataURL("image/png");
          console.log("Combined Image created successfully");
          resolve(combinedImage);
        };

        foreground.onerror = (error) => {
          clearTimeout(timeout);
          console.error("Foreground image failed to load:", error);
          reject(new Error("Failed to load foreground image"));
        };

        foreground.src = foregroundImageSrc;
      };

      background.onerror = (error) => {
        clearTimeout(timeout);
        console.error("Background image failed to load:", error);
        reject(new Error("Failed to load background image"));
      };

      console.log("Loading background image:", backgroundImageSrc);
      background.src = backgroundImageSrc;
    });
  };

  // Convert landscape webcam image to portrait by cropping center
  const convertToPortrait = (imageSrc) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    // Set high-quality rendering settings
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    
    const img = new Image();
    
    return new Promise((resolve) => {
      img.onload = () => {
        const originalWidth = img.width;
        const originalHeight = img.height;
        
        // Calculate portrait dimensions to match display container (40vh / 57vh)
        const targetAspectRatio = 40 / 57; // Match the display container ratio
        let cropWidth, cropHeight, cropX, cropY;
        
        if (originalWidth / originalHeight > targetAspectRatio) {
          // Image is too wide, crop horizontally from center
          cropHeight = originalHeight;
          cropWidth = originalHeight * targetAspectRatio;
          cropX = (originalWidth - cropWidth) / 2;
          cropY = 0;
        } else {
          // Image is too tall, crop vertically from center
          cropWidth = originalWidth;
          cropHeight = originalWidth / targetAspectRatio;
          cropX = 0;
          cropY = (originalHeight - cropHeight) / 2;
        }
        
        // Set canvas to balanced resolution to maintain quality
        canvas.width = 1080;  
        canvas.height = Math.round(1080 * (57 / 40)); // Match 40vh:57vh ratio
        
        // Draw cropped image to canvas
        ctx.drawImage(
          img, 
          cropX, cropY, cropWidth, cropHeight,  // Source crop area
          0, 0, canvas.width, canvas.height     // Destination
        );
        
        resolve(canvas.toDataURL('image/png'));
      };
      
      img.src = imageSrc;
    });
  };

  return (
    <div className="photo-page-container">
      <div className="webcam-container" style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", backgroundImage: "url(/s04.png)", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
        <div style={{
          width: "40vh", // Reduced size
          height: "57vh",
          overflow: "hidden",
          marginTop: "5vh", // Adjust vertical position
          borderRadius: "12px",
          border: "2px solid rgba(255,255,255,0.8)",
        }}>
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/png"
            videoConstraints={videoConstraints}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>
      </div>
      <canvas
        ref={canvasRef}
        width={1080}
        height={1920}
        style={{ display: "none" }}
      ></canvas>

    

      <div className="gg88" style={{ position: "absolute", bottom: "10px" }}>
        <div className="capture-btn-gg">
          <button
            onClick={handleStartCapture}
            disabled={processing}
            style={{
              width: '780px',
              height: '70px',
              fontSize: '32px',
              marginTop: '-20%',
              backgroundColor: '#D1091BE5',
              color: '#fff',
              borderRadius: '0',
              border: 'none',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {processing ? "Processing..." : "Capture"}
          </button>
        </div>
      </div>
    </div>
  );
}

// Helper function to convert dataURL to Blob
const dataURLtoBlob = (dataURL) => {
  const arr = dataURL.split(",");
  const mime = arr[0].match(/:(.*?);/)[1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new Blob([u8arr], { type: mime });
};

// Helper function to convert ArrayBuffer to base64
const arrayBufferToBase64 = (buffer) => {
  let binary = "";
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return window.btoa(binary);
};

export default PhotoPage;