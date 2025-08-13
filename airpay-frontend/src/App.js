import React, { useState, useEffect } from 'react';
import PaymentForm from './components/PaymentForm';
import PaymentSuccess from './components/PaymentSuccess';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('payment');

  useEffect(() => {
    // Check if we're on the success page
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('response')) {
      setCurrentPage('success');
    }
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'success':
        return <PaymentSuccess />;
      default:
        return <PaymentForm />;
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>AirPay Payment Integration</h1>
      </header>
      <main>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;