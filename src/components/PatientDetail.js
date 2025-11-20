import React from 'react';
import './PatientDetail.css';

/**
 * PatientDetail Component
 * Displays detailed information about the selected patient
 */
const PatientDetail = ({ patient, loading, error }) => {
  if (loading) {
    return <div className="patient-detail-loading">Loading patient details...</div>;
  }

  if (error) {
    return <div className="patient-detail-error">Error: {error}</div>;
  }

  if (!patient) {
    return (
      <div className="patient-detail-placeholder">
        <p>Select a patient from the list to view their details</p>
      </div>
    );
  }

  return (
    <div className="patient-detail">
      <div className="patient-detail-header">
        <h2>{patient.name}</h2>
        <div className="patient-detail-meta">
          <span className="badge">Age: {patient.age}</span>
          <span className="badge">Gender: {patient.gender}</span>
        </div>
      </div>

      <div className="patient-detail-section">
        <h3>Medical History</h3>
        <p className="medical-history">
          {patient.medicalHistory || 'No medical history available.'}
        </p>
      </div>
    </div>
  );
};

export default PatientDetail;

