import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // useNavigate instead of useHistory
const SignUp = (props) => {

  const [credentials, setCredentials] = useState({ name: "", email: "", password: "", cpassword: "" });
  let navigate = useNavigate(); // useNavigate hook

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, password } = credentials;
    const response = await fetch("http://localhost:5000/api/auth/createuser", {

      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password })
    });
    const json = await response.json();
    console.log(json);

    if (json.Success) {
      // Save the auth token and Redirect
      localStorage.setItem('token', json.authtoken);
      navigate("/");  // Use navigate instead of history.push
      props.showAlert(" Account Created Successfully", "success");
    } else {
      props.showAlert(" Sorry a user with this email already exists", "danger");
    }
  }

  const onChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  return (
    <div className='container mt-2'>
      <form onSubmit={handleSubmit} className='my-3'>
        <h2>Create an account to use iNoteBook</h2>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Name</label>
          <input
            type="text"
            onChange={onChange}
            value={credentials.name}
            className="form-control"
            id="name"
            name='name'
            aria-describedby="emailHelp"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email address</label>
          <input
            type="email"
            onChange={onChange}
            value={credentials.email}
            className="form-control"
            id="email"
            name='email'
            aria-describedby="emailHelp"
            autoComplete="email"
          />
          <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
        </div>
        <div className="mb-3">
          <label htmlFor="Password" className="form-label">Password (Minimum 8 characters)</label>
          <input
            type="password"
            onChange={onChange}
            value={credentials.password}
            className="form-control"
            name='password'
            id="Password"
            autoComplete="current-password"
            required
            minLength={8}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="cPassword" className="form-label">Confirm Password</label>
          <input
            type="password"
            onChange={onChange}
            value={credentials.cpassword}
            className="form-control"
            name='cpassword'
            id="cPassword"
            autoComplete="current-password"
            required
            minLength={8}
          />
        </div>
        <button type="submit" className="btn btn-primary">Submit</button>
      </form>
    </div>
  )
}

export default SignUp
