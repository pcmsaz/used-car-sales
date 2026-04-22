// Sample car inventory data
const cars = [
    {
        id: 1,
        make: 'Toyota',
        model: 'Camry',
        year: 2022,
        price: 18500,
        mileage: 25000,
        transmission: 'Automatic',
        fuel: 'Hybrid',
        emoji: '🚗'
    },
    {
        id: 2,
        make: 'Honda',
        model: 'Accord',
        year: 2021,
        price: 17200,
        mileage: 32000,
        transmission: 'Automatic',
        fuel: 'Gasoline',
        emoji: '🚙'
    },
    {
        id: 3,
        make: 'Ford',
        model: 'F-150',
        year: 2020,
        price: 24800,
        mileage: 45000,
        transmission: 'Automatic',
        fuel: 'Gasoline',
        emoji: '🚙'
    },
    {
        id: 4,
        make: 'BMW',
        model: '3 Series',
        year: 2019,
        price: 28500,
        mileage: 55000,
        transmission: 'Automatic',
        fuel: 'Gasoline',
        emoji: '🚗'
    },
    {
        id: 5,
        make: 'Tesla',
        model: 'Model 3',
        year: 2021,
        price: 35000,
        mileage: 38000,
        transmission: 'Automatic',
        fuel: 'Electric',
        emoji: '⚡'
    },
    {
        id: 6,
        make: 'Chevrolet',
        model: 'Silverado',
        year: 2020,
        price: 26200,
        mileage: 52000,
        transmission: 'Automatic',
        fuel: 'Gasoline',
        emoji: '🚙'
    },
    {
        id: 7,
        make: 'Mazda',
        model: 'CX-5',
        year: 2022,
        price: 22500,
        mileage: 18000,
        transmission: 'Automatic',
        fuel: 'Gasoline',
        emoji: '🚗'
    },
    {
        id: 8,
        make: 'Volkswagen',
        model: 'Golf',
        year: 2020,
        price: 14500,
        mileage: 48000,
        transmission: 'Automatic',
        fuel: 'Gasoline',
        emoji: '🚗'
    }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    displayCars(cars);
});

// Display cars in the grid
function displayCars(carsToDisplay) {
    const carsGrid = document.getElementById('carsGrid');
    carsGrid.innerHTML = '';

    if (carsToDisplay.length === 0) {
        carsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No vehicles found matching your criteria.</p>';
        return;
    }

    carsToDisplay.forEach(car => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.innerHTML = `
            <div class="car-image">${car.emoji}</div>
            <div class="car-details">
                <div class="car-title">${car.year} ${car.make} ${car.model}</div>
                <div class="car-specs">
                    <span>📍 Mileage: ${car.mileage.toLocaleString()} mi</span>
                    <span>⚙️ ${car.transmission}</span>
                    <span>⛽ ${car.fuel}</span>
                    <span>📦 ${car.year}</span>
                </div>
                <div class="car-price">$${car.price.toLocaleString()}</div>
                <button class="view-details-btn" onclick="showDetails(${car.id})">View Details</button>
            </div>
        `;
        carsGrid.appendChild(carCard);
    });
}

// Filter cars based on search criteria
function filterCars() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const priceFilter = document.getElementById('priceFilter').value;

    let filtered = cars.filter(car => {
        const matchesSearch = 
            car.make.toLowerCase().includes(searchTerm) ||
            car.model.toLowerCase().includes(searchTerm) ||
            car.year.toString().includes(searchTerm);

        const matchesPrice = !priceFilter || car.price <= parseInt(priceFilter);

        return matchesSearch && matchesPrice;
    });

    displayCars(filtered);
}

// Show car details (can be expanded with a modal)
function showDetails(carId) {
    const car = cars.find(c => c.id === carId);
    alert(`${car.year} ${car.make} ${car.model}\n\nPrice: $${car.price.toLocaleString()}\nMileage: ${car.mileage.toLocaleString()} miles\nTransmission: ${car.transmission}\nFuel Type: ${car.fuel}\n\nThank you for your interest! Contact us for more details.`);
}

// Handle contact form submission
function handleSubmit(event) {
    event.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    event.target.reset();
}

// Real-time search as user types
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keyup', filterCars);
    }
});
