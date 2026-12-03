import { buyer } from './buyer';

export const invalidCheckoutCases = [
  {
    name: 'empty first name',
    firstName: '',
    lastName: buyer.lastName,
    postalCode: buyer.postalCode,
    message: 'Error: First Name is required',
  },
  {
    name: 'empty last name',
    firstName: buyer.firstName,
    lastName: '',
    postalCode: buyer.postalCode,
    message: 'Error: Last Name is required',
  },
  {
    name: 'empty postal code',
    firstName: buyer.firstName,
    lastName: buyer.lastName,
    postalCode: '',
    message: 'Error: Postal Code is required',
  }
];