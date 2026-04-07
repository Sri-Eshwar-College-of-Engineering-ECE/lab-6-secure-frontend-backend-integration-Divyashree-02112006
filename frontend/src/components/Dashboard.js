import { useNavigate } from "react-router-dom";
import "../App.css";

function Dashboard() {

    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div className="dashboard">
            <h1>Welcome to Dashboard </h1>
            <p>You are successfully authenticated</p>

            <button className="logout-btn" onClick={logout}>
                Logout
            </button>
        </div>
    );
}

export default Dashboard;