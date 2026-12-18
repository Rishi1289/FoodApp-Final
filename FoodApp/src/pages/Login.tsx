import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, saveLoggedInUser } from "../api";
import type { FoodItUser } from "../api";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submitLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const { data: users } = await api.get<FoodItUser[]>("/users", {
        params: { email: email.trim().toLowerCase() },
      });

      const matchedUser = users.find((user) => user.password === password);

      if (matchedUser) {
        saveLoggedInUser(matchedUser);
        alert("Login Successfully");
        navigate("/Home");
      } else {
        alert("Password or Email is Incorrect");
      }
    } catch (error) {
      console.error("Login request failed:", error);
      alert("Unable to connect to the server. Please try again.");
    }
  };

  return (
    <div className="loginpage">
      <div className="loginbox">
        <h1>Foodit Login</h1>

        <form onSubmit={submitLogin}>
          <div className="InputGroup">
            <label htmlFor="email">Email/Contact</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              id="email"
              placeholder="Enter your email"
            />
          </div>

          <div className="InputGroup">
            <label htmlFor="password">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              id="password"
              placeholder="Enter your password"
            />
          </div>

          <div className="bottom">
            <button type="submit">Login</button>
            <p>
              Don't have an account? <Link to="/Register">Register/Sign up</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
