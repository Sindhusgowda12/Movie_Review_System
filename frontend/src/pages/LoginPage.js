// import React, { useState, useContext } from 'react';
// import API from '../api/api';
// import { AuthContext } from '../context/AuthContext';
// import { useNavigate } from 'react-router-dom';

// export default function LoginPage() {
//   const { dispatch } = useContext(AuthContext);
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const nav = useNavigate();

//   const submit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await API.post('/auth/login', { email, password });
//       dispatch({ type: 'LOGIN', payload: { token: res.data.token, user: res.data.user } });
//       nav('/');
//     } catch (err) {
//       alert(err.response?.data?.message || 'Login failed');
//     }
//   };

//   return (
//     <div className="container">
//       <h1>Login</h1>
//       <form onSubmit={submit}>
//         <div><label>Email</label><input value={email} onChange={e=>setEmail(e.target.value)} /></div>
//         <div><label>Password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// }

import React, { useState, useContext } from 'react';
import API from '../api/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const { dispatch } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
  e.preventDefault();
  try {
    const res = await API.post('/auth/login', { email, password });
    dispatch({ type: 'LOGIN', payload: { token: res.data.token, user: res.data.user } });
    nav('/');
  } catch (err) {
    // Debug lines
    console.log(err.response); // Logs the full error response from backend
    alert(err.response?.data?.message || 'Login failed'); // Shows error message in alert
  }
};


  return (
    <div className="container">
      <h1>Login</h1>
      <form onSubmit={submit}>
        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </div>
        {errorMsg && <p style={{ color: 'red' }}>{errorMsg}</p>}
        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
}
