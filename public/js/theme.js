const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
    if (document.body.classList.contains("dark")) {
        document.body.classList.remove("dark");
        document.body.classList.add("light");
    } else {
        document.body.classList.remove("light");
        document.body.classList.add("dark");
    }


    //Version compact de if/else
    toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});
