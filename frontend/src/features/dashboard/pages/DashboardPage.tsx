import { useNavigate } from "react-router-dom";

function DashboardPage() {

    const navigate = useNavigate();

    const handleLogout = () => {

        localStorage.removeItem("isAuthenticated");

        navigate("/");

    };

    return (
        <div>
            <h1>Welcome to FinNova Bank</h1>

            <h2>Dashboard</h2>

            <br />

            <button onClick={handleLogout}>
                Logout
            </button>

        </div>
    );
}

export default DashboardPage;