// Global variable to store all participants
let allParticipants = [];
let raffleData = {};

// Load participants when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadParticipants();
});

// Load participants from JSON file
function loadParticipants() {
    fetch('participants.json')
        .then(response => response.json())
        .then(data => {
            allParticipants = data.participants || [];
            raffleData = data;
            displayParticipants(allParticipants);
            updateStats(data);
        })
        .catch(error => {
            console.error('Error loading participants:', error);
            document.getElementById('participantsBody').innerHTML = `
                <tr>
                    <td colspan="6" class="no-results">
                        No se pudieron cargar los participantes. Asegúrate de que el archivo participants.json existe.
                    </td>
                </tr>
            `;
        });
}

// Display participants in table
function displayParticipants(participants) {
    const tbody = document.getElementById('participantsBody');

    if (participants.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="no-results">
                    No hay participantes todavía. ¡Sé el primero en comprar un libro!
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = participants.map((participant, index) => `
        <tr>
            <td><strong>${index + 1}</strong></td>
            <td>${participant.name}</td>
            <td>${participant.username || '-'}</td>
            <td>${participant.book}</td>
            <td>${formatDate(participant.date)}</td>
            <td><span class="ticket-badge">${participant.tickets} ticket${participant.tickets > 1 ? 's' : ''}</span></td>
        </tr>
    `).join('');
}

// Filter participants based on search input
function filterParticipants() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();

    const filtered = allParticipants.filter(participant => {
        return (
            participant.name.toLowerCase().includes(searchTerm) ||
            participant.email.toLowerCase().includes(searchTerm) ||
            (participant.username && participant.username.toLowerCase().includes(searchTerm)) ||
            participant.book.toLowerCase().includes(searchTerm)
        );
    });

    displayParticipants(filtered);
}

// Update statistics
function updateStats(data) {
    // Total participants
    document.getElementById('totalParticipants').textContent = data.participants.length;

    // Total tickets
    const totalTickets = data.participants.reduce((sum, p) => sum + p.tickets, 0);
    document.getElementById('totalTickets').textContent = totalTickets;

    // Days remaining
    const raffleDate = new Date(data.raffle_date);
    const today = new Date();
    const daysRemaining = Math.ceil((raffleDate - today) / (1000 * 60 * 60 * 24));
    document.getElementById('daysRemaining').textContent = daysRemaining > 0 ? daysRemaining : '¡Hoy!';
}

// Format date to readable format
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('es-ES', options);
}
