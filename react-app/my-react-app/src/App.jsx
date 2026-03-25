import "./App.css";
import Signup from "./signup.jsx";
import Header from "./header";
import Login from "./login.jsx";
import { Routes, Route } from "react-router-dom";
import Logout from "./logout.jsx";
import Home from "./home.jsx";
import Add_post from "./Add_Post.jsx";
import { Profiler } from "react";
import Profile from "./profile.jsx";
import ChangePassword from "./changePassword.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import Post_detail from "./post_detail.jsx";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/" element={<Home />} />
        <Route path="/add_post" element={<Add_post />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/changePassword" element={<ChangePassword />} />
        <Route path="/post_detail/:id" element={<Post_detail />} />
      </Routes>
    </>
  );
}

export default App;
