import jsonwebtoken from 'jsonwebtoken';

export default function requireAuth(req, res, next) {
    const token = req.headers.authorization;
    if (!token) 
        return res.status(401).json({ error: 'Token manquant' });
    try { 
        req.user = jsonwebtoken.verify(token, process.env.JWT_SECRET); 
        next() 
    } catch (e) { 
        return res.status(401).json({ error: 'Token invalide' }) 
    }
}
