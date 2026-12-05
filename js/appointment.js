// status.js - Appointment Status Page

// Demo Data - Replace with PHP fetch
const demoAppointments = {
    'CC-20231215-001': {
        id: 'CC-20231215-001',
        patientName: 'John Doe',
        email: 'john@example.com',
        phone: '+1 (555) 123-4567',
        reason: 'Chest pain and shortness of breath',
        appointmentDate: 'December 15, 2023',
        appointmentTime: '10:30 AM',
        category: 'Cardiology',
        bookedDate: 'December 10, 2023',
        doctorName: 'Dr. Sarah Johnson',
        doctorSpecialty: 'Cardiologist',
        doctorExperience: '15 years',
        doctorStatus: 'Available',
        medicalHistory: 'Hypertension, High cholesterol',
        currentStatus: 'Waiting for doctor',
        lastUpdated: 'December 14, 2023, 2:30 PM',
        status: 'confirmed',
        doctorNotes: 'Patient reports chest discomfort during physical activity. Need to check ECG results.',
        prescription: 'Aspirin 81mg daily\nAtorvastatin 20mg daily\nFollow-up in 2 weeks',
        notes: 'Patient should avoid strenuous activity until appointment.',
        statusBadge: 'confirmed'
    },
    'CC-20231216-002': {
        id: 'CC-20231216-002',
        patientName: 'Mary Smith',
        email: 'mary@example.com',
        phone: '+1 (555) 987-6543',
        reason: 'Annual checkup',
        appointmentDate: 'December 16, 2023',
        appointmentTime: '2:00 PM',
        category: 'General Physician',
        bookedDate: 'December 11, 2023',
        doctorName: 'Dr. Michael Chen',
        doctorSpecialty: 'General Physician',
        doctorExperience: '12 years',
        doctorStatus: 'Available',
        medicalHistory: 'Diabetes type 2',
        currentStatus: 'Scheduled',
        lastUpdated: 'December 11, 2023, 10:15 AM',
        status: 'pending',
        doctorNotes: 'No notes yet. Notes will appear here after your consultation.',
        prescription: 'No prescription has been issued yet.',
        notes: 'Please bring recent blood test results.',
        statusBadge: 'pending'
    }
};

let currentAppointment = null;

document.addEventListener('DOMContentLoaded', function() {
    // Initialize form submission
    const statusForm = document.getElementById('statusForm');
    statusForm.addEventListener('submit', function(e) {
        e.preventDefault();
        checkAppointmentStatus();
    });
    
    // Pre-fill with demo data for testing (remove in production)
    prefillDemoData();
});

function prefillDemoData() {
    // For testing - pre-fill form with demo data
    // Remove this function in production
    document.getElementById('appointmentId').value = 'CC-20231215-001';
    document.getElementById('patientEmail').value = 'john@example.com';
    document.getElementById('patientPhone').value = '+1 (555) 123-4567';
}

function checkAppointmentStatus() {
    const appointmentId = document.getElementById('appointmentId').value.trim();
    const email = document.getElementById('patientEmail').value.trim();
    const phone = document.getElementById('patientPhone').value.trim();
    
    // Validation
    if (!appointmentId || !email) {
        showError('Please fill in all required fields');
        return;
    }
    
    // Validate appointment ID format
    const idPattern = /^CC-\d{8}-\d{3}$/;
    if (!idPattern.test(appointmentId)) {
        showError('Invalid Appointment ID format. Should be: CC-YYYYMMDD-XXX');
        return;
    }
    
    // Show loading
    showLoading();
    
    // PHP Spot 1: Replace with actual AJAX call
    /*
    fetch('api/check-appointment.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            appointmentId: appointmentId,
            email: email,
            phone: phone
        })
    })
    .then(response => response.json())
    .then(data => {
        hideLoading();
        
        if (data.success) {
            currentAppointment = data.appointment;
            displayAppointmentDetails(data.appointment);
        } else {
            showNotFound(data.message);
        }
    })
    .catch(error => {
        hideLoading();
        showError('Failed to check appointment. Please try again.');
    });
    */
    
    // Demo implementation (remove when PHP is ready)
    setTimeout(() => {
        hideLoading();
        
        if (demoAppointments[appointmentId]) {
            const appointment = demoAppointments[appointmentId];
            
            // Verify email matches (in real app, also verify phone if provided)
            if (appointment.email.toLowerCase() === email.toLowerCase()) {
                currentAppointment = appointment;
                displayAppointmentDetails(appointment);
            } else {
                showNotFound('Email does not match the appointment record.');
            }
        } else {
            showNotFound('Appointment not found with the provided ID.');
        }
    }, 1500);
}

function displayAppointmentDetails(appointment) {
    // Hide other sections
    document.getElementById('detailsSection').style.display = 'none';
    document.getElementById('notFoundSection').style.display = 'none';
    
    // Update all fields
    document.getElementById('displayAppointmentId').textContent = appointment.id;
    document.getElementById('patientName').textContent = appointment.patientName;
    document.getElementById('displayEmail').textContent = appointment.email;
    document.getElementById('displayPhone').textContent = appointment.phone || 'Not provided';
    document.getElementById('appointmentReason').textContent = appointment.reason;
    document.getElementById('appointmentDate').textContent = appointment.appointmentDate;
    document.getElementById('appointmentTime').textContent = appointment.appointmentTime;
    document.getElementById('medicalCategory').textContent = appointment.category;
    document.getElementById('bookedDate').textContent = appointment.bookedDate;
    document.getElementById('doctorName').textContent = appointment.doctorName;
    document.getElementById('doctorSpecialty').textContent = appointment.doctorSpecialty;
    document.getElementById('doctorExperience').textContent = appointment.doctorExperience;
    document.getElementById('doctorStatus').textContent = appointment.doctorStatus;
    document.getElementById('medicalHistory').textContent = appointment.medicalHistory || 'No medical history provided';
    document.getElementById('currentStatus').textContent = appointment.currentStatus;
    document.getElementById('lastUpdated').textContent = appointment.lastUpdated;
    document.getElementById('doctorNotes').innerHTML = formatNotes(appointment.doctorNotes);
    document.getElementById('prescriptionDetails').innerHTML = formatPrescription(appointment.prescription);
    
    // Update status badge
    const statusBadge = document.getElementById('appointmentStatus');
    statusBadge.textContent = getStatusText(appointment.status);
    statusBadge.className = `status-badge status-${appointment.status}`;
    
    // Show details section with animation
    setTimeout(() => {
        document.getElementById('detailsSection').style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
}

function formatNotes(notes) {
    if (!notes || notes === 'No notes available yet.') {
        return '<p class="no-notes">No notes available yet. Notes will appear here after your consultation.</p>';
    }
    
    return notes.split('\n').map(line => `<p>${line}</p>`).join('');
}

function formatPrescription(prescription) {
    if (!prescription || prescription === 'No prescription has been issued yet.') {
        return '<p class="no-prescription">No prescription has been issued yet. Prescription details will appear here after your consultation.</p>';
    }
    
    return prescription.split('\n').map(line => `<p>${line}</p>`).join('');
}

function getStatusText(status) {
    const statusMap = {
        'pending': 'Pending',
        'confirmed': 'Confirmed',
        'waiting': 'Waiting',
        'completed': 'Completed',
        'cancelled': 'Cancelled'
    };
    
    return statusMap[status] || 'Pending';
}

function showLoading() {
    document.getElementById('loadingSection').style.display = 'block';
    document.getElementById('detailsSection').style.display = 'none';
    document.getElementById('notFoundSection').style.display = 'none';
}

function hideLoading() {
    document.getElementById('loadingSection').style.display = 'none';
}

function showNotFound(message) {
    document.getElementById('notFoundMessage').textContent = message;
    document.getElementById('notFoundSection').style.display = 'block';
    document.getElementById('detailsSection').style.display = 'none';
    
    // Scroll to not found section
    setTimeout(() => {
        document.getElementById('notFoundSection').scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

function showError(message) {
    alert(message); // In real app, use a better notification system
}

// ==================== ACTION FUNCTIONS ====================
function printAppointment() {
    if (!currentAppointment) return;
    
    // Create print content
    const printContent = `
        <div style="padding: 30px; font-family: Arial, sans-serif;">
            <h1 style="color: #185a9d; border-bottom: 2px solid #43cea2; padding-bottom: 10px;">
                <i class="fas fa-heartbeat"></i> Care Connect+ - Appointment Details
            </h1>
            
            <div style="margin: 20px 0; padding: 15px; background: #f8f9fa; border-radius: 5px;">
                <h2>Appointment ID: ${currentAppointment.id}</h2>
                <p>Printed on: ${new Date().toLocaleDateString()}</p>
            </div>
            
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                <tr>
                    <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Patient Name:</td>
                    <td style="padding: 10px; border: 1px solid #ddd;">${currentAppointment.patientName}</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Appointment Date:</td>
                    <td style="padding: 10px; border: 1px solid #ddd;">${currentAppointment.appointmentDate}</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Appointment Time:</td>
                    <td style="padding: 10px; border: 1px solid #ddd;">${currentAppointment.appointmentTime}</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Doctor:</td>
                    <td style="padding: 10px; border: 1px solid #ddd;">${currentAppointment.doctorName}</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Status:</td>
                    <td style="padding: 10px; border: 1px solid #ddd;">${getStatusText(currentAppointment.status)}</td>
                </tr>
            </table>
            
            <div style="margin-top: 30px; padding: 20px; border: 2px solid #185a9d; border-radius: 5px;">
                <h3 style="color: #185a9d;">Important Information</h3>
                <ul>
                    <li>Please arrive 15 minutes before your appointment</li>
                    <li>Bring your ID and insurance card</li>
                    <li>Bring any previous medical records</li>
                    <li>For emergencies, call +1 (555) 123-4567</li>
                </ul>
            </div>
            
            <div style="margin-top: 40px; text-align: center; color: #666; font-size: 12px;">
                <p>Care Connect+ Hospital Management System</p>
                <p>123 Medical Center Drive | +1 (555) 123-4567</p>
                <p>This is a computer-generated document. No signature required.</p>
            </div>
        </div>
    `;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>Appointment Details - ${currentAppointment.id}</title>
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
                <style>
                    @media print {
                        body { margin: 0; }
                        .no-print { display: none; }
                    }
                    button { display: none; }
                </style>
            </head>
            <body>
                ${printContent}
                <div class="no-print" style="text-align: center; margin: 20px;">
                    <button onclick="window.print()" style="padding: 10px 20px; background: #185a9d; color: white; border: none; border-radius: 5px; cursor: pointer;">
                        <i class="fas fa-print"></i> Print Now
                    </button>
                    <button onclick="window.close()" style="padding: 10px 20px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer; margin-left: 10px;">
                        Close Window
                    </button>
                </div>
                <script>
                    // Auto-print after loading
                    window.onload = function() {
                        setTimeout(() => {
                            window.print();
                        }, 500);
                    };
                </script>
            </body>
        </html>
    `);
    printWindow.document.close();
}

function rescheduleAppointment() {
    if (!currentAppointment) return;
    
    // PHP Spot 2: Redirect to booking page with appointment ID
    // window.location.href = `book.html?reschedule=${currentAppointment.id}`;
    
    // For demo
    showSuccess('Redirecting to booking page for rescheduling...');
    setTimeout(() => {
        window.location.href = 'book.html';
    }, 1500);
}

function cancelAppointment() {
    if (!currentAppointment) return;
    
    // Populate cancel modal with details
    const cancelDetails = document.getElementById('cancelDetails');
    cancelDetails.innerHTML = `
        <p><strong>Appointment ID:</strong> ${currentAppointment.id}</p>
        <p><strong>Date & Time:</strong> ${currentAppointment.appointmentDate} at ${currentAppointment.appointmentTime}</p>
        <p><strong>Doctor:</strong> ${currentAppointment.doctorName}</p>
    `;
    
    // Show cancel modal
    document.getElementById('cancelModal').classList.add('active');
}

function closeCancelModal() {
    document.getElementById('cancelModal').classList.remove('active');
    document.getElementById('cancelReason').value = '';
}

function confirmCancel() {
    const reason = document.getElementById('cancelReason').value;
    
    // PHP Spot 3: Send cancellation request
    /*
    fetch('api/cancel-appointment.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            appointmentId: currentAppointment.id,
            reason: reason,
            patientEmail: currentAppointment.email
        })
    })
    .then(response => response.json())
    .then(data => {
        closeCancelModal();
        if (data.success) {
            showSuccess('Appointment cancelled successfully. You will receive a confirmation email.');
            // Refresh the displayed status
            currentAppointment.status = 'cancelled';
            displayAppointmentDetails(currentAppointment);
        } else {
            showError(data.message);
        }
    });
    */
    
    // Demo implementation
    closeCancelModal();
    newSearch();
    showSuccess('Appointment cancelled successfully. You will receive a confirmation email.');
    
    // Update local status for demo
    currentAppointment.status = 'cancelled';
    currentAppointment.currentStatus = 'Cancelled by patient';
    currentAppointment.statusBadge = 'cancelled';
    displayAppointmentDetails(currentAppointment);
}

function contactSupport() {
    // PHP Spot 4: Could open support ticket or redirect
    window.location.href = 'mailto:support@careconnectplus.com?subject=Support%20for%20Appointment%20' + 
                          (currentAppointment ? currentAppointment.id : '');
}

function newSearch() {
    // Reset everything and show search form
    document.getElementById('detailsSection').style.display = 'none';
    document.getElementById('notFoundSection').style.display = 'none';
    document.getElementById('statusForm').reset();
    
    // Scroll to search form
    document.querySelector('.search-section').scrollIntoView({ behavior: 'smooth' });
}

function closeSuccessModal() {
    document.getElementById('successModal').classList.remove('active');
}

function showSuccess(message) {
    document.getElementById('successMessage').textContent = message;
    document.getElementById('successModal').classList.add('active');
}

// PHP Integration Points Summary:
// 1. checkAppointmentStatus() - Fetch appointment from database
// 2. rescheduleAppointment() - Redirect with appointment ID
// 3. confirmCancel() - Update appointment status in database
// 4. contactSupport() - Could create support ticket

// Initialize any animations
setTimeout(() => {
    document.querySelector('.status-hero').style.opacity = '1';
    document.querySelector('.search-section').style.opacity = '1';
}, 100);