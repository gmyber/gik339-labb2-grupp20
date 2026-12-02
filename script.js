// Variabel 1
const styleCheckbox = document.getElementById("divStyle");

// Variabel 2
const addTextfield = document.getElementsByClassName("textfield");

// Variabel 3
const removeButton = document.querySelector("button");

// Variabel 4
const finalDiv = document.getElementById("final");


// Uppgift 5 Skapa en fördefinierad funktion
function handleInput(event) {
    console.log(event.target);

    if (event.target.id === "content") {
        finalDiv.innerHTML = event.target.value;
    }
}

// Uppgift 6 Koppla eventlyssnare

// Eventlyssnare till checkboxen
styleCheckbox.addEventListener("change", function () {
  const colorInput = document.getElementById("color");
  if (colorInput) {
    finalDiv.style.backgroundColor = colorInput.value;
  }
});

// Eventlyssnare till textfälten
for (const field of addTextfield) {
    field.addEventListener("input", handleInput);
}

// Eventlyssnare till knappen
removeButton.addEventListener("click", function () {
    finalDiv.remove();
});