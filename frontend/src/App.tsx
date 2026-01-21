
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Surprise from './pages/Surprise';
import { useAuth } from './auth';
import './App.css';

function App() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <Router>
      <nav style={{ display: 'flex', gap: '1rem', margin: '1rem' }}>
        {isAuthenticated ? (
          <>
            <a href="/surprise">Surprise</a>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <a href="/login">Login</a>
            <a href="/register">Register</a>
          </>
        )}
      </nav>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/surprise" element={isAuthenticated ? <Surprise /> : <Navigate to="/login" />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
