// script.js

async function getWeather() {

    const city = document.getElementById("city").value;

    const apiKey = "96bb13a9dda5675983a52feedb41c1a5";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    if(data.cod == 200){

        document.getElementById("weatherResult").style.display = "block";

        alert("City not found");
        document.getElementById("temp").innerText = data.main.temp + " °C";
        document.getElementById("desc").innerText = data.weather[0].description;
        document.getElementById("humidity").innerText = "Humidity: " + data.main.humidity + "%";

        const iconCode = data.weather[0].icon;
        document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    }else{
        alert("City not found");
    }
}
document.getElementById("city").addEventListener("keypress", function(e){
   if(e.key === "Enter"){
      getWeather();
   }
});