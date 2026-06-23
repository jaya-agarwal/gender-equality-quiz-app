import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { quizQuestions } from '../data/quizQuestions';
import { motion } from 'framer-motion';
import { Container, Button } from 'reactstrap';
import Layout from './Layout'; // Import the Layout component
import background1 from '../Assets/1.jpg'; // Example images
import background2 from '../Assets/2.jpeg'; // Example images
import background3 from '../Assets/3.jpg'; // Example images
import background4 from '../Assets/839253-Michelle-Bachelet-Quote-Gender-equality-must-become-a-lived.jpg'; // Example images
import background5 from '../Assets/DTlEZe1W0AANALr.png'; // Example images


const backgrounds = [background1, background2, background3, background4, background5]; // Array of background images

function QuizScreen() {
  const { state } = useLocation();
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
  }, []);

  useEffect(() => {
    if (state?.mode === 'audio' && questions.length > 0) {
      const utterance = new SpeechSynthesisUtterance(questions[currentQuestion].question);
      window.speechSynthesis.speak(utterance);
    }
  }, [currentQuestion, questions, state?.mode]);

  const handleAnswer = (answer) => {
    const updatedAnswers = { ...answers, [currentQuestion]: answer };
    setAnswers(updatedAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      navigate('/survey', { state: { ...state, answers: updatedAnswers, questions } });
    }
  };

  if (!questions.length) return <div className="text-center">Loading...</div>;

  // Select a random background image
  const randomBackground = backgrounds[Math.floor(Math.random() * backgrounds.length)];

  return (
    <Layout backgroundImage={randomBackground}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="d-flex align-items-center justify-content-center min-vh-100"
      >
        <Container className="bg-white p-4 rounded shadow" style={{ maxWidth: '500px' }}>
          <h2 className="text-primary mb-4">{questions[currentQuestion].question}</h2>
          <div className="d-flex flex-column gap-2">
            {questions[currentQuestion].options.map((option, idx) => (
              <Button
                key={idx}
                onClick={() => handleAnswer(option)}
                color="secondary"
                outline
                className="w-100"
              >
                {option}
              </Button>
            ))}
          </div>
        </Container>
      </motion.div>
    </Layout>
  );
}

export default QuizScreen;
