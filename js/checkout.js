// public/js/checkout.js

async function handlePayPalCheckout(productKey, itemName, price) {
  try {
    const response = await fetch('/api/create-paypal-order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        productKey: productKey,
        itemName: itemName,
        price: price
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to create PayPal order.');
    }

    if (data.url) {
      // Redirect user to PayPal's secure checkout page
      window.location.href = data.url;
    } else {
      alert('Could not retrieve PayPal redirect URL.');
    }
  } catch (err) {
    console.error('Checkout Error:', err);
    alert('Checkout failed: ' + err.message);
  }
}
