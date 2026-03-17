import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Modal, Button, Spinner, Alert } from 'react-bootstrap';

const PayPalPaymentModal = ({ show, service, onClose, onSuccess }) => {
  const [paypalReady, setPaypalReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [buttonsRendered, setButtonsRendered] = useState(false);
  const scriptRef = useRef(null);

  const token = localStorage.getItem('token');

  useEffect(() => {
    
    if (!window.paypal && !scriptRef.current) {
      const script = document.createElement('script');
      script.src = `https://www.paypal.com/sdk/js?client-id=${process.env.REACT_APP_PAYPAL_CLIENT_ID}&currency=USD&intent=capture`;
      script.async = true;
      script.onload = () => {
        setPaypalReady(true);
      };
      script.onerror = () => {
        setError('Failed to load PayPal. Please check your connection.');
      };
      document.head.appendChild(script);
      scriptRef.current = script;
    } else if (window.paypal) {
      setPaypalReady(true);
    }
  }, []);

  const renderPayPalButtons = useCallback(() => {
    if (!window.paypal || !show || !service) return;

    // Clear existing container to prevent duplicate buttons on re-renders
    const container = document.getElementById('paypal-button-container');
    if (container) container.innerHTML = '';

    window.paypal.Buttons({
      style: {
        layout: 'vertical',
        color: 'gold',
        shape: 'pill',
        label: 'pay',
      },
      createOrder: async () => {
        try {
          const response = await fetch('/api/orders/paypal/create-order/', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ service_id: service.id }),
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.detail || 'Order creation failed');
          return data.id; // Return PayPal Order ID
        } catch (err) {
          setError(`Order Error: ${err.message}`);
          throw err;
        }
      },
      onApprove: async (data) => {
        setLoading(true);
        try {
          const response = await fetch('/api/orders/paypal/capture-order/', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ 
              order_id: data.orderID,
              service_id: service.id 
            }),
          });
          const captureData = await response.json();
          if (!response.ok) throw new Error(captureData.detail || 'Capture failed');
          
          onSuccess(captureData);
          onClose();
        } catch (err) {
          setError(`Capture Error: ${err.message}`);
        } finally {
          setLoading(false);
        }
      },
      onError: (err) => {
        console.error('PayPal SDK Error:', err);
        setError('A technical error occurred with the payment gateway.');
      }
    }).render('#paypal-button-container').then(() => {
      setButtonsRendered(true);
    });
  }, [service, show, token, onClose, onSuccess]);

  useEffect(() => {
    if (paypalReady && show && service) {
      renderPayPalButtons();
    }
  }, [paypalReady, show, service, renderPayPalButtons]);

  return (
    <Modal show={show} onHide={onClose} centered backdrop="static">
      <Modal.Header closeButton={!loading}>
        <Modal.Title className="fw-bold">Secure Checkout</Modal.Title>
      </Modal.Header>
      <Modal.Body className="p-4">
        {error && <Alert variant="danger" onClose={() => setError(null)} dismissible>{error}</Alert>}
        
        {service && (
          <div className="payment-summary mb-4 p-3 bg-light rounded-3">
            <h6 className="text-uppercase text-muted small fw-bold">Service Selected</h6>
            <h5 className="mb-1">{service.service_name}</h5>
            <div className="d-flex justify-content-between align-items-center mt-3 pt-2 border-top">
              <span className="fw-bold">Total Collection Fee:</span>
              <span className="h4 mb-0 text-success fw-bold">${parseFloat(service.price).toFixed(2)}</span>
            </div>
          </div>
        )}

        {loading ? (
          <div className="text-center py-4">
            <Spinner animation="grow" variant="success" />
            <p className="mt-3 fw-bold">Verifying Transaction...</p>
            <small className="text-muted">Please do not close this window.</small>
          </div>
        ) : (
          <div id="paypal-button-container" style={{ minHeight: '150px' }}>
            {!buttonsRendered && (
              <div className="text-center py-4">
                <Spinner animation="border" size="sm" variant="secondary" />
                <p className="small text-muted mt-2">Connecting to PayPal...</p>
              </div>
            )}
          </div>
        )}
      </Modal.Body>
      <Modal.Footer className="border-0">
        <Button variant="link" className="text-muted" onClick={onClose} disabled={loading}>
          Cancel and return
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default PayPalPaymentModal;