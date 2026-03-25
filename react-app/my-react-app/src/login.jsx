import { Link } from "react-router-dom";

function Login() {
  return (
    <>
      <div className="signup-container">
        <div className="signup-card">
          <h2>login</h2>
          <form>
            <div className="input-group">
              <input type="email" placeholder=" " required />
              <label>Email</label>
            </div>
            <div className="input-group">
              <input type="password" placeholder=" " required />
              <label>Password</label>
            </div>
            <div className="input-group">
              <input type="password" placeholder=" " required />
              <label>Confirm Password</label>
            </div>
            <button type="submit">LOGIN</button>
          </form>
          <div className="login-text">
            create a new account <Link to="/signup">signup</Link>
          </div>
        </div>
      </div>
    </>
  );
}
export default Login;
