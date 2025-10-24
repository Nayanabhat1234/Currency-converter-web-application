const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const amount = document.getElementById("amount");
const convertBtn = document.getElementById("convert-btn");
const result = document.getElementById("result");
const swapBtn = document.getElementById("swap-btn");
const historyList = document.getElementById("history-list");
const clearHistory = document.getElementById("clear-history");

const currencies = [
  "USD","EUR","GBP","INR","AUD","CAD","JPY","CNY","CHF","NZD",
  "SGD","HKD","SEK","KRW","NOK","ZAR","BRL","MXN","THB","AED",
  "SAR","MYR","PHP"
];

// Populate dropdowns
currencies.forEach(curr => {
  const opt1 = document.createElement("option");
  const opt2 = document.createElement("option");
  opt1.value = opt2.value = curr;
  opt1.textContent = opt2.textContent = curr;
  fromCurrency.appendChild(opt1);
  toCurrency.appendChild(opt2);
});

fromCurrency.value = "USD";
toCurrency.value = "INR";

// Convert Currency
convertBtn.addEventListener("click", async () => {
  const amt = parseFloat(amount.value);
  if (isNaN(amt) || amt <= 0) {
    result.innerText = "⚠ Please enter a valid amount.";
    return;
  }

  const from = fromCurrency.value;
  const to = toCurrency.value;

  try {
    const response = await fetch(`https://open.er-api.com/v6/latest/${from}`);
    const data = await response.json();

    if (!data || !data.rates[to]) {
      result.innerText = "⚠ Conversion rate unavailable.";
      return;
    }

    const rate = data.rates[to];
    const converted = (amt * rate).toFixed(2);
    result.innerText = `${amt} ${from} = ${converted} ${to}`;
    addHistory(`${amt} ${from} → ${converted} ${to}`);
  } catch (error) {
    result.innerText = "❌ Error fetching data. Try again later.";
    console.error(error);
  }
});

// Swap Function
swapBtn.addEventListener("click", () => {
  const temp = fromCurrency.value;
  fromCurrency.value = toCurrency.value;
  toCurrency.value = temp;
});

// Add to History
function addHistory(entry) {
  const li = document.createElement("li");
  li.textContent = entry;
  historyList.prepend(li);
  if (historyList.childElementCount > 5) {
    historyList.removeChild(historyList.lastChild);
  }
}

// Clear History
clearHistory.addEventListener("click", () => {
  historyList.innerHTML = "";
});