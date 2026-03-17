import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Table, Alert, Badge, Spinner } from 'react-bootstrap';
import { listAllSubscriptionsAdmin } from '../actions/subscriptionActions';
import '../styles/SubscriptionList.css';

const SubscriptionList = () => {
  const dispatch = useDispatch();
  const { subscriptions: allSubscriptions, loading, error } = useSelector(
    (state) => state.subscription.list || { subscriptions: [] }
  );
  const userData = JSON.parse(localStorage.getItem('user_data') || '{}');

  useEffect(() => {
    if (userData.role === 'Admin') {
      dispatch(listAllSubscriptionsAdmin());
    }
  }, [dispatch, userData.role]);

  // Authorization Guard
  if (userData.role !== 'Admin') {
    return (
      <Container className="mt-5">
        <Alert variant="danger" className="fw-bold">
          🛑 Access Denied: This area is restricted to JunkSwift System Administrators.
        </Alert>
      </Container>
    );
  }

  if (loading) {
    return (
      <Container className="text-center mt-5 py-5">
        <Spinner animation="border" variant="success" />
        <p className="mt-3 text-muted">Retrieving fleet transactions...</p>
      </Container>
    );
  }

  return (
    <Container className="subscription-list-container my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="fw-bold">Hauler Subscriptions</h1>
          <p className="text-muted">Monitor active licenses and platform usage across the fleet.</p>
        </div>
        <Badge bg="dark" className="p-2">Admin Portal</Badge>
      </div>

      {error && (
        <Alert variant="danger">
          {error.message || 'Unable to sync with subscription server.'}
        </Alert>
      )}

      {allSubscriptions && allSubscriptions.length > 0 ? (
        <div className="shadow-sm rounded overflow-hidden">
          <Table hover responsive className="mb-0 bg-white">
            <thead className="bg-light">
              <tr>
                <th className="border-0">Fleet Member</th>
                <th className="border-0">Tier Plan</th>
                <th className="border-0 text-center">Lead Limit</th>
                <th className="border-0 text-center">Leads Remaining</th>
                <th className="border-0">Renewal Date</th>
                <th className="border-0">Status</th>
              </tr>
            </thead>
            <tbody>
              {allSubscriptions.map((sub) => (
                <tr key={sub.id} className="align-middle">
                  <td className="fw-bold">
                    {sub.user.first_name} {sub.user.last_name}
                    <div className="small text-muted fw-normal">{sub.user.email}</div>
                  </td>
                  <td>
                    <Badge pill bg="info" className="text-dark">
                      {sub.tier.name}
                    </Badge>
                  </td>
                  <td className="text-center">{sub.tier.max_usage}</td>
                  <td className="text-center">
                    <span className={sub.usage_left < 5 ? 'text-danger fw-bold' : ''}>
                      {sub.usage_left}
                    </span>
                  </td>
                  <td>{new Date(sub.subscribed_at).toLocaleDateString()}</td>
                  <td>
                    <Badge bg={sub.is_active ? 'success' : 'secondary'}>
                      {sub.is_active ? 'Active' : 'Expired'}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      ) : (
        <Alert variant="info" className="text-center py-4">
          <h5 className="mb-0">No active hauler subscriptions found.</h5>
        </Alert>
      )}
    </Container>
  );
};

export default SubscriptionList;