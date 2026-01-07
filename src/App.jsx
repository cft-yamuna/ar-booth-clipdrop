import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import WelcomeScreen from './components/WelcomeScreen';
import UserInfoForm from './components/UserInfoForm';
import GreetingPage from './components/GreetingPage';
import NamePage from './components/NamePage';
import PhotoPage from './components/PhotoPage';
import BackgroundSelectionPage from './components/BackgroundSelectionPage';
import ResultPage from './components/ResultPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />
        <Route path="/background" element={<BackgroundSelectionPage />} />
        <Route path="/welcome" element={<WelcomeScreen />} />
        <Route path="/user-info" element={<UserInfoForm />} />
        <Route path="/greeting" element={<GreetingPage />} />
        <Route path="/name" element={<NamePage />} />
        <Route path="/photo" element={<PhotoPage />} />
        <Route path="/result" element={<ResultPage />} />
      </Routes>
    </Router>
  );
}

export default App;
