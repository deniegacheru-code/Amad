// ====== Create Stars ======
const stars = document.getElementById("stars");

for(let i = 0; i < 150; i++){

    let star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random()*100 + "%";
    star.style.top = Math.random()*100 + "%";

    star.style.animationDuration =
        (1 + Math.random()*3) + "s";

    star.style.opacity = Math.random();

    stars.appendChild(star);

}

// ====== Typewriter ======

function typeWriter(element){

    const text = element.dataset.text;

    element.innerHTML = "";

    let i = 0;

    const typing = setInterval(()=>{

        if(i < text.length){

            element.innerHTML += text.charAt(i);

            i++;

        }else{

            clearInterval(typing);

        }

    },40);

}

// ====== First Page ======

typeWriter(document.querySelector("#page1 .typing"));

// ====== Page Switch ======

function nextPage(page){

    document.querySelectorAll(".page").forEach(p=>{
        p.classList.remove("active");
    });

    const current =
    document.getElementById("page"+page);

    current.classList.add("active");

    typeWriter(current.querySelector(".typing"));

}

// ====== Restart ======

function restart(){

    document.querySelectorAll(".page").forEach(p=>{
        p.classList.remove("active");
    });

    document.getElementById("page1")
        .classList.add("active");

    typeWriter(
        document.querySelector("#page1 .typing")
    );

}