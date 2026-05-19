async function getWeather(){

  const city =
  document.getElementById("search").value.trim();

  if(city === "") return;

  document.getElementById("loading").innerHTML =
  "Loading Weather...";

  try{

    const response =
    await fetch(
      `https://wttr.in/${city}?format=j1`
    );

    const data =
    await response.json();

    const current =
    data.current_condition[0];

    document.getElementById("loading").innerHTML = "";

    document.getElementById("city").innerHTML =
    city;

    document.getElementById("date").innerHTML =
    new Date().toDateString();

    document.getElementById("temp").innerHTML =
    current.temp_C + "°C";

    document.getElementById("condition").innerHTML =
    current.weatherDesc[0].value;

    document.getElementById("humidity").innerHTML =
    current.humidity + "%";

    document.getElementById("wind").innerHTML =
    current.windspeedKmph + " km/h";

    document.getElementById("feels").innerHTML =
    current.FeelsLikeC + "°C";

    document.getElementById("pressure").innerHTML =
    current.pressure + " hPa";

  }

  catch(error){

    document.getElementById("loading").innerHTML =
    "Something Went Wrong ❌";

  }

}