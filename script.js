
/* car information */

const cars = [
    {
        name: "Honda Civic Type R",
        category: "JDM",
        year: 2024,
        horsepower: 315,
        image: "images/civic.jpg",
        description: "A high-performance hatchback known for its handling and turbocharged engine.",
        engine: "2.0L Turbocharged Inline-4"
    },
    {
        name: "Nissan GT-R R35",
        category: "JDM",
        year: 2024,
        horsepower: 565,
        image: "images/gtr.jpg",
        description: "A powerful all-wheel-drive sports car known for its incredible acceleration.",
        engine: "3.8L Twin-Turbo V6"
    },
    {
        name: "Toyota GR Supra",
        category: "JDM",
        year: 2023,
        horsepower: 382,
        image: "images/supra.jpg",
        description: "A modern sports car combining sharp styling with impressive performance.",
        engine: "3.0L Turbocharged Inline-6"
    },
    {
        name: "Mazda RX-7 FD",
        category: "JDM",
        year: 1995,
        horsepower: 255,
        image: "images/rx7.jpg",
        description: "A very iconic Japanese sports car famous for its rotary engine.",
        engine: "1.3L Twin-Turbo Rotary"
    },
    {
        name: "Porsche 911 GT3 RS",
        category: "European",
        year: 2024,
        horsepower: 518,
        image: "images/porsche.jpg",
        description: "A track-focused sports car designed for exceptional handling and speed.",
        engine: "4.0L Naturally Aspirated Flat-6"
    },
    {
        name: "BMW M3 Competition",
        category: "European",
        year: 2024,
        horsepower: 503,
        image: "images/bmw.jpg",
        description: "A performance sedan combining everyday practicality with serious power.",
        engine: "3.0L Twin-Turbo Inline-6"
    },
    {
        name: "Chevrolet Corvette C8",
        category: "American",
        year: 2024,
        horsepower: 495,
        image: "images/corvette.jpg",
        description: "A mid-engine American sports car with bold styling and quick performance.",
        engine: "6.2L Naturally Aspirated V8"
    },
    {
        name: "Ford Mustang GT",
        category: "American",
        year: 2024,
        horsepower: 480,
        image: "images/mustang.jpg",
        description: "An iconic American muscle car powered by a naturally aspirated V8.",
        engine: "5.0L Naturally Aspirated V8"
    }
];


// get html elements

const carGallery = document.getElementById("carGallery");
const carCount = document.getElementById("carCount");
const filterButtons = document.querySelectorAll(".filter-btn");
const sortCars = document.getElementById("sortCars");

const carModal = document.getElementById("carModal");
const modalDetails = document.getElementById("modalDetails");
const closeModal = document.getElementById("closeModal");

let currentCategory = "all";
let currentSort = "default";
let renderTimer;


// display cards

function displayCars(animate = false) {

    let filteredCars = [...cars];

    if (currentCategory !== "all") {
        filteredCars = filteredCars.filter(function(car) {
            return car.category === currentCategory;
        });
    }

    if (currentSort === "az") {
        filteredCars.sort(function(a, b) {
            return a.name.localeCompare(b.name);
        });
    }

    function renderCars() {

        carGallery.innerHTML = "";

        carCount.textContent = filteredCars.length + " VEHICLES";

        filteredCars.forEach(function(car) {

            const carCard = document.createElement("div");

            carCard.classList.add("car-card");

            carCard.innerHTML = `
                <img src="${car.image}" alt="${car.name}">

                <div class="car-info">

                    <span class="car-category">${car.category}</span>

                    <h3>${car.name}</h3>

                    <p class="car-description">${car.description}</p>

                    <div class="car-specs">

                        <div class="spec">
                            <span class="spec-label">Year</span>
                            <span class="spec-value">${car.year}</span>
                        </div>

                        <div class="spec">
                            <span class="spec-label">Horsepower</span>
                            <span class="spec-value">${car.horsepower} HP</span>
                        </div>

                    </div>
                </div>
            `;

            carGallery.appendChild(carCard);

            carCard.addEventListener("click", function() {
                showDetails(car);
            });

            if (animate) {
                carCard.classList.add("fade-in");
            }

        });

    }

    clearTimeout(renderTimer);

    if (animate) {

        const cards = carGallery.querySelectorAll(".car-card");

        cards.forEach(function(card) {
            card.classList.add("fade-out");
        });

        renderTimer = setTimeout(function() {
            renderCars();
        }, 300);

    } else {
        renderCars();
    }

}


/* filter cars */

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentCategory = button.dataset.category;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayCars(true);

    });

});


/* sort cars */

sortCars.addEventListener("change", function() {

    currentSort = sortCars.value;

    displayCars(true);

});


/* show car details */

function showDetails(car) {

    modalDetails.innerHTML = `
        <img src="${car.image}" alt="${car.name}">

        <p class="car-category">${car.category}</p>

        <h2>${car.name}</h2>

        <p class="car-description">${car.description}</p>

        <div class="car-specs">

            <div class="spec">
                <span class="spec-label">Year</span>
                <span class="spec-value">${car.year}</span>
            </div>

            <div class="spec">
                <span class="spec-label">Horsepower</span>
                <span class="spec-value">${car.horsepower} HP</span>
            </div>

        </div>

        <p style="margin-top: 20px;">
            <strong>Engine:</strong> ${car.engine}
        </p>
    `;

    carModal.style.display = "flex";

}


/* close modal */

closeModal.addEventListener("click", function() {
    carModal.style.display = "none";
});

carModal.addEventListener("click", function(event) {

    if (event.target === carModal) {
        carModal.style.display = "none";
    }

});


/* initial display */

displayCars();
