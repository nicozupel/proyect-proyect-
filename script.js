// ===== FILTER FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const bookCards = document.querySelectorAll('.book-card');

    // Filter books by category
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const category = this.getAttribute('data-category');

            bookCards.forEach(card => {
                if (category === 'all') {
                    card.style.display = 'block';
                } else {
                    if (card.getAttribute('data-category') === category) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });

    // Load and display participant count
    loadParticipantCount();
});

// ===== PURCHASE FUNCTION =====
function buyBook(bookTitle, price) {
    // Alert explaining the purchase process
    alert(`📚 "${bookTitle}" - $${price} ARS\n\n` +
          `🎁 ¡Al comprar este libro, automáticamente participás del sorteo a París!\n\n` +
          `Métodos de pago:\n` +
          `1. Mercado Pago (Automático)\n` +
          `2. Transferencia Bancaria (Manual)\n\n` +
          `Por favor contactanos por WhatsApp o Instagram para completar tu compra.\n\n` +
          `Una vez confirmado el pago, tu nombre aparecerá en la lista de participantes.`);

    // Here you would redirect to payment or show payment options
    // For now, we'll show a simple message

    // Optional: Open WhatsApp or payment link
    // window.open('https://wa.me/YOURNUMBER?text=Quiero%20comprar%20' + encodeURIComponent(bookTitle), '_blank');
}

// ===== LOAD PARTICIPANT COUNT =====
function loadParticipantCount() {
    const counterElement = document.getElementById('participants-count');

    // Set default immediately to prevent blank screen
    if (counterElement) {
        counterElement.textContent = '0';
    }

    // Try to load from participants.json (optional)
    fetch('participants.json')
        .then(response => {
            if (!response.ok) throw new Error('No participants file');
            return response.json();
        })
        .then(data => {
            const count = data.participants ? data.participants.length : 0;
            if (counterElement) {
                counterElement.textContent = count;
            }
        })
        .catch(error => {
            // Silently fail - counter already shows 0
            console.log('Participants file not loaded, showing 0');
        });
}
