function getWeather() {
    const location = document.getElementById("locationInput").value;

    if (location === "") {
        alert("Please enter a city name");
        return;
    }

    const apiKey = "e7f810f8fbd747a596a94219252312";
    const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            const temp = data.current.temp_c;
            const city = data.location.name;
            const country = data.location.country;
            const condition = data.current.condition.text;

            document.getElementById("result").innerHTML = `
                <p><strong>${city}, ${country}</strong></p>
                <p>🌡 Temperature: ${temp} °C</p>
                <p>☁ Condition: ${condition}</p>
            `;
        })
        .catch(error => {
            document.getElementById("result").innerHTML =
                "❌ City not found. Please try again.";
        });
}
