
const themeBtn = document.getElementById("themeBtn");

let savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "Light mode";
} else {
    document.body.classList.remove("dark");
    themeBtn.textContent = "Dark mode";
}

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light mode";
        localStorage.setItem("theme", "dark");
    } else {
        themeBtn.textContent = "Dark mode";
        localStorage.setItem("theme", "light");
    }

});
