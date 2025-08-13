var express = require('express');
var router = express.Router();
var crypto = require('crypto');
const { check, validationResult } = require("express-validator");
const axios = require('axios');

var secret = "V8GqK8T6RC4ajHM8";
var mid = '335854';
var clientid = "e38135";
var clientsecret = "30af9b1913d535990a3c39138f4353c0";
var username = 'CKFzeZGut2';
var password = 'WRx4M373';
const tokenUrl = "https://kraken.airpay.co.in/airpay/pay/v4/api/oauth2/token.php";

const key = crypto.createHash('md5').update(username + "~:~" + password).digest('hex');

function decrypt(responsedata, secretKey) {
  let data = responsedata;
  try {
    const hash = crypto.createHash('sha256').update(data).digest();
    const iv = hash.slice(0, 16);
    const encryptedData = Buffer.from(data.slice(16), 'base64');
    const decipher = crypto.createDecipheriv('aes-256-cbc', Buffer.from(secretKey, 'utf-8'), iv);
    let decrypted = decipher.update(encryptedData, 'binary', 'utf8');
    decrypted += decipher.final();
    return decrypted;
  } catch (error) {
    console.error('Decryption error:', error);
    throw error;
  }
}

function encryptChecksum(data, salt) {
  const key = crypto.createHash('sha256').update(`${salt}@${data}`).digest('hex');
  return key;
}

function encrypt(request, secretKey) {
  const iv = crypto.randomBytes(8);
  const ivHex = iv.toString('hex');
  const cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(secretKey, 'utf-8'), Buffer.from(ivHex));
  const raw = Buffer.concat([cipher.update(request, 'utf-8'), cipher.final()]);
  const data = ivHex + raw.toString('base64');
  return data;
}

function checksumcal(postData) {
  const sortedData = {};
  Object.keys(postData).sort().forEach(function(key) {
    sortedData[key] = postData[key];
  });

  let data = '';
  for (const value of Object.values(sortedData)) {
    data += value;
  }
  return calculateChecksumHelper(data + new Date().toISOString().split('T')[0]);
}

function calculateChecksumHelper(data) {
  const checksum = makeEnc(data);
  return checksum;
}

function makeEnc(data) {
  const key = crypto.createHash('sha256').update(data).digest('hex');
  return key;
}

async function sendPostData(tokenUrl, postData) {
  try {
    console.log('Sending request to:', tokenUrl);
    console.log('Post data:', postData);
    
    const response = await axios.post(tokenUrl, new URLSearchParams(postData), {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    console.log('Response received:', response.status);
    console.log('Response data type:', typeof response.data);
    console.log('Response data:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error sending POST request:', error.message);
    console.error('Error details:', error.response?.data);
    return null;
  }
}

// Validation middleware
const validatePayment = [
  check("buyerFirstName", 'First Name is required')
    .not().isEmpty()
    .isLength({ min: 3, max: 50 })
    .withMessage("First name must be between 3-50 characters")
    .matches(/^[A-Za-z]+$/)
    .withMessage('First name must contain only letters')
    .trim(),
  
  check("buyerLastName", 'Last Name is required')
    .not().isEmpty()
    .isLength({ max: 50 })
    .withMessage("Last name must be maximum 50 characters")
    .matches(/^[A-Za-z]+$/)
    .withMessage('Last name must contain only letters')
    .trim(),
  
  check('buyerPhone', 'Phone number is required')
    .isLength({ min: 8, max: 15 })
    .matches(/^[0-9\-\s]+$/)
    .withMessage('Invalid phone format')
    .trim(),
  
  check("amount", 'Amount is required')
    .not().isEmpty()
    .isNumeric()
    .withMessage('Amount must be numeric')
    .trim(),
  
  check("buyerEmail")
    .isEmail()
    .withMessage("Invalid email address"),
  
  check("currency", 'Currency is required')
    .isLength({ min: 1 })
    .trim(),
  
  check("isocurrency", 'ISO currency is required')
    .not().isEmpty()
    .isLength({ min: 3, max: 3 })
    .withMessage("ISO currency must be 3 characters")
    .matches(/^[A-Za-z]+$/)
    .withMessage('Invalid ISO currency format')
    .trim(),
  
  check("orderid", 'Order ID is required')
    .isLength({ min: 1 })
    .trim(),
  
  check("buyerPinCode")
    .optional()
    .matches(/^[1-9][0-9]{2}\s?[0-9]{3}$/)
    .withMessage('Invalid pin code format')
];

router.post('/sendtoairpay', validatePayment, async function(req, res, next) {
  console.log('Received payment request:', req.body);
  
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    console.log('Validation errors:', errors.mapped());
    return res.status(400).json({
      success: false,
      errors: errors.mapped()
    });
  }

  try {
    const reqBody = req.body;
    console.log('Processing payment for order:', reqBody.orderid);
    
    const dataObject = {
      buyer_email: reqBody.buyerEmail,
      buyer_firstname: reqBody.buyerFirstName,
      buyer_lastname: reqBody.buyerLastName,
      buyer_address: reqBody.buyerAddress || '',
      buyer_city: reqBody.buyerCity || '',
      buyer_state: reqBody.buyerState || '',
      buyer_country: reqBody.buyerCountry || '',
      amount: reqBody.amount,
      orderid: reqBody.orderid,
      buyer_phone: reqBody.buyerPhone,
      buyer_pincode: reqBody.buyerPinCode || '',
      iso_currency: reqBody.isocurrency,
      currency_code: reqBody.currency,
      merchant_id: mid
    };

    var udata = (username + ':|:' + password);
    var privatekey = encryptChecksum(udata, secret);
    var checksum = checksumcal(dataObject);
    var fdata = dataObject;
    const encryptedfData = encrypt(JSON.stringify(fdata), key);
    
    let request = {
      client_id: clientid,
      client_secret: clientsecret,
      grant_type: 'client_credentials',
      merchant_id: mid
    };
    
    const encryptedData = encrypt(JSON.stringify(request), key);
    const reqs = {
      merchant_id: request.merchant_id,
      encdata: encryptedData,
      checksum: checksumcal(request)
    };

    let accessToken = await sendPostData(tokenUrl, reqs);
    
    if (!accessToken) {
      return res.status(500).json({
        success: false,
        message: 'Failed to get access token'
      });
    }

    const decryptedData = decrypt(accessToken.response, key);
    const match = decryptedData.match(/"data"\s*:\s*\{[^}]*\}/);
    
    if (!match) {
      return res.status(500).json({
        success: false,
        message: 'Invalid token response'
      });
    }

    let token = JSON.parse("{" + match[0] + "}");
    let accesstoken = token.data.access_token;
    var URL = 'https://payments.airpay.co.in/pay/v4/index.php';
    URL = URL + '?token=' + encodeURIComponent(accesstoken);

    res.json({
      success: true,
      mid: mid,
      data: encryptedfData,
      privatekey: privatekey,
      checksum: checksum,
      URL: URL
    });

  } catch (error) {
    console.error('Payment processing error:', error.message);
    console.error('Stack trace:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Payment processing failed',
      error: error.message
    });
  }
});

router.post('/responsefromairpay', function(req, res, next) {
  try {
    const responseData = req.body.response;
    const decrypteddata = decrypt(responseData, key);
    const match = decrypteddata.match(/"data"\s*:\s*\{[^}]*\}/);
    
    if (!match) {
      return res.status(400).json({
        success: false,
        message: 'Invalid response data'
      });
    }

    let token = JSON.parse("{" + match[0] + "}");

    const result = {
      success: true,
      transactionId: token.data.orderid,
      apTransactionId: token.data.ap_transactionid,
      amount: token.data.amount,
      status: token.data.transaction_status,
      message: token.data.message,
      secureHash: token.data.ap_securehash,
      customVar: token.data.custom_var
    };

    res.json(result);
  } catch (error) {
    console.error('Response processing error:', error);
    res.status(500).json({
      success: false,
      message: 'Response processing failed'
    });
  }
});

module.exports = router;