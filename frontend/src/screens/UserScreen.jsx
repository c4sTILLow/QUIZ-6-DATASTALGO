import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Table, Button, Tabs, Tab, Modal, Form, Badge, Spinner } from 'react-bootstrap';
import { listApplications, approveVendorRequest, rejectVendorRequest } from '../actions/applicationActions';

const UserScreen = () => {
  const dispatch = useDispatch();
  const { applications, loading: appLoading } = useSelector((state) => state.application.list || {});
  const { userInfo } = useSelector((state) => state.userLogin || {});
  
  const [users, setUsers] = useState([]);
  const [userLoading, setUserLoading] = useState(false);
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showDeclineModal, setShowDeclineModal] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);
  const [declineReason, setDeclineReason] = useState('');
  const [merchantId, setMerchantId] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      setUserLoading(true);
      try {
        const response = await fetch('/api/users/admin/users/', {
          headers: { 'Authorization': `Bearer ${userInfo.token}` }
        });
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.error('Failed to fetch users', error);
      } finally {
        setUserLoading(false);
      }
    };

    fetchUsers();
    dispatch(listApplications());
  }, [dispatch, userInfo.token]);

  const handleApproveClick = (app) => {
    setSelectedApp(app);
    setShowApproveModal(true);
  };

  const handleDeclineClick = (app) => {
    setSelectedApp(app);
    setShowDeclineModal(true);
  };

  const submitApprove = async () => {
    if (!merchantId) return alert('Merchant ID is required');
    try {
      // Logic for approving including the merchantId
      await dispatch(approveVendorRequest(selectedApp.id, merchantId));
      setShowApproveModal(false);
      setMerchantId('');
    } catch (error) {
      console.error('Failed to approve', error);
    }
  };

  const submitDecline = async () => {
    if (!declineReason) return alert('Decline reason is required');
    try {
      await dispatch(rejectVendorRequest(selectedApp.id, declineReason));
      setShowDeclineModal(false);
      setDeclineReason('');
    } catch (error) {
      console.error('Failed to decline', error);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Permanent Action: Remove this user from JunkSwift?')) {
      try {
        await fetch(`/api/users/admin/users/${userId}/`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${userInfo.token}` }
        });
        setUsers(users.filter((u) => u.id !== userId));
      } catch (error) {
        console.error('Failed to delete user', error);
      }
    }
  };

  return (
    <Container className="my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="fw-bold">Admin Control Center</h1>
          <p className="text-muted">Manage fleet members and platform users.</p>
        </div>
        <Badge bg="danger" className="p-2">Admin Mode</Badge>
      </div>

      <Tabs defaultActiveKey="users" className="mb-4 custom-tabs">
        <Tab eventKey="users" title="Manage Users">
          {userLoading ? <Spinner animation="border" variant="success" /> : (
            <Table hover responsive className="shadow-sm bg-white rounded">
              <thead className="table-dark">
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="align-middle">
                    <td className="fw-bold">{user.first_name} {user.last_name}</td>
                    <td>{user.email}</td>
                    <td>
                      <Badge bg={user.role === 'Admin' ? 'danger' : 'info'}>
                        {user.role}
                      </Badge>
                    </td>
                    <td className="text-end">
                      <Button variant="outline-dark" size="sm" className="me-2">Edit</Button>
                      <Button variant="outline-danger" size="sm" onClick={() => handleDeleteUser(user.id)}>Delete</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Tab>

        <Tab eventKey="applications" title="Hauler Applications">
          <Table hover responsive className="shadow-sm bg-white rounded">
            <thead className="table-success">
              <tr>
                <th>Applicant</th>
                <th>Applied On</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app.id} className="align-middle">
                  <td>
                    <div className="fw-bold">{app.user.first_name} {app.user.last_name}</div>
                    <small className="text-muted">{app.user.email}</small>
                  </td>
                  <td>{new Date(app.created_at).toLocaleDateString()}</td>
                  <td>
                    <Badge bg={app.status === 'Pending' ? 'warning' : app.status === 'Approved' ? 'success' : 'danger'}>
                      {app.status}
                    </Badge>
                  </td>
                  <td className="text-end">
                    {app.status === 'Pending' && (
                      <>
                        <Button variant="success" size="sm" className="me-2" onClick={() => handleApproveClick(app)}>Approve</Button>
                        <Button variant="danger" size="sm" onClick={() => handleDeclineClick(app)}>Decline</Button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Tab>
      </Tabs>

      {/* Approve Modal */}
      <Modal show={showApproveModal} onHide={() => setShowApproveModal(false)} centered>
        <Modal.Header closeButton className="bg-success text-white">
          <Modal.Title>Finalize Hauler Onboarding</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label className="fw-bold">PayPal Merchant ID</Form.Label>
            <Form.Control 
              type="text" 
              value={merchantId} 
              onChange={(e) => setMerchantId(e.target.value)} 
              placeholder="e.g. MKT456789X" 
            />
            <Form.Text className="text-muted">This links the hauler to the payment gateway.</Form.Text>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="light" onClick={() => setShowApproveModal(false)}>Cancel</Button>
          <Button variant="success" onClick={submitApprove}>Confirm & Approve</Button>
        </Modal.Footer>
      </Modal>

      {/* Decline Modal */}
      <Modal show={showDeclineModal} onHide={() => setShowDeclineModal(false)} centered>
        <Modal.Header closeButton className="bg-danger text-white">
          <Modal.Title>Decline Hauler</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label className="fw-bold">Reason for Rejection</Form.Label>
            <Form.Control as="textarea" rows={3} value={declineReason} onChange={(e) => setDeclineReason(e.target.value)} />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="light" onClick={() => setShowDeclineModal(false)}>Close</Button>
          <Button variant="danger" onClick={submitDecline}>Confirm Decline</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default UserScreen;