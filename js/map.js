document.addEventListener('DOMContentLoaded', function() {
    // Destination Map (Leaflet.js)
    const destinationMap = document.getElementById('destination-map');
    if (destinationMap) {
        // Initialize map
        const map = L.map('destination-map').setView([3.2028, 73.2207], 12); // Maldives coordinates
        
        // Add tile layer (OpenStreetMap)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);
        
        // Add marker
        L.marker([3.2028, 73.2207]).addTo(map)
            .bindPopup('Your Luxury Resort in Maldives')
            .openPopup();
        
        // Add circle to represent the atoll
        L.circle([3.2028, 73.2207], {
            color: 'var(--primary)',
            fillColor: 'var(--primary-light)',
            fillOpacity: 0.3,
            radius: 5000
        }).addTo(map);
    }
    
    // Contact Map
    const contactMap = document.getElementById('contact-map');
    if (contactMap) {
        // Initialize map
        const map = L.map('contact-map').setView([25.2048, 55.2708], 15); // Dubai coordinates
        
        // Add tile layer (OpenStreetMap)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);
        
        // Add marker
        L.marker([25.2048, 55.2708]).addTo(map)
            .bindPopup('TravelWithSheikh Headquarters<br>123 Travel Street, Dubai')
            .openPopup();
    }
});