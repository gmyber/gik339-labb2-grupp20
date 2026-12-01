// Variabel 1
const checkbox = document.getElementById("divStyle");

// Variabel 2
const textfield = document.getElementsByClassName("textfield");

// Variabel 3
const button = document.querySelector("button");

// Variabel 4
const finalDiv = document.getElementById("final");


// Funktion från uppgift 5
function handleInput(event) {
    console.log(event.target);

    if (event.target.id === "content") {
        finalDiv.innerHTML = event.target.value;
    }
}


// Eventlyssnare för textfälten
for (let field of textfield) {
    field.addEventListener("input", handleInput);
}


// Eventlyssnare för checkboxen
checkbox.addEventListener("change", function () {
    finalDiv.style.backgroundColor = textfield[0].value;
});


// Eventlyssnare för knappen
button.addEventListener("click", function () {
    finalDiv.remove();
});