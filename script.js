window.alert("Welcome to my portfolio website! I hope you enjoy exploring it.");

window.onload = function () {
    updatePortfolioName();
    console.log("The script has started running.");
};

function updatePortfolioName() {
    const nameElements = document.getElementsByClassName("Name");

    for (const element of nameElements) {
        element.innerHTML = "Mark Angelo Billones Dizon";
        element.style.fontSize = "24px";
        element.style.color = "#ff0000";
        element.style.backgroundColor = "lightblue";
    }
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

function showInfo() {
    window.alert("Name: Mark Angelo B. Dizon\nEmail: brianacebelarmino@gmail.com");
}
