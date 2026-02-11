import React, { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { CreditCard, ShieldCheck, Loader2 } from 'lucide-react';
import './stripe.css';

const CheckoutForm = ({ amount, onSuccess, onCancel }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [succeeded, setSucceeded] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setProcessing(true);
    setError(null);

    // In a real application, you would create a PaymentIntent on your server
    // and receive a clientSecret. Here we'll simulate the process for demonstration.
    
    const cardElement = elements.getElement(CardElement);

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
    });

    if (error) {
      setError(error.message);
      setProcessing(false);
    } else {
      console.log('[PaymentMethod]', paymentMethod);
      // Simulate API call to backend
      setTimeout(() => {
        setSucceeded(true);
        setProcessing(false);
        if (onSuccess) onSuccess(paymentMethod);
      }, 2000);
    }
  };

  const cardElementOptions = {
    style: {
      base: {
        color: '#ffffff',
        fontFamily: 'Inter, sans-serif',
        fontSmoothing: 'antialiased',
        fontSize: '16px',
        '::placeholder': {
          color: '#94a3b8',
        },
      },
      invalid: {
        color: '#ef4444',
        iconColor: '#ef4444',
      },
    },
    hidePostalCode: true,
  };

  return (
    <div className="stripe-payment-container">
      <div className="stripe-header">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ 
            background: 'rgba(99, 102, 241, 0.1)', 
            padding: '12px', 
            borderRadius: '16px',
            border: '1px solid rgba(99, 102, 241, 0.2)' 
          }}>
            <CreditCard size={32} color="#6366f1" />
          </div>
        </div>
        <h2>Secure Payment</h2>
        <p>Complete your purchase of <strong>${amount}</strong></p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="stripe-form-group">
          <label className="stripe-label">Card Details</label>
          <div className="stripe-card-element-wrapper">
            <CardElement options={cardElementOptions} />
          </div>
        </div>

        <button 
          type="submit" 
          className="stripe-submit-button" 
          disabled={!stripe || processing || succeeded}
        >
          {processing ? (
            <>
              <div className="stripe-spinner"></div>
              Processing...
            </>
          ) : succeeded ? (
            <>
              <ShieldCheck size={20} />
              Payment Succeeded
            </>
          ) : (
            `Pay $${amount}`
          )}
        </button>

        {error && <div className="stripe-error-message">{error}</div>}
        {succeeded && (
          <div className="stripe-success-message">
            Thank you! Your payment was successful.
          </div>
        )}

        <div style={{ 
          marginTop: '1.5rem', 
          textAlign: 'center', 
          fontSize: '0.75rem', 
          color: '#64748b',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '4px'
        }}>
          <ShieldCheck size={14} />
          Secured by Stripe SSL Encryption
        </div>
      </form>
    </div>
  );
};

export default CheckoutForm;
