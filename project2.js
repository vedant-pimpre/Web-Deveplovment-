function calculateTip() {
    // get the values from the page
    var bill = parseFloat(document.getElementById("bill").value);
    var tipPercent = parseFloat(document.getElementById("tip").value);
    var people = parseInt(document.getElementById("people").value);
    var error = document.getElementById("error");

    // check if the numbers are ok
    if (isNaN(bill) || bill <= 0) {
        error.innerHTML = "Please enter a bill amount.";
        return;
    }
    if (isNaN(people) || people < 1) {
        error.innerHTML = "People must be at least 1.";
        return;
    }
    error.innerHTML = "";

    // do the maths
    var tipAmount = bill * tipPercent / 100;
    var total = bill + tipAmount;
    var perPerson = total / people;

    // show the answers with 2 decimal places
    document.getElementById("tipAmount").innerHTML = tipAmount.toFixed(2);
    document.getElementById("total").innerHTML = total.toFixed(2);
    document.getElementById("perPerson").innerHTML = perPerson.toFixed(2);
}