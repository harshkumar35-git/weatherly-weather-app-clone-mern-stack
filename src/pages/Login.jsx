import { useState, useContext } from "react";
import { login } from "../services/authService";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const { loginUser } = useContext(AuthContext);

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };

  const submit = async (e) => {

    e.preventDefault();

    const res = await login(form);

    if (res.success) {

      loginUser(res);

      navigate("/dashboard");

    } else {

      alert(res.message);

    }

  };

  return (

    <div className="auth-page">

      <form className="auth-box" onSubmit={submit}>

        <h1>Welcome Back</h1>

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button>Login</button>

        <p>

          Don't have account?

          <Link to="/register"> Register</Link>

        </p>

      </form>

    </div>

  );
}

export default Login;