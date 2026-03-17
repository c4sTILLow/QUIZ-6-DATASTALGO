import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section bg-dark text-light">
      <Container>
        <Row className="py-5">
          {/* Brand & About */}
          <Col md={4} className="mb-4 mb-md-0">
            <h5 className="footer-title text-success fw-bold">JunkSwift</h5>
            <p className="footer-text text-secondary">
              Professional junk removal with a focus on sustainability. 
              We bridge the gap between waste and recovery by connecting 
              verified haulers with eco-conscious clients.
            </p>
            <div className="social-icons d-flex gap-3">
              <span title="Facebook" style={{ cursor: 'pointer' }}>fb</span>
              <span title="Twitter" style={{ cursor: 'pointer' }}>𝕏</span>
              <span title="Instagram" style={{ cursor: 'pointer' }}>ig</span>
            </div>
          </Col>

          {/* Waste Categories - No Links */}
          <Col md={2} className="mb-4 mb-md-0">
            <h6 className="footer-title text-white">Categories</h6>
            <ul className="list-unstyled text-secondary small">
              <li className="mb-2">E-Waste</li>
              <li className="mb-2">Bulk Furniture</li>
              <li className="mb-2">Scrap Metal</li>
              <li className="mb-2">Construction</li>
              <li className="mb-2">Appliances</li>
            </ul>
          </Col>

          {/* Logistics - No Links */}
          <Col md={3} className="mb-4 mb-md-0">
            <h6 className="footer-title text-white">Haulers</h6>
            <ul className="list-unstyled text-secondary small">
              <li className="mb-2">Become a Hauler</li>
              <li className="mb-2">Fleet Licenses</li>
              <li className="mb-2">Merchant Verification</li>
              <li className="mb-2">Success Stories</li>
              <li className="mb-2">Safety Standards</li>
            </ul>
          </Col>

          {/* Compliance - No Links */}
          <Col md={3}>
            <h6 className="footer-title text-white">Compliance</h6>
            <ul className="list-unstyled text-secondary small">
              <li className="mb-2">Privacy Policy</li>
              <li className="mb-2">Terms of Service</li>
              <li className="mb-2">Disposal Ethics</li>
              <li className="mb-2">Contact Support</li>
            </ul>
          </Col>
        </Row>

        {/* Bottom */}
        <Row className="footer-bottom border-top border-secondary pt-4 pb-3">
          <Col md={6} className="text-center text-md-start">
            <p className="footer-text small text-secondary mb-0">
              &copy; {currentYear} JunkSwift. Built for a cleaner future.
            </p>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <p className="footer-text small text-secondary mb-0">
              Recovering resources, one pickup at a time.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;