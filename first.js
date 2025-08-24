// Fetch API
const BASE_JSDELIVER =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1";
const BASE_FALLBACK = "https://latest.currency-api.pages.dev/v1";

// DOM Elements
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// Add currency options to dropdowns
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;

    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }

    select.append(newOption);
  }

  // Update flag when currency changes
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

// Fetch exchange data with fallback
const getExchangeData = async (from, to) => {
  const endpoints = [
    `${BASE_JSDELIVER}/currencies/${from}.json`,
    `${BASE_FALLBACK}/currencies/${from}.json`,
  ];

  for (let url of endpoints) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (json && json[from] && json[from][to]) {
        return json[from][to];
      }
    } catch (err) {
      console.warn(`Failed to fetch from ${url}: ${err.message}`);
      // Try next endpoint
    }
  }
  throw new Error("All fetch attempts failed");
};

// Function to update exchange rate
const updateExchangeRate = async () => {
  try {
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal < 1) {
      amtVal = 1;
      amount.value = "1";
    }

    const from = fromCurr.value.toLowerCase();
    const to = toCurr.value.toLowerCase();

    const rate = await getExchangeData(from, to);
    const finalAmount = (amtVal * rate).toFixed(2);

    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch (error) {
    console.error(error);
    msg.innerText = "Error fetching exchange rate. Please try again later.";
  }
};

// Function to update flag
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

// Event listener for button
btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

// Auto-update rate on page load
window.addEventListener("load", () => {
  updateExchangeRate();
});














































































































































































































































































































































































































































































