const MenuButton = document.getElementById("Menu");
const MenuUI = document.getElementsByClassName("Menu")[0];

const PastriesButton = document.getElementById("Pastries");
const PastriesUI = document.getElementsByClassName("Pastries")[0];

const ContactButton = document.getElementById("Contact");
const ContactUI = document.getElementsByClassName("Contact")[0];

const HomeButton = document.getElementById("Home");
const HomeUI = document.getElementsByClassName("Home")[0];

let currentUI = HomeUI

function ShowUI(NewUI) {
    if (currentUI) {
        currentUI.style.display = "none"
    }

    NewUI.style.display = "block";
    currentUI = NewUI;
}



MenuButton.addEventListener("click",() => ShowUI(MenuUI));
PastriesButton.addEventListener("click",() =>  ShowUI(PastriesUI));
ContactButton.addEventListener("click",() => ShowUI(ContactUI));
HomeButton.addEventListener("click",() => ShowUI(HomeUI));