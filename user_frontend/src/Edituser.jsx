import React, { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom';

const Edituser = () => {
  const [uid, setuid] = useState('');
  const [name, setname] = useState('');
  const [email, setemail] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const { id } = useParams();

  const url = `http://localhost:5000/api/user/${id}`;

  useEffect(() => {
    Getdatabyidintextbox();
  }, []);

  const Getdatabyidintextbox = async () => {
    try {
      setLoading(true);
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('User not found');
      }
      const data = await response.json();

      setuid(data.id || '');
      setname(data.name || '');
      setemail(data.email || '');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const Updatedata = async (e) => {
    e.preventDefault();
    setError('');

    if (!uid || !name || !email) {
      setError('All fields are required!');
      return;
    }

    try {
      setSaving(true);
      const response = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ id: uid, name, email })
      });

      if (!response.ok) {
        throw new Error('Failed to update user');
      }

      alert("User updated successfully!");
      navigate('/');
    } catch (err) {
      setError(err.message || 'Failed to update user');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '85vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '85vh', backgroundColor: '#f8f9fa' }}>
      <div className="card shadow-lg" style={{ maxWidth: '500px', width: '100%', margin: '20px' }}>
        <div className="card-header bg-warning text-dark py-4">
          <h3 className="card-title mb-0 fw-bold">
            <i className="bi bi-pencil-square"></i> Edit User Details
          </h3>
        </div>
        <div className="card-body p-5">
          {error && (
            <div className="alert alert-danger alert-dismissible fade show" role="alert">
              <i className="bi bi-exclamation-circle"></i> {error}
              <button type="button" className="btn-close" onClick={() => setError('')}></button>
            </div>
          )}

          <form onSubmit={Updatedata}>
            {/* ID */}
            <div className="mb-3">
              <label htmlFor="id" className="form-label fw-bold">User ID</label>
              <input
                value={uid}
                onChange={(e) => setuid(e.target.value)}
                type="number"
                className="form-control form-control-lg"
                id="id"
                placeholder="Enter ID"
                disabled={saving}
                required
              />
              <small className="text-muted">Unique identifier</small>
            </div>

            {/* Name */}
            <div className="mb-3">
              <label htmlFor="name" className="form-label fw-bold">Full Name</label>
              <input
                value={name}
                onChange={(e) => setname(e.target.value)}
                type="text"
                className="form-control form-control-lg"
                id="name"
                placeholder="Enter full name"
                disabled={saving}
                required
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label htmlFor="email" className="form-label fw-bold">Email Address</label>
              <input
                value={email}
                onChange={(e) => setemail(e.target.value)}
                type="email"
                className="form-control form-control-lg"
                id="email"
                placeholder="Enter email address"
                disabled={saving}
                required
              />
            </div>

            <div className="d-grid gap-2">
              <button
                type="submit"
                className="btn btn-warning btn-lg fw-bold"
                disabled={saving}
              >
                {saving ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Updating...
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-circle"></i> Update User
                  </>
                )}
              </button>
            </div>

            <div className="text-center mt-3">
              <Link to="/" className="text-muted text-decoration-none">
                Back to Users List
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Edituser;
