import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './PaymentSuccess.css';

const PaymentSuccess = () => {
  const [paymentResult, setPaymentResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const response = urlParams.get('response');
    
    if (response) {
      handlePaymentResponse(response);
    } else {
      setLoading(false);
    }
  }, []);

  const handlePaymentResponse = async (responseData) => {
    try {
      const result = await axios.post('http://localhost:3001/api/responsefromairpay', {
        response: responseData
      });
      
      setPaymentResult(result.data);
    } catch (error) {
      console.error('Error processing payment response:', error);
      setPaymentResult({
        success: false,
        message: 'Error processing payment response'
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="payment-result-container">
        <div className="loading">Processing payment result...</div>
      </div>
    );
  }

  if (!paymentResult) {
    return (
      <div className="payment-result-container">
        <div className="error">No payment result found</div>
      </div>
    );
  }

  return (
    <div className="payment-result-container">
      <div className={`payment-result ${paymentResult.success ? 'success' : 'error'}`}>
        <h2>{paymentResult.success ? 'Payment Successful!' : 'Payment Failed'}</h2>
        
        {paymentResult.success ? (
          <div className="success-details">
            <div className="detail-row">
              <span className="label">Transaction ID:</span>
              <span className="value">{paymentResult.transactionId}</span>
            </div>
            <div className="detail-row">
              <span className="label">AirPay Transaction ID:</span>
              <span className="value">{paymentResult.apTransactionId}</span>
            </div>
            <div className="detail-row">
              <span className="label">Amount:</span>
              <span className="value">{paymentResult.amount}</span>
            </div>
            <div className="detail-row">
              <span className="label">Status:</span>
              <span className="value">{paymentResult.status}</span>
            </div>
            {paymentResult.message && (
              <div className="detail-row">
                <span className="label">Message:</span>
                <span className="value">{paymentResult.message}</span>
              </div>
            )}
          </div>
        ) : (
          <div className="error-details">
            <p>{paymentResult.message}</p>
          </div>
        )}
        
        <button 
          className="back-button"
          onClick={() => window.location.href = '/'}
        >
          Make Another Payment
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccess;