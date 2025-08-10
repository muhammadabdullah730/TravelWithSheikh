document.addEventListener('DOMContentLoaded', function() {
    // Destination Filters
    const regionFilter = document.getElementById('region-filter');
    const typeFilter = document.getElementById('type-filter');
    const priceFilter = document.getElementById('price-filter');
    const resetFilters = document.getElementById('reset-filters');
    const destinationCards = document.querySelectorAll('.destination-card');
    
    if (regionFilter && destinationCards.length) {
        // Apply filters
        function applyFilters() {
            const regionValue = regionFilter.value;
            const typeValue = typeFilter.value;
            const priceValue = priceFilter.value;
            
            destinationCards.forEach(card => {
                const cardRegion = card.getAttribute('data-region');
                const cardType = card.getAttribute('data-type');
                const cardPrice = card.getAttribute('data-price');
                
                const regionMatch = regionValue === 'all' || cardRegion === regionValue;
                const typeMatch = typeValue === 'all' || cardType === typeValue;
                const priceMatch = priceValue === 'all' || cardPrice === priceValue;
                
                if (regionMatch && typeMatch && priceMatch) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Show/hide category titles based on visible cards
            document.querySelectorAll('.destination-category').forEach(category => {
                const categoryId = category.id;
                const hasVisibleCards = Array.from(category.querySelectorAll('.destination-card'))
                    .some(card => card.style.display !== 'none');
                
                const categoryTitle = document.querySelector(`.category-title[data-category="${categoryId}"]`);
                if (categoryTitle) {
                    categoryTitle.parentElement.style.display = hasVisibleCards ? 'block' : 'none';
                }
            });
        }
        
        // Event listeners
        regionFilter.addEventListener('change', applyFilters);
        typeFilter.addEventListener('change', applyFilters);
        priceFilter.addEventListener('change', applyFilters);
        
        // Reset filters
        resetFilters.addEventListener('click', function() {
            regionFilter.value = 'all';
            typeFilter.value = 'all';
            priceFilter.value = 'all';
            applyFilters();
        });
        
        // Initialize
        applyFilters();
    }
});