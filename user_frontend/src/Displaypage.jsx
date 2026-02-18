import React from 'react'
import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from './AuthContext'

const Displaypage = () => {
  const [userdata, setUserdata] = useState([])
  const [loading, setLoading] = useState(true);
  const [searchId, setSearchId] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const navigate = useNavigate();
  const { isAdmin, userRole, user } = useAuth();

  useEffect(
    () => {
      Renderdata()
    }, []
  );

  async function Renderdata() {
    try {
      setLoading(true);
      const url = "http://localhost:5000/api/user"
      let response = await fetch(url);
      const data = await response.json();
      setUserdata(data)
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setSearchError('');
    setSearchResult(null);

    if (!searchId.trim()) {
      setSearchError('Please enter a user ID');
      return;
    }

    try {
      setSearching(true);
      const response = await fetch(`http://localhost:5000/api/user/search/${searchId}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'User not found');
      }

      setSearchResult(data.user);
    } catch (error) {
      setSearchError(error.message);
    } finally {
      setSearching(false);
    }
  };

  const clearSearch = () => {
    setSearchId('');
    setSearchResult(null);
    setSearchError('');
  };

  const Deleteuser = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        const url = "http://localhost:5000/api/user"
        let response = await fetch(url + "/" + id, {
          method: "DELETE"
        });
        response = await response.json();
        if (response) {
          alert("User deleted successfully!")
          Renderdata()
          clearSearch();
        }
      } catch (error) {
        console.error("Error deleting user:", error);
        alert("Failed to delete user!");
      }
    }
  }

  const EdituserData = (id) => {
    navigate("/edit/" + id);
  }

  return (
    <div className="container-fluid py-5" style={{ minHeight: '85vh', backgroundColor: '#f8f9fa' }}>
      <div className="container">
        <div className="row mb-4">
          <div className="col-md-8">
            <h1 className="display-5 fw-bold text-dark">
              <i className="bi bi-people-fill"></i> Users Management
            </h1>
            <p className="text-muted fs-5">Manage all registered users here</p>
          </div>
          <div className="col-md-4 text-md-end">
            {isAdmin ? (
              <Link to="/addpage" className="btn btn-success btn-lg">
                <i className="bi bi-plus-circle"></i> Add New User
              </Link>
            ) : (
              <div className="alert alert-info d-inline-block mb-0">
                <i className="bi bi-info-circle"></i> Only admins can add users
              </div>
            )}
          </div>
        </div>

        {/* User Role Badge */}
        <div className="row mb-3">
          <div className="col-12">
            <div className="alert alert-light border-2" style={{borderColor: isAdmin ? '#dc3545' : '#28a745'}}>
              <strong>Your Role:</strong> 
              <span className={`badge ${isAdmin ? 'bg-danger' : 'bg-success'} ms-2`}>
                {userRole?.toUpperCase()}
              </span>
              {!isAdmin && (
                <span className="ms-3 text-muted">You have read-only access to user data.</span>
              )}
              {isAdmin && (
                <span className="ms-3 text-muted">You have full access to manage users.</span>
              )}
            </div>
          </div>
        </div>

        {/* Search Section */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card shadow-sm">
              <div className="card-header bg-primary text-white py-3">
                <h5 className="mb-0">
                  <i className="bi bi-search"></i> Search User
                </h5>
              </div>
              <div className="card-body">
                <form onSubmit={handleSearch}>
                  <div className="mb-3">
                    <label className="form-label fw-bold">Search by Email</label>
                    <div className="input-group mb-3">
                      <input
                        type="text"
                        className="form-control form-control-lg"
                        placeholder="Enter email..."
                        value={searchId}
                        onChange={(e) => setSearchId(e.target.value)}
                        disabled={searching}
                      />
                      <button 
                        className="btn btn-primary btn-lg" 
                        type="submit"
                        disabled={searching}
                      >
                        {searching ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Searching...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-search"></i> Search
                          </>
                        )}
                      </button>
                      {searchResult && (
                        <button 
                          className="btn btn-secondary btn-lg" 
                          type="button"
                          onClick={clearSearch}
                        >
                          <i className="bi bi-x"></i> Clear
                        </button>
                      )}
                    </div>
                  </div>

                  {searchError && (
                    <div className="alert alert-danger mb-0">
                      <i className="bi bi-exclamation-circle"></i> {searchError}
                    </div>
                  )}
                </form>

                {searchResult && (
                  <div className="mt-4">
                    <h6 className="text-success mb-3">
                      <i className="bi bi-check-circle"></i> Search Result:
                    </h6>
                    <div className="card border-success">
                      <div className="card-body">
                        <div className="row">
                          <div className="col-md-6">
                            <p><strong>📝 Name:</strong> {searchResult.name}</p>
                            <p><strong>📧 Email:</strong> <code>{searchResult.email}</code></p>
                          </div>
                          <div className="col-md-6">
                            <p>
                              <strong>👥 Role:</strong> 
                              <span className={`badge ${searchResult.role === 'admin' ? 'bg-danger' : 'bg-success'} ms-2`}>
                                {searchResult.role?.toUpperCase()}
                              </span>
                            </p>
                            <p>
                              <strong>🔑 MongoDB ID:</strong> 
                              <br/>
                              <small><code style={{wordBreak: 'break-all'}}>{searchResult._id}</code></small>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : userdata.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-hover table-striped shadow-sm">
              <thead className="table-dark sticky-top">
                <tr>
                  <th className="fw-bold">ID</th>
                  <th className="fw-bold">Name</th>
                  <th className="fw-bold">Email</th>
                  {isAdmin && <th className="fw-bold text-center">Actions</th>}
                </tr>
              </thead>
              <tbody>
                {userdata.map((user, index) => (
                  <tr key={user.id} className="align-middle">
                    <td>
                      <span className="badge bg-primary">{user.id}</span>
                    </td>
                    <td className="fw-500">{user.name}</td>
                    <td>
                      <a href={`mailto:${user.email}`} className="text-decoration-none">
                        {user.email}
                      </a>
                    </td>
                    {isAdmin && (
                      <td className="text-center">
                        <button
                          className="btn btn-sm btn-warning me-2"
                          onClick={() => EdituserData(user.id)}
                          title="Edit user"
                        >
                          <i className="bi bi-pencil"></i> Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => Deleteuser(user.id)}
                          title="Delete user"
                        >
                          <i className="bi bi-trash"></i> Delete
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="alert alert-info text-center py-5" role="alert">
            <i className="bi bi-info-circle"></i> No users found. {isAdmin && <Link to="/addpage">Add your first user</Link>}
          </div>
        )}
      </div>
    </div>
  )
}

export default Displaypage
