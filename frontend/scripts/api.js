const API_URL = 'http://localhost:8000';
export async function getPatients() {
    const response = await fetch(`${API_URL}/patients/`);
    return response.json();
}
export async function createPatient(patient) {
    const response = await fetch(`${API_URL}/patients/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patient)
    });
    return response.json();
}
export async function updatePatient(id, patient) {
    const response = await fetch(`${API_URL}/patients/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patient)
    });
    return response.json();
}
export async function deletePatient(id) {
    await fetch(`${API_URL}/patients/${id}`, { method: 'DELETE' });
}
export async function getAppointments() {
    const response = await fetch(`${API_URL}/appointments/`);
    return response.json();
}
export async function createAppointment(appointment) {
    const response = await fetch(`${API_URL}/appointments/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(appointment)
    });
    return response.json();
}
export async function updateAppointment(id, appointment) {
    const response = await fetch(`${API_URL}/appointments/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(appointment)
    });
    return response.json();
}
export async function deleteAppointment(id) {
    await fetch(`${API_URL}/appointments/${id}`, { method: 'DELETE' });
}
