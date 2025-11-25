import CustomerModel from './customer-model';
import { Customer } from './customer-types';

export class CustomerService {
  constructor() {}
  getByUserId = (userId: string) => CustomerModel.findOne({ userId });
  create = (payload: Customer) => CustomerModel.create(payload);
}
