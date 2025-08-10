document.addEventListener('DOMContentLoaded', function() {
    // Booking Form Functionality
    const bookingForm = document.getElementById('travelerForm');
    const addTravelerBtn = document.getElementById('addTraveler');
    const additionalTravelers = document.getElementById('additionalTravelers');
    const roomTypeSelect = document.getElementById('room-type');
    const priceItems = document.querySelectorAll('.price-item span:last-child');
    const priceTotal = document.querySelector('.price-total span:last-child');
    
    if (bookingForm) {
        let travelerCount = 1;
        
        // Add traveler
        addTravelerBtn.addEventListener('click', function() {
            if (travelerCount >= 5) {
                alert('Maximum of 5 travelers allowed. Please contact us for larger groups.');
                return;
            }
            
            travelerCount++;
            
            const travelerCard = document.createElement('div');
            travelerCard.className = 'traveler-card';
            travelerCard.innerHTML = `
                <h4>Traveler ${travelerCount}</h4>
                <div class="form-row">
                    <div class="form-group">
                        <label for="first-name-${travelerCount}">First Name *</label>
                        <input type="text" id="first-name-${travelerCount}" required>
                    </div>
                    <div class="form-group">
                        <label for="last-name-${travelerCount}">Last Name *</label>
                        <input type="text" id="last-name-${travelerCount}" required>
                    </div>
                </div>
                <div class="form-group">
                    <label for="dob-${travelerCount}">Date of Birth *</label>
                    <input type="date" id="dob-${travelerCount}" required>
                </div>
                <button type="button" class="remove-traveler">
                    <i class="fas fa-times"></i> Remove
                </button>
            `;
            
            additionalTravelers.appendChild(travelerCard);
            
            // Add event listener to remove button
            const removeBtn = travelerCard.querySelector('.remove-traveler');
            removeBtn.addEventListener('click', function() {
                travelerCard.remove();
                travelerCount--;
                updatePrice();
            });
            
            updatePrice();
        });
        
        // Room type change
        if (roomTypeSelect) {
            roomTypeSelect.addEventListener('change', updatePrice);
        }
        
        // Update price summary
        function updatePrice() {
            const roomType = roomTypeSelect ? roomTypeSelect.value : 'sunset';
            let basePrice = 1299; // Default price for sunset villa
            
            switch (roomType) {
                case 'lagoon':
                    basePrice = 1499;
                    break;
                case 'beach':
                    basePrice = 1199;
                    break;
                case 'ocean':
                    basePrice = 1799;
                    break;
            }
            
            const totalPrice = basePrice * travelerCount;
            const taxes = 120 * travelerCount;
            const grandTotal = totalPrice + taxes;
            
            if (priceItems.length >= 2) {
                priceItems[0].textContent = `$${totalPrice}`;
                priceItems[1].textContent = `$${taxes}`;
                priceTotal.textContent = `$${grandTotal}`;
            }
        }
        
        // Initialize price
        updatePrice();
        
        // Form submission
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // In a real app, you would send the data to the server here
            // For this demo, we'll just redirect to a thank you page
            window.location.href = 'booking-confirmation.html';
        });
    }
});