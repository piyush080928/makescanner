import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import About from './pages/About';
import Contact from './pages/Contact';
import Create from './pages/CreateQr';
import Qr from './pages/Qr';
import Dashboard from './pages/Dashboard';
import AuthModal from "./components/AuthModal";

function App() {
  const [user, setUser] = useState(null);
  const [openAuth, setOpenAuth] = useState(false);
  const [qrList, setQrList] = useState([]);

  useEffect(() => {
    const savedUser = localStorage.getItem("qr-user");
    const savedQRs = localStorage.getItem("qr-list");
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedQRs) setQrList(JSON.parse(savedQRs));
  }, []);

  useEffect(() => {
    localStorage.setItem("qr-list", JSON.stringify(qrList));
  }, [qrList]);

  const handleLogin = (userObj) => {
    setUser(userObj);
    localStorage.setItem("qr-user", JSON.stringify(userObj));
    setOpenAuth(false);
  };

  const handleSignupAndLogin = (userObjWithPass) => {
    const usersRaw = localStorage.getItem("qr-users");
    const users = usersRaw ? JSON.parse(usersRaw) : [];
    users.push(userObjWithPass);
    localStorage.setItem("qr-users", JSON.stringify(users));
    handleLogin({ name: userObjWithPass.name, email: userObjWithPass.email });
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("qr-user");
  };

  // ✅ Add QR to list without resetting anything
  const addQR = (qrObj) => {
    const ownerEmail = user?.email || "guest";
    const withOwner = { ...qrObj, owner: ownerEmail };
    setQrList(prev => [...prev, withOwner]); // auto add
  };

  return (
    <BrowserRouter>
      <Navbar user={user} setOpenAuth={setOpenAuth} handleLogout={handleLogout} />

      {openAuth && (
        <AuthModal
          close={() => setOpenAuth(false)}
          onLogin={handleLogin}
          onSignup={handleSignupAndLogin}
        />
      )}

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/qr" element={<Qr />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/create" element={<Create addQR={addQR} user={user} />} />
        <Route path="/dashboard" element={<Dashboard user={user} qrList={qrList} handleLogout={handleLogout} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
