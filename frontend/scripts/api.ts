const API_URL = 'http://localhost:8000';

export interface Patient {
    id?: number;
    name: string;
    email: string;
    phone: string;
    created_at?: string;
}

export interface Appointment {
    id?: number;
    patient_id: number;
    date: string;
    notes: string;
    status: string;
}

export async function getPatients(): Promise<Patient[]> {
    const response = await fetch(`${API_URL}/patients/`);
    return response.json();
}

export async function createPatient(patient: Patient): Promise<Patient> {
    const response = await fetch(`${API_URL}/patients/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patient)
    });
    return response.json();
}

export async function updatePatient(id: number, patient: Patient): Promise<Patient> {
    const response = await fetch(`${API_URL}/patients/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patient)
    });
    return response.json();
}

export async function deletePatient(id: number): Promise<void> {
    await fetch(`${API_URL}/patients/${id}`, { method: 'DELETE' });
}

export async function getAppointments(): Promise<Appointment[]> {
    const response = await fetch(`${API_URL}/appointments/`);
    return response.json();
}

export async function createAppointment(appointment: Appointment): Promise<Appointment> {
    const response = await fetch(`${API_URL}/appointments/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(appointment)
    });
    return response.json();
}

export async function updateAppointment(id: number, appointment: Appointment): Promise<Appointment> {
    const response = await fetch(`${API_URL}/appointments/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(appointment)
    });
    return response.json();
}

export async function deleteAppointment(id: number): Promise<void> {
    await fetch(`${API_URL}/appointments/${id}`, { method: 'DELETE' });
}