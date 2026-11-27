import { sendResponse } from '../utils/apiResponse.js';

export const errorHandler = (err, req, res, next) => {
  console.error('Server Error:', err);
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  return sendResponse(res, statusCode, false, message, {
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};
