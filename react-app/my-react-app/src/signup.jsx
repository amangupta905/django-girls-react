import { Link } from "react-router-dom";
import { useState } from "react";

import "./signup.css";
function Signup() {
  // const [value,setValue=]=useState({

  // })
  const check = (e) => {
    console.log([e.target.name], e.target.value);
  };
  console.log();

  return (
    <>
      <div className="signup-container">
        <div className="signup-card">
          <h2>Sign Up</h2>
          <form>
            <div className="input-group">
              <input onChange={check} type="text" placeholder=" " required />
              <label>First Name</label>
            </div>
            <div className="input-group">
              <input onChange={check} type="text" placeholder=" " required />
              <label>Last Name</label>
            </div>
            <div className="input-group">
              <input onChange={check} type="email" placeholder=" " required />
              <label>Email</label>
            </div>
            <div className="input-group">
              <input
                onChange={check}
                type="password"
                placeholder=" "
                required
              />
              <label>Password</label>
            </div>
            <div className="input-group">
              <input
                onChange={check}
                type="password"
                placeholder=" "
                required
              />
              <label>Confirm Password</label>
            </div>
            <button type="submit">Sign Up</button>
          </form>
          <div className="login-text">
            Already a user? <Link to="/login">Login</Link>
          </div>
        </div>
      </div>
    </>
  );
}
export default Signup;
