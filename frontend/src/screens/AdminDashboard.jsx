import React, { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Table, Button, Tabs, Tab, Modal, Form, Card, Row, Col, Badge, Spinner } from 'react-bootstrap';
import axios from 'axios';
import { listApplications, approveVendorRequest, rejectVendorRequest } from '../actions/applicationActions';
import { listAllSubscriptionsAdmin } from '../actions/subscriptionActions'; 
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
    const dispatch = useDispatch();

    // Redux State
    const { applications, loading: appLoading } = useSelector((state) => state.application.list || {});
    const { subscriptions } = useSelector((state) => state.subscription.list || {});
    const { userInfo } = useSelector((state) => state.userLogin);

    // Local State
    const [users, setUsers] = useState([]);
    const [stats, setStats] = useState({ totalUsers: 0, totalHaulers: 0 });
    const [loading, setLoading] = useState(true);
    
    // Modal State
    const [showApproveModal, setShowApproveModal] = useState(false);
    const [showDeclineModal, setShowDeclineModal] = useState(false);
    const [selectedApp, setSelectedApp] = useState(null);
    const [declineReason, setDeclineReason] = useState('');
    const [merchantId, setMerchantId] = useState('');

    const pendingApplications = (applications || []).filter((app) => app.status === 'Pending');

    const loadDashboard = useCallback(async () => {
        try {
            setLoading(true);

            // 1. Trigger Redux Actions
            dispatch(listApplications());
            dispatch(listAllSubscriptionsAdmin());

            // 2. Direct Axios call for the User List (No apiCall utility used)
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${userInfo.token}`
                }
            };
            const { data } = await axios.get('/api/users/admin/users/', config);
            
            setUsers(data || []);
            setStats({
                totalUsers: data?.length || 0,
                totalHaulers: data?.filter(u => u.role === 'Seller').length || 0,
            });

        } catch (error) {
            console.error('Error loading dashboard:', error.response?.data?.detail || error.message);
        } finally {
            setLoading(false);
        }
    }, [dispatch, userInfo]);

    useEffect(() => {
        if (userInfo && userInfo.isAdmin) {
            loadDashboard();
        }
    }, [userInfo, loadDashboard]);

    const handleApprove = async () => {
        if (!merchantId) return alert('Please enter a Merchant ID');
        try {
            await dispatch(approveVendorRequest(selectedApp.id, merchantId));
            setShowApproveModal(false);
            setMerchantId('');
            loadDashboard(); // Refresh
        } catch (err) {
            alert('Approval failed');
        }
    };

    const handleDecline = async () => {
        if (!declineReason.trim()) return alert('Reason is required');
        try {
            await dispatch(rejectVendorRequest(selectedApp.id, declineReason));
            setShowDeclineModal(false);
            setDeclineReason('');
            loadDashboard(); // Refresh
        } catch (err) {
            alert('Decline failed');
        }
    };

    if (loading || appLoading) {
        return (
            <Container className="text-center mt-5">
                <Spinner animation="grow" variant="success" />
                <p className="mt-3">Accessing JunkSwift Secure Records...</p>
            </Container>
        );
    }

    return (
        <Container fluid className="admin-dashboard py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1>JunkSwift Command Center</h1>
                <Button variant="outline-dark" onClick={loadDashboard}>Refresh Data</Button>
            </div>

            {/* Stats Overview */}
            <Row className="mb-4">
                <Col md={3}><StatCard title="Total Users" value={stats.totalUsers} color="primary" /></Col>
                <Col md={3}><StatCard title="Active Haulers" value={stats.totalHaulers} color="success" /></Col>
                <Col md={3}><StatCard title="Pending Review" value={pendingApplications.length} color="warning" /></Col>
                <Col md={3}><StatCard title="Subscriptions" value={subscriptions?.length || 0} color="info" /></Col>
            </Row>

            <Tabs defaultActiveKey="applications" id="admin-tabs" className="mb-4 shadow-sm">
                <Tab eventKey="applications" title={`New Applications (${pendingApplications.length})`}>
                    <Table hover responsive className="bg-white border shadow-sm">
                        <thead className="table-dark">
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Region</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pendingApplications.map(app => (
                                <tr key={app.id}>
                                    <td>{app.user?.first_name} {app.user?.last_name}</td>
                                    <td>{app.user?.email}</td>
                                    <td>{app.user?.location || 'General'}</td>
                                    <td>
                                        <Button variant="success" size="sm" className="me-2" onClick={() => { setSelectedApp(app); setShowApproveModal(true); }}>Approve</Button>
                                        <Button variant="danger" size="sm" onClick={() => { setSelectedApp(app); setShowDeclineModal(true); }}>Reject</Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Tab>

                <Tab eventKey="users" title="User Management">
                    <Table hover responsive className="bg-white border shadow-sm">
                        <thead className="table-light">
                            <tr>
                                <th>User</th>
                                <th>Role</th>
                                <th>Location</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id}>
                                    <td>{user.email}</td>
                                    <td><Badge bg={user.role === 'Seller' ? 'success' : 'secondary'}>{user.role === 'Seller' ? 'Hauler' : 'Customer'}</Badge></td>
                                    <td>{user.location || 'N/A'}</td>
                                    <td><Badge bg="success">Active</Badge></td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Tab>
            </Tabs>

            <Modal show={showApproveModal} onHide={() => setShowApproveModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Approve Seller Application</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p className="mb-2">
                        Enter the merchant ID for:
                        <strong> {selectedApp?.user?.first_name} {selectedApp?.user?.last_name}</strong>
                    </p>
                    <Form.Group>
                        <Form.Label>Merchant ID</Form.Label>
                        <Form.Control
                            type="text"
                            value={merchantId}
                            onChange={(e) => setMerchantId(e.target.value)}
                            placeholder="Enter merchant ID"
                        />
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowApproveModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="success" onClick={handleApprove}>
                        Confirm Approval
                    </Button>
                </Modal.Footer>
            </Modal>

            <Modal show={showDeclineModal} onHide={() => setShowDeclineModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Reject Seller Application</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p className="mb-2">
                        Provide a reason for rejection for:
                        <strong> {selectedApp?.user?.first_name} {selectedApp?.user?.last_name}</strong>
                    </p>
                    <Form.Group>
                        <Form.Label>Reason</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            value={declineReason}
                            onChange={(e) => setDeclineReason(e.target.value)}
                            placeholder="Enter rejection reason"
                        />
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowDeclineModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={handleDecline}>
                        Confirm Rejection
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
};

// Simple reusable sub-component for stats
const StatCard = ({ title, value, color }) => (
    <Card className={`border-start border-${color} border-4 shadow-sm`}>
        <Card.Body>
            <div className="text-muted small text-uppercase fw-bold">{title}</div>
            <h2 className={`text-${color} mb-0`}>{value}</h2>
        </Card.Body>
    </Card>
);

export default AdminDashboard;