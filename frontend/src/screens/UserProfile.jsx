import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Row, Col, Card, Table, Badge, Spinner } from 'react-bootstrap';
import { fetchMyOrderHistory } from '../actions/orderActions';
import '../styles/UserProfile.css';

const UserProfile = () => {
  const dispatch = useDispatch();
  // Safe parsing of local storage
  const userData = JSON.parse(localStorage.getItem('user_data') || '{}');
  const { orders, loading } = useSelector((state) => state.order.history || {});

  useEffect(() => {
    dispatch(fetchMyOrderHistory());
  }, [dispatch]);

  return (
    <Container className="user-profile-container my-5">
      <Row className="g-4">
        {/* Left Column: User Details */}
        <Col lg={4}>
          <Card className="border-0 shadow-sm">
            <Card.Body className="p-4">
              <div className="text-center mb-4">
                <div className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px', fontSize: '2rem' }}>
                  {userData.first_name?.charAt(0)}{userData.last_name?.charAt(0)}
                </div>
                <h3 className="fw-bold mb-0">{userData.first_name} {userData.last_name}</h3>
                <Badge bg="dark" className="mt-2 px-3 py-2 uppercase">
                  {userData.role || 'Member'}
                </Badge>
              </div>

              <hr />

              <div className="profile-info mt-4">
                <div className="mb-3">
                  <label className="small text-muted d-block">Email Address</label>
                  <span className="fw-bold">{userData.email}</span>
                </div>
                <div className="mb-3">
                  <label className="small text-muted d-block">Phone Number</label>
                  <span className="fw-bold">{userData.phone_number || 'No phone linked'}</span>
                </div>
                <div className="mb-3">
                  <label className="small text-muted d-block">Service Location</label>
                  <span className="fw-bold">{userData.location || 'Global'}</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Right Column: Order History */}
        <Col lg={8}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Header className="bg-white py-3 border-0">
              <h5 className="fw-bold mb-0">Pickup & Service History</h5>
            </Card.Header>
            <Card.Body className="p-0">
              {loading ? (
                <div className="text-center py-5">
                  <Spinner animation="border" variant="success" />
                  <p className="mt-2 text-muted">Fetching your history...</p>
                </div>
              ) : orders && orders.length > 0 ? (
                <Table hover responsive className="mb-0 align-middle">
                  <thead className="bg-light">
                    <tr>
                      <th className="px-4">Service</th>
                      <th>Amount</th>
                      <th>Date</th>
                      <th className="text-end px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td className="px-4 py-3 fw-bold">
                          {order.service?.service_name || 'Pickup Service'}
                        </td>
                        <td>${order.price_paid}</td>
                        <td className="text-muted">
                          {new Date(order.date_purchased).toLocaleDateString()}
                        </td>
                        <td className="text-end px-4">
                          <Badge pill bg="success" className="px-3">
                            Completed
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <div className="text-center py-5">
                  <p className="lead text-muted">You haven't booked a pickup yet.</p>
                  <p className="small">Your completed JunkSwift orders will appear here.</p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default UserProfile;