import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchServiceItemDetails } from '../actions/serviceActions';
import { Container, Row, Col, Button, Badge, Alert, ListGroup } from 'react-bootstrap';
import PayPalPaymentModal from '../components/PayPalPaymentModal';
import '../styles/DetailScreen.css';

const DetailScreen = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { service: selectedService, loading } = useSelector((state) => state.service.detail || {});
  const isAuthenticated = !!localStorage.getItem('access_token');
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  useEffect(() => {
    dispatch(fetchServiceItemDetails(id));
  }, [dispatch, id]);

  const handlePaymentClick = () => {
    if (!isAuthenticated) {
      navigate('/signin');
      return;
    }
    setShowPayment(true);
  };

  const handlePaymentSuccess = (order) => {
    setPaymentSuccess(true);
    setTimeout(() => {
      navigate('/orders');
    }, 2000);
  };

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <div className="spinner-border text-success" role="status"></div>
        <p className="mt-2">Retrieving Hauling Details...</p>
      </Container>
    );
  }

  if (!selectedService) {
    return <div className="text-center mt-5">Service details unavailable.</div>;
  }

  return (
    <Container className="my-5">
      <Button
        variant="link"
        onClick={() => navigate(-1)}
        className="mb-4 text-decoration-none text-dark fw-bold"
      >
        ← Back to Services
      </Button>

      {paymentSuccess && (
        <Alert variant="success" className="shadow-sm">
          <strong>Pickup Scheduled!</strong> Your payment was processed and the hauler has been notified.
        </Alert>
      )}

      <PayPalPaymentModal
        show={showPayment}
        service={selectedService}
        onClose={() => setShowPayment(false)}
        onSuccess={handlePaymentSuccess}
      />

      <Row className="g-5">
        <Col lg={7}>
          <div className="position-relative">
            <img
              src={selectedService.sample_image}
              alt={selectedService.service_name}
              className="img-fluid rounded-4 shadow"
              style={{ width: '100%', maxHeight: '500px', objectFit: 'cover' }}
            />
            <Badge bg="dark" className="position-absolute top-0 end-0 m-3 p-2 px-3 fs-6">
              Verified Hauler
            </Badge>
          </div>
          
          <div className="mt-4">
            <h3 className="fw-bold">Service Description</h3>
            <p className="text-secondary leading-relaxed" style={{ fontSize: '1.1rem' }}>
              {selectedService.description}
            </p>
          </div>
        </Col>

        <Col lg={5}>
          <div className="bg-light p-4 rounded-4 shadow-sm border">
            <h1 className="h2 fw-bold mb-1">{selectedService.service_name}</h1>
            <p className="text-muted mb-4">
              Managed by: <span className="text-dark fw-semibold">{selectedService.seller.first_name} {selectedService.seller.last_name}</span>
            </p>

            <ListGroup variant="flush" className="bg-transparent mb-4">
              <ListGroup.Item className="bg-transparent d-flex justify-content-between align-items-center px-0">
                <span className="text-muted">Load Capacity / Unit</span>
                <span className="fw-bold">{selectedService.duration_of_service || 'Standard Load'}</span>
              </ListGroup.Item>
              <ListGroup.Item className="bg-transparent d-flex justify-content-between align-items-center px-0">
                <span className="text-muted">Base Hauling Rate</span>
                <span className="h3 text-success mb-0 fw-bold">${selectedService.price}</span>
              </ListGroup.Item>
              <ListGroup.Item className="bg-transparent d-flex justify-content-between align-items-center px-0">
                <span className="text-muted">Reliability Rating</span>
                <Badge bg="warning" text="dark" className="fs-6">
                  ★ {selectedService.rating} / 5.0
                </Badge>
              </ListGroup.Item>
            </ListGroup>

            <div className="p-3 bg-white rounded-3 border mb-4">
              <small className="text-muted d-block mb-1">Environmental Impact:</small>
              <span className="text-success fw-bold">♻️ This hauler prioritizes recycling & donations.</span>
            </div>

            <Button
              variant="success"
              size="lg"
              onClick={handlePaymentClick}
              className="w-100 py-3 fw-bold shadow-sm"
            >
              {isAuthenticated ? 'Schedule Pickup Now' : 'Sign In to Book'}
            </Button>
            
            <p className="text-center mt-3 small text-muted">
              Secure payment via PayPal. No hidden disposal fees.
            </p>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default DetailScreen;