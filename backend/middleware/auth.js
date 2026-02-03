import jwt from 'jsonwebtoken';

export const authMiddleware = (token) => {
  if (!token) return null;

  try {
    // Remove "Bearer " from token string
    const tokenContent = token.split(' ')[1];
    const decoded = jwt.verify(tokenContent, process.env.JWT_SECRET);
    return decoded;
  } catch (err) {
    return null;
  }
}; 