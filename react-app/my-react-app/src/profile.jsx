import "./profile.css";
export default function Profile() {
  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-image">
          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            alt="profile"
          />
        </div>

        <div className="form-group">
          <input type="file" />
        </div>

        <div className="form-group">
          <label>First Name</label>
          <input type="text" placeholder="Enter first name" />
        </div>

        <div className="form-group">
          <label>Last Name</label>
          <input type="text" placeholder="Enter last name" />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input type="email" placeholder="Enter email" />
        </div>

        <div className="form-group">
          <label>Mobile Number</label>
          <input
            type="tel"
            inputmode="numeric"
            pattern="[0-9]*"
            maxlength="10"
            minlength="10"
            placeholder="Enter 10 digit phone number"
          />
        </div>

        <button className="profile-btn">Update Profile</button>
      </div>
    </div>
  );
}
