const apiKey = "c86cc6a637c597013ff3cdc3300f9048"; // OpenWeatherMap API key
let chart;

function searchCity() {
    const city = document.getElementById("cityInput").value;
    if (!city) {
        alert("Enter a city name");
        return;
    }
    loadWeather(city);
}

async function loadWeather(city) {
    try {
        const res = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`
        );

        if (!res.ok) throw new Error("City not found");

        const data = await res.json();

        updateCurrent(data);
        updateChart(data);
        updateDays(data);

    } catch (err) {
        alert(err.message);
    }
}

function updateCurrent(data) {
    const current = data.list[0];

    document.getElementById("temp").innerText =
        Math.round(current.main.temp) + "°C";

    document.getElementById("condition").innerText =
        current.weather[0].description;

    document.getElementById("cityName").innerText =
        data.city.name + ", " + data.city.country;

    document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png`;

    document.getElementById("details").innerHTML =
        `Humidity: ${current.main.humidity}%<br>
         Wind: ${current.wind.speed} km/h`;

    document.getElementById("date").innerText =
        new Date(current.dt * 1000).toLocaleString();
}

function updateChart(data) {
    const hours = data.list.slice(0, 8).map(item =>
        new Date(item.dt * 1000).getHours() + ":00"
    );

    const temps = data.list.slice(0, 8).map(item => item.main.temp);

    if (chart) chart.destroy();

    chart = new Chart(document.getElementById("tempChart"), {
        type: "line",
        data: {
            labels: hours,
            datasets: [{
                data: temps,
                borderColor: "yellow",
                backgroundColor: "rgba(255,255,0,0.2)",
                fill: true
            }]
        },
        options: {
            plugins: { legend: { display: false } },
            scales: {
                x: { ticks: { color: "white" } },
                y: { ticks: { color: "white" } }
            }
        }
    });
}

function updateDays(data) {
    const daysDiv = document.getElementById("days");
    daysDiv.innerHTML = "";

    for (let i = 0; i < data.list.length; i += 8) {
        const d = data.list[i];
        daysDiv.innerHTML += `
            <div class="day">
                <p>${new Date(d.dt * 1000).toLocaleDateString("en-US", { weekday: "short" })}</p>
                <img src="https://openweathermap.org/img/wn/${d.weather[0].icon}@2x.png">
                <p>${Math.round(d.main.temp_max)}° / ${Math.round(d.main.temp_min)}°</p>
            </div>
        `;
    }
}
