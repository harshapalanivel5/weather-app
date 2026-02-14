async function find(){
    const city = document.getElementById("city").value;
    const weather = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=a9ab6ebaa2ec1e10c42a2ce33ac12996&units=metric`);
    const data = await weather.json();

    const temp = document.getElementById("temp");
    const hum = document.getElementById("hum");
    const wind = document.getElementById("wind");

    temp.innerText =data.main.temp;
    hum.innerText = data.main.humidity;
    wind.innerText = data.wind.speed;

}