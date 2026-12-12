import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      try {
        const response = await api.get("/auth/me");
        setUser(response.data.user);
      } catch {
        localStorage.removeItem("token");
        navigate("/login");
      }
    };

    getUser();
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="dashboard">
      <nav>
        <h2>My Dashboard</h2>
        <button onClick={logout}>Logout</button>
      </nav>

      <div className="dashboard-content">
        <h1>
          Welcome, {user?.name || "User"}!
        </h1>

        <p>You have successfully logged in.</p>

        {user && (
          <div className="user-card">
            <h3>Your Profile</h3>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
            <p>User ID: {user.id}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;