const quotes = [
  "Believe in yourself and all that you are.",
  "Don’t watch the clock; do what it does. Keep going.",
  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones.",
  "Dream it. Wish it. Do it.",
  "Stay positive, work hard, make it happen.",
  "Success doesn’t just find you. You have to go out and get it.",
  "Sometimes later becomes never. Do it now.",
  "Don’t stop until you’re proud."
];

function showRandomQuote() {
  const quoteElement = document.getElementById('quote');
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteElement.textContent = quotes[randomIndex];
}
