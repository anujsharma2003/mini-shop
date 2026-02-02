import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { useSelector, useDispatch } from "react-redux";
import { loginUser } from "../../features/auth/authSlice";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const userStatus = useSelector((state) => state.auth.status);
  const location = useLocation();
  const navigate = useNavigate();
  const authState = useSelector((state) => state.auth.isAuthenticated);
  const comingFrom = location.state?.from?.pathname || "/";
  const dispatch = useDispatch();
  const credentials = { username, password };
  useEffect(() => {
    if (authState) {
      navigate(comingFrom);
    }
  }, [authState, navigate, comingFrom]);
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser(credentials));
  };
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">
          {userStatus === "loading" ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
