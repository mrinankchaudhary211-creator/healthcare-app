import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import PatientForm from "./components/PatientForm";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentList from "./components/AppointmentList";

function App() {
  const [patients, setPatients] = useState(
    JSON.parse(localStorage.getItem("patients")) || []
  );
  const [appointments, setAppointments] = useState(
    JSON.parse(localStorage.getItem("appointments")) || []
  );

  useEffect(() => {
    localStorage.setItem("patients", JSON.stringify(patients));
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [patients, appointments]);

  return (
    <div>
      <Navbar />
      <h2 style={{ textAlign: "center" }}>Healthcare System</h2>

      <PatientForm setPatients={setPatients} />
      <AppointmentForm patients={patients} setAppointments={setAppointments} />
      <AppointmentList appointments={appointments} />
    </div>
  );
}

export default App;