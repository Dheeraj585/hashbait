function swapTheme() {
    // 1. Select the main div and the button
    const appDiv = document.getElementById("app");
    const swapBtn = document.getElementById("swap");

    // 2. Check if the current theme is 'day'
    if (appDiv.className === "day") {
        // Change to night theme
        appDiv.className = "night";
        swapBtn.className = "button_night";
    } else {
        // Change back to day theme
        appDiv.className = "day";
        swapBtn.className = "button_day";
    }
}