import { useNavigate } from "react-router-dom";

function WelcomeScreen() {
  const navigate = useNavigate();

  return (
    <div 
      className="welcome-container"
      style={{
        backgroundImage: 'url(/S01.png)',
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
        className="welcome-content"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          width: '100%',
          flexDirection: 'column'
        }}
      >
        <div 
          className="welcome-button-container"
          style={{
            marginTop: '55vh'
          }}
        >
          <button 
            className="start-button"
            style={{
            width: '850px',
            height: '70px',
            fontSize: '32px',
            color: '#fff',
            backgroundColor: '#D1091BE5',
            borderRadius: '0',
            border: 'none',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
            onClick={() => navigate("/user-info")}
          >
            Start
          </button>
        </div>
      </div>
    </div>
  );
}

export default WelcomeScreen;