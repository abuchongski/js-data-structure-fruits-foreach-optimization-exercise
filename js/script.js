"use strict";

const fruitListContent = document.querySelector(".fruitList"); 
let content = ""; 


const fruits = ["Apple", "Banana", "Orange", "Mango", "Strawberry"];

fruits.forEach(fruit => {
    content += `<li>${fruit}</li>`; 
});


fruitListContent.innerHTML = content;


