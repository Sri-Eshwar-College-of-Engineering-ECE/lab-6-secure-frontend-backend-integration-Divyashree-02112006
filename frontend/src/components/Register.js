import { useState } from "react";
import { register } from "../services/authService";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Register() {

    const [user, setUser] = useState({
        username: "",
        password: "",
        role: "ROLE_USER"
    });

    const navigate = useNavigate();

    const handleRegister = async () => {
        await register(user);
        alert("Registered Successfully");
        navigate("/");
    };

    return (
        <div className="container">
            <div className="card">
                <h2>Register</h2>

                <input
                    placeholder="Username"
                    onChange={(e) => setUser({...user, username: e.target.value})}
                />

                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setUser({...user, password: e.target.value})}
                />

                <button onClick={handleRegister}>Register</button>

                <p className="link" onClick={() => navigate("/")}>
                    Already have an account? Login
                </p>
            </div>
        </div>
    );
}

export default Register;
