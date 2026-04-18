

let yesEl = document.getElementById("yes")
let noEl = document.getElementById("no")
let messageEl = document.getElementById("message")



function answer(isYes){
    if (isYes){
        messageEl.innerText = "Great! Keep going!" 
document.querySelector(".card").style.backgroundColor = "green";
    }

    else {
        messageEl.innerText = "Practise more!" 
document.querySelector(".card").style.backgroundColor = "red";
    }
}

yesEl.addEventListener ("click", () =>answer(true));
noEl.addEventListener ("click", () =>answer(false));
