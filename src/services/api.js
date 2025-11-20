const API_BASE_URL = 'http://localhost:3000';

/**
 * API Service for Healthcare Management System
 * Handles all HTTP requests to the backend API
 */

// Patients API
export const getPatients = async () => {
  const response = await fetch(`${API_BASE_URL}/patients`);
  if (!response.ok) throw new Error('Failed to fetch patients');
  return response.json();
};

export const getPatientById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/patients/${id}`);
  if (!response.ok) throw new Error('Failed to fetch patient');
  return response.json();
};

// Doctors API
export const getDoctors = async () => {
  const response = await fetch(`${API_BASE_URL}/doctors`);
  if (!response.ok) throw new Error('Failed to fetch doctors');
  return response.json();
};

export const getDoctorById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/doctors/${id}`);
  if (!response.ok) throw new Error('Failed to fetch doctor');
  return response.json();
};

// Appointments API
export const getAppointments = async (filters = {}) => {
  let url = `${API_BASE_URL}/appointments`;
  const params = new URLSearchParams();

  if (filters.patientId) params.append('patientId', filters.patientId);
  if (filters.doctorId) params.append('doctorId', filters.doctorId);

  if (params.toString()) url += `?${params.toString()}`;

  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch appointments');
  return response.json();
};

export const getAppointmentById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/appointments/${id}`);
  if (!response.ok) throw new Error('Failed to fetch appointment');
  return response.json();
};

