// ============================================================
// dataStore.js — localStorage Data Access Layer
// Centralizes all data operations for easy Supabase migration.
// ============================================================
import { supabase } from "./supabase";

// ---- Seed Data ----
const SEED_DOCTORS = [
  {
    id: 1,
    name: "Dr. Sarah Ahmed",
    email: "sarah.ahmed@hospital.com",
    password: "doctor123",
    specialization: "Cardiologist",
    qualification: "MBBS, FCPS Cardiology",
    experience: 12,
    available_days: "Monday - Friday",
    available_time: "09:00 AM - 02:00 PM",
    room_no: "101",
    phone: "0301-1234567",
    status: "Available",
  },
  {
    id: 2,
    name: "Dr. Ali Hassan",
    email: "ali.hassan@hospital.com",
    password: "doctor123",
    specialization: "Neurologist",
    qualification: "MBBS, MD Neurology",
    experience: 10,
    available_days: "Monday, Wednesday, Friday",
    available_time: "10:00 AM - 04:00 PM",
    room_no: "205",
    phone: "0302-9876543",
    status: "Available",
  },
  {
    id: 3,
    name: "Dr. Ayesha Khan",
    email: "ayesha.khan@hospital.com",
    password: "doctor123",
    specialization: "Pediatrician",
    qualification: "MBBS, FCPS Pediatrics",
    experience: 8,
    available_days: "Tuesday - Saturday",
    available_time: "08:30 AM - 01:30 PM",
    room_no: "114",
    phone: "0315-7654321",
    status: "Available",
  },
  {
    id: 4,
    name: "Dr. Hamza Malik",
    email: "hamza.malik@hospital.com",
    password: "doctor123",
    specialization: "Orthopedic Surgeon",
    qualification: "MBBS, MS Orthopedics",
    experience: 15,
    available_days: "Monday - Thursday",
    available_time: "11:00 AM - 05:00 PM",
    room_no: "308",
    phone: "0333-4567890",
    status: "On Leave",
  },
  {
    id: 5,
    name: "Dr. Fatima Noor",
    email: "fatima.noor@hospital.com",
    password: "doctor123",
    specialization: "Dermatologist",
    qualification: "MBBS, FCPS Dermatology",
    experience: 6,
    available_days: "Monday - Saturday",
    available_time: "09:30 AM - 03:30 PM",
    room_no: "220",
    phone: "0321-1122334",
    status: "Available",
  },
  {
    id: 6,
    name: "Dr. Usman Raza",
    email: "usman.raza@hospital.com",
    password: "doctor123",
    specialization: "General Physician",
    qualification: "MBBS",
    experience: 9,
    available_days: "Sunday - Thursday",
    available_time: "08:00 AM - 12:00 PM",
    room_no: "102",
    phone: "0345-9988776",
    status: "Busy",
  },
];

const SEED_RECEPTIONISTS = [
  {
    id: 1,
    name: "Maria Khan",
    email: "maria.khan@hospital.com",
    password: "recep123",
    phone: "0300-1112233",
    employeeId: "R001",
    shift: "Morning",
  },
  {
    id: 2,
    name: "Ahmed Rauf",
    email: "ahmed.rauf@hospital.com",
    password: "recep123",
    phone: "0311-4455667",
    employeeId: "R002",
    shift: "Evening",
  },
];

const SEED_PATIENTS = [
  {
    id: 1,
    fullName: "Zain Ul Abideen",
    email: "zain@gmail.com",
    password: "patient123",
    gender: "Male",
    dob: "1995-03-15",
    bloodGroup: "B+",
    phone: "03001234567",
    address: "House 12, Street 5, Lahore",
    emergencyContact: "03009876543",
    appointments: [],
    prescriptions: [],
  },
];

const SEED_APPOINTMENTS = [
  {
    id: 1,
    patientId: 1,
    patientName: "Zain Ul Abideen",
    doctorId: 1,
    doctorName: "Dr. Sarah Ahmed",
    date: "2026-07-25",
    time: "10:00 AM",
    status: "Scheduled",
    reason: "Chest pain and shortness of breath",
    prescription: "",
  },
  {
    id: 2,
    patientId: 1,
    patientName: "Zain Ul Abideen",
    doctorId: 3,
    doctorName: "Dr. Ayesha Khan",
    date: "2026-07-20",
    time: "09:00 AM",
    status: "Completed",
    reason: "Regular checkup",
    prescription: "Vitamin D supplements — 1 tablet daily for 30 days",
  },
];

// ---- Generic Helpers ----
function getCollection(key) {
  // Ensure initialized before reading
  initializeDataStore();
  return JSON.parse(localStorage.getItem(key)) || [];
}

// ---- Initialization ----
// Bump this number any time you change the seed data (add a field, add a
// seed doctor, rename something, etc). When the stored version doesn't
// match, old demo data gets wiped and reseeded automatically — so you don't
// have to manually clear localStorage every time during development.
const DATA_VERSION = "1";

export function initializeDataStore() {
  if (typeof window === "undefined" || !window.localStorage) return;

  const storedVersion = localStorage.getItem("hms_data_version");

  if (storedVersion !== DATA_VERSION) {
    localStorage.removeItem("doctors");
    localStorage.removeItem("receptionists");
    localStorage.removeItem("patients");
    localStorage.removeItem("appointments");
    localStorage.setItem("hms_data_version", DATA_VERSION);
  }

  if (!localStorage.getItem("doctors")) {
    localStorage.setItem("doctors", JSON.stringify(SEED_DOCTORS));
  }
  if (!localStorage.getItem("receptionists")) {
    localStorage.setItem("receptionists", JSON.stringify(SEED_RECEPTIONISTS));
  }
  if (!localStorage.getItem("patients")) {
    localStorage.setItem("patients", JSON.stringify(SEED_PATIENTS));
  }
  if (!localStorage.getItem("appointments")) {
    localStorage.setItem("appointments", JSON.stringify(SEED_APPOINTMENTS));
  }
  localStorage.setItem("hms_initialized", "true");
}

function saveCollection(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function generateId(collection) {
  if (collection.length === 0) return 1;
  return Math.max(...collection.map((item) => item.id)) + 1;
}

// ---- Doctors ----
export function getDoctors() {
  return getCollection("doctors");
}

export function getDoctorById(id) {
  return getDoctors().find((d) => d.id === Number(id));
}

export function addDoctor(doctor) {
  const doctors = getDoctors();
  doctor.id = generateId(doctors);
  doctors.push(doctor);
  saveCollection("doctors", doctors);
  return doctor;
}

export function updateDoctor(id, updates) {
  const doctors = getDoctors();
  const index = doctors.findIndex((d) => d.id === Number(id));
  if (index === -1) return null;
  doctors[index] = { ...doctors[index], ...updates };
  saveCollection("doctors", doctors);
  return doctors[index];
}

export function deleteDoctor(id) {
  const doctors = getDoctors().filter((d) => d.id !== Number(id));
  saveCollection("doctors", doctors);
}

// ---- Patients ----
export function getPatients() {
  return getCollection("patients");
}

export function getPatientById(id) {
  return getPatients().find((p) => p.id === Number(id));
}

export function addPatient(patient) {
  const patients = getPatients();
  patient.id = generateId(patients);
  patient.appointments = patient.appointments || [];
  patient.prescriptions = patient.prescriptions || [];
  patients.push(patient);
  saveCollection("patients", patients);
  return patient;
}

export function updatePatient(id, updates) {
  const patients = getPatients();
  const index = patients.findIndex((p) => p.id === Number(id));
  if (index === -1) return null;
  patients[index] = { ...patients[index], ...updates };
  saveCollection("patients", patients);
  return patients[index];
}

export function deletePatient(id) {
  const patients = getPatients().filter((p) => p.id !== Number(id));
  saveCollection("patients", patients);
}

// ---- Receptionists ----
export function getReceptionists() {
  return getCollection("receptionists");
}

export function getReceptionistById(id) {
  return getReceptionists().find((r) => r.id === Number(id));
}

export function addReceptionist(receptionist) {
  const receptionists = getReceptionists();
  receptionist.id = generateId(receptionists);
  receptionists.push(receptionist);
  saveCollection("receptionists", receptionists);
  return receptionist;
}

export function updateReceptionist(id, updates) {
  const receptionists = getReceptionists();
  const index = receptionists.findIndex((r) => r.id === Number(id));
  if (index === -1) return null;
  receptionists[index] = { ...receptionists[index], ...updates };
  saveCollection("receptionists", receptionists);
  return receptionists[index];
}

export function deleteReceptionist(id) {
  const receptionists = getReceptionists().filter((r) => r.id !== Number(id));
  saveCollection("receptionists", receptionists);
}

// ---- Appointments ----
export function getAppointments() {
  return getCollection("appointments");
}

export function getAppointmentById(id) {
  return getAppointments().find((a) => a.id === Number(id));
}

export function getAppointmentsByDoctor(doctorId) {
  return getAppointments().filter((a) => a.doctorId === Number(doctorId));
}

export function getAppointmentsByPatient(patientId) {
  return getAppointments().filter((a) => a.patientId === Number(patientId));
}

export function addAppointment(appointment) {
  const appointments = getAppointments();
  appointment.id = generateId(appointments);
  appointment.status = appointment.status || "Scheduled";
  appointment.prescription = appointment.prescription || "";
  appointments.push(appointment);
  saveCollection("appointments", appointments);
  return appointment;
}

export function updateAppointment(id, updates) {
  const appointments = getAppointments();
  const index = appointments.findIndex((a) => a.id === Number(id));
  if (index === -1) return null;
  appointments[index] = { ...appointments[index], ...updates };
  saveCollection("appointments", appointments);
  return appointments[index];
}

export function deleteAppointment(id) {
  const appointments = getAppointments().filter((a) => a.id !== Number(id));
  saveCollection("appointments", appointments);
}

// ---- Auth Helpers ----
export function loginAdmin(username, password) {
  if (username === "admin" && password === "admin123") {
    const user = {
      id: 0,
      name: "Administrator",
      email: "admin@hospital.local",
      role: "Admin",
    };
    localStorage.setItem("currentUser", JSON.stringify(user));
    return user;
  }
  return null;
}

export function loginDoctor(email, password) {
  const doctor = getDoctors().find(
    (d) => d.email.toLowerCase() === email.toLowerCase() && d.password === password
  );
  if (doctor) {
    const user = { ...doctor, role: "Doctor" };
    localStorage.setItem("currentUser", JSON.stringify(user));
    return user;
  }
  return null;
}

export function loginPatient(email, password) {
  const patient = getPatients().find(
    (p) => p.email.toLowerCase() === email.toLowerCase() && p.password === password
  );
  if (patient) {
    const user = { ...patient, role: "Patient" };
    localStorage.setItem("currentUser", JSON.stringify(user));
    return user;
  }
  return null;
}

export function loginReceptionist(email, password) {
  const receptionist = getReceptionists().find(
    (r) => r.email.toLowerCase() === email.toLowerCase() && r.password === password
  );
  if (receptionist) {
    const user = { ...receptionist, role: "Receptionist" };
    localStorage.setItem("currentUser", JSON.stringify(user));
    return user;
  }
  return null;
}

export function getCurrentUser() {
  const user = localStorage.getItem("currentUser");
  return user ? JSON.parse(user) : null;
}

export function logoutUser() {
  localStorage.removeItem("currentUser");
}

// ---- Supabase Sync ----
// Call this from ANY login page (patient/doctor/receptionist/admin) right
// after a successful local login. It's a single atomic upsert instead of a
// select-then-insert-or-update, so there's no race condition between
// simultaneous logins, and it's reusable everywhere instead of being
// duplicated per login page.
export async function syncUserToSupabase(user) {
  if (!user?.email) {
    // Admin has no email in this seed data — nothing to sync, not an error.
    return { data: null, error: null };
  }

  try {
    const { data, error } = await supabase
      .from("users")
      .upsert(
        {
          email: user.email.toLowerCase(),
          full_name: user.fullName || user.name || "",
          phone: user.phone || "",
          role: user.role,
          login_at: new Date().toISOString(),
        },
        { onConflict: "email" }
      )
      .select()
      .maybeSingle();

    if (error) {
      console.error("Supabase sync error:", error);
      return { data: null, error };
    }
    return { data, error: null };
  } catch (err) {
    console.error("Supabase sync exception:", err);
    return { data: null, error: err };
  }
}