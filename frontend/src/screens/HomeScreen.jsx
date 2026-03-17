import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import '../styles/HomeScreen.css';

const HomeScreen = () => {
  const navigate = useNavigate();

  const serviceCategories = [
    { id: 1, name: 'Residential Hauling', description: 'Furniture, appliances, and attic cleanouts', icon: '🏠', image: '/logo512.png' },
    { id: 2, name: 'Commercial Removal', description: 'Office furniture, retail debris, and warehouse clearing', icon: '🏢', image: '/logo512.png' },
    { id: 3, name: 'E-Waste Recycling', description: 'Safe disposal of monitors, CPUs, and electronics', icon: '💻', image: '/logo512.png' },
    { id: 4, name: 'Construction Debris', description: 'Drywall, wood, and renovation leftovers', icon: '🏗️', image: '/logo512.png' },
    { id: 5, name: 'Estate Cleanouts', description: 'Full property clearing and donation sorting', icon: '📜', image: '/logo512.png' },
    { id: 6, name: 'Appliance Disposal', description: 'Refrigerators, washers, and heavy white goods', icon: '🧊', image: '/logo512.png' },
  ];

  const features = [
    { title: 'Eco-Friendly Disposal', description: 'We prioritize donations and recycling over landfills' },
    { title: 'Transparent Load Pricing', description: 'Pay only for the space you use in the truck' },
    { title: 'Licensed & Insured', description: 'Professional haulers with full liability coverage' },
    { title: 'Same-Day Dispatch', description: 'Book by 10 AM for afternoon pickup' },
  ];

  return (
    <div className="home-page">
      <section className="hero-section text-white d-flex align-items-center" style={{ background: '#1a1a1a', minHeight: '80vh' }}>
        <Container>
          <Row className="align-items-center py-5">
            <Col lg={6} className="mb-4 mb-lg-0">
              <h1 className="hero-title display-3 fw-bold">Junk Removal, <span className="text-success">Swiftly Done.</span></h1>
              <p className="hero-subtitle lead mb-4">
                The fastest way to clear your space. From single items to full property cleanouts, our fleet is ready to haul.
              </p>
              <div className="d-flex gap-3">
                <Button variant="success" size="lg" onClick={() => navigate('/service-list')}>
                  Book a Pickup
                </Button>
                <Button variant="outline-light" size="lg" onClick={() => navigate('/apply-seller')}>
                  Start Hauling
                </Button>
              </div>
            </Col>
            <Col lg={6}>
              <div className="hero-image shadow-lg rounded-4 overflow-hidden">
                  <img src="/logo512.png" alt="JunkSwift Hauling" className="img-fluid" />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="categories-section py-5 bg-light">
        <Container>
          <Row className="mb-5 text-center">
            <Col md={8} className="mx-auto">
              <h2 className="fw-bold">Our Hauling Solutions</h2>
              <p className="text-muted">Professional removal services tailored to your specific volume needs.</p>
            </Col>
          </Row>
          <Row>
            {serviceCategories.map((category) => (
              <Col md={6} lg={4} key={category.id} className="mb-4">
                <Card className="category-card h-100 border-0 shadow-sm transition-up">
                  <Card.Img variant="top" src={category.image} style={{height: '200px', objectFit: 'cover'}} />
                  <Card.Body className="p-4">
                    <div className="fs-2 mb-2">{category.icon}</div>
                    <Card.Title className="fw-bold">{category.name}</Card.Title>
                    <Card.Text className="text-muted small">{category.description}</Card.Text>
                    <Button variant="link" className="text-success p-0 fw-bold text-decoration-none" onClick={() => navigate(`/service-list`)}>
                      View Rates →
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="features-section py-5">
        <Container>
          <Row className="mb-5 text-center">
            <Col md={8} className="mx-auto">
              <h2 className="fw-bold">Why JunkSwift?</h2>
              <p className="text-muted">We’re more than just a truck—we’re a logistics partner for your clutter.</p>
            </Col>
          </Row>
          <Row>
            {features.map((feature, index) => (
              <Col md={6} lg={3} key={index} className="mb-4 text-center">
                <div className="p-4 bg-white rounded shadow-sm h-100">
                  <div className="text-success fw-bold fs-4 mb-2">0{index + 1}</div>
                  <h5 className="fw-bold">{feature.title}</h5>
                  <p className="text-muted small mb-0">{feature.description}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="cta-section py-5 bg-success text-white">
        <Container className="text-center py-4">
          <h2 className="fw-bold mb-3">Ready to Reclaim Your Space?</h2>
          <p className="lead mb-4">Join thousands of customers who trust JunkSwift for stress-free removal.</p>
          <Button variant="dark" size="lg" className="px-5" onClick={() => navigate('/service-list')}>
            Get an Instant Quote
          </Button>
        </Container>
      </section>

      <section className="stats-section py-5 border-top">
        <Container>
          <Row className="text-center">
            <Col md={4} className="mb-4">
              <h3 className="fw-bold text-success">150+</h3>
              <p className="text-muted">Active Trucks</p>
            </Col>
            <Col md={4} className="mb-4">
              <h3 className="fw-bold text-success">25k Tons</h3>
              <p className="text-muted">Diverted from Landfills</p>
            </Col>
            <Col md={4} className="mb-4">
              <h3 className="fw-bold text-success">4.9/5</h3>
              <p className="text-muted">Customer Satisfaction</p>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default HomeScreen;