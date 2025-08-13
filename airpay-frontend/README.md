# AirPay React Frontend

A React frontend for AirPay payment gateway integration.

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the frontend directory:
```bash
cd airpay-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will run on `http://localhost:3000`

### Backend Setup

Make sure the Node.js backend is running on `http://localhost:3001`

1. Navigate to the backend directory:
```bash
cd ../server/air/airpay_nodejs_v4
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server:
```bash
npm start
```

## Features

- **Payment Form**: Collects buyer information and payment details
- **Form Validation**: Client-side and server-side validation
- **Payment Processing**: Integrates with AirPay payment gateway
- **Response Handling**: Processes payment responses and displays results
- **Responsive Design**: Works on desktop and mobile devices

## Usage

1. Fill in the payment form with required details:
   - Buyer information (name, email, phone)
   - Address details (optional)
   - Payment details (amount, order ID, currency)

2. Click "Pay Now" to process the payment

3. You'll be redirected to AirPay's payment gateway

4. After payment completion, you'll be redirected back with the result

## API Endpoints

- `POST /api/sendtoairpay` - Process payment request
- `POST /api/responsefromairpay` - Handle payment response

## Configuration

The frontend is configured to work with the backend running on port 3001. If you need to change this, update the API URLs in the components.

## Security Notes

- All sensitive credentials are handled by the backend
- Payment data is encrypted before transmission
- CORS is configured for local development only