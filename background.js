chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "FETCH_PRICE_HISTORY") {
    fetch("https://pricehistory.app/api/search", {
      method: "POST",
      headers: {
        "accept": "*/*",
        "content-type": "application/json",
        "origin": "https://pricehistory.app",
        "referer": "https://pricehistory.app/page/search"
      },
      body: JSON.stringify({ url: request.url })
    })
      .then((res) => res.json())
      .then((data) => {
        if (!data || !data.code) {
            sendResponse({ success: false, error: "No data/data.code slug found in first API response." });
            return;
        }
        return fetch(`https://pricehistory.app/p/${data.code}`)
          .then((res) => res.text())
          .then((htmlContent) => {
            sendResponse({ success: true, data: htmlContent });
          });
      })
      .catch((error) => {
        console.log("Error fetching price history:", error);
        sendResponse({ success: false, error: error.message });
      });

    return true;
  }
});