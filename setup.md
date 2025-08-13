# AirPay Integration Setup Guide

## Project Structure
```
airpay/
├── server/air/airpay_nodejs_v4/    # Backend (Node.js/Express)
└── airpay-frontend/                # Frontend (React)
```

## Quick Setup

### 1. Backend Setup
```bash
cd server/air/airpay_nodejs_v4
npm install
npm start
```
Backend will run on: http://localhost:3001

### 2. Frontend Setup
```bash
cd airpay-frontend
npm install
npm start
```
Frontend will run on: http://localhost:3000

## Features Implemented

### Backend (Node.js/Express)
- ✅ Payment processing with AirPay API
- ✅ Data encryption/decryption (AES-256-CBC)
- ✅ Input validation with express-validator
- ✅ OAuth2 token management
- ✅ JSON API endpoints for React frontend
- ✅ CORS support for local development

### Frontend (React)
- ✅ Responsive payment form
- ✅ Real-time form validation
- ✅ Payment processing with loading states
- ✅ Error handling and display
- ✅ Payment success/failure pages
- ✅ Clean, modern UI design

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/sendtoairpay` | Process payment request |
| POST | `/api/responsefromairpay` | Handle payment response |

## Payment Flow

1. **User fills payment form** → Frontend validates input
2. **Form submission** → Data sent to backend API
3. **Backend processing** → Encrypts data, gets OAuth token
4. **Redirect to AirPay** → User completes payment on AirPay gateway
5. **Payment response** → AirPay redirects back with encrypted response
6. **Response processing** → Backend decrypts and displays result

## Security Features

- All sensitive credentials stored in backend only
- AES-256-CBC encryption for payment data
- SHA-256 checksums for data integrity
- Input validation and sanitization
- CORS protection

## Usage

1. Start both backend and frontend servers
2. Open http://localhost:3000 in your browser
3. Fill in the payment form with test data
4. Click "Pay Now" to process payment
5. Complete payment on AirPay gateway
6. View payment result

## Test Data

Use these values for testing:
- **Amount**: 100.00
- **Currency**: 834
- **ISO Currency**: TZS
- **Order ID**: TEST_ORDER_123
- **Email**: test@example.com
- **Phone**: 1234567890

## Notes

- This is a development setup with hardcoded credentials
- For production, move all credentials to environment variables
- Implement proper authentication and authorization
- Add comprehensive error handling and logging
- Consider implementing rate limiting and security headers