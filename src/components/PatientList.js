import React from 'react';
import './PatientList.css';

/**
 * PatientList Component
 * Displays a list of all patients with selection capability
 */
const PatientList = ({ patients, selectedPatientId, onSelectPatient, loading, error }) => {
  if (loading) {
    return <div className="patient-list-loading">Loading patients...</div>;
  }

  if (error) {
    return <div className="patient-list-error">Error: {error}</div>;
  }

  if (!patients || patients.length === 0) {
    return <div className="patient-list-empty">No patients found.</div>;
  }

  return (
    <div className="patient-list">
      <h2>Patients</h2>
      <ul className="patient-list-items">
        {patients.map((patient) => (
          <li
            key={patient.id}
            className={`patient-item ${selectedPatientId === patient.id ? 'selected' : ''}`}
            onClick={() => onSelectPatient(patient.id)}
          >
            <div className="patient-name">{patient.name}</div>
            <div className="patient-info">
              {patient.age} years • {patient.gender}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PatientList;

