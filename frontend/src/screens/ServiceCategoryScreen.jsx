import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { listAllServices } from '../actions/serviceActions';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import '../styles/ServiceCategoryScreen.css';

const ServiceCategoryScreen = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { services } = useSelector((state) => state.service.list || { services: [] });
  const [filteredServices, setFilteredServices] = useState([]);

  const categoryInfo = {
    residential: {
      title: 'Residential Hauling',
      description: 'Clear out your home, garage, or attic',
      icon: '🏠',
      details:
        'From old mattresses to full garage cleanouts, our residential teams handle the heavy lifting. We sort through your items to ensure anything salvageable is donated to local charities.',
    },
    commercial: {
      title: 'Commercial Removal',
      description: 'Office, retail, and warehouse solutions',
      icon: '🏢',
      details:
        'Fast and efficient removal of office furniture, electronics, and commercial debris. We work around your business hours to minimize disruption to your operations.',
    },
    ewaste: {
      title: 'E-Waste Recycling',
      description: 'Certified electronics disposal',
      icon: '💻',
      details:
        'Proper disposal of monitors, CPUs, printers, and cables. We ensure all electronic waste is recycled according to environmental regulations to keep toxins out of landfills.',
    },
    construction: {
      title: 'Construction Debris',
      description: 'Post-renovation cleanup',
      icon: '🏗️',
      details:
        'We haul away drywall, wood scraps, tiling, and general renovation waste. Perfect for contractors or DIY homeowners looking to clear a job site quickly.',
    },
  };

  useEffect(() => {
    dispatch(listAllServices());
  }, [dispatch]);

  useEffect(() => {
    if (services && category) {
      // Logic to filter services based on the category slug
      const filtered = services.filter(s => 
        s.service_name.toLowerCase().includes(category.toLowerCase()) || 
        category === 'all'
      );
      setFilteredServices(filtered.length > 0 ? filtered : services);
    }
  }, [services, category]);

  // Fallback to residential if category doesn't match
  const info = categoryInfo[category?.toLowerCase()] || categoryInfo.residential;

  return (
    <div className="service-category-page">
      {/* Hero Section */}
      <section className="category-hero bg-dark text-white py-5">
        <Container>
          <Row className="align-items-center text-center">
            <Col lg={8} className="mx-auto">
              <div className="display-1 mb-3">{info.icon}</div>
              <h1 className="fw-bold display-4">{info.title}</h1>
              <p className="lead opacity-75">{info.description}</p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* About Category */}
      <section className="category-details py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="mb-4 mb-lg-0">
              <div className="details-image bg-light rounded-4 d-flex align-items-center justify-content-center shadow-sm" style={{ height: '350px' }}>
                <div style={{ fontSize: '8rem' }}>{info.icon}</div>
              </div>
            </Col>
            <Col lg={6}>
              <h2 className="fw-bold mb-4">Swift Removal Guaranteed</h2>
              <p className="fs-5 text-secondary mb-4">{info.details}</p>
              <ul className="list-unstyled">
                <li className="mb-2">✅ <strong>Eco-Priority:</strong> We donate before we dump.</li>
                <li className="mb-2">✅ <strong>No-Surprise Pricing:</strong> Quotes based on load volume.</li>
                <li className="mb-2">✅ <strong>Professional Fleet:</strong> Fully insured and background-checked.</li>
                <li className="mb-2">✅ <strong>Fast Dispatch:</strong> Same-day or next-day availability.</li>
              </ul>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Available Haulers */}
      <section className="professionals-section py-5 bg-light">
        <Container>
          <Row className="mb-5">
            <Col md={8}>
              <h2 className="fw-bold">Available {info.title} Units</h2>
              <p className="text-muted">Direct booking with top-rated local haulers.</p>
            </Col>
          </Row>
          <Row>
            {filteredServices.length > 0 ? (
              filteredServices.map((service) => (
                <Col md={6} lg={4} key={service.id} className="mb-4">
                  <Card className="h-100 border-0 shadow-sm hover-shadow">
                    <Card.Body className="p-4 d-flex flex-column">
                      <div className="d-flex justify-content-between">
                        <Badge bg="success" className="mb-2">Available Now</Badge>
                        <span className="text-warning fw-bold">★ {service.rating}</span>
                      </div>
                      <Card.Title className="fw-bold mt-2">{service.service_name}</Card.Title>
                      <Card.Subtitle className="mb-3 text-muted small">
                        Hauler: {service.seller?.first_name || 'Fleet Member'}
                      </Card.Subtitle>
                      <Card.Text className="text-muted flex-grow-1">
                        {service.description.substring(0, 100)}...
                      </Card.Text>
                      <div className="pt-3 border-top mt-3 d-flex justify-content-between align-items-center">
                        <div>
                          <small className="d-block text-muted">Base Rate</small>
                          <h4 className="fw-bold text-success mb-0">${service.price}</h4>
                        </div>
                        <Button 
                          variant="dark" 
                          onClick={() => navigate(`/service/${service.id}`)}
                        >
                          Book Haul
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))
            ) : (
              <Col className="text-center py-5">
                <p className="lead">Searching for active trucks in this area...</p>
              </Col>
            )}
          </Row>
        </Container>
      </section>

      {/* Process Section */}
      <section className="process-section py-5 border-top">
        <Container>
          <h2 className="text-center fw-bold mb-5">The JunkSwift Way</h2>
          <Row>
            {[
              { num: '1', title: 'Snap & Send', desc: 'Choose a load size or describe your items.' },
              { num: '2', title: 'Instant Quote', desc: 'See transparent pricing from local haulers.' },
              { num: '3', title: 'Swift Pickup', desc: 'Our team hauls it away, often same-day.' },
              { num: '4', title: 'Eco-Sort', desc: 'We recycle and donate your items responsibly.' },
            ].map((step, index) => (
              <Col md={6} lg={3} key={index} className="mb-4 text-center">
                <div className="p-3">
                  <div className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '50px', height: '50px', fontWeight: 'bold' }}>
                    {step.num}
                  </div>
                  <h5>{step.title}</h5>
                  <p className="small text-muted">{step.desc}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default ServiceCategoryScreen;