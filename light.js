var btn = document.querySelector("#btn");
var container = document.querySelector("#container");
var icon = document.querySelector("#icon");

btn.addEventListener("click", function(){

    if(container.classList.contains("light")){

        container.classList.remove("light");
        icon.classList.remove("ri-lightbulb-fill");
        icon.classList.add("ri-lightbulb-line");
        btn.textContent = "ON";

    }
    else{

        container.classList.add("light");
        icon.classList.remove("ri-lightbulb-line");
        icon.classList.add("ri-lightbulb-fill");
        btn.textContent = "OFF";

    }

});