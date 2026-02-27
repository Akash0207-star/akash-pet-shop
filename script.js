function login() {
    var username = document.getElementById("username").value.trim();
    var password = document.getElementById("password").value.trim();
    var error = document.getElementById("error");

    if (username === "akachu" && password === "1234") {
        document.getElementById("loginSection").style.display = "none";
        document.getElementById("petSection").style.display = "block";
        error.innerHTML = "";
    } else {
        error.innerHTML = "Invalid Username or Password!";
    }
}

function logout() {
    location.reload();
}

function generateBill() {
    var checkboxes = document.querySelectorAll(".pet-card input[type='checkbox']");
    var total = 0;
    var billHTML = "<h2 style='color:gold'>Bill Preview</h2><ul>";

    checkboxes.forEach(function(cb) {
        if (cb.checked) {
            total += parseInt(cb.value);
            billHTML += "<li>" + cb.getAttribute("data-name") + " - $" + cb.value + "</li>";
        }
    });

    billHTML += "</ul>";
    billHTML += "<h3>Total Amount: $" + total + "</h3>";
    billHTML += "<button onclick='printBill()'>Print Bill</button>";

    document.getElementById("billSection").innerHTML = billHTML;
}

function printBill() {
    window.print();
}