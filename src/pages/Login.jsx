import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../App.css'

export const Login = ({ setToken }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const handleLogin = async () => {
    try {
      const response = await axios.post('https://chessjwt.sulla.hu/login', {
        username,
        password,
      });
      const receivedToken = response.data.token;
      localStorage.setItem('jwt_token', receivedToken); // elég egyszer ide letárolni, az exp végéig itt 
      setToken(response.data.token);
      // "globálisan" elérhető marad a tokenünk!
      console.log("Token: ", receivedToken);
      navigate("/chess");

    } catch (error) {
      console.error("Hitelesítés sikertelen: ", error);
    }
  };


  return (
    <div style={{ padding: '28px' }}>
      <div><h1>Bejelentkezés</h1>
        Felhasználó: <input type="text"
          placeholder='felhasználónév'
          value={username}
          onChange={(event) => setUsername(event.target.value)} /> <br />
        Jelszó: <input type="password"
          placeholder='jelszó'
          value={password}
          onChange={(event) => setPassword(event.target.value)} /> <br />
        <button onClick={handleLogin}>Bejelentkezés</button>
      </div>
    </div>
  );
};