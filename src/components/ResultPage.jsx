import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient'; // Import Supabase client
import { updateUserImageUrl } from '../lib/database'; // Import database functions
import { QRCodeCanvas } from 'qrcode.react'; // Import QRCodeCanvas

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [uploadStatus, setUploadStatus] = useState('Uploading...');
  const [imageUrl, setImageUrl] = useState(null); // State to store the public URL of the image
  const combinedImage = location.state?.combinedImage;

  useEffect(() => {
    if (!combinedImage) {
      setUploadStatus('No image found to upload.');
      return;
    }

    const uploadImage = async () => {
      const fileName = `combined-image-${Date.now()}.png`;

      try {
        // Convert base64 to Blob for Supabase upload
        const blob = dataURLtoBlob(combinedImage);

        // Upload the image to Supabase storage
        const { data, error } = await supabase.storage
          .from('AR photobooth') // bucket name
          .upload(fileName, blob, {
            contentType: 'image/png',
          });

        if (error) {
          throw new Error(error.message);
        }

        // Get the public URL for the uploaded image
        const publicURL = `https://ozkbnimjuhaweigscdby.supabase.co/storage/v1/object/public/AR photobooth/${fileName}`
        
        // Get user info from localStorage and update image URL
        const userInfo = localStorage.getItem("userInfo");
        if (userInfo) {
          const userData = JSON.parse(userInfo);
          if (userData.id) {
            // Update user's image URL in users table
            const userUpdateResult = await updateUserImageUrl(userData.id, publicURL);
            if (userUpdateResult.success) {
              console.log('User image URL updated:', userUpdateResult.data);
            } else {
              console.error('Failed to update user image URL:', userUpdateResult.error);
            }
          }
        }
     
        setImageUrl(publicURL); // Set the public URL of the image
        setUploadStatus('Upload successful!');

      } catch (error) {
        setUploadStatus('Error uploading to Supabase');
        console.error('Error uploading to Supabase:', error);
      }
    };

    uploadImage();
  }, [combinedImage]);

  return (
    <div 
      className="result-page" 
      style={{
        backgroundImage: combinedImage ? `url(${combinedImage})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        height: '100vh',
        width: '100vw',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        alignItems: 'center'
      }}
    >
      {!combinedImage && (
        <p style={{ color: 'white', textAlign: 'center' }}>No image found to display.</p>
      )}
    
      <div className="bottom-container" style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'flex-start', 
        width: '936px',
        height: '310px',
        gap: '40px',
        padding: '20px',
        background: 'rgba(255, 255, 255, 1)',
        marginTop: '-20%',
        boxSizing: 'border-box'
      }}>
        {imageUrl && (
          <div className="qr-code-container" style={{ 
            margin: '0',
            width: '30%',
            display: 'flex',
            justifyContent: 'center'
          }}>
            <QRCodeCanvas value={imageUrl} size={250} level="H" className="qrcode" />
          </div>
        )}
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '12px' }}>
          <h2 style={{ 
            margin: '0',
            fontSize: '32px',
            fontWeight: 'bold',
            color: '#000',
            textAlign: 'left',
          }}>
            Scan to Download
          </h2>
          <p style={{
            margin: '0',
            fontSize: '18px',
            color: '#666',
            textAlign: 'left',
            
          }}>
            Scan the QR code to instantly download this image to your device.
          </p>
          <button 
            className="home-button" 
            onClick={() => navigate('/')}
            style={{
              padding: '12px 24px',
              backgroundColor: '#D1091BE5',
              color: 'white',
              border: 'none',
              borderRadius: '0',
              fontSize: '32px',
              cursor: 'pointer',
              width: '560px',
            }}
          > 
            Home
          </button>
        </div>
      </div>
    </div>
  );
}

// Helper function to convert dataURL to Blob
const dataURLtoBlob = (dataURL) => {
  const arr = dataURL.split(',');
  const mime = arr[0].match(/:(.*?);/)[1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new Blob([u8arr], { type: mime });
};

export default ResultPage;
