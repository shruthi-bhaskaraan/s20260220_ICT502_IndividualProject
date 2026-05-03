function calculateCost() {
  let destination = document.getElementById("destination").value;
  let travellers = parseInt(document.getElementById("travellers").value);
  let days = parseInt(document.getElementById("days").value);
  let style = parseFloat(document.getElementById("style").value);

  if (!destination || travellers <= 0 || days <= 0) {
    alert("Please fill all fields correctly.");
    return;
  }

  let baseCostPerDay = 200;
  let total = travellers * days * baseCostPerDay * style;

  document.getElementById("result").innerText =
    `Estimated cost for ${travellers} travellers to ${destination} for ${days} days: $${total} - ${getStyleName(style)} Package.`;
}

function getStyleName(style) {
  if (style === 1) return "Budget";
  if (style === 1.5) return "Standard";
  return "Luxury";
}