import { useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { Container, Form, FormGroup, Label, Input, Button, Alert, Row, Col } from 'reactstrap';
import ReactStars from 'react-rating-stars-component';
import Layout from './Layout'
import backgroundImage from '../Assets/feedback-7759990.jpg'

function SurveyScreen() {
  const { state } = useLocation();

  console.log("data",state);

  const [feedback, setFeedback] = useState('');
  const [emailStatus, setEmailStatus] = useState(null);
  const [descriptions, setDescriptions] = useState({
    q1: '',
    q2: '',
    q3: '',
    q4: '',
  });
  const pdfContentRef = useRef(null);

  const generatePDF = async () => {
    const element = pdfContentRef.current;
    
    let pdfContent = `
      <div style="font-size: 12px;">
        <div style="font-size: 14px; font-weight: 700;">Gender Equality Quiz Results</div>
        <div><strong>Username:</strong> ${state?.username || 'N/A'}</div>
        <div><strong>Score:</strong> ${getScore()}/${state?.questions.length}</div>
        <div style="margin-top: 20px; font-weight: 700;">Quiz Questions and Answers</div>
    `;
  
    state?.questions.forEach((q, index) => {
      const userAnswer = state.answers[index];
      const correctAnswer = q.answer;
      let answerColor = 'black';
      if (userAnswer === correctAnswer) {
        answerColor = 'green';  // Correct answer
      } else if (userAnswer !== correctAnswer) {
        answerColor = 'red';  // Incorrect answer
      }
  
      pdfContent += `
        <div style="margin-bottom: 10px;">
          <div><strong>Q${index + 1}:</strong> ${q.question}</div>
          <ul style="list-style-type: none; padding-left: 0;">
            ${q.options.map((option, idx) => {
              const isCorrectOption = option === correctAnswer;
              const isUserAnswer = option === userAnswer;
              let color = 'black';
              if (isCorrectOption) color = 'green';
              if (isUserAnswer && !isCorrectOption) color = 'red';
  
              return `
                <li style="color: ${color}; font-size: 10px; margin-left: 20px;">
                  ${option} ${isUserAnswer && '(Your Answer)'}
                </li>
              `;
            }).join('')}
          </ul>
        </div>
      `;
    });
  
    // Add Survey Feedback (Ratings and Descriptions)
    pdfContent += `
      <div style="margin-top: 20px; font-weight: 700;">Survey Feedback</div>
    `;
  
    Object.keys(descriptions).forEach((key, index) => {
      const description = descriptions[key];
      const question = [
        "Do you think society is making progress in gender equality?",
        "How would you rate your understanding of gender equality?",
        "How often do you engage in discussions about gender equality?",
        "Would you recommend learning more about gender equality to others?"
      ][index];
  
      pdfContent += `
        <div style="margin-bottom: 10px;">
          <div><strong>Q${index + 1}:</strong> ${question}</div>
          <div><strong>Your Thoughts:</strong> ${description || 'No description provided'}</div>
        </div>
      `;
    });
  
    // Add the general feedback
    pdfContent += `
      <div style="margin-top: 20px;">
        <strong>General Feedback:</strong> ${feedback || 'No feedback provided'}
      </div>
    `;
    
    pdfContent += `</div>`; // End of content
    
    // Use html2canvas to capture the above HTML content
    const canvas = await html2canvas(element, {
      scale: 2,
      letterSpacing: 'normal',
      useCORS: true,
    });
  
    // Convert the canvas to image data
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
  
    // Add the image to the PDF
    if (pdfHeight > 397) {
      const pages = Math.ceil(pdfHeight / 297);
      for (let i = 0; i < pages; i++) {
        if (i > 0) pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, -(397 * i), pdfWidth, pdfHeight);
      }
    } else {
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    }
  
    return pdf;
  };
  
  
  
  
  
  const uploadToTmpFiles = async (pdf) => {
    const pdfBlob = pdf.output('blob');
    const formData = new FormData();
    formData.append('file', pdfBlob, 'gender_equality_quiz_results.pdf');

    const response = await fetch('https://tmpfiles.org/api/v1/upload', {
      method: 'POST',
      body: formData,
    });

    const result = await response.json();
    if (result?.data?.url) {
      return result.data.url;
    } else {
      throw new Error('Failed to upload file');
    }
  };

  const handleDownload = async (event) => {
    event.preventDefault(); // Prevents form submission
    const pdf = await generatePDF();
    pdf.save('gender_equality_quiz_results.pdf');
  };
  

  const handleEmail = async () => {
    try {
      const pdf = await generatePDF();
      const pdfUrl = await uploadToTmpFiles(pdf);

      const templateParams = {
        username: state?.username,
        feedback: feedback || 'No feedback provided',
        to_email: 'vermanish0296@gmail.com',
        pdf_url: pdfUrl,
      };

      const response = await emailjs.send(
        'service_sa6u7xq',
        'template_u5g7s8g',
        templateParams,
        'DVgXaCqgDDAYg1VOb'
      );

      console.log('Email sent successfully:', response);
      setEmailStatus('success');
    } catch (error) {
      console.error('Failed to send email:', error);
      setEmailStatus('error');
    }
  };

  const getScore = () => {
    return state?.questions.reduce((score, q, index) => {
      const correct = q.answer;
      const given = state.answers[index];
      return score + (correct === given ? 1 : 0);
    }, 0);
  };

  const handleDescriptionChange = (questionId, value) => {
    setDescriptions((prevDescriptions) => ({
      ...prevDescriptions,
      [questionId]: value,
    }));
  };

  return (
    <Layout backgroundImage={backgroundImage}>
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="d-flex align-items-center justify-content-center min-vh-80"
      
    >
      <Container className="bg-white p-3 rounded shadow" style={{ maxWidth: '800px' }}>
        <h3 className="text-left text-decoration-underline text-primary mb-1">Survey</h3>

        {/* Hidden div for PDF content */}
        <div ref={pdfContentRef} style={{ position: 'absolute', top: '-9999px', width: '500px', padding: '20px', fontSize: '12px' }}>
  <div style={{ fontSize: "14px", fontWeight: "700" }}>Gender Equality Quiz Results</div>
  <div style={{ fontSize: '10px' }}><strong>Username:</strong> {state?.username}</div>
  <div style={{ fontSize: '10px' }}><strong>Score:</strong> {getScore()}/{state?.questions.length}</div>
  
  <div style={{ fontSize: "12px", fontWeight: "700", marginTop: "10px" }}>Quiz Questions and Answers</div>
  {state?.questions.map((q, index) => {
    const userAnswer = state.answers[index];
    const correctAnswer = q.answer;
    return (
      <div key={index} style={{ marginBottom: '10px' }}>
        <div style={{ margin: '0px', padding: '0px', fontSize: "10px" }}>
          <strong>Q{index + 1}:</strong> {q.question}
        </div>
        <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
          {q.options.map((option, idx) => {
            const isCorrectOption = option === correctAnswer;
            const isUserAnswer = option === userAnswer;
            let color = 'black';
            if (isCorrectOption) color = 'green';
            if (isUserAnswer && !isCorrectOption) color = 'red';

            return (
              <li key={idx} style={{ color, fontSize: '8px', marginLeft: '20px' }}>
                {option} {isUserAnswer && '(Your Answer)'}
              </li>
            );
          })}
        </ul>
      </div>
    );
  })}
  
  <div style={{ fontSize: "12px", fontWeight: "700", marginTop: "20px" }}>Survey Feedback</div>
  {[
    { question: "Do you think society is making progress in gender equality?", id: "q2" },
    { question: "How would you rate your understanding of gender equality?", id: "q3" },
    { question: "How often do you engage in discussions about gender equality?", id: "q4" },
    { question: "Would you recommend learning more about gender equality to others?", id: "q5" },
  ].map((q, index) => (
    <div key={q.id} style={{ marginBottom: '10px' }}>
      <div style={{ fontSize: "8px", margin: "5px 0" }}>
        <strong>{`Q${index + 1}:`} </strong> {q.question}
      </div>
      <div style={{ fontSize: "6px" }}>
        <strong>Your Thoughts: </strong> {descriptions[q.id] || 'No description provided'}
      </div>
    </div>
  ))}
  
  <p style={{ fontSize: "10px", marginTop: '10px' }}><strong>General Feedback:</strong> {feedback || 'No feedback provided'}</p>
</div>


        {/* Visible Survey Form */}
        <Form>
          <FormGroup>
            <Label for="feedback" className="fw-bold" style={{ fontSize: '12px' }}>Your Feedback</Label>
            <Input
              type="textarea"
              id="feedback"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Share your thoughts..."
              rows="4"
              style={{ fontSize: '10px', marginBottom:'0px' }}
            />
          </FormGroup>

          {/* Survey Questions with Star Rating and Input Field for Description */}
          <Row>
            {[
              { question: "Do you think society is making progress in gender equality?", id: "q1" },
              { question: "How would you rate your understanding of gender equality?", id: "q2" },
              { question: "How often do you engage in discussions about gender equality?", id: "q3" },
              { question: "Would you recommend learning more about gender equality to others?", id: "q4" },
            ].map((q, index) => (
              <Col md={6} key={q.id}>
                <FormGroup>
                  <Label className="fw-bold" style={{ fontSize: '12px' }}>{q.question}</Label>
                  <Input
                    type="textarea"
                    value={descriptions[q.id]}
                    onChange={(e) => handleDescriptionChange(q.id, e.target.value)}
                    placeholder="Your thoughts on this question..."
                    rows="3"
                    style={{ fontSize: '10px' }}
                  />
                </FormGroup>
              </Col>
            ))}
          </Row>

          {emailStatus === 'success' && (
            <Alert color="success">Email sent successfully!</Alert>
          )}
          {emailStatus === 'error' && (
            <Alert color="danger">Failed to send email. Please try again or download the PDF.</Alert>
          )}
          <div style={{ display: 'flex', justifyContent: 'right', marginTop: '20px' }}>
          <button style={{ width: '20%', marginRight: '10px', backgroundColor:"red", border:"none", borderRadius:"10px", color:"white"  }}   type="button"  // Prevents form submission
onClick={handleDownload}>
                <i className="fas fa-download" style={{ marginRight: '5px' }}></i>
                Download PDF
              </button>
              <button   type="button"  // Prevents form submission
style={{ width: '20%',  backgroundColor:"blue", border:"none", borderRadius:"10px", color:"white" }} onClick={handleEmail}>
                <i className="fas fa-envelope" style={{ marginRight: '5px' }}></i>
                Send to Email
              </button>
          </div>
        </Form>
      </Container>
    </motion.div>
    </Layout>
  );
}

export default SurveyScreen;
