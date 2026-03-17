import React, { useState, useEffect } from 'react';
import { Container, Table, Button, Modal, Form, Alert, Badge, Row, Col } from 'react-bootstrap';
import '../styles/SellerDashboard.css';

const SellerDashboard = () => {
  const [services, setServices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    service_name: '',
    description: '',
    price: '',
    duration_of_service: '',
  });

  // Base URL for your API - Change this to your actual backend URL
  const API_BASE_URL = 'http://localhost:8000/api'; 

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/services/manage/`);
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      setServices(data);
    } catch (error) {
      console.error('Failed to fetch services:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (service = null) => {
    if (service) {
      setFormData({
        service_name: service.service_name,
        description: service.description,
        price: service.price,
        duration_of_service: service.duration_of_service,
      });
      setEditingId(service.id);
    } else {
      setFormData({
        service_name: '',
        description: '',
        price: '',
        duration_of_service: '',
      });
      setEditingId(null);
    }
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const method = editingId ? 'PUT' : 'POST';
      const endpoint = editingId
        ? `${API_BASE_URL}/services/manage/${editingId}/`
        : `${API_BASE_URL}/services/manage/`;

      const response = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          // Add Authorization header here if needed, e.g.:
          // 'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Save failed');

      setShowModal(false);
      fetchServices();
    } catch (error) {
      console.error('Failed to save hauling service:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Remove this hauling service from your active fleet?')) {
      try {
        const response = await fetch(`${API_BASE_URL}/services/manage/${id}/`, {
          method: 'DELETE',
        });
        if (!response.ok) throw new Error('Delete failed');
        fetchServices();
      } catch (error) {
        console.error('Failed to delete service:', error);
      }
    }
  };

  return (
    <Container className="seller-dashboard-container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="fw-bold">Hauler Fleet Management</h1>
          <p className="text-muted">Manage your active truck loads and disposal rates.</p>
        </div>
        <Button variant="success" size="lg" onClick={() => handleOpenModal()}>
          + Add Hauling Option
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-success" role="status"></div>
          <p className="mt-2">Syncing with JunkSwift Dispatch...</p>
        </div>
      ) : services && services.length > 0 ? (
        <Table hover responsive className="shadow-sm border">
          <thead className="table-dark">
            <tr>
              <th>Hauling Service</th>
              <th>Description</th>
              <th>Base Rate</th>
              <th>Load Volume</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service) => (
              <tr key={service.id} className="align-middle">
                <td className="fw-bold">{service.service_name}</td>
                <td>{service.description.substring(0, 50)}...</td>
                <td>
                  <Badge bg="light" text="dark" className="border">
                    ${service.price}
                  </Badge>
                </td>
                <td>
                  <Badge bg="info">{service.duration_of_service}</Badge>
                </td>
                <td className="text-center">
                  <Button
                    variant="outline-warning"
                    size="sm"
                    className="me-2"
                    onClick={() => handleOpenModal(service)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => handleDelete(service.id)}
                  >
                    Remove
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <Alert variant="info" className="text-center py-5">
          <h3>No Hauling Options Listed</h3>
          <p>You need to list at least one service (e.g., "Full Truck Load") to start receiving leads.</p>
          <Button variant="info" onClick={() => handleOpenModal()} className="mt-3">
            Create Your First Listing
          </Button>
        </Alert>
      )}

      {/* Service Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
        <Modal.Header closeButton className="bg-light">
          <Modal.Title className="fw-bold">
            {editingId ? '🚚 Update Hauling Specs' : '🚛 Add New Hauling Service'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-4">
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={8}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-bold">Service Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="service_name"
                    value={formData.service_name}
                    onChange={handleInputChange}
                    placeholder="e.g., Full Truck Cleanout, E-Waste Pickup"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-bold">Base Price ($)</Form.Label>
                  <Form.Control
                    type="number"
                    step="0.01"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="299.00"
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">Load Volume / Specs</Form.Label>
              <Form.Control
                type="text"
                name="duration_of_service"
                value={formData.duration_of_service}
                onChange={handleInputChange}
                placeholder="e.g., 14 Cubic Yards, Up to 2000 lbs, or Single Large Item"
                required
              />
              <Form.Text className="text-muted">
                Specify the truck space or weight limit for this price point.
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="fw-bold">Detailed Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="List what is included (e.g., labor, disposal fees, recycling sorting)..."
                required
              />
            </Form.Group>

            <Button variant="success" type="submit" className="w-100 py-3 fw-bold shadow-sm">
              {editingId ? 'Save Changes to Fleet' : 'Publish to JunkSwift Marketplace'}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default SellerDashboard;