function convertTemp() {
  const temp = parseFloat(document.getElementById("tempInput").value);
  const unit = document.querySelector('input[name="unit"]:checked').value;
  const resultDiv = document.getElementById("result");

  if (isNaN(temp)) {
    resultDiv.textContent = "Please enter a valid number.";
    return;
  }

  let results = [];

  if (unit === "C") {
    results.push(`${(temp * 9/5 + 32).toFixed(2)} °F`);
    results.push(`${(temp + 273.15).toFixed(2)} K`);
  } else if (unit === "F") {
    results.push(`${((temp - 32) * 5/9).toFixed(2)} °C`);
    results.push(`${(((temp - 32) * 5/9) + 273.15).toFixed(2)} K`);
  } else if (unit === "K") {
    results.push(`${(temp - 273.15).toFixed(2)} °C`);
    results.push(`${((temp - 273.15) * 9/5 + 32).toFixed(2)} °F`);
  }

  resultDiv.innerHTML = `Converted Temperatures:<br>${results.join("<br>")}`;
}
