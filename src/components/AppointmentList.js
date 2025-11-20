import React from 'react';
import './AppointmentList.css';

/**
 * AppointmentList Component
 * Displays a list of appointments for the selected patient with doctor information
 */
const AppointmentList = ({ appointments, doctors, loading, error }) => {
  if (loading) {
    return <div className="appointments-loading">Loading appointments...</div>;
  }

  if (error) {
    return <div className="appointments-error">Error: {error}</div>;
  }

  if (!appointments || appointments.length === 0) {
    return (
      <div className="appointments-empty">
        <p>No appointments scheduled for this patient.</p>
      </div>
    );
  }

  // Helper function to get doctor name by ID
  const getDoctorName = (doctorId) => {
    const doctor = doctors.find(d => d.id === doctorId);
    return doctor ? doctor.name : `Doctor ID: ${doctorId}`;
  };

  // Helper function to format date/time
  const formatDateTime = (dateTime) => {
    const date = new Date(dateTime);
    return date.toLocaleString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="appointments-list">
      <h3>Appointments ({appointments.length})</h3>
      <div className="appointments-container">
        {appointments.map((appointment) => (
          <div key={appointment.id} className="appointment-card">
            <div className="appointment-header">
              <span className="appointment-date">
                {formatDateTime(appointment.dateTime)}
              </span>
            </div>
            <div className="appointment-body">
              <div className="appointment-doctor">
                <strong>Doctor:</strong> {getDoctorName(appointment.doctorId)}
              </div>
              {appointment.reason && (
                <div className="appointment-reason">
                  <strong>Reason:</strong> {appointment.reason}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AppointmentList;

