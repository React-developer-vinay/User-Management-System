import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Addpage = () => {
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const Adduser = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!id || !name || !email) {
      setError('All fields are required!');
      return;
    }

    try {
      setLoading(true);
      const url = "http://localhost:5000/api/user";
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: parseInt(id), name, email })
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add user");
      }

      setId('');
      setName('');
      setEmail('');
      alert("User added successfully!");
      navigate('/');

    } catch (error) {
      console.error(error);
      setError(error.message || "Failed to add user!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '85vh', backgroundColor: '#f8f9fa' }}>
      <div className="card shadow-lg" style={{ maxWidth: '500px', width: '100%', margin: '20px' }}>
        <div className="card-header bg-success text-white py-4">
          <h3 className="card-title mb-0 fw-bold">
            <i className="bi bi-plus-circle-fill"></i> Add New User
          </h3>
        </div>
        <div className="card-body p-5">
          {error && (
            <div className="alert alert-danger alert-dismissible fade show" role="alert">
              <i className="bi bi-exclamation-circle"></i> {error}
              <button type="button" className="btn-close" onClick={() => setError('')}></button>
            </div>
          )}

          <form onSubmit={Adduser}>
            <div className="mb-3">
              <label htmlFor="id" className="form-label fw-bold">User ID</label>
              <input
                type="number"
                className="form-control form-control-lg"
                id="id"
                value={id}
                onChange={(e) => setId(e.target.value)}
                placeholder="Enter unique ID "
                disabled={loading}
                required
              />
              <small className="text-muted">Unique identifier for the user</small>
            </div>

            <div className="mb-3">
              <label htmlFor="name" className="form-label fw-bold">Full Name</label>
              <input
                type="text"
                className="form-control form-control-lg"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter full name"
                disabled={loading}
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="email" className="form-label fw-bold">Email Address</label>
              <input
                type="email"
                className="form-control form-control-lg"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address"
                disabled={loading}
                required
              />
            </div>

            <div className="d-grid gap-2">
              <button
                type="submit"
                className="btn btn-success btn-lg fw-bold"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Adding...
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-circle"></i> Add User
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

export default Addpage;
