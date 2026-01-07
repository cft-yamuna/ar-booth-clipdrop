import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createUser, getUserByEmail } from "../lib/database";

function UserInfoForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailCheckTimeout, setEmailCheckTimeout] = useState(null);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (emailCheckTimeout) {
        clearTimeout(emailCheckTimeout);
      }
    };
  }, [emailCheckTimeout]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear existing error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }

    // Check email availability with debounce
    if (name === 'email' && value.includes('@')) {
      if (emailCheckTimeout) {
        clearTimeout(emailCheckTimeout);
      }
      
      const timeoutId = setTimeout(async () => {
        if (value && /\S+@\S+\.\S+/.test(value)) {
          try {
            const existingUser = await getUserByEmail(value);
            if (existingUser.success && existingUser.data) {
              setErrors(prev => ({
                ...prev,
                email: "This email address has already been used"
              }));
            }
          } catch (error) {
            console.error('Error checking email:', error);
          }
        }
      }, 1000);
      
      setEmailCheckTimeout(timeoutId);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10,}$/.test(formData.phone.replace(/\D/g, ""))) {
      newErrors.phone = "Please enter a valid phone number";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      // Check if user already exists
      const existingUser = await getUserByEmail(formData.email);
      
      if (existingUser.success && existingUser.data) {
        // User already exists - prevent duplicate access
        setErrors({ 
          submit: 'This email address has already been used. Each email can only be used once.' 
        });
        return;
      }

      // Create new user (only if email doesn't exist)
      const result = await createUser(formData);
      if (!result.success) {
        setErrors({ submit: result.error });
        return;
      }

      console.log('Created new user:', result.data);

      // Store user data in localStorage for use in other components
      const userDataForStorage = {
        ...formData,
        id: result.data.id
      };
      localStorage.setItem("userInfo", JSON.stringify(userDataForStorage));
      
      navigate("/background");
    } catch (error) {
      console.error('Error submitting user info:', error);
      setErrors({ submit: 'Failed to save user information. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <style>
        {`
          .user-info-input::placeholder {
            color: #333 !important;
            opacity: 1;
          }
          .user-info-input::-webkit-input-placeholder {
            color: #333 !important;
          }
          .user-info-input::-moz-placeholder {
            color: #333 !important;
            opacity: 1;
          }
          .user-info-input:-ms-input-placeholder {
            color: #333 !important;
          }
        `}
      </style>
      <div 
        className="user-info-container"
        style={{
          backgroundImage: 'url(/s02.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          width: '100vw',
          height: '100vh',
          position: 'fixed',
          top: 0,
          left: 0,
          margin: 0,
          padding: 0
        }}
      >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          marginTop: '200px',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          gap: '20px'
        }}
      >
        <form 
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '40px',
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            paddingTop: '60px',
            paddingBottom: '60px',
            paddingLeft: '40px',
            paddingRight: '40px',
            borderRadius: '0'
          }}
        >
        <div style={{ width: '800px' }}>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Name"
            className="user-info-input"
            style={{
              width: '100%',
              height: '60px',
              fontSize: '32px',
              padding: '16px',
              borderRadius: '0',
              border: errors.name ? '2px solid #ff4444' : 'none'
            }}
          />
          {errors.name && (
            <div style={{
              color: '#ff4444',
              fontSize: '16px',
              marginTop: '8px',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              padding: '4px 8px',
              borderRadius: '4px'
            }}>
              {errors.name}
            </div>
          )}
        </div>
        <div style={{ width: '800px' }}>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Email"
            className="user-info-input"
            style={{
              width: '100%',
              height: '60px',
              fontSize: '32px',
              padding: '16px',
              borderRadius: '0',
              border: errors.email ? '2px solid #ff4444' : 'none'
            }}
          />
          {errors.email && (
            <div style={{
              color: '#ff4444',
              fontSize: '16px',
              marginTop: '8px',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              padding: '4px 8px',
              borderRadius: '4px'
            }}>
              {errors.email}
            </div>
          )}
        </div>
        <div style={{ width: '800px' }}>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="Phone Number"
            className="user-info-input"
            style={{
              width: '100%',
              height: '60px',
              fontSize: '32px',
              padding: '16px',
              borderRadius: '0',
              border: errors.phone ? '2px solid #ff4444' : 'none'
            }}
          />
          {errors.phone && (
            <div style={{
              color: '#ff4444',
              fontSize: '16px',
              marginTop: '8px',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              padding: '4px 8px',
              borderRadius: '4px'
            }}>
              {errors.phone}
            </div>
          )}
        </div>
        {errors.submit && (
          <div style={{
            color: '#ff4444',
            fontSize: '18px',
            textAlign: 'center',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            padding: '10px',
            borderRadius: '4px',
            marginTop: '10px'
          }}>
            {errors.submit}
          </div>
        )}
        </form>
        <div
          style={{
            marginTop: '180px',
          }}>
        <button 
          type="submit"
          onClick={handleSubmit}
          disabled={isSubmitting}
          style={{
            width: '840px',
            height: '70px',
            fontSize: '32px',
            backgroundColor: isSubmitting ? '#999' : '#D1091BE5',
            color: '#fff',
            borderRadius: '0',
            border: 'none',
            marginTop: '20px',
            display: 'flex',                                                                                                                                                                
            justifyContent: 'center',                                                                                                                                                       
            alignItems: 'center',
            cursor: isSubmitting ? 'not-allowed' : 'pointer'
          }}
        >
          {isSubmitting ? 'Saving...' : 'Submit'}
        </button>
        </div>
        
        {/* Home button at bottom left */}
        <button 
          onClick={() => navigate("/")}
          style={{
            position: 'fixed',
            bottom: '20px',
            left: '20px',
            width: '120px',
            height: '50px',
            fontSize: '16px',
            backgroundColor: '#D1091BE5',
            color: '#fff',
            borderRadius: '0',
            border: 'none',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            cursor: 'pointer' 
          }}
        >
          ◁ Home
        </button>
      </div>
    </div>
    </>
  );
}

export default UserInfoForm;