import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { submitApplication } from '../actions/applicationActions';
import { Container, Card, Button, Alert } from 'react-bootstrap';
import '../styles/ApplySeller.css';

const ApplySeller = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.application.submit || {});
  const [submitted, setSubmitted] = useState(false);

  const handleApply = async () => {
    try {
      await dispatch(submitApplication());
      setSubmitted(true);
      setTimeout(() => navigate('/'), 2000);
    } catch (err) {
      console.error('Failed to apply', err);
    }
  };

  return (
    <Container className="apply-seller-container">
      <Card className="apply-card">
        <Card.Body>
          <h2 className="text-center mb-4">Become a Seller</h2>

          {error && (
            <Alert variant="danger">
              {typeof error === 'string' ? error : 'Failed to submit application'}
            </Alert>
          )}

          {submitted ? (
            <Alert variant="success">
              Your application has been submitted! The admin will review it shortly.
            </Alert>
          ) : (
            <>
              <div className="mb-4">
                <h5>Requirements to become a seller:</h5>
                <ul>
                  <li>Valid email address</li>
                  <li>Active phone number</li>
                  <li>Complete profile information</li>
                  <li>PayPal merchant account</li>
                </ul>
              </div>

              <div className="mb-4">
                <p>
                  As a seller, you can list your services and start earning. Our platform
                  will facilitate customer orders and you'll receive payments directly to your
                  PayPal merchant account.
                </p>
              </div>

              <Button
                variant="success"
                size="lg"
                onClick={handleApply}
                disabled={loading}
                className="w-100"
              >
                {loading ? 'Submitting...' : 'Apply to Become a Seller'}
              </Button>
            </>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ApplySeller;