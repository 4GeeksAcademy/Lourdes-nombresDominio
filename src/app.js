import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";



window.onload = function() {
  const nameDom = document.querySelector(".alert")
  nameDom.innerHTML = "";
  //write your code here
  let pronoun = ['la', 'super'];
  let adj = ['crujiente', 'gourmet'];
  let noun = ['burger', 'taco'];


  for(let p = 0; p < pronoun.length; p++){
  for(let a = 0; a < adj.length; a++){
  for(let n = 0; n < noun.length; n++){

      let domainName = pronoun[p] + adj[a] + noun[n] + ".com";

      nameDom.innerHTML += `<li>${domainName}</li>`;
     }
   }
  }
};
