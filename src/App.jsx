import { Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { SakkLista } from './pages/SakkLista';
import { EgySakk } from './pages/EgySakk';
import { UjSakk } from './pages/UjSakk';
import { ModSakk } from './pages/ModSakk';
import { DelSakk } from './pages/DelSakk';
import { Login } from './pages/Login';
import { Logout } from './pages/Logout';
import './App.css'

export const App = () => {
  const [token, setToken] = useState(localStorage.getItem('jwt_token'));
  console.log(token);
  return (
    <>
      <nav className="d-flex gap-4 p-3 fs-3">
        <NavLink to="/" className="nav-link">
          <i className="bi bi-house-door-fill me-2"></i> Sakkozók
        </NavLink>
        <NavLink to="/new-chess" className="nav-link">
          <i className="bi bi-info-circle-fill me-2"></i> Új sakkozó
        </NavLink>
        {token ? (
          <NavLink to="/logout" className="nav-link">
            <i className="bi bi-box-arrow-left me-2"></i> Logout
          </NavLink>) : (<NavLink to="/" className="nav-link">
            <i className="bi bi-box-arrow-in-right me-2"></i> Login
          </NavLink>)}
      </nav>
      <Routes>
        <Route path="/" element={token ? <Navigate to="/chess" replace /> : <Navigate to="/login" replace />} />
        <Route path="login" element={!token ? <Login setToken={setToken} /> : <Navigate to="/chess" replace />} />
        <Route path="/logout" element={<Logout setToken={setToken} />} />
        <Route path="/chess" element={token ? <SakkLista /> : <Navigate to="/login" replace />} />
        <Route path="/chess/:chessId" element={token ? <EgySakk /> : <Navigate to="/login" replace />} />
        <Route path="/new-chess" element={token ? <UjSakk /> : <Navigate to="/login" replace />} />
        <Route path="/mod-chess/:chessId" element={token ? <ModSakk /> : <Navigate to="/login" replace />} />
        <Route path="/del-chess/:chessId" element={token ? <DelSakk /> : <Navigate to="/login" replace />} />

        {/* Hibás végpontok átirányítása */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  )
};
