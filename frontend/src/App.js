import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Navbar, Nav } from 'react-bootstrap';
import { signout } from './actions/userActions';
import PrivateRoute from './components/PrivateRoute';
import ChatBox from './components/ChatBox';
import Footer from './components/Footer';
import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import ServiceDetail from './screens/ServiceDetail';
import ServiceListScreen from './screens/ServiceListScreen';
import AboutScreen from './screens/AboutScreen';
import ContactScreen from './screens/ContactScreen';
import ServiceCategoryScreen from './screens/ServiceCategoryScreen';
import SignIn from './screens/SignIn';
import SignUp from './screens/SignUp';
import ApplySeller from './screens/ApplySeller';
import AdminDashboard from './screens/AdminDashboard';
import SellerDashboard from './screens/SellerDashboard';
import UserProfile from './screens/UserProfile';
import SubscriptionScreen from './screens/SubscriptionScreen';
import SubscriptionList from './screens/SubscriptionList';
import PaymentSuccess from './screens/PaymentSuccess';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.userLogin || {});
  const isAuthenticated = !!userInfo;
  const userData = JSON.parse(localStorage.getItem('user_data') || '{}');

  const handleLogout = () => {
    dispatch(signout());
  };

  return (
    <Router>
      <div className="App">
        {/* Navigation */}
        <Navbar className="navbar-custom" expand="lg" sticky="top">
          <Container>
            <Navbar.Brand as={Link} to="/" className="fw-bold">JunkSwift</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="ms-auto">
                <Nav.Link as={Link} to="/">Home</Nav.Link>
                {isAuthenticated ? (
                  userData.role === 'Admin' ? (
                    <>
                      <Nav.Link as={Link} to="/admin/dashboard">Admin Dashboard</Nav.Link>
                      <Nav.Link onClick={handleLogout}>Logout</Nav.Link>
                    </>
                  ) : (
                    <>
                      <Nav.Link as={Link} to="/service-list">Services</Nav.Link>
                      <Nav.Link as={Link} to="/profile">Profile</Nav.Link>
                      <Nav.Link as={Link} to="/subscriptions">Premium Features</Nav.Link>
                      {userData.role === 'Seller' && (
                        <Nav.Link as={Link} to="/seller/dashboard">Dashboard</Nav.Link>
                      )}
                      {userData.role !== 'Seller' && (
                        <Nav.Link as={Link} to="/apply-seller">Become a Seller</Nav.Link>
                      )}
                      <Nav.Link onClick={handleLogout}>Logout</Nav.Link>
                    </>
                  )
                ) : (
                  <>
                    <Nav.Link as={Link} to="/service-list">Services</Nav.Link>
                    <Nav.Link as={Link} to="/signin">Sign In</Nav.Link>
                    <Nav.Link as={Link} to="/signup">Sign Up</Nav.Link>
                  </>
                )}
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/service-list" element={<ServiceListScreen />} />
          <Route path="/service/:id" element={<DetailScreen />} />
          <Route path="/service/:serviceName" element={<ServiceDetail />} />
          <Route path="/about" element={<AboutScreen />} />
          <Route path="/contact" element={<ContactScreen />} />
          <Route path="/services/:category" element={<ServiceCategoryScreen />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          
          {/* Protected Routes */}
          <Route
            path="/apply-seller"
            element={
              <PrivateRoute>
                <ApplySeller />
              </PrivateRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <UserProfile />
              </PrivateRoute>
            }
          />
          <Route
            path="/subscriptions"
            element={
              <PrivateRoute>
                <SubscriptionScreen />
              </PrivateRoute>
            }
          />
          <Route
            path="/seller/dashboard"
            element={
              <PrivateRoute requiredRole="Seller">
                <SellerDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/dashboard"
            element={
              <PrivateRoute requiredRole="Admin">
                <AdminDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/subscriptions/list"
            element={
              <PrivateRoute requiredRole="Admin">
                <SubscriptionList />
              </PrivateRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>

        {/* Footer */}
        <Footer />

        {/* Chat Box */}
        <ChatBox />
      </div>
    </Router>
  );
}

export default App;