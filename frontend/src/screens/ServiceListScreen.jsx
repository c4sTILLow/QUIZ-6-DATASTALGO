import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { listAllServices } from '../actions/serviceActions';
import { Container, Row, Col, Card, Button, Badge, Form, InputGroup, Spinner } from 'react-bootstrap';
import '../styles/ServiceListScreen.css';

const ServiceListScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { services, loading } = useSelector((state) => state.service.list || { services: [], loading: false });
  const [filteredServices, setFilteredServices] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    dispatch(listAllServices());
  }, [dispatch]);

  useEffect(() => {
    if (services) {
      let filtered = services;

      if (searchQuery.trim()) {
        filtered = filtered.filter(
          (service) =>
            service.service_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            service.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      if (selectedCategory !== 'all') {
        filtered = filtered.filter((service) => 
          service.service_name.toLowerCase().includes(selectedCategory.toLowerCase())
        );
      }

      setFilteredServices(filtered);
    }
  }, [services, searchQuery, selectedCategory]);

  const categories = [
    { value: 'all', label: 'All Fleet Services' },
    { value: 'residential', label: 'Residential Hauling' },
    { value: 'commercial', label: 'Commercial / Office' },
    { value: 'ewaste', label: 'Electronics / E-Waste' },
    { value: 'construction', label: 'Construction Debris' },
    { value: 'appliance', label: 'Appliance Pickup' },
  ];

  if (loading) {
    return (
      <Container className="my-5 text-center py-5">
        <Spinner animation="border" variant="success" />
        <p className="mt-3 text-muted">Scanning for available trucks...</p>
      </Container>
    );
  }

  return (
    <div className="service-list-page bg-light min-vh-100">
      <Container className="py-5">
        {/* Page Header */}
        <Row className="mb-5">
          <Col md={8}>
            <h1 className="fw-bold display-5">Available Haulers</h1>
            <p className="lead text-muted">
              Find verified JunkSwift partners ready to clear your space today.
            </p>
          </Col>
        </Row>

        {/* Search and Filter */}
        <Row className="mb-5 g-3">
          <Col lg={8}>
            <InputGroup className="shadow-sm">
              <Form.Control
                placeholder="Search by item type (e.g., 'sofa', 'fridge', 'office')..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="py-2 px-3"
              />
              <Button variant="success" className="px-4">
                Search Fleet
              </Button>
            </InputGroup>
          </Col>
          <Col lg={4}>
            <Form.Select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="py-2 shadow-sm"
            >
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </Form.Select>
          </Col>
        </Row>

        {/* Services Grid */}
        <Row>
          {filteredServices && filteredServices.length > 0 ? (
            filteredServices.map((service) => (
              <Col md={6} lg={4} key={service.id} className="mb-4">
                <Card className="h-100 border-0 shadow-sm transition-up">
                  {service.sample_image && (
                    <Card.Img
                      variant="top"
                      src={service.sample_image}
                      alt={service.service_name}
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                  )}
                  <Card.Body className="p-4 d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <Badge bg="success" className="p-2">Verified Hauler</Badge>
                      <span className="fw-bold text-warning">★ {service.rating || '5.0'}</span>
                    </div>
                    <Card.Title className="fw-bold fs-4 mb-1">
                      {service.service_name}
                    </Card.Title>
                    <Card.Subtitle className="text-muted mb-3 small">
                      Operated by: {service.seller?.first_name || 'JunkSwift Unit'}
                    </Card.Subtitle>
                    <Card.Text className="text-muted flex-grow-1">
                      {service.description.substring(0, 90)}...
                    </Card.Text>
                    
                    <div className="mt-auto pt-3 border-top">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div>
                          <small className="text-muted d-block">Est. Base Rate</small>
                          <span className="fs-4 fw-bold text-dark">${service.price}</span>
                        </div>
                        <div className="text-end">
                          <small className="text-muted d-block">Max Capacity</small>
                          <span className="fw-bold text-primary">{service.duration_of_service}</span>
                        </div>
                      </div>
                      <Button
                        variant="dark"
                        onClick={() => navigate(`/service/${service.id}`)}
                        className="w-100 py-2 fw-bold"
                      >
                        Request Pickup
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <Col className="text-center mt-5">
              <div className="py-5 bg-white rounded shadow-sm">
                <p className="lead">No trucks found matching your criteria.</p>
                <p className="text-muted">Try a different keyword or browse all categories.</p>
                <Button variant="outline-success" onClick={() => {setSearchQuery(''); setSelectedCategory('all');}}>
                  Reset Filters
                </Button>
              </div>
            </Col>
          )}
        </Row>
      </Container>
    </div>
  );
};

export default ServiceListScreen;