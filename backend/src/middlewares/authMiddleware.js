import jwt from 'jsonwebtoken';
import { sendResponse } from '../utils/apiResponse.js';

export const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return sendResponse(res, 401, false, 'Access denied. No token provided.');
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'shopkart_jwt_secret');
    req.user = decoded;
    next();
  } catch (err) {
    return sendResponse(res, 403, false, 'Invalid or expired authorization token.');
  }
};

export const authorizeRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return sendResponse(res, 403, false, 'Access forbidden. You do not have permission.');
    }
    next();
  };
};
