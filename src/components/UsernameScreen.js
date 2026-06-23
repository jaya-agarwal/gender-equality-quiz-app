import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Container, Form, FormGroup, Label, Input, Button } from 'reactstrap';
import BackgroundVideo from '../Assets/background.mp4'; // Ensure you have a video file in the assets folder
import '../styles/UsernameScreen.css'; // we'll add styles here
import Layout from './Layout';

function UsernameScreen() {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username) navigate('/mode', { state: { username } });
  };

  return (
    <Layout>
    <div className="video-background-wrapper">
      <video autoPlay muted loop className="background-video">
        <source src={BackgroundVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 40 }}
        transition={{ duration: 0.5 }}
        className="d-flex align-items-center justify-content-center min-vh-100"
      >
        <div className="glass-container p-4">
          <h4 className="text-center text-dark mb-4">Gender Equality Quiz</h4>
          <Form onSubmit={handleSubmit}>
            <FormGroup>
              <Label for="username" className="fw-bold">Enter Your Name</Label>
              <Input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Your name"
              />
            </FormGroup>
            <Button type="submit" color="dark" className='start-button' block>
              Start Quiz
            </Button>
          </Form>
        </div>
      </motion.div>
    </div>
    </Layout>
  );
}

export default UsernameScreen;
