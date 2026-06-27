// function App(){
// return(
//   <div>
//     <h1>MERN  Authentication System</h1>
//     <h2>Signup</h2>

//     <input type="text"placeholder="NAME"/>
//     <br/><br/>

// <input type="email"placeholder="Email"/>
// <br></br>
// <input type="password"placeholder="Password"/>
// <br></br>
// <buttom>Register</buttom>

// <hr2/>

// <h2>Login</h2>
// <input type="password"placeholder="Password"/>
// <br/><br/>

// <button>Login</button>



//   </div>
// )

// }

// export default App;


import {Routes,Route,useNavigate} from "react-router-dom";
import Dashboard from "./dashboard";
import { useState } from "react";

import axios from "axios";
import"./App.css";




function App() {

  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate =useNavigate();

  const  [loginEmail, setLoginEmail] = useState("")
const [LoginPassword, setLoginPassword] = useState("");

  const registerUser = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name,
          email,
          password,
        }
      );

      alert(res.data.message);

    } catch (error) {
      console.log(error);
    }
  };

  const loginUser = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          
          email:loginEmail,
          password:LoginPassword,
        }
      );

      alert("Login succesfully");
      navigate("/dashboard");
      console.log(res.data);

    } catch (error) {
      console.log(error);
      alert("login failed")
    }
  };


  

    return (
  <Routes>

    <Route
      path="/"
      element={
        <div className="container">

          <h1>MERN Authentication System</h1>

          <input
            type="text"
            placeholder="Name"
            onChange={(e) => setName(e.target.value)}
          />

          <br /><br />

          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <br /><br />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <br /><br />

          <button onClick={registerUser}>
            Register
          </button>

          <hr />

          <h2>Login</h2>

          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setLoginEmail(e.target.value)}
          />

          <br /><br />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setLoginPassword(e.target.value)}
          />

          <br /><br />

          <button onClick={loginUser}>
            Login
          </button>

        </div>
      }
    />

    <Route
      path="/dashboard"
      element={<Dashboard />}
    />

  </Routes>
);

    
}

export default App;