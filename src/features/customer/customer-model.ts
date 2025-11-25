import mongoose, { Document } from 'mongoose';
import { Address, Customer } from './customer-types';

type CustomerDocument = Customer & Document;

const addressSchema = new mongoose.Schema<Address & Document>(
  {
    text: {
      type: String,
      required: true,
    },
    isDefault: {
      type: Boolean,
      default: false,
    },
  },
  {
    _id: false,
  },
);

const customerSchema = new mongoose.Schema<CustomerDocument>(
  {
    email: {
      type: String,
      required: true,
    },
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    userId: {
      type: String,
      required: true,
    },
    addresses: {
      type: [addressSchema],
      required: false,
    },
  },
  {
    timestamps: true,
  },
);

const CustomerModel = mongoose.model<CustomerDocument>(
  'customer',
  customerSchema,
);
export default CustomerModel;
