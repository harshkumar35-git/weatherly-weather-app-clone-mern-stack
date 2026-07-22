import { useState } from "react";
import { register } from "../services/authService";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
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

    const res = await register(form);

    if (res.success) {
      alert("Registration Successful");
      navigate("/login");
    } else {
      alert(res.message);
    }
  };

  return (
    <div className="auth-page">

      <form className="auth-box" onSubmit={submit}>

        <h1>Create Account</h1>

        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />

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

        <button>Create Account</button>

        <p>
          Already have account?

          <Link to="/login"> Login</Link>

        </p>

      </form>

    </div>
  );
}

export default Register;