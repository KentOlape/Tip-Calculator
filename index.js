function getResult() {
    const billAmount = parseFloat(document.getElementById("billing").value);
    const tipPercentage = parseFloat(document.getElementById("tip").value);

    const totalAmount = billAmount + (billAmount * (tipPercentage / 100));
    document.getElementById("result").textContent = "Total: " + totalAmount.toFixed(2);
}

