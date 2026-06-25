import jwt from 'jsonwebtoken';

const JWT_SECRET  = process.env.JWT_SECRET  || 'africa_jwt_secret_2025';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@africaingenierie.com';
const ADMIN_PASS  = process.env.ADMIN_PASS  || 'Africa2025!';

export const login = (req, res) => {
  const { email, password } = req.body;
  if (email !== ADMIN_EMAIL || password !== ADMIN_PASS) {
    return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
  }
  const token = jwt.sign({ email, role: 'admin' }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, expiresIn: '7d' });
};
