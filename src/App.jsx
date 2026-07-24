import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import { initializeDataStore } from "./utils/dataStore";

// Auth / Role Selection Pages
import Role from "./pages/Role";
import ALogin from "./pages/auth/ALogin";
import DLogin from "./pages/auth/DLogin";
import PLogin from "./pages/auth/PLogin";
import RLogin from "./pages/auth/RLogin";
import PRegister from "./pages/auth/PRegister";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageDoctors from "./pages/admin/ManageDoctors";
import ManagePatients from "./pages/admin/ManagePatients";
import ManageReceptionists from "./pages/admin/ManageReceptionists";
import AllAppointments from "./pages/admin/AllAppointments";

// Doctor Pages
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import ManageAppointments from "./pages/doctor/ManageAppointments";
import DoctorProfile from "./pages/doctor/DoctorProfile";

// Patient Pages
import PatientDashboard from "./pages/patient/PatientDashboard";
import BookAppointment from "./pages/patient/BookAppointment";
import PatientRecords from "./pages/patient/PatientRecords";
import PatientProfile from "./pages/patient/PatientProfile";

// Receptionist Pages
import ReceptionistDashboard from "./pages/receptionist/ReceptionistDashboard";
import RecepManagePatients from "./pages/receptionist/ManagePatients";
import AppointmentBooking from "./pages/receptionist/AppointmentBooking";

function App() {
  useEffect(() => {
    initializeDataStore();
  }, []);

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Role />} />
          <Route path="/alogin" element={<ALogin />} />
          <Route path="/dlogin" element={<DLogin />} />
          <Route path="/plogin" element={<PLogin />} />
          <Route path="/rlogin" element={<RLogin />} />
          <Route path="/patient-register" element={<PRegister />} />

          {/* Protected Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={["Admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/doctors"
            element={
              <ProtectedRoute allowedRoles={["Admin"]}>
                <ManageDoctors />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/patients"
            element={
              <ProtectedRoute allowedRoles={["Admin"]}>
                <ManagePatients />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/receptionists"
            element={
              <ProtectedRoute allowedRoles={["Admin"]}>
                <ManageReceptionists />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/appointments"
            element={
              <ProtectedRoute allowedRoles={["Admin"]}>
                <AllAppointments />
              </ProtectedRoute>
            }
          />

          {/* Protected Doctor Routes */}
          <Route
            path="/doctor/dashboard"
            element={
              <ProtectedRoute allowedRoles={["Doctor"]}>
                <DoctorDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/doctor/appointments"
            element={
              <ProtectedRoute allowedRoles={["Doctor"]}>
                <ManageAppointments />
              </ProtectedRoute>
            }
          />
          <Route
            path="/doctor/profile"
            element={
              <ProtectedRoute allowedRoles={["Doctor"]}>
                <DoctorProfile />
              </ProtectedRoute>
            }
          />

          {/* Protected Patient Routes */}
          <Route
            path="/patient/dashboard"
            element={
              <ProtectedRoute allowedRoles={["Patient"]}>
                <PatientDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/patient/book"
            element={
              <ProtectedRoute allowedRoles={["Patient"]}>
                <BookAppointment />
              </ProtectedRoute>
            }
          />
          <Route
            path="/patient/records"
            element={
              <ProtectedRoute allowedRoles={["Patient"]}>
                <PatientRecords />
              </ProtectedRoute>
            }
          />
          <Route
            path="/patient/profile"
            element={
              <ProtectedRoute allowedRoles={["Patient"]}>
                <PatientProfile />
              </ProtectedRoute>
            }
          />

          {/* Protected Receptionist Routes */}
          <Route
            path="/receptionist/dashboard"
            element={
              <ProtectedRoute allowedRoles={["Receptionist"]}>
                <ReceptionistDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/receptionist/patients"
            element={
              <ProtectedRoute allowedRoles={["Receptionist"]}>
                <RecepManagePatients />
              </ProtectedRoute>
            }
          />
          <Route
            path="/receptionist/appointments"
            element={
              <ProtectedRoute allowedRoles={["Receptionist"]}>
                <AppointmentBooking />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;