
import "./styles.css";
import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadAbout } from "./about.js";


const content = document.getElementById("content");

const homeBtn = document.querySelector(".home-btn");

const menuBtn = document.querySelector(".menu-btn");

const aboutBtn = document.querySelector(".about-btn");

    
homeBtn.addEventListener('click', ()=> {
    content.innerHTML = '';
    loadHome();
})

    
menuBtn.addEventListener('click', ()=> {
    content.innerHTML = '';
    loadMenu();
})

aboutBtn.addEventListener('click', ()=> {
    content.innerHTML = '';
    loadAbout();
})

loadHome();


console.log("inside src/index.js");
