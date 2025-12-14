document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("myform");

  const postal = document.getElementById("postal");
  const cardNumber = document.getElementById("cardNumber");
  const terms = document.getElementById("terms");

  form.addEventListener("submit", (event) => {
    let valid = true;

    // Postal code: DDDD-DDD
    if (!/^\d{4}-\d{3}$/.test(postal.value)) {
      postal.setCustomValidity("Postal code must be in the format 1234-567.");
      valid = false;
    } else {
      postal.setCustomValidity("");
    }

    // Card number: 13–19 digits
    if (!/^\d{13,19}$/.test(cardNumber.value)) {
      cardNumber.setCustomValidity("Card number must have 13 to 19 digits.");
      valid = false;
    } else {
      cardNumber.setCustomValidity("");
    }

    // Terms and conditions
    if (!terms.checked) {
      terms.setCustomValidity("You must accept the terms and conditions.");
      valid = false;
    } else {
      terms.setCustomValidity("");
    }

    if (!valid) {
      event.preventDefault();   
      form.reportValidity();   
    }
  });
});
