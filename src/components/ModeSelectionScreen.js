import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Container, Form, FormGroup, Label, Input, Button } from 'reactstrap';

function ModeSelectionScreen() {
  const [mode, setMode] = useState('verbal');
  const navigate = useNavigate();
  const { state } = useLocation();

  const handleNext = () => {
    navigate('/quiz', { state: { username: state.username, mode } });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="d-flex align-items-center justify-content-center min-vh-100"
    >
      <Container className="bg-white p-4 rounded shadow" style={{ maxWidth: '400px' }}>
        <h1 className="text-center text-dark mb-4">Select Mode</h1>
        <Form>
          <FormGroup check className="mb-3">
            <Label check>
              <Input
                type="radio"
                name="mode"
                value="verbal"
                checked={mode === 'verbal'}
                onChange={() => setMode('verbal')}
              />{' '}
              Verbal Only
            </Label>
          </FormGroup>
          <FormGroup check className="mb-3">
            <Label check>
              <Input
                type="radio"
                name="mode"
                value="audio"
                checked={mode === 'audio'}
                onChange={() => setMode('audio')}
              />{' '}
              With Audio Speech
            </Label>
          </FormGroup>
          <Button onClick={handleNext} color="dark" block>
            Start Quiz
          </Button>
        </Form>
      </Container>
    </motion.div>
  );
}

export default ModeSelectionScreen;