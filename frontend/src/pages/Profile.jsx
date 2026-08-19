import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    const fetchMyOrders = async () => {
      try {
        const res = await fetch('/api/orders/myorders', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        const data = await res.json();
        if (res.ok) {
          setOrders(Array.isArray(data) ? data : []);
        } else {
          if (res.status === 401) {
            logout();
            navigate('/login');
          }
          setOrders([]);
        }
      } catch (error) {
        console.error('Error fetching order history:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMyOrders();
  }, [user, navigate, logout]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getStepProgress = (status) => {
    switch (status) {
      case 'Pending':
        return 1;
      case 'Shipped':
        return 2;
      case 'Delivered':
        return 3;
      default:
        return 1;
    }
  };

  const containerStyle = { maxWidth: '1000px', margin: '40px auto', padding: '30px', background: '#18181b', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', color: '#fafafa' };
  const badgeStyle = { background: 'rgba(249,115,22,0.15)', color: '#f97316', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold', display: 'inline-block' };

  if (!user) return null;

  return (
    <div style={containerStyle}>
      {/* Header Profile Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '30px', marginBottom: '35px', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <h2 style={{ color: '#fff', fontSize: '2.2rem', marginBottom: '10px' }}>My Account Profile</h2>
          <p style={{ color: '#a1a1aa', fontSize: '1.1rem', marginBottom: '6px' }}><strong>Full Name:</strong> {user.name}</p>
          <p style={{ color: '#a1a1aa', fontSize: '1.1rem', marginBottom: '15px' }}><strong>Email Address:</strong> {user.email}</p>
          <span style={badgeStyle}>ROLE: {user.role?.toUpperCase()}</span>
        </div>
        <button onClick={handleLogout} className="btn" style={{ background: '#ef4444', boxShadow: 'none' }}>Logout</button>
      </div>

      <h3 style={{ color: '#f97316', marginBottom: '25px', fontSize: '1.6rem' }}>Order History & Real-Time Tracking</h3>
      
      {loading ? (
        <p style={{ color: '#a1a1aa', textAlign: 'center', margin: '40px' }}>Fetching your orders...</p>
      ) : orders.length === 0 ? (
        <div style={{ background: '#09090b', padding: '40px', borderRadius: '12px', textAlign: 'center', border: '1px solid #27272a' }}>
          <div style={{ fontSize: '3rem', marginBottom: '15px' }}>📦</div>
          <p style={{ color: '#a1a1aa', marginBottom: '20px', fontSize: '1.1rem' }}>You haven't placed any orders yet.</p>
          <Link to="/shop" className="btn">Start Shopping</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '25px' }}>
          {orders.map((order) => {
            const step = getStepProgress(order.status);
            const statusColor = order.status === 'Delivered' ? '#10b981' : order.status === 'Shipped' ? '#3b82f6' : '#f59e0b';
            
            return (
              <div key={order._id} style={{ background: '#09090b', padding: '25px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.08)' }}>
                
                {/* Order Top Info Bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '15px', marginBottom: '20px' }}>
                  <div>
                    <span style={{ fontSize: '0.85rem', color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Order Identifier</span>
                    <h4 style={{ color: '#fff', fontSize: '1.1rem', margin: '2px 0 0 0' }}>#{order._id}</h4>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.85rem', color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Date Placed</span>
                    <p style={{ color: '#d4d4d8', margin: '2px 0 0 0', fontWeight: '500' }}>{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.85rem', color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Amount</span>
                    <p style={{ color: '#10b981', margin: '2px 0 0 0', fontWeight: '700', fontSize: '1.1rem' }}>₹{order.totalAmount?.toFixed(2)}</p>
                  </div>
                  <div>
                    <span style={{ 
                      background: order.status === 'Delivered' ? 'rgba(16,185,129,0.15)' : order.status === 'Shipped' ? 'rgba(59,130,246,0.15)' : 'rgba(245,158,11,0.15)', 
                      color: statusColor,
                      border: `1px solid ${statusColor}`,
                      padding: '6px 16px', 
                      borderRadius: '20px', 
                      fontWeight: '700',
                      fontSize: '0.85rem'
                    }}>
                      {order.status?.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Real-Time Order Tracking Stepper Timeline */}
                <div style={{ margin: '25px 0 20px 0', padding: '0 10px' }}>
                  <div style={{ fontSize: '0.9rem', color: '#a1a1aa', fontWeight: '600', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>📍 Order Status Tracker</span>
                  </div>

                  <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                    {/* Stepper Connecting Background Line */}
                    <div style={{ position: 'absolute', top: '18px', left: '10%', right: '10%', height: '4px', background: '#27272a', zIndex: 1 }}></div>
                    
                    {/* Stepper Active Progress Line */}
                    <div style={{ 
                      position: 'absolute', 
                      top: '18px', 
                      left: '10%', 
                      width: step === 1 ? '0%' : step === 2 ? '40%' : '80%', 
                      height: '4px', 
                      background: statusColor, 
                      transition: 'width 0.5s ease',
                      zIndex: 2 
                    }}></div>

                    {/* Step 1: Order Placed */}
                    <div style={{ position: 'relative', zIndex: 3, textAlign: 'center', flex: 1 }}>
                      <div style={{ 
                        width: '36px', 
                        height: '36px', 
                        borderRadius: '50%', 
                        background: step >= 1 ? '#f59e0b' : '#27272a', 
                        color: '#fff', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        margin: '0 auto 8px auto',
                        fontWeight: 'bold',
                        boxShadow: step >= 1 ? '0 0 12px rgba(245, 158, 11, 0.4)' : 'none'
                      }}>
                        📋
                      </div>
                      <div style={{ fontSize: '0.85rem', fontWeight: step >= 1 ? '600' : '400', color: step >= 1 ? '#fafafa' : '#71717a' }}>
                        Order Placed
                      </div>
                    </div>

                    {/* Step 2: Shipped */}
                    <div style={{ position: 'relative', zIndex: 3, textAlign: 'center', flex: 1 }}>
                      <div style={{ 
                        width: '36px', 
                        height: '36px', 
                        borderRadius: '50%', 
                        background: step >= 2 ? '#3b82f6' : '#27272a', 
                        color: '#fff', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        margin: '0 auto 8px auto',
                        fontWeight: 'bold',
                        boxShadow: step >= 2 ? '0 0 12px rgba(59, 130, 246, 0.4)' : 'none'
                      }}>
                        🚚
                      </div>
                      <div style={{ fontSize: '0.85rem', fontWeight: step >= 2 ? '600' : '400', color: step >= 2 ? '#fafafa' : '#71717a' }}>
                        Shipped
                      </div>
                    </div>

                    {/* Step 3: Delivered */}
                    <div style={{ position: 'relative', zIndex: 3, textAlign: 'center', flex: 1 }}>
                      <div style={{ 
                        width: '36px', 
                        height: '36px', 
                        borderRadius: '50%', 
                        background: step >= 3 ? '#10b981' : '#27272a', 
                        color: '#fff', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        margin: '0 auto 8px auto',
                        fontWeight: 'bold',
                        boxShadow: step >= 3 ? '0 0 12px rgba(16, 185, 129, 0.4)' : 'none'
                      }}>
                        🏠
                      </div>
                      <div style={{ fontSize: '0.85rem', fontWeight: step >= 3 ? '600' : '400', color: step >= 3 ? '#fafafa' : '#71717a' }}>
                        Delivered
                      </div>
                    </div>
                  </div>
                </div>

                {/* Address & Shipping Details */}
                {order.address && (
                  <div style={{ marginTop: '20px', background: 'rgba(255,255,255,0.03)', padding: '14px 18px', borderRadius: '10px', fontSize: '0.9rem', color: '#a1a1aa' }}>
                    <strong style={{ color: '#fafafa' }}>Shipping Destination: </strong>
                    {order.address.fullName || user.name} — {order.address.street}, {order.address.city}, {order.address.postalCode}, {order.address.country}
                  </div>
                )}

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Profile;

