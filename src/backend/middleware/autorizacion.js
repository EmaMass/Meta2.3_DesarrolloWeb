import jwt from 'jsonwebtoken';

export default function autorizacion(req, res, next) {
    try {
        const sessionCookie = req.cookies.session_token;
        const csrfHeader = req.headers['x-csrf'];

        if (!sessionCookie)
            return res.status(401).json({ error: "Falta session_token" });

        if (!csrfHeader)
            return res.status(403).json({ error: "Falta CSRF Token (header x-csrf)" });

        const decoded = jwt.verify(sessionCookie, process.env.JWT_SECRET);

        if (decoded.csrf !== csrfHeader) {
            return res.status(403).json({
                error: "CSRF Token inválido",
                detalle: "El CSRF del JWT no coincide con el enviado"
            });
        }

        req.usuario = {
            id: decoded.sub,
            email: decoded.email,
            name: decoded.name,
            picture: decoded.picture
        };

        return next();

    } catch (err) {
        console.error("ERROR EN AUTORIZACIÓN:", err);
        return res.status(401).json({ error: "Token inválido o expirado" });
    }
}
