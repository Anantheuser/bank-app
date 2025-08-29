document.getElementById('calculateButton').addEventListener('click', function () {
    const amount = parseFloat(document.getElementById('amount').value);
    const rate = parseFloat(document.getElementById('rate').value);
    const time = parseFloat(document.getElementById('time').value);

    if (isNaN(amount) || isNaN(rate) || isNaN(time)) {
        alert('Please enter valid numbers for all fields.');
        return;
    }

    // Calculate simple interest
    const simpleInterest = (amount * rate * time) / 100;

    // Calculate compound interest (annual compounding)
    const compoundInterest = amount * Math.pow(1 + rate / 100, time) - amount;

    // Profit/Loss Calculation (assuming profit is simpleInterest and loss is compoundInterest)
    const profitLoss = simpleInterest - compoundInterest;

    // Display results
    document.getElementById('interestResult').textContent = compoundInterest.toFixed(2);
    document.getElementById('profitLossResult').textContent = profitLoss.toFixed(2);
});