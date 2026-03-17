import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { signup } from '../actions/userActions';
import { Container, Form, Button, Alert, Card, Row, Col } from 'react-bootstrap';
import '../styles/Auth.css';

const SignUp = () => {
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    first_name: '',
    last_name: '',
    phone_number: '',
    location: '',
    gender: '',
    password: '',
    confirm_password: '',
  });

  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.userRegister || {});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Required';
    if (!formData.password) newErrors.password = 'Required';
    if (formData.password !== formData.confirm_password) {
      newErrors.confirm_password = 'Passwords do not match';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    dispatch(signup(formData)).then(() => navigate('/signin'));
  };

  return (
    <Container className="py-5 d-flex justify-content-center">
      <Card className="shadow-sm border-0" style={{ maxWidth: '600px', width: '100%' }}>
        <Card.Body className="p-4">
          <div className="text-center mb-4">
            <h2 className="fw-bold text-success">Join JunkSwift</h2>
            <p className="text-muted">Create an account to start clearing your space.</p>
          </div>

          {error && <Alert variant="danger" className="small py-2">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold">First Name</Form.Label>
                  <Form.Control type="text" name="first_name" onChange={handleChange} placeholder="John" required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold">Last Name</Form.Label>
                  <Form.Control type="text" name="last_name" onChange={handleChange} placeholder="Doe" required />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold">Username</Form.Label>
                  <Form.Control type="text" name="username" onChange={handleChange} placeholder="johndoe123" required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold">Email</Form.Label>
                  <Form.Control type="email" name="email" onChange={handleChange} isInvalid={!!errors.email} placeholder="john@email.com" required />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold">Phone Number</Form.Label>
                  <Form.Control type="tel" name="phone_number" onChange={handleChange} placeholder="555-0123" required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold">City/Location</Form.Label>
                  <Form.Control type="text" name="location" onChange={handleChange} placeholder="New York, NY" required />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold">Gender</Form.Label>
              <Form.Select name="gender" onChange={handleChange} required>
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </Form.Select>
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold">Password</Form.Label>
                  <Form.Control type="password" name="password" onChange={handleChange} placeholder="••••••••" required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold">Confirm Password</Form.Label>
                  <Form.Control type="password" name="confirm_password" onChange={handleChange} isInvalid={!!errors.confirm_password} placeholder="••••••••" required />
                  <Form.Control.Feedback type="invalid">{errors.confirm_password}</Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <Button variant="success" type="submit" className="w-100 py-2 mt-3 fw-bold shadow-sm" disabled={loading}>
              {loading ? 'Creating Account...' : 'Get Started'}
            </Button>
          </Form>

          <div className="text-center mt-4">
            <p className="small text-muted">
              Already have an account? <Link to="/signin" className="text-success fw-bold text-decoration-none">Sign In</Link>
            </p>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default SignUp;