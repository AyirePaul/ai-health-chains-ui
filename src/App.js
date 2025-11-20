import React, { useState, useEffect } from 'react';
import './App.css';
import PatientList from './components/PatientList';
import PatientDetail from './components/PatientDetail';
import AppointmentList from './components/AppointmentList';
import { getPatients, getDoctors, getAppointments } from './services/api';

function App() {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [appointments, setAppointments] = useState([]);
  
  const [loadingPatients, setLoadingPatients] = useState(false);
  const [loadingPatient, setLoadingPatient] = useState(false);
  const [loadingAppointments, setLoadingAppointments] = useState(false);
  
  const [errorPatients, setErrorPatients] = useState(null);
  const [errorPatient, setErrorPatient] = useState(null);
  const [errorAppointments, setErrorAppointments] = useState(null);

  // Fetch all patients on mount
  useEffect(() => {
    const fetchPatients = async () => {
      setLoadingPatients(true);
      setErrorPatients(null);
      try {
        const data = await getPatients();
        setPatients(data);
      } catch (error) {
        setErrorPatients(error.message);
      } finally {
        setLoadingPatients(false);
      }
    };

    fetchPatients();
  }, []);

  // Fetch all doctors on mount (cache for appointment display)
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const data = await getDoctors();
        setDoctors(data);
      } catch (error) {
        console.error('Error fetching doctors:', error);
      }
    };

    fetchDoctors();
  }, []);

  // Fetch patient details and appointments when a patient is selected
  useEffect(() => {
    if (!selectedPatientId) {
      setSelectedPatient(null);
      setAppointments([]);
      return;
    }

    const fetchPatientData = async () => {
      setLoadingPatient(true);
      setLoadingAppointments(true);
      setErrorPatient(null);
      setErrorAppointments(null);

      try {
        // Find patient from already fetched patients list
        const patient = patients.find(p => p.id === selectedPatientId);
        setSelectedPatient(patient);
        setLoadingPatient(false);

        // Fetch appointments for this patient
        const appointmentsData = await getAppointments({ patientId: selectedPatientId });
        setAppointments(appointmentsData);
      } catch (error) {
        if (!selectedPatient) {
          setErrorPatient(error.message);
        }
        setErrorAppointments(error.message);
      } finally {
        setLoadingPatient(false);
        setLoadingAppointments(false);
      }
    };

    fetchPatientData();
  }, [selectedPatientId, patients]);

  const handleSelectPatient = (patientId) => {
    setSelectedPatientId(patientId);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Healthcare Management System</h1>
      </header>
      <div className="App-container">
        <aside className="App-sidebar">
          <PatientList
            patients={patients}
            selectedPatientId={selectedPatientId}
            onSelectPatient={handleSelectPatient}
            loading={loadingPatients}
            error={errorPatients}
          />
        </aside>
        <main className="App-main">
          <PatientDetail
            patient={selectedPatient}
            loading={loadingPatient}
            error={errorPatient}
          />
          {selectedPatient && (
            <AppointmentList
              appointments={appointments}
              doctors={doctors}
              loading={loadingAppointments}
              error={errorAppointments}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
