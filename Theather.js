const API_KEY = "YOUR_GOOGLE_MAPS_API_KEY";

const form = document.querySelector("#cinema-form");
const radiusSelect = document.querySelector("#radius");
const statusText = document.querySelector("#status");
const cinemaName = document.querySelector("#cinema-name");
const address = document.querySelector("#address");
const rating = document.querySelector("#rating");
const cinemasList = document.querySelector("#cinemasList");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const selectedRadius = document.querySelector("#radius").value;
    const userLocation = "YOUR_USER_LOCATION"; // Replace with actual user location or use Geolocation API

    const url = `https://api.amctheatres.com - AMC Theatres Production APIs.`;
    radius.textContent = "Loading...";

    fetch(url)
        .then(response => response.json())
        .then(data => {
            radius.textContent = "";
            cinemasList.innerHTML = "";
            data.results.forEach(cinema => {
                const li = document.createElement("li");
                li.innerHTML = `
                    <h3>${cinema.name}</h3>
                    <p>${cinema.vicinity}</p>
                    <p>Rating: ${cinema.rating}</p>
                `;
                cinemasList.appendChild(li);
            });
        })
        .catch(error => {
            radius.textContent = "";
            cinemasList.innerHTML = "<p>Error fetching cinema data.</p>";
        });
});