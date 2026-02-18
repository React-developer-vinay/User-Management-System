import React, { useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminPanel = () => {
  const { isAdmin, user } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  if (!isAdmin) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger text-center" role="alert">
          <h4 className="alert-heading">Access Denied!</h4>
          <p>Only administrators can access this page.</p>
        </div>
      </div>
    );
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/user');
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const makeAdmin = async (userId) => {
    if (window.confirm('Make this user an admin?')) {
      try {
        const response = await fetch('http://localhost:5000/api/user/make-admin', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userId,
            adminId: user._id
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message);
        }

        setSuccess(data.message);
        setTimeout(() => setSuccess(''), 3000);
        fetchUsers();
      } catch (err) {
        setError(err.message);
        setTimeout(() => setError(''), 3000);
      }
    }
  };

  const revokeAdmin = async (userId) => {
    if (window.confirm('Remove admin access from this user?')) {
      try {
        const response = await fetch('http://localhost:5000/api/user/revoke-admin', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userId,
            adminId: user._id
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message);
        }

        setSuccess(data.message);
        setTimeout(() => setSuccess(''), 3000);
        fetchUsers();
      } catch (err) {
        setError(err.message);
        setTimeout(() => setError(''), 3000);
      }
    }
  };

  return (
    <div className="container-fluid py-5" style={{ minHeight: '85vh', backgroundColor: '#f8f9fa' }}>
      <div className="container">
        <div className="row mb-4">
          <div className="col-12">
            <h1 className="display-5 fw-bold text-danger">
              <i className="bi bi-shield-lock"></i> Admin Panel
            </h1>
            <p className="text-muted fs-5">Manage user roles and permissions</p>
          </div>
        </div>

        {error && (
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            <i className="bi bi-exclamation-circle"></i> {error}
            <button type="button" className="btn-close" onClick={() => setError('')}></button>
          </div>
        )}

        {success && (
          <div className="alert alert-success alert-dismissible fade show" role="alert">
            <i className="bi bi-check-circle"></i> {success}
            <button type="button" className="btn-close" onClick={() => setSuccess('')}></button>
          </div>
        )}

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : users.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-hover table-striped shadow-sm">
              <thead className="table-danger sticky-top">
                <tr>
                  <th className="fw-bold">Name</th>
                  <th className="fw-bold">Email</th>
                  <th className="fw-bold">Current Role</th>
                  <th className="fw-bold text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} className="align-middle">
                    <td className="fw-500">{u.name}</td>
                    <td>{u.email}</td>
                    <td>
                      <span className={`badge ${u.role === 'admin' ? 'bg-danger' : 'bg-success'}`}>
                        {u.role?.toUpperCase()}
                      </span>
                    </td>
                    <td className="text-center">
                      {u.role === 'user' ? (
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => makeAdmin(u._id)}
                          title="Make admin"
                        >
                          <i className="bi bi-shield-check"></i> Make Admin
                        </button>
                      ) : (
                        <button
                          className="btn btn-sm btn-warning"
                          onClick={() => revokeAdmin(u._id)}
                          title="Revoke admin"
                        >
                          <i className="bi bi-shield-x"></i> Revoke Admin
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="alert alert-info text-center py-5" role="alert">
            <i className="bi bi-info-circle"></i> No users found
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
