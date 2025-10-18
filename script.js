const adviceId = document.getElementById('advice-id');
const adviceText = document.getElementById('advice-text');
const diceButton = document.getElementById('dice-button');

async function getAdvice() {
  const res = await fetch('https://api.adviceslip.com/advice');
  const data = await res.json();
  adviceId.textContent = `Advice #${data.slip.id}`;
  adviceText.textContent = `"${data.slip.advice}"`;
}

diceButton.addEventListener('click', getAdvice);
