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

const quotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Well done is better than well said.", author: "Benjamin Franklin" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford" },
  { text: "The best way to predict the future is to create it.", author: "Peter Drucker" }
];

function getRandomQuote() {
  const q = quotes[Math.floor(Math.random() * quotes.length)];
  document.getElementById("random-quote-text").textContent = q.text;
  document.getElementById("random-quote-author").textContent = q.author;

  const combo = getRandomColorCombo();
  document.getElementById("random-quote-generator").style.background =
    `linear-gradient(45deg, ${combo[0]}, ${combo[1]})`;
}

getRandomQuote();