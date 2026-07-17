 // Typing Effect

const text = "Frontend Developer";

const heading = document.querySelector(".hero h2");

let i = 0;


function typeEffect(){

    if(i < text.length){

        heading.innerHTML += text.charAt(i);

        i++;

        setTimeout(typeEffect,120);

    }

}


heading.innerHTML = "";

typeEffect();






// Navbar Shadow on Scroll

const header = document.querySelector("header");


window.addEventListener("scroll",()=>{


    if(window.scrollY > 50){

        header.style.boxShadow =
        "0 10px 30px rgba(236,72,153,0.25)";

    }

    else{

        header.style.boxShadow =
        "0 8px 30px rgba(236,72,153,0.15)";

    }


});







// Smooth Scroll

document.querySelectorAll('a[href^="#"]')
.forEach(link=>{


    link.addEventListener("click",function(e){


        e.preventDefault();


        document.querySelector(
        this.getAttribute("href")
        ).scrollIntoView({

            behavior:"smooth"

        });


    });


});







// Contact Link Message

const emailLink = document.querySelector(
'#contact a[href^="mailto"]'
);


if(emailLink){


emailLink.addEventListener("click",()=>{

    console.log(
    "Opening email for Zare Suman Niaz"
    );

});


}







// Dynamic Footer Year

const footer = document.querySelector("footer p");


if(footer){

footer.innerHTML =
`© ${new Date().getFullYear()} Zare Suman Niaz | Frontend Developer`;

}



console.log(
"Zare Suman Niaz Portfolio Loaded Successfully 🚀"
);