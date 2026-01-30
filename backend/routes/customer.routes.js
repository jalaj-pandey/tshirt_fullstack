const app = require('express');
const customerController = require('../controllers/customer.controller');


app.get('/customers', customerController.getAllCustomers);