// show the year in the footer
document.getElementById("year").innerHTML = new Date().getFullYear();

// this runs when I click the Send button
function sendMessage() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;
    var result = document.getElementById("result");

    if (name == "" || email == "" || message == "") {
        result.innerHTML = "Please fill in all the boxes!";
        result.style.color = "red";
    }
    else if (email.indexOf("@") == -1) {
        result.innerHTML = "Please enter a real email!";
        result.style.color = "red";
    }
    else {
        result.innerHTML = "Thank you " + name + "! Message sent.";
        result.style.color = "lightgreen";

        // clear the boxes
        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("message").value = "";
    }
}