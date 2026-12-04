const colors = [
  ["#FF8080", "#FFCF96"],
  ["#FFF3DA", "#D0BFFF"],
  ["#8DDFCB", "#82A0D8"],
  ["#F9B572", "#99B080"],
  ["#7C96AB", "#BFCCB5"],
  ["#B7B7B7", "#EDC6B1"],
  ["#FFDEB4", "#FFB4B4"],
  ["#B5F1CC", "#E5FDD1"]
];

function getRandomColorCombo() {
  const randomIndex = Math.floor(Math.random() * colors.length);
  return colors[randomIndex];
}

async function getRandomQuote() {
  const response = await fetch("https://dummyjson.com/quotes/random");
  if (!response.ok) {
    alert("There was a problem getting a new quote!");
  }
  const data = await response.json();

  console.log(data)
  document.getElementById("random-quote-text").textContent = data.quote;
  document.getElementById("random-quote-author").textContent = data.author;

  const combo = getRandomColorCombo();
  document.getElementById("random-quote-generator").style.background =
    `linear-gradient(45deg, ${combo[0]}, ${combo[1]})`;
}

getRandomQuote();