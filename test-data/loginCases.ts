import { users } from './users';

export const invalidLoginCases = [
  {
    name: 'locked out user',
    username: users.lockedOut.username,
    password: users.lockedOut.password,
    message: 'Epic sadface: Sorry, this user has been locked out.',
  },
  {
    name: 'wrong credentials',
    username: 'invalid_user',
    password: 'invalid_password',
    message: 'Epic sadface: Username and password do not match any user in this service',
  },
  {
    name: 'empty username',
    username: '',
    password: users.standard.password,
    message: 'Epic sadface: Username is required',
  },
  {
    name: 'empty password',
    username: users.standard.username,
    password: '',
    message: 'Epic sadface: Password is required',
  }
];