import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button, Card, Badge } from 'react-bootstrap';

const serviceDetails = {
  'E-Waste': {
    image: '/logo512.png',
    title: 'Electronic Waste Disposal',
    description: 'Safely recycle old laptops, broken phones, and scientific calculators. We ensure all hardware is dismantled responsibly to recover precious metals and keep toxins out of landfills.',
    tag: 'Eco-Friendly'
  },
  'Bulk-Furniture': {
    image: '/logo512.png',
    title: 'Bulk Furniture Removal',
    description: 'Got an old sofa or a broken wardrobe? Our haulers handle the heavy lifting. We prioritize donating usable items to local communities before recycling the rest.',
    tag: 'Heavy Lifting'
  },
  'Scrap-Metal': {
    image: '/logo512.png',
    title: 'Scrap Metal Collection',
    description: 'Turn your copper wiring, aluminum frames, and steel scraps into cleared space. We connect you with haulers who specialize in metal recovery and industrial waste.',
    tag: 'Recovery'
  },
  'General-Junk': {
    image: '/logo512.png',
    title: 'Residential Cleanout',
    description: 'The ultimate solution for garage and attic decluttering. Reliable, fast, and thorough collection of non-hazardous household waste.',
    tag: 'Popular'
  },
  'Appliance-Hauling': {
    image: '/logo512.png',
    title: 'Appliance Recycling',
    description: 'Specialized hauling for refrigerators, washing machines, and stoves. We ensure proper refrigerant disposal according to environmental standards.',
    tag: 'Certified'
  }
};

const ServiceDetail = () => {
  const { serviceName } = useParams();
  const navigate = useNavigate();
  const service = serviceDetails[serviceName];

  if (!service) {
    return (
      <Container className="py-5 text-center">
        <h2 className="display-6 fw-bold">Service Not Found</h2>
        <p className="text-muted">The requested hauling category is currently unavailable.</p>
        <Button variant="success" onClick={() => navigate('/')}>Return Home</Button>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Row className="align-items-center g-5">
        {/* Service Image */}
        <Col lg={6}>
          <Card className="border-0 shadow-lg overflow-hidden rounded-4">
            <Card.Img 
              variant="top" 
              src={service.image} 
              alt={service.title} 
              style={{ height: '400px', objectFit: 'cover' }}
            />
          </Card>
        </Col>

        {/* Service Content */}
        <Col lg={6}>
          <div className="ps-lg-4">
            <Badge bg="success" className="mb-3 px-3 py-2 text-uppercase letter-spacing-1">
              {service.tag}
            </Badge>
            <h1 className="display-5 fw-bold mb-3 text-dark">{service.title}</h1>
            <p className="lead text-muted mb-4 lh-base">
              {service.description}
            </p>

            <div className="d-grid gap-3 d-md-flex justify-content-md-start">
              <Button 
                variant="success" 
                size="lg" 
                className="px-5 py-3 fw-bold shadow-sm"
                onClick={() => navigate('/booking', { state: { service: service.title } })}
              >
                Schedule a Pickup
              </Button>
              <Button 
                variant="outline-dark" 
                size="lg" 
                className="px-4 py-3" 
                onClick={() => navigate(-1)}
              >
                Back to All Services
              </Button>
            </div>

            <div className="mt-5 p-3 bg-light rounded-3 border-start border-success border-4">
              <small className="text-muted d-block">JunkSwift Guarantee:</small>
              <span className="fw-bold">Verified Haulers & Eco-Conscious Disposal</span>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ServiceDetail;