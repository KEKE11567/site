import { useState } from "react";
import axios from "axios";
import "./login.css";

export default function Login() {

const [signIn, setSignIn] = useState({
  username: "",
  password: ""
});

const [signUp, setSignUp] = useState({
  username: "",
  email: "",
  password: "",
  repeat: ""
});

// LOGIN
const login = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post("http://localhost:5000/api/auth/login", signIn);

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    window.location = "/chat";

  } catch (err) {
    alert(err.response?.data?.message);
  }
};

// REGISTER
const register = async (e) => {
  e.preventDefault();

  if (signUp.password !== signUp.repeat) {
    return alert("Şifreler uyuşmuyor");
  }

  try {
    await axios.post("http://localhost:5000/api/auth/register", {
      username: signUp.username,
      email: signUp.email,
      password: signUp.password
    });

    alert("Kayıt başarılı");

  } catch (err) {
    alert(err.response?.data?.message);
  }
};

return (
<div className="login-wrap">
  <div className="login-html">

    <input id="tab-1" type="radio" name="tab" defaultChecked />
    <label className="tab">Sign In</label>

    <input id="tab-2" type="radio" name="tab" />
    <label className="tab">Sign Up</label>

    <div className="login-form">

      {/* LOGIN */}
      <form onSubmit={login} className="sign-in-htm">

        <input
          placeholder="Username"
          onChange={e => setSignIn({ ...signIn, username: e.target.value })}
        />

        <input
          placeholder="Password"
          type="password"
          onChange={e => setSignIn({ ...signIn, password: e.target.value })}
        />

        <button type="submit">Login</button>
      </form>

      {/* REGISTER */}
      <form onSubmit={register} className="sign-up-htm">

        <input
          placeholder="Username"
          onChange={e => setSignUp({ ...signUp, username: e.target.value })}
        />

        <input
          placeholder="Email"
          onChange={e => setSignUp({ ...signUp, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={e => setSignUp({ ...signUp, password: e.target.value })}
        />

        <input
          type="password"
          placeholder="Repeat"
          onChange={e => setSignUp({ ...signUp, repeat: e.target.value })}
        />

        <button type="submit">Register</button>

      </form>

    </div>
  </div>
</div>
);
}