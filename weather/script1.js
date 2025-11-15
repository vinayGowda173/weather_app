input=document.getElementById('city');
but=document.getElementById("search")
temp=document.getElementById("temp")
min=document.getElementById("mt")
max=document.getElementById("xt")
document.getElementById("ft")
but.addEventListener('click',getinfo)
card=document.querySelector("body");


async function getinfo() {
    let city=input.value;
    let info= await fetch(`https://api.weatherapi.com/v1/current.json?key=57c570fd7c8f4f2283a44945240712&q=${city}&aqi=yes&units=metric`)
    let res=await info.json();
  
    temp.value=`${res.current.temp_c}`;
    mt.value=res.current.wind_kph;
    xt.value=res.current.pressure_mb;
    ft.value=res.current.humidity;
    const t=Number(temp.value);
    if (t < 15){
       card.style.backgroundImage = `url('https://i.pinimg.com/474x/a9/28/87/a9288766a4d0d1cb06da5133c83488ed.jpg')`;
       card.style.backgroundSize='cover';
    }
    else if(t >15 && t<25){
       card.style.backgroundImage = `url('https://i.pinimg.com/736x/ef/fc/78/effc78cb066b71197672027362aa5a3c.jpg')`;
       card.style.backgroundSize='cover';
    }
    else if(t>25){
        card.style.backgroundImage = `url('https://i.pinimg.com/736x/b1/a1/f3/b1a1f393f5a573d61113a0852c153ca4.jpg')`;
        card.style.backgroundSize='cover';
    }

}