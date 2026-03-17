import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Badge, Spinner } from 'react-bootstrap';
import { fetchPricingTiers, registerUserSubscription } from '../actions/subscriptionActions';
import '../styles/SubscriptionScreen.css';

const SubscriptionScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { tiers, loading } = useSelector((state) => state.subscription.tiers || { tiers: [], loading: false });
  const { userInfo } = useSelector((state) => state.userLogin || {});
  const isAuthenticated = !!userInfo;

  useEffect(() => {
    dispatch(fetchPricingTiers());
  }, [dispatch]);

  const handleSubscribe = async (tier) => {
    if (!isAuthenticated) {
      navigate('/signin');
      return;
    }

    try {
      // Step 1: Create PayPal subscription using standard fetch
      const response = await fetch('/api/subscriptions/paypal/create-subscription/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${userInfo.token}` // Assuming you store token in userInfo
        },
        body: JSON.stringify({ tier_id: tier.id }),
      });

      const paypalData = await response.json();

      if (!response.ok) throw new Error(paypalData.detail || 'Subscription failed');

      const paypalSubscriptionId = paypalData.paypal_subscription_id;

      // Step 2: Record/activate subscription in our backend Redux state
      await dispatch(
        registerUserSubscription({
          tier_id: tier.id,
          paypal_subscription_id: paypalSubscriptionId,
        })
      );

      // Step 3: Redirect user to PayPal for approval
      if (paypalData.approval_url) {
        window.location.href = paypalData.approval_url;
      } else {
        alert(`Plan selected: ${tier.name}. Waiting for gateway...`);
      }
    } catch (error) {
      alert(error.message || 'Failed to connect to payment gateway.');
    }
  };

  if (loading) {
    return (
      <Container className="text-center mt-5 py-5">
        <Spinner animation="grow" variant="success" />
        <p className="mt-3 text-muted">Loading fleet plans...</p>
      </Container>
    );
  }

  return (
    <Container className="subscription-container my-5">
      <div className="text-center mb-5">
        <Badge bg="success" className="mb-2 px-3 py-2">Hauler Program</Badge>
        <h1 className="fw-bold">Fleet Access Plans</h1>
        <p className="text-muted lead">
          Choose a plan to start receiving hauling leads and grow your business.
        </p>
      </div>

      <Row className="justify-content-center">
        {tiers && tiers.length > 0 ? (
          tiers.map((tier) => (
            <Col lg={4} md={6} key={tier.id} className="mb-4">
              <Card className="h-100 shadow-sm border-0 text-center transition-up">
                <Card.Body className="d-flex flex-column p-4">
                  <h3 className="fw-bold mb-3">{tier.name}</h3>

                  <div className="py-4 my-3 bg-light rounded-3">
                    <h2 className="display-4 fw-bold text-dark mb-0">${tier.price}</h2>
                    <p className="text-muted mb-0">per month</p>
                  </div>

                  <ul className="list-unstyled mb-5 text-start flex-grow-1">
                    <li className="mb-3">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <strong>{tier.max_usage}</strong> Job Leads/Month
                    </li>
                    <li className="mb-3 text-muted">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      Priority Dispatching
                    </li>
                    <li className="mb-3 text-muted">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      In-App Route Planning
                    </li>
                  </ul>

                  <Button
                    variant={tier.name.toLowerCase().includes('pro') ? 'success' : 'dark'}
                    size="lg"
                    onClick={() => handleSubscribe(tier)}
                    className="w-100 fw-bold py-3"
                  >
                    {isAuthenticated ? 'Select Plan' : 'Sign In to Join Fleet'}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <Col className="text-center py-5">
            <p className="lead text-muted">New fleet plans are coming soon.</p>
          </Col>
        )}
      </Row>
    </Container>
  );
};

export default SubscriptionScreen;