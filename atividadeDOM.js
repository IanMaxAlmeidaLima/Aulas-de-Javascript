document.getElementById("button").addEventListener("click", function(){
    let createText = document.createElement("h2");
    createText.textContent = "Texto criado com JavaScript!";
    document.body.appendChild(createText);
})