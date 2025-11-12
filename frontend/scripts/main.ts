import * as api from './api.js';

const modal = document.getElementById('modal')!;
const modalBody = document.getElementById('modalBody')!;
const closeBtn = document.querySelector('.close')!;

// Navegación entre tabs
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const tab = link.getAttribute('data-tab')!;
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        link.classList.add('active');
        document.getElementById(tab)!.classList.add('active');
    });
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Actualizar estadísticas del dashboard
async function updateDashboard() {
    const patients = await api.getPatients();
    const appointments = await api.getAppointments();
    
    document.getElementById('totalPatients')!.textContent = patients.length.toString();
    document.getElementById('totalAppointments')!.textContent = 
        appointments.filter(a => a.status === 'scheduled').length.toString();
    document.getElementById('completedAppointments')!.textContent = 
        appointments.filter(a => a.status === 'completed').length.toString();
}

async function loadPatients() {
    const patients = await api.getPatients();
    const container = document.getElementById('patientsList')!;
    
    if (patients.length === 0) {
        container.innerHTML = '<p style="color: #888; text-align: center; padding: 40px;">No hay pacientes registrados</p>';
        return;
    }
    
    container.innerHTML = patients.map(p => `
        <div class="card">
            <div class="card-header">
                <h3 class="card-title">👤 ${p.name}</h3>
                <div class="card-actions">
                    <button class="btn-edit" onclick="editPatient(${p.id})">✏️ Editar</button>
                    <button class="btn-delete" onclick="deletePatientConfirm(${p.id})">🗑️ Eliminar</button>
                </div>
            </div>
            <div class="card-info">
                <p><strong>📧 Email:</strong> ${p.email}</p>
                <p><strong>📱 Teléfono:</strong> ${p.phone}</p>
            </div>
        </div>
    `).join('');
}

async function loadAppointments() {
    const appointments = await api.getAppointments();
    const patients = await api.getPatients();
    const container = document.getElementById('appointmentsList')!;
    
    if (appointments.length === 0) {
        container.innerHTML = '<p style="color: #888; text-align: center; padding: 40px;">No hay citas registradas</p>';
        return;
    }
    
    container.innerHTML = appointments.map(a => {
        const patient = patients.find(p => p.id === a.patient_id);
        const date = new Date(a.date);
        const statusEmoji = a.status === 'scheduled' ? '📅' : a.status === 'completed' ? '✅' : '❌';
        const statusText = a.status === 'scheduled' ? 'Programada' : a.status === 'completed' ? 'Completada' : 'Cancelada';
        
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">👤 ${patient?.name || 'Desconocido'}</h3>
                    <div class="card-actions">
                        <button class="btn-edit" onclick="editAppointment(${a.id})">✏️ Editar</button>
                        <button class="btn-delete" onclick="deleteAppointmentConfirm(${a.id})">🗑️ Eliminar</button>
                    </div>
                </div>
                <div class="card-info">
                    <p><strong>📅 Fecha:</strong> ${date.toLocaleDateString('es-ES')} ${date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}</p>
                    <p><strong>${statusEmoji} Estado:</strong> ${statusText}</p>
                    <p><strong>📝 Notas:</strong> ${a.notes || 'Sin notas'}</p>
                </div>
            </div>
        `;
    }).join('');
}

function showPatientForm(patient?: api.Patient) {
    modalBody.innerHTML = `
        <h2>${patient ? '✏️ Editar' : '➕ Agregar'} Paciente</h2>
        <form id="patientForm">
            <div class="form-group">
                <label>Nombre Completo</label>
                <input type="text" id="name" value="${patient?.name || ''}" required placeholder="Ej: María González">
            </div>
            <div class="form-group">
                <label>Email</label>
                <input type="email" id="email" value="${patient?.email || ''}" required placeholder="ejemplo@correo.com">
            </div>
            <div class="form-group">
                <label>Teléfono</label>
                <input type="tel" id="phone" value="${patient?.phone || ''}" required placeholder="+1234567890">
            </div>
            <div class="form-actions">
                <button type="button" class="btn-cancel" onclick="closeModal()">Cancelar</button>
                <button type="submit" class="btn-primary">💾 Guardar</button>
            </div>
        </form>
    `;
    
    const form = document.getElementById('patientForm') as HTMLFormElement;
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = {
            name: (document.getElementById('name') as HTMLInputElement).value,
            email: (document.getElementById('email') as HTMLInputElement).value,
            phone: (document.getElementById('phone') as HTMLInputElement).value
        };
        
        try {
            if (patient?.id) {
                await api.updatePatient(patient.id, data);
            } else {
                await api.createPatient(data);
            }
            
            modal.style.display = 'none';
            await loadPatients();
            await updateDashboard();
        } catch (error) {
            alert('Error al guardar el paciente. Por favor, intente nuevamente.');
            console.error(error);
        }
    });
    
    modal.style.display = 'block';
}

async function showAppointmentForm(appointment?: api.Appointment) {
    const patients = await api.getPatients();
    
    if (patients.length === 0) {
        alert('Debe agregar al menos un paciente antes de crear una cita');
        return;
    }
    
    modalBody.innerHTML = `
        <h2>${appointment ? '✏️ Editar' : '➕ Agregar'} Cita</h2>
        <form id="appointmentForm">
            <div class="form-group">
                <label>Paciente</label>
                <select id="patient_id" required>
                    <option value="">Seleccionar paciente</option>
                    ${patients.map(p => `
                        <option value="${p.id}" ${appointment?.patient_id === p.id ? 'selected' : ''}>
                            ${p.name}
                        </option>
                    `).join('')}
                </select>
            </div>
            <div class="form-group">
                <label>Fecha y Hora</label>
                <input type="datetime-local" id="date" value="${appointment?.date ? new Date(appointment.date).toISOString().slice(0, 16) : ''}" required>
            </div>
            <div class="form-group">
                <label>Estado</label>
                <select id="status" required>
                    <option value="scheduled" ${appointment?.status === 'scheduled' ? 'selected' : ''}>📅 Programada</option>
                    <option value="completed" ${appointment?.status === 'completed' ? 'selected' : ''}>✅ Completada</option>
                    <option value="cancelled" ${appointment?.status === 'cancelled' ? 'selected' : ''}>❌ Cancelada</option>
                </select>
            </div>
            <div class="form-group">
                <label>Notas</label>
                <textarea id="notes" placeholder="Agregar notas sobre la cita...">${appointment?.notes || ''}</textarea>
            </div>
            <div class="form-actions">
                <button type="button" class="btn-cancel" onclick="closeModal()">Cancelar</button>
                <button type="submit" class="btn-primary">💾 Guardar</button>
            </div>
        </form>
    `;
    
    const form = document.getElementById('appointmentForm') as HTMLFormElement;
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = {
            patient_id: parseInt((document.getElementById('patient_id') as HTMLSelectElement).value),
            date: (document.getElementById('date') as HTMLInputElement).value,
            status: (document.getElementById('status') as HTMLSelectElement).value,
            notes: (document.getElementById('notes') as HTMLTextAreaElement).value
        };
        
        try {
            if (appointment?.id) {
                await api.updateAppointment(appointment.id, data);
            } else {
                await api.createAppointment(data);
            }
            
            modal.style.display = 'none';
            await loadAppointments();
            await updateDashboard();
        } catch (error) {
            alert('Error al guardar la cita. Por favor, intente nuevamente.');
            console.error(error);
        }
    });
    
    modal.style.display = 'block';
}

(window as any).editPatient = async (id: number) => {
    const patients = await api.getPatients();
    const patient = patients.find(p => p.id === id);
    if (patient) showPatientForm(patient);
};

(window as any).deletePatientConfirm = async (id: number) => {
    if (confirm('¿Está seguro de eliminar este paciente? Esta acción no se puede deshacer.')) {
        try {
            await api.deletePatient(id);
            await loadPatients();
            await updateDashboard();
        } catch (error) {
            alert('Error al eliminar el paciente.');
            console.error(error);
        }
    }
};

(window as any).editAppointment = async (id: number) => {
    const appointments = await api.getAppointments();
    const appointment = appointments.find(a => a.id === id);
    if (appointment) showAppointmentForm(appointment);
};

(window as any).deleteAppointmentConfirm = async (id: number) => {
    if (confirm('¿Está seguro de eliminar esta cita? Esta acción no se puede deshacer.')) {
        try {
            await api.deleteAppointment(id);
            await loadAppointments();
            await updateDashboard();
        } catch (error) {
            alert('Error al eliminar la cita.');
            console.error(error);
        }
    }
};

(window as any).closeModal = () => {
    modal.style.display = 'none';
};

document.getElementById('addPatientBtn')!.addEventListener('click', () => showPatientForm());
document.getElementById('addAppointmentBtn')!.addEventListener('click', () => showAppointmentForm());

// Cargar datos iniciales
updateDashboard();
loadPatients();
loadAppointments();