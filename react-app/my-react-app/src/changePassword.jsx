import "./changePassword.css";
export default function ChangePassword() {
  return (
    <>
      <div className="password-container">
        <div className="password-card">
          <h2>Change Password</h2>

          <div className="form-group">
            <label>Current Password</label>
            <input type="password" placeholder="Enter current password" />
          </div>

          <div className="form-group">
            <label>New Password</label>
            <input
              type="password"
              pattern="^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}$"
              title="Password must be 8+ characters, include uppercase and special symbol"
              placeholder="Enter new password"
            />
          </div>

          <div className="form-group">
            <label>Confirm New Password</label>
            <input
              type="password"
              pattern="^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}$"
              title="Password must be 8+ characters, include uppercase and special symbol"
              placeholder="Confirm new password"
            />
          </div>

          <button className="password-btn">Change Password</button>
        </div>
      </div>
    </>
  );
}
