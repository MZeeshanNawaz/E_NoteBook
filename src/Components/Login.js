import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // useNavigate instead of useHistory

const Login = (props) => {
    const [credentials, setCredentials] = useState({ email: "", password: "" });
    let navigate = useNavigate(); // useNavigate hook

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await fetch("http://localhost:5000/api/auth/login", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email: credentials.email, password: credentials.password })
        });
        const json = await response.json();
        console.log(json);

        if (json.Success) {
            // Save the auth token and Redirect
            localStorage.setItem('token', json.authtoken);
            navigate("/");  // Use navigate instead of history.push
            props.showAlert(" Logged In Successfully", "success");
        } else {
            props.showAlert(" Invalid Credentials", "danger");
        }
    }

    const onChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    return (
        <div className='mt-2'>
            <h2>Login to continue to iNoteBook</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email address</label>
                    <input
                        type="email"
                        onChange={onChange}
                        value={credentials.email}
                        className="form-control"
                        id="email"
                        name="email"
                        aria-describedby="emailHelp"
                        autoComplete="email"  // Add this
                    />
                    <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                </div>
                <div className="mb-3">
                    <label htmlFor="Password" className="form-label">Password</label>
                    <input
                        type="password"
                        onChange={onChange}
                        value={credentials.password}
                        className="form-control"
                        name="password"
                        id="Password"
                        autoComplete="current-password"  // Add this
                    />
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>
        </div>
    );
}

export default Login;
