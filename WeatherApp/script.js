const apiKey = "6cd7cd358ae5e8fcb554e2828e18c0ed";

document.getElementById("search-btn").addEventListener("click", () => {
    const city = document.getElementById("city-input").value.trim();

    if (city === "") {
        alert("Πληκτρολόγησε όνομα πόλης!");
        return;
    }

    getWeather(city);
});

function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric&lang=el`;

    fetch(url)
        .then(res => res.json())
        .then(data => {

            if (Number(data.cod) !== 200) {
                document.getElementById("weather-result").innerHTML =
                    `<p>❌ Δεν βρέθηκε πόλη!</p>`;
                return;
            }

            const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

            const cityTime = new Date(Date.now() + data.timezone * 1000);

            const hours = cityTime.getUTCHours().toString().padStart(2, "0");
            const minutes = cityTime.getUTCMinutes().toString().padStart(2, "0");

            document.getElementById("weather-result").innerHTML = `
                <h3>${data.name}, ${data.sys.country}</h3>
                <img src="${iconUrl}" alt="${data.weather[0].description}">
                <p>🌡 Θερμοκρασία: ${data.main.temp}°C</p>
                <p>☁ Καιρός: ${data.weather[0].description}</p>
                <p>🕒 Τοπική ώρα: ${hours}:${minutes}</p>
                <p>💧 Υγρασία: ${data.main.humidity}%</p>
                <p>💨 Άνεμος: ${data.wind.speed} m/s</p>
            `;
        })
        .catch(err => {
            console.error(err);
            document.getElementById("weather-result").innerHTML =
                `<p>⚠ Σφάλμα σύνδεσης</p>`;
        });
}
