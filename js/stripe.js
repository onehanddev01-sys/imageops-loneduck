const STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/test_7sY00cbrlfQtgnWbjlgEg00';

function startCheckout() {
  window.location.href = STRIPE_PAYMENT_LINK;
}

window.startCheckout = startCheckout;
