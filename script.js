function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        window.location.href = "categories.html";
    } else {
        document.getElementById("message").innerText = "Invalid Login";
        document.getElementById("message").style.color = "red";
    }
}

function goTo(page) {
    window.location.href = page;
}
