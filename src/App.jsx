import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import SidebarProfile from "./components/SidebarProfile";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PesanKamar from "./pages/PesanKamar";
import DetailBooking from "./pages/DetailBooking";
import CetakBooking from "./pages/CetakBooking";
import CekBooking from "./pages/CekBooking";
import DashboardAdmin from "./pages/admin/DashboardAdmin";
import BookingSuccess from "./pages/BookingSuccess";
import PaymentPage from "./pages/PaymentPage";
import RoomUnitsAdmin from "./pages/admin/RoomUnitsAdmin";

import AdminRoute from "./components/AdminRoute";
import RequireAuth from "./routes/RequireAuth";
import { useAuth } from "./context/AuthContext";

import "./style/Home.css";
// ⚠️ jangan import SidebarProfile.css versi lama (yang pakai .sidebar/.overlay)
// import "./style/SidebarProfile.css";

const App = () => {
  const [showSidebar, setShowSidebar] = useState(false);

  // auth dari context
  const { isAuthenticated, user, role, logout } = useAuth();

  return (
    <>
      {/* NAVBAR */}
      <Navbar onProfileClick={() => setShowSidebar(true)} />

      {/* SIDEBAR PROFILE (component) */}
      <SidebarProfile
        isOpen={showSidebar}
        onClose={() => setShowSidebar(false)}
        user={isAuthenticated ? user : null}
        role={role}
        onLogout={logout}
      />

      {/* ROUTES */}
      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* PROTECTED USER ROUTES */}
        <Route
          path="/pesan-kamar"
          element={
            <RequireAuth>
              <PesanKamar />
            </RequireAuth>
          }
        />

        <Route
          path="/booking-success/:booking_code"
          element={
            <RequireAuth>
              <BookingSuccess />
            </RequireAuth>
          }
        />

        <Route
          path="/payment/:booking_code"
          element={
            <RequireAuth>
              <PaymentPage />
            </RequireAuth>
          }
        />

        <Route
          path="/detail-booking/:booking_code"
          element={
            <RequireAuth>
              <DetailBooking />
            </RequireAuth>
          }
        />

        <Route
          path="/cek-booking"
          element={
            <RequireAuth>
              <CekBooking />
            </RequireAuth>
          }
        />

        <Route
          path="/cetak-booking/:booking_code"
          element={
            <RequireAuth>
              <CetakBooking />
            </RequireAuth>
          }
        />

        {/* ADMIN */}
        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <DashboardAdmin />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/units"
          element={
            <AdminRoute>
              <RoomUnitsAdmin />
          </AdminRoute>
          }
        />

      </Routes>
    </>
  );
};

export default App;
