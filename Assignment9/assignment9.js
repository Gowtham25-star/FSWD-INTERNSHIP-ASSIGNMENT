async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const loading = document.getElementById("loading");
  const error = document.getElementById("error");
  const weatherResult = document.getElementById("weatherResult");

  // Replace with your OpenWeatherMap API key
  const apiKey = "YOUR_API_KEY";
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  // Reset UI
  loading.classList.remove("hidden");
  error.classList.add("hidden");
  weatherResult.classList.add("hidden");

  try {
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error("City not found!");
    }

    const data = await response.json();

    weatherResult.innerHTML = `
      <h3>${data.name}</h3>
      <p>Temperature: ${data.main.temp} °C</p>
      <p>Weather: ${data.weather[0].description}</p>
      <p>Humidity: ${data.main.humidity}%</p>
    `;

    weatherResult.classList.remove("hidden");

  } catch (err) {
    error.textContent = err.message;
    error.classList.remove("hidden");
  } finally {
    loading.classList.add("hidden");
  }
}