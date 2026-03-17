import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const PaymentSuccess = () => {
  const navigate = useNavigate();

  const handleGoToSubscriptions = () => {
    navigate('/subscriptions');
  };

  return (
    <Container className="my-5 text-center">
      <h1 className="mb-3">Payment Successful</h1>
      <p className="text-muted mb-4">
        Your payment was completed. If this was for a subscription plan,
        your premium access should now be active.
      </p>
      <Button variant="primary" onClick={handleGoToSubscriptions}>
        Go to Premium Features
      </Button>
    </Container>
  );
};

export default PaymentSuccess;