const mytext = document.getElementById("age");
const mybutton = document.getElementById("mybuton");
const result = document.getElementById("result");

let age;

mybutton.onclick = function() {

    age = Number(mytext.value);

    if (age >= 18) {
        console.log("You are an adult.");
        result.innerHTML = "You are an adult.";
    }
    else {
        console.log("You are a minor.");
        result.innerHTML = "You are a minor.";
    }

}