import React, { useState } from 'react';
import axios from 'axios';
import './PaymentForm.css';

const PaymentForm = () => {
  const [formData, setFormData] = useState({
    buyerEmail: '',
    buyerFirstName: '',
    buyerLastName: '',
    buyerPhone: '',
    buyerAddress: '',
    buyerCity: '',
    buyerState: '',
    buyerCountry: '',
    buyerPinCode: '',
    orderid: '',
    amount: '',
    currency: '356',
    isocurrency: 'INR',
    txnsubtype: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      const response = await axios.post('http://localhost:3001/api/sendtoairpay', formData);
      
      // Create a form and submit to AirPay
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = response.data.URL;
      
      // Add hidden fields
      const fields = {
        privatekey: response.data.privatekey,
        merchant_id: response.data.mid,
        checksum: response.data.checksum,
        encdata: response.data.data,
        chmod: ''
      };

      Object.keys(fields).forEach(key => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = fields[key];
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();
      
    } catch (error) {
      if (error.response && error.response.data && error.response.data.errors) {
        setErrors(error.response.data.errors);
      } else {
        console.error('Payment error:', error);
        alert('Payment processing failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payment-form-container">
      <h2>Payment Details</h2>
      <form onSubmit={handleSubmit} className="payment-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="buyerEmail">Email *</label>
            <input
              type="email"
              id="buyerEmail"
              name="buyerEmail"
              value={formData.buyerEmail}
              onChange={handleChange}
              required
            />
            {errors.buyerEmail && <span className="error">{errors.buyerEmail}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="buyerPhone">Phone *</label>
            <input
              type="tel"
              id="buyerPhone"
              name="buyerPhone"
              value={formData.buyerPhone}
              onChange={handleChange}
              required
            />
            {errors.buyerPhone && <span className="error">{errors.buyerPhone}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="buyerFirstName">First Name *</label>
            <input
              type="text"
              id="buyerFirstName"
              name="buyerFirstName"
              value={formData.buyerFirstName}
              onChange={handleChange}
              required
            />
            {errors.buyerFirstName && <span className="error">{errors.buyerFirstName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="buyerLastName">Last Name *</label>
            <input
              type="text"
              id="buyerLastName"
              name="buyerLastName"
              value={formData.buyerLastName}
              onChange={handleChange}
              required
            />
            {errors.buyerLastName && <span className="error">{errors.buyerLastName}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="buyerAddress">Address</label>
            <input
              type="text"
              id="buyerAddress"
              name="buyerAddress"
              value={formData.buyerAddress}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="buyerCity">City</label>
            <input
              type="text"
              id="buyerCity"
              name="buyerCity"
              value={formData.buyerCity}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="buyerState">State</label>
            <input
              type="text"
              id="buyerState"
              name="buyerState"
              value={formData.buyerState}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="buyerCountry">Country</label>
            <input
              type="text"
              id="buyerCountry"
              name="buyerCountry"
              value={formData.buyerCountry}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="buyerPinCode">Pin Code</label>
            <input
              type="text"
              id="buyerPinCode"
              name="buyerPinCode"
              value={formData.buyerPinCode}
              onChange={handleChange}
            />
            {errors.buyerPinCode && <span className="error">{errors.buyerPinCode}</span>}
          </div>
        </div>

        <hr />

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="orderid">Order ID *</label>
            <input
              type="text"
              id="orderid"
              name="orderid"
              value={formData.orderid}
              onChange={handleChange}
              required
            />
            {errors.orderid && <span className="error">{errors.orderid}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="amount">Amount *</label>
            <input
              type="number"
              id="amount"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              step="0.01"
              min="0"
              required
            />
            {errors.amount && <span className="error">{errors.amount}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="currency">Currency *</label>
            <input
              type="text"
              id="currency"
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              required
            />
            {errors.currency && <span className="error">{errors.currency}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="isocurrency">ISO Currency *</label>
            <input
              type="text"
              id="isocurrency"
              name="isocurrency"
              value={formData.isocurrency}
              onChange={handleChange}
              maxLength="3"
              required
            />
            {errors.isocurrency && <span className="error">{errors.isocurrency}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="txnsubtype">Transaction Sub Type</label>
            <input
              type="text"
              id="txnsubtype"
              name="txnsubtype"
              value={formData.txnsubtype}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" disabled={loading} className="pay-button">
            {loading ? 'Processing...' : 'Pay Now'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PaymentForm;