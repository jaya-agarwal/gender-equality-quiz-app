import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import UsernameScreen from './components/UsernameScreen';
import ModeSelectionScreen from './components/ModeSelectionScreen';
import QuizScreen from './components/QuizScreen';
import SurveyScreen from './components/SurveyScreen';

function App() {
  return (
    <Router>
      <div className="min-vh-100 bg-light">
        <Routes>
          <Route path="/" element={<UsernameScreen />} />
          <Route path="/mode" element={<ModeSelectionScreen />} />
          <Route path="/quiz" element={<QuizScreen />} />
          <Route path="/survey" element={<SurveyScreen />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;