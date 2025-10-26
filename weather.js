var searchbtn = document.getElementById("btn");
var city = document.getElementById("cityInputBox");
var displayCity = document.getElementById("cityDiplayName");
var celcious = document.getElementById("Degree");
var humi = document.getElementById("humidity");
var windspeed = document.getElementById("windspeed");
var image = document.getElementById("weatherImage");
var apiKey = "1e089edccc845c4e8fcbd9f2ef2a58ff";

function getWeatherData() {
  var cityName = city.value;
  fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`
  )
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      if (data.cod == 200) {
        displayCity.innerText = data.name;
        celcious.innerText = data.main.temp + "°c";
        humi.innerText = data.main.humidity + " " + "%";
        windspeed.innerText = data.wind.speed + " " + "kmph";
        image.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";
      } else {
        document.querySelector(".weather").style.display = "none";
        document.querySelector(".error").style.display = "block";
      }
    });
}

searchbtn.addEventListener("click", getWeatherData);
city.addEventListener("keydown", (e) => {
  if (e.key == "Enter") {
    getWeatherData();
  }
});
