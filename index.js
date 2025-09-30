let text = document.getElementById("text");
let word = prompt("Input the word to be pluralized").toLowerCase().trim();
if(word !== ""){
    if(word.endsWith("y")){
     text.textContent = word.replace("y", "ies")
} else if (word.endsWith("x") || word.endsWith("sh")) {
      text.textContent = word + "es" 
} else {
         text.textContent = word + "s"
}; 
} else {
    text.textContent = "Please refresh the page and type in something"
}