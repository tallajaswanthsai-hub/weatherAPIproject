const cityinput=document.querySelector(".city");
const weatherinfo=document.querySelector(".weather")
const datas=document.querySelector(".weatherdata")
const APIkey="ddcb6fcdba59c17f3ab580d719414c96";



weatherinfo.addEventListener("submit",async event=>{
    event.preventDefault();
 const city=cityinput.value;
    if(city){
try{
  const weatherdata=await getweatherinfo(city)
  displayweatherdata(weatherdata);
  
}
catch(error){
    
    displayerror(error);
}
    }
    else{
       
        displayerror(" please enter city") 
    }


});


async function getweatherinfo(city) {
  const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${APIkey}`;
  const geoResponse = await fetch(geoUrl);
  if (!geoResponse.ok) throw new Error("Could not fetch coordinates");
  const [location] = await geoResponse.json();
  if (!location) throw new Error("City not found");

  const { lat, lon } = location;
  const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${APIkey}`;
  const weatherResponse = await fetch(weatherUrl);
  if (!weatherResponse.ok) throw new Error("Could not fetch weather data");

  return await weatherResponse.json();
}
   


function displayweatherdata(data){
    datas.innerHTML="";
    
    const{name:city,
        main:{temp,humidity},
        weather:[{description,id}]}=data;

        const cityname=document.createElement("h1");
        cityname.textContent=city;
        cityname.classList.add("h1")
        datas.append(cityname)

        const tempdisplay=document.createElement("h2");
        tempdisplay.textContent=`${((temp-273.15)*(9/5)+32).toFixed(1)}°F`;
        tempdisplay.classList.add("h2")
        datas.append(tempdisplay)

        const humiditydisplay=document.createElement("p");
        humiditydisplay.textContent=`Humidity:${humidity}%`;
        humiditydisplay.classList.add("h2")
        datas.append(humiditydisplay)


 const descdisplay=document.createElement("h4");
        descdisplay.textContent=description;
        descdisplay.classList.add("h4")
        datas.append(descdisplay)

         const emojidisplay=document.createElement("p");
        emojidisplay.textContent=getemoji(id);
        emojidisplay.classList.add("emoji")
        datas.append(emojidisplay)
    }

   
function getemoji(id) {
  if (id >= 200 && id < 300) return "⛈️";
  else if (id >= 300 && id < 500) return "🌧️";
  else if (id >= 500 && id < 600) return "🌧️";
  else if (id >= 600 && id < 700) return "❄️";
  else if (id >= 700 && id < 800) return "🍃";
  else if (id === 800) return "☀️";
  else if (id > 800 && id <= 810) return "☁️";
  else return "❓";
}

    

    function displayerror(message){
        datas.innerHTML="";
        const errordisplay=document.createElement("p");
        errordisplay.textContent=`error:${message}`;
        errordisplay.classList.add("error")
        datas.append(errordisplay)
    }



