
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Profile from "./pages/Profile";
import Myprofile from "./pages/Myprofile";
import Userprofile from "./pages/Userprofile";
import Settings from "./pages/Settings";
import Createpost from "./pages/Createpost";
import Postdetail from "./pages/Postdetail";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Admin from "./pages/Admin";
import Admindashboard from "./pages/Admindashboard";
import Admincontent from "./pages/Admincontent";
import Adminusers from "./pages/Adminusers";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
                  <Route path="/" element={<Landing />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/profile/me" element={<Myprofile />} />
      <Route path="/profile/:username" element={<Userprofile />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/create" element={<Createpost />} />
      <Route path="/post/:id" element={<Postdetail />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/admin/dashboard" element={<Admindashboard />} />
      <Route path="/admin/content" element={<Admincontent />} />
      <Route path="/admin/users" element={<Adminusers />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
