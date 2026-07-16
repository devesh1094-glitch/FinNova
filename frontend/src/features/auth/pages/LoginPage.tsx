import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";

function LoginPage() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async () => {

    try {

        const result = await login(username, password);

        console.log(result);
        localStorage.setItem("isAuthenticated", "true");
        navigate("/dashboard");

    } catch (error) {

        console.error(error);

    }

};

    return (
        <div>
            <h1>FinNova</h1>

            <h2>Welcome Back</h2>

            <div>
                <label>Username</label>
                <br />
                <input
                    type="text"
                    placeholder="Enter Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
            </div>

            <br />

            <div>
                <label>Password</label>
                <br />
                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            <br />

            <button onClick={handleLogin}>
    Login
</button>

            <br />
            <br />

            <p>Username : {username}</p>
            <p>Password : {password}</p>

        </div>
    );
}

export default LoginPage;