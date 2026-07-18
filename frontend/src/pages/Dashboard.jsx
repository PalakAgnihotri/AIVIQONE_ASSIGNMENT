import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";

const Dashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get("/auth/profile");
                setUser(response.data);
            } catch (error) {
                console.error(error);
                localStorage.removeItem("token");
                toast.error("Session expired. Please log in again.");
                navigate("/login");
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        toast.success("Successfully logged out");
        navigate("/login");
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p style={{ color: "var(--text-secondary)", fontWeight: "500" }}>Loading your dashboard...</p>
            </div>
        );
    }

    // Get initials for Avatar
    const getInitials = (name) => {
        if (!name) return "?";
        return name
            .split(" ")
            .map((word) => word[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <div className="dashboard-wrapper">
            <header className="dashboard-header">
                <div className="brand">AIVIQONE</div>
                <button onClick={handleLogout} className="btn-logout">
                    Log Out
                </button>
            </header>

            <main className="dashboard-grid">
                {/* Profile Card */}
                <div className="profile-card">
                    <div className="avatar">
                        {getInitials(user?.fullName)}
                    </div>
                    <h2 className="user-name">{user?.fullName || "User Name"}</h2>
                    <p className="user-email">{user?.email || "user@example.com"}</p>
                    <span className="badge">Verified Account</span>
                </div>

                {/* Main Content Info */}
                <div className="content-card">
                    <h1 className="welcome-title">Welcome back, {user?.fullName?.split(" ")[0] || "User"}!</h1>
                    <p className="welcome-text">
                        This is your personal secure dashboard. Here you can monitor your authentication state, 
                        account variables, and manage integration settings.
                    </p>
                    
                    <div className="stat-grid">
                        <div className="stat-box">
                            <div className="stat-label">Security Role</div>
                            <div className="stat-value" style={{ color: "var(--primary)" }}>Developer</div>
                        </div>
                        <div className="stat-box">
                            <div className="stat-label">Session Status</div>
                            <div className="stat-value" style={{ color: "var(--success)" }}>Active</div>
                        </div>
                        <div className="stat-box">
                            <div className="stat-label">Database Type</div>
                            <div className="stat-value">PostgreSQL</div>
                        </div>
                        <div className="stat-box">
                            <div className="stat-label">Auth Engine</div>
                            <div className="stat-value">JWT Token</div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;