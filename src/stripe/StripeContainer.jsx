import React from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import CheckoutForm from './CheckoutForm';

// Use the public key provided by the user
const PUBLIC_KEY = "pk_test_51SzDna4TUXb2rkjRvZHmnWKh7pz7HSt1v35ZKUxT4GZib7UyaJDmObt0m5m8IriPISAGs3QocNrIRKtP6vcp6iWp00RxmOtJ9u";
const stripePromise = loadStripe(PUBLIC_KEY);

const StripeContainer = ({ amount = 10.00, onSuccess }) => {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm amount={amount} onSuccess={onSuccess} />
    </Elements>
  );
};

export default StripeContainer;
