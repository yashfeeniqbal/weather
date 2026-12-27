var degree = +prompt("What is the temperature in your area")
// if elsee
if(degree <50 && degree >= 0){
    if(degree >= 40){
    document.write(
        "<div class='weather back-img-1'>" +
    "<i class='fa-solid fa-sun'></i>" +
    "<h1>Extremely hot!</h1>" + "<p>Stay hydrated and avoid direct sunlight.</p>" +"</div>")
    }
    else if(degree >=30){
        document.write(  "<div class='weather back-img-1'>" +"<i class='bi bi-sun'></i>" +
     "<h1>Very hot! Stay hydrated.</h1>"+ "<p> Stay hydrated and avoid direct sunlight</p>" + "</div>"  )
    }
    else if(degree >=25){
        document.write( "<div class='weather back-img-2'>" +"<i class='bi bi-cloud-sun'></i>"  +"<h1>	Warm and sunny! </h1>" + "<p>Enjoy the sunshine</p>" +"</div>")
    }
    else if(degree >=20){
        document.write("<div class='weather back-img-3'>" + "<i class='bi bi-clouds-fill'></i>" +"<h1>Nice and comfortable weather</h1>" + "<p>Not too hot, not too cold, just perfect!</p>" +"</div>")
    }
    else if(degree >=15){
        document.write( "<div class='weather back-img-4'>" +"<i class='bi bi-wind'></i>"  +"<h1>A little cool and pleasant.</h1>" + "<p>A perfect day to forget you're indoors!</p>" +"</div>")
    }else{
        document.write( "<div class='weather back-img-5'>" + "<i class='bi bi-cloud-snow-fill'></i>" +"<h1>Very cold outside.</h1>" + "<p>Carry a jacket; it's cold outside.</p>" +"</div>")
    }
}
   else{
    if(degree <=-1){
        document.write( "<div class='weather back-img-6'>" + "<i class='bi bi-snow3'></i>" +"<h1> Freezing cold! </h1>" +  + "<p>It's officially blanket-and-hot-chocolate weather</p>" +"</div>")
 
 } else{
    document.write( "<div class='weather back-img-7'>" + "<i class='bi bi-sun-fill'></i>" +"<h1>Heatwave conditions!</h1>" + "<p>Stepping outside feels like touching fire</p>" +"</div>")
 } 
  }