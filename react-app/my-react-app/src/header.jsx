import "./Header.css";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <Link className="login" to="/Home">
            Django girls <span>Post</span>
          </Link>
        </div>

        <div className="auth">
          <Link className="login" to="/login">
            Login
          </Link>
          <Link className="login" to="/profile">
            profile
          </Link>
          <Link className="login" to="/changePassword">
            change password
          </Link>
          <Link className="signup" to="/signup">
            Signup
          </Link>
          <Link className="signup" to="/logout">
            logout
          </Link>
          <Link to="/add_post">
            <button className="add-post">+ Add Post</button>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
