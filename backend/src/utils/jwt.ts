import jwt from 'jsonwebtoken';

export const generateToken = (userId: number, email: string): string => {
  return jwt.sign({ id: userId, email }, 'secret123', {
    expiresIn: '1d',
  });
};
