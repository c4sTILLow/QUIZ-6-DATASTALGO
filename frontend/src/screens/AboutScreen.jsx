import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import '../styles/AboutScreen.css';

const AboutScreen = () => {
  const navigate = useNavigate();

  const team = [
    { name: 'Robert Caspar', role: 'Founder & Head of Logistics', bio: '20+ years in waste management and logistics' },
    { name: 'Elena Rodriguez', role: 'Sustainability Director', bio: 'Expert in recycling protocols and eco-friendly disposal' },
    { name: 'Marcus Thorne', role: 'Fleet Manager', bio: 'Oversees 50+ specialized hauling vehicles' },
    { name: 'Aisha Gupta', role: 'Community Outreach', bio: '10+ years coordinating local donation partnerships' },
  ];

  const timeline = [
    { year: '2015', event: 'JunkSwift Founded', description: 'Started as a single-truck operation focused on responsible disposal' },
    { year: '2017', event: 'Zero-Waste Initiative', description: 'Launched our proprietary sorting system to increase recycling rates' },
    { year: '2019', event: '5,000+ Tons Diverted', description: 'Reached a milestone of diverting 5,000 tons of waste from landfills' },
    { year: '2024', event: 'Smart-Haul Launch', description: 'Introduced AI-optimized routing to reduce our carbon footprint' },
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <Container>
          <Row className="align-items-center py-5">
            <Col lg={8} className="mx-auto text-center">
              <h1 className="about-title">About JunkSwift</h1>
              <p className="about-subtitle">
                The modern standard for junk removal. We specialize in efficient hauling, 
                responsible recycling, and community-focused donation programs. 
                Clearing your space, protecting our planet.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="mission-section py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="mb-4 mb-lg-0">
              <div className="mission-image">
                <div className="mission-placeholder">♻️</div>
              </div>
            </Col>
            <Col lg={6}>
              <h2 className="section-title">Our Mission</h2>
              <p className="section-text">
                At JunkSwift, our mission is to redefine waste management. We don't just "throw things away"—we find the best possible second life for your unwanted items through a rigorous sorting process.
              </p>
              <p className="section-text">
                We bridge the gap between cluttered spaces and a cleaner environment. By connecting vetted hauling professionals with homes and businesses, we ensure every job is handled safely, quickly, and ethically.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="values-section py-5 bg-light">
        <Container>
          <Row className="mb-5">
            <Col md={8}>
              <h2 className="section-title">Our Core Values</h2>
            </Col>
          </Row>
          <Row>
            <Col md={6} lg={3} className="mb-4">
              <div className="value-card">
                <div className="value-icon">🌱</div>
                <h5>Sustainability</h5>
                <p>Prioritizing recycling and donations over landfill disposal</p>
              </div>
            </Col>
            <Col md={6} lg={3} className="mb-4">
              <div className="value-card">
                <div className="value-icon">⏱️</div>
                <h5>Efficiency</h5>
                <p>Fast, same-day service to get your space back immediately</p>
              </div>
            </Col>
            <Col md={6} lg={3} className="mb-4">
              <div className="value-card">
                <div className="value-icon">🛡️</div>
                <h5>Safety</h5>
                <p>Professional heavy-lifting and hazardous material handling</p>
              </div>
            </Col>
            <Col md={6} lg={3} className="mb-4">
              <div className="value-card">
                <div className="value-icon">🤝</div>
                <h5>Integrity</h5>
                <p>Upfront, transparent pricing with no hidden disposal fees</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="timeline-section py-5">
        <Container>
          <Row className="mb-5">
            <Col md={8}>
              <h2 className="section-title">Our Journey</h2>
            </Col>
          </Row>
          <Row>
            <Col lg={10} className="mx-auto">
              <div className="timeline">
                {timeline.map((item, index) => (
                  <div key={index} className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <h5 className="timeline-year">{item.year}</h5>
                      <h6 className="timeline-event">{item.event}</h6>
                      <p className="timeline-description">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="team-section py-5 bg-light">
        <Container>
          <Row className="mb-5">
            <Col md={8}>
              <h2 className="section-title">Our Leadership</h2>
              <p className="section-subtitle">
                Experts in logistics and environmental science working for you
              </p>
            </Col>
          </Row>
          <Row>
            {team.map((member, index) => (
              <Col md={6} lg={3} key={index} className="mb-4">
                <div className="team-card">
                  <div className="team-image">🚛</div>
                  <h5 className="team-name">{member.name}</h5>
                  <p className="team-role">{member.role}</p>
                  <p className="team-bio">{member.bio}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="stats-section py-5">
        <Container>
          <Row className="text-center">
            <Col md={3} className="mb-4">
              <div className="stat-item">
                <h3 className="stat-number">80%</h3>
                <p className="stat-label">Waste Diverted</p>
              </div>
            </Col>
            <Col md={3} className="mb-4">
              <div className="stat-item">
                <h3 className="stat-number">15k+</h3>
                <p className="stat-label">Hauls Completed</p>
              </div>
            </Col>
            <Col md={3} className="mb-4">
              <div className="stat-item">
                <h3 className="stat-number">200+</h3>
                <p className="stat-label">Hauling Partners</p>
              </div>
            </Col>
            <Col md={3} className="mb-4">
              <div className="stat-item">
                <h3 className="stat-number">4.9/5</h3>
                <p className="stat-label">Reliability Rating</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="cta-section py-5">
        <Container>
          <Row className="mb-4">
            <Col md={8} className="mx-auto text-center">
              <h2 className="section-title mb-4">Clear Your Space Today</h2>
              <p className="lead mb-4">
                Ready to reclaim your home? Book a professional crew or join our network of eco-conscious haulers.
              </p>
              <div className="cta-buttons">
                <Button
                  variant="success"
                  size="lg"
                  className="me-3 mb-2"
                  onClick={() => navigate('/service-list')}
                >
                  Book a Pickup
                </Button>
                <Button
                  variant="outline-success"
                  size="lg"
                  className="mb-2"
                  onClick={() => navigate('/apply-seller')}
                >
                  Become a Hauler
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default AboutScreen;