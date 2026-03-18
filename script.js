const countries = [
  "China", "Canada", "USA", "UK", "Germany",
  "France", "UAE", "India", "Nigeria",
  "Ghana", "South Africa"
];

document.getElementById("countries").innerText = countries.join(" • ");

function downloadPortfolio() {
  window.print();
}