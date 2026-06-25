import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'africa_jwt_secret_2025';
const API_KEY    = process.env.API_KEY    || 'africa_api_key_2025';

export const authMiddleware = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  if (apiKey && apiKey === API_KEY) return next();

  const authHeader = req.headers['authorization'];
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    return res.status(401).json({ error: 'Accès non autorisé — token ou API key requis' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    return res.status(401).json({ error: 'Token invalide ou expiré' });
  }
};
