import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    

  const [loginData, setLoginData] = useState({
    username: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        username: loginData.username,
        password: loginData.password
      })
    });

    const data = await res.json();
    console.log(data);

    if (res.ok) {

      // store token
      localStorage.setItem("token", data.token);

      alert("Login Successful");

      // redirect to dashboard
      navigate("/dashboard");

    } else {
      alert("Invalid Login");
    }
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        name="username"
        placeholder="Username"
        onChange={handleChange}
      />

      <br /><br />

      <input
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
      />

      <br /><br />

      <button type="submit">Login</button>
      

    </form>
  );
}

export default Login;