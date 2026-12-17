import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLoginPage = () => {
  const [securityCode, setSecurityCode] = useState(''); // Fixed: Empty initial state
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (securityCode === 'DairyAdmin') {
      navigate('/order-requests');
    } else {
      alert('Invalid security code!');
    }
  };

  return (
    <>
      <style>
        {`
          input::placeholder {
            color: white;
            opacity: 1;
          }
        `}
      </style>

      <div style={styles.pageContainer}>
        <form onSubmit={handleSubmit} style={styles.form}>
          <h2 style={styles.heading}>Admin Login</h2>
          <label style={styles.label}>
            Security Code -
            <input
              type="password"
              value={securityCode}
              onChange={(e) => setSecurityCode(e.target.value)}
              style={styles.input}
              placeholder="Enter security code"
            />
          </label>
          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>
      </div>
    </>
  );
};

const styles = {
  pageContainer: {
    height: '100vh',
    backgroundColor: '#5D3A1A',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  form: {
    backgroundColor: '#8B5E3C',
    padding: '40px 50px',
    borderRadius: 15,
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.5)',
    minWidth: '320px',
    color: '#F3E8DD',
  },
  heading: {
    marginBottom: 10,
    color: '#F3E8DD',
    fontWeight: '700',
    fontSize: '1.8rem',
    textAlign: 'center',
    textShadow: '1px 1px 2px #3e2f1c',
  },
  subtitle: {
    marginBottom: 30,
    color: '#D9B382',
    fontSize: '0.9rem',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  label: {
    display: 'block',
    marginBottom: 15,
    fontWeight: '600',
    fontSize: '1rem',
    color: '#F3E8DD',
  },
  input: {
    width: '100%',
    padding: '10px 15px',
    marginTop: '8px',
    fontSize: '1rem',
    borderRadius: 8,
    border: '2px solid #D9B382',
    backgroundColor: '#A67C52',
    color: '#3E2F1C',
    outlineColor: '#D9B382',
    boxSizing: 'border-box',
    transition: 'border-color 0.3s',
  },
  button: {
    width: '100%',
    padding: '12px 0',
    marginTop: 25,
    borderRadius: 10,
    border: 'none',
    backgroundColor: '#3E2F1C',
    color: '#F3E8DD',
    fontSize: '1.1rem',
    fontWeight: '700',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(62, 47, 28, 0.6)',
    transition: 'background-color 0.3s',
  },
  hint: {
    marginTop: 15,
    color: '#D9B382',
    fontSize: '0.8rem',
    textAlign: 'center',
    fontStyle: 'italic',
  }
};

export default AdminLoginPage;