import React, { useState } from 'react';
import StripeContainer from './stripe/StripeContainer';
import './App.css';

function App() {
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handleSuccess = (paymentMethod) => {
    console.log('Payment Method Created:', paymentMethod);
    setPaymentSuccess(true);
  };

  return (
    <div className="app-container">
      
      <main className="content">

        <section className="payment-section">
          <StripeContainer 
            amount={49.99} 
            onSuccess={handleSuccess} 
          />
        </section>


      </main>

    </div>
  );
}

export default App;
