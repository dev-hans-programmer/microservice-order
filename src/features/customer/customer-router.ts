import express from 'express';
import { CustomerService } from './customer-service';
import { CustomerController } from './customer-controller';
import authenticate from '../../shared/middleware/authenticate';

const customerRouter = express.Router();

const customerService = new CustomerService();
const customerController = new CustomerController(customerService);

customerRouter.route('/').get(authenticate, customerController.getCustomer);

export default customerRouter;
