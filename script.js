window.alert("Welcome to my portfolio website! I hope you enjoy exploring it.");

window.onload = function () {
    applySavedTheme();
    updatePortfolioName();
    console.log("The script has started running.");
};

function applySavedTheme() {
    if (localStorage.getItem("darkMode") === "enabled") {
        document.body.classList.add("dark-mode");
    }
}

function updatePortfolioName() {
    const nameElements = document.getElementsByClassName("Name");

    for (const element of nameElements) {
        element.textContent = "Mark Angelo Billones Dizon";
    }
}

function toggleDarkMode() {
    const isDarkMode = document.body.classList.toggle("dark-mode");
    localStorage.setItem("darkMode", isDarkMode ? "enabled" : "disabled");
}

function showInfo() {
    window.alert("Name: Mark Angelo B. Dizon\nEmail: brianacebelarmino@gmail.com\nContact Number: (+63) 0931 975 7263\nFacebook: Mark Angelo Dizon\nGitHub: https://github.com/markangelodizon\nLinkedIn: https://www.linkedin.com/in/mark-angelo-dizon-0a1b4b1b9/");
}

function showCollabInfo() {
    window.alert("If you want to collaborate with me, please contact me via email at brianacebelarmino@gmail.com");
}
