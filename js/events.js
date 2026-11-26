const eventsData = [
    {
        id: 1,
        name: "Web Development Workshop",
        category: "Technical Workshop",
        date: "2026-12-10",
        venue: "Computer Lab",
        description: "Learn HTML, CSS and JavaScript through practical sessions.",
        fee: 100,
        image: "images/workshop.jpg"
    },
    {
        id: 2,
        name: "Technology Seminar",
        category: "Seminar",
        date: "2026-12-15",
        venue: "Main Auditorium",
        description: "Explore the latest developments in technology and innovation.",
        fee: 50,
        image: "images/seminar.jpg"
    },
    {
        id: 3,
        name: "Coding Competition",
        category: "Coding Competition",
        date: "2026-12-20",
        venue: "Programming Lab",
        description: "Test your programming skills and compete with other students.",
        fee: 150,
        image: "images/competition.jpg"
    },
    {
        id: 4,
        name: "Cultural Fest",
        category: "Cultural Event",
        date: "2026-12-25",
        venue: "College Ground",
        description: "Enjoy music, dance and other cultural performances.",
        fee: 100,
        image: "images/banner.jpg"
    },
    {
        id: 5,
        name: "Career Guidance Session",
        category: "Career Development",
        date: "2026-12-28",
        venue: "Seminar Hall",
        description: "Get career guidance and placement preparation tips.",
        fee: 0,
        image: "images/career.png"
    }
];

function displayEvents(eventList) {

    const container = document.getElementById("eventContainer");

    if (!container) return;

    container.innerHTML = "";

    if (eventList.length === 0) {
        container.innerHTML = "<p>No matching events found.</p>";
        return;
    }

    eventList.forEach(function(event) {

        const card = document.createElement("div");
        card.className = "event-card";

        card.innerHTML = `
            <img src="${event.image}" alt="${event.name}">

            <h3>${event.name}</h3>

            <p class="category">${event.category}</p>

            <p><strong>Date:</strong> ${event.date}</p>

            <p><strong>Venue:</strong> ${event.venue}</p>

            <p>${event.description}</p>

            <p><strong>Registration Fee:</strong> ₹${event.fee}</p>

            <div class="card-actions">
                <button class="view-btn"
                    onclick="viewDetails(${event.id})">
                    View Details
                </button>

                <button class="btn"
                    onclick="registerEvent(${event.id})">
                    Register Now
                </button>
            </div>
        `;

        container.appendChild(card);
    });
}

function filterEvents() {

    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");

    if (!searchInput || !categoryFilter) return;

    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredEvents = eventsData.filter(function(event) {

        const matchesName = event.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            event.category === selectedCategory;

        return matchesName && matchesCategory;
    });

    displayEvents(filteredEvents);
}

function viewDetails(id) {

    const event = eventsData.find(function(item) {
        return item.id === id;
    });

    if (event) {
        alert(
            "Event Details\n\n" +
            "Name: " + event.name + "\n" +
            "Category: " + event.category + "\n" +
            "Date: " + event.date + "\n" +
            "Venue: " + event.venue + "\n" +
            "Description: " + event.description + "\n" +
            "Fee: ₹" + event.fee
        );
    }
}

function registerEvent(id) {
    window.location.href = "registrations.html?event=" + id;
}

document.addEventListener("DOMContentLoaded", function() {
    displayEvents(eventsData);
});
