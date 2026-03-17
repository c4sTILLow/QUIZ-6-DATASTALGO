import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert, Accordion } from 'react-bootstrap';
import '../styles/ContactScreen.css';

const ContactScreen = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Pickup Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('JunkSwift Inquiry Received:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: 'Pickup Inquiry', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    { icon: '📞', title: 'Dispatch Line', content: '+1 (800) JUNK-SWIFT', link: 'tel:+18005865794' },
    { icon: '📧', title: 'Support', content: 'ops@junkswift.com', link: 'mailto:ops@junkswift.com' },
    { icon: '🚛', title: 'Main Depot', content: '456 Logistics Way, Suite 100, Austin, TX' },
    { icon: '⏰', title: 'Hauling Hours', content: 'Daily: 7AM - 8PM' },
  ];

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero bg-dark text-white py-5">
        <Container>
          <Row className="text-center">
            <Col lg={8} className="mx-auto">
              <h1 className="display-4 fw-bold">Contact JunkSwift</h1>
              <p className="lead">
                Need a custom quote for a large-scale cleanout? Or interested in becoming a fleet partner? 
                Our logistics team is standing by.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Contact Info Cards */}
      <section className="py-5">
        <Container>
          <Row>
            {contactInfo.map((info, index) => (
              <Col md={6} lg={3} key={index} className="mb-4">
                <div className="contact-info-card text-center p-4 border rounded shadow-sm">
                  <div className="fs-1 mb-2">{info.icon}</div>
                  <h5 className="fw-bold">{info.title}</h5>
                  {info.link ? (
                    <a href={info.link} className="text-decoration-none text-success fw-bold">
                      {info.content}
                    </a>
                  ) : (
                    <p className="mb-0">{info.content}</p>
                  )}
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Form and FAQ Section */}
      <section className="py-5 bg-light">
        <Container>
          <Row>
            <Col lg={6} className="mb-5">
              <div className="bg-white p-4 rounded shadow-sm">
                <h2 className="mb-4">Send a Service Request</h2>
                {submitted && (
                  <Alert variant="success">
                    Request sent! A dispatch coordinator will contact you shortly.
                  </Alert>
                )}
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your name" required />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Email Address</Form.Label>
                    <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} placeholder="name@email.com" required />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Inquiry Type</Form.Label>
                    <Form.Select name="subject" value={formData.subject} onChange={handleChange}>
                      <option value="Pickup Inquiry">Request a Pickup Quote</option>
                      <option value="Commercial Cleanout">Commercial/Industrial Cleanout</option>
                      <option value="Partnership">Become a Hauling Partner</option>
                      <option value="Billing">Billing & Receipts</option>
                    </Form.Select>
                  </Form.Group>
                  <Form.Group className="mb-4">
                    <Form.Label>Describe the Items (Volume/Type)</Form.Label>
                    <Form.Control as="textarea" rows={4} name="message" value={formData.message} onChange={handleChange} placeholder="Example: 3-piece sectional sofa and 10 boxes of garage debris..." required />
                  </Form.Group>
                  <Button variant="success" type="submit" size="lg" className="w-100">
                    Submit Inquiry
                  </Button>
                </Form>
              </div>
            </Col>

            <Col lg={6}>
              <h2 className="mb-4">Logistics FAQ</h2>
              <Accordion defaultActiveKey="0">
                <Accordion.Item eventKey="0">
                  <Accordion.Header>How is pricing calculated?</Accordion.Header>
                  <Accordion.Body>
                    Pricing is primarily based on **volume** (how much space your items take up in the truck) and **weight/type** of material. Hazardous materials may incur additional environmental fees.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="1">
                  <Accordion.Header>Do you offer same-day pickups?</Accordion.Header>
                  <Accordion.Body>
                    Yes! If you book before 10:00 AM local time, we can usually dispatch a hauler to your location by the afternoon.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="2">
                  <Accordion.Header>What happens to my junk?</Accordion.Header>
                  <Accordion.Body>
                    JunkSwift follows a "Donation First" policy. Items in good condition go to local charities, recyclables go to processing centers, and only the remainder goes to the landfill.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="3">
                  <Accordion.Header>Are the haulers insured?</Accordion.Header>
                  <Accordion.Body>
                    Every professional in the JunkSwift network is fully vetted, background-checked, and carries general liability insurance to protect your property during the removal.
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default ContactScreen;