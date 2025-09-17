const currentUrl = window.location.href;

chrome.runtime.sendMessage(
  {
    type: "FETCH_PRICE_HISTORY",
    url: currentUrl
  },
  (response) => {
    if (response.success) {
      const parser = new DOMParser();
      const doc = parser.parseFromString(response.data, "text/html");
      const overviewDiv = doc.querySelector('.all-time-price-overview');
      let prices = [];
      if (overviewDiv) {
        const rows = overviewDiv.querySelectorAll('.row .col-6, .row .col-12');
        rows.forEach(col => {
          const label = col.querySelector('.label')?.textContent.trim();
          const amount = col.querySelector('.amount')?.textContent.trim();
          if (label && amount) {
            prices.push({ label, amount });
          }
        });
      }

      const target = document.getElementById("corePriceDisplay_desktop_feature_div");
      if (target) {
        const container = document.createElement("div");
        container.className = "price-history-badge";
        container.innerHTML = "<strong>Price History:</strong><br>";

        prices.forEach(item => {
          const line = document.createElement("div");
          line.textContent = `${item.label} ${item.amount}`;
          container.appendChild(line);
        });

        // Insert after the target element
        target.insertAdjacentElement("afterend", container);
      }
      console.log("✅ Price history data:", prices);
    } else {
      console.error("❌ Failed to fetch:", response.error);
    }
  }
);


 console.log("Content script loaded");