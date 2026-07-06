const api_key = "e5f828a2"

const input = document.getElementById("movieName");
const button = document.getElementById("FetchBtn");
const poster = document.getElementById("poster");
const info = document.getElementById("info")
const error = document.getElementById("error")

const showerror=(msg)=>{
    error.textContent=msg;
}

const clearUI=()=>{
    showerror("");
    poster.style.display="none";
    info.innerHTML="";
}

async function getMovie() {
    clearUI();

    const MovieName=input.value.trim();
    if(!MovieName){
        showerror("Enter the Movie Name")
        return;
    }
    const url = `http://www.omdbapi.com/?apikey=${api_key}&t=${encodeURIComponent(MovieName)}&plot=short`;
    
    try{
        const res=await fetch(url,{cache:"no-store"});
        const text=await res.text();

        let data;
        try{
            data=JSON.parse(text);
        }
        catch{
            throw new Error("Invalid JSON response")
        }
        if(!res.ok || data.Response==="False"){
            throw new Error(data.Error || `HTTP${res.status}`);
        }
        if(data.Poster && data.Poster !=="N/A"){
            poster.src=data.Poster;
            poster.style.display="Block";
            poster.style.width="300px";
            poster.style.height="350px";
        }
        info.innerHTML=`<strong>${data.Title || "-"}</strong>
        (${data.Year || "-"})<br>
        IMDb:${data.imdbRating || "-"}<br>
        Genre:${data.Genre || "-"}<br>
        Language:${data.Language || "-"}<br>
        Plot:${data.Plot || "-" }
        `
    }
    catch(error){
        showerror(error.message || "Something went Wrong")
    }
}

button.addEventListener("click",getMovie)
input.addEventListener("keydown",(e)=>e.key==="Enter" &&  getMovie());