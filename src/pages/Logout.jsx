import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
export const Logout = ({ setToken }) => {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem('jwt_token');
    console.log('Token törölve:', localStorage.getItem('jwt_token'));
    setToken(null);
    navigate("/login", { replace: true });
  }, [setToken, navigate]);
  return null;
};