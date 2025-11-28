import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { google } from 'googleapis';
import cors from 'cors';
import autorizacion from './middleware/autorizacion.js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import actorsRouter from './routers/actors.js';
import directorsRouter from './routers/directors.js';
import moviesRouter from './routers/movies.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, 'src/backend/.env') });

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use(cors({
    origin: process.env.FRONTEND_ORIGIN,
    credentials: true
}));

const rutasPublicas = [
    '/auth/google/login',
    '/api/auth/google/callback',
    '/public/servicios',
    '/api/usuario'
];

app.use((req, res, next) => {
    const metodo = req.method.toUpperCase();
    const esPublica = rutasPublicas.some(r => req.path.startsWith(r));

    //Todos los GET son públicos
    if (metodo === "GET") return next();

    //Rutas Publicas
    if (esPublica) return next();

    //Para todo lo demás → requiere token
    return autorizacion(req, res, next);
});


const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
);

function generarTokenCSRF() {
    return crypto.randomBytes(32).toString('hex');
}
//Login
app.get('/auth/google/login', (req, res) => {
    const authUrl = oauth2Client.generateAuthUrl({
        access_type: 'offline',
        scope: [
            'https://www.googleapis.com/auth/userinfo.profile',
            'https://www.googleapis.com/auth/userinfo.email'
        ],
        redirect_uri: process.env.GOOGLE_REDIRECT_URI
    });

    res.redirect(authUrl);
});

//Callback Google
app.get('/api/auth/google/callback', async (req, res) => {
    try {
        const { code } = req.query;

        const { tokens } = await oauth2Client.getToken({
            code,
            redirect_uri: process.env.GOOGLE_REDIRECT_URI
        });
        oauth2Client.setCredentials(tokens);

        const oauth2 = google.oauth2({ version: 'v2', auth: oauth2Client });
        const { data: userInfo } = await oauth2.userinfo.get();

        const csrfToken = generarTokenCSRF();

        const sessionJWT = jwt.sign(
            {
                sub: userInfo.id,
                email: userInfo.email,
                name: userInfo.name,
                picture: userInfo.picture,
                csrf: csrfToken
            },
            process.env.JWT_SECRET,
            { expiresIn: '60m' }
        );

        res.cookie('session_token', sessionJWT, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            maxAge: 15 * 60 * 1000
        });

        res.cookie('csrf_token', csrfToken, {
            httpOnly: false,
            secure: false,
            sameSite: 'lax',
            maxAge: 15 * 60 * 1000
        });

        return res.redirect("http://localhost:4000/?login=success");

    } catch (error) {
        console.error("ERROR EN CALLBACK:", error);
        res.status(500).json({ error: "Error en autenticación con Google" });
    }
});

app.get('/api/usuario', autorizacion, (req, res) => {
    res.json({
        mensaje: "Acceso autorizado",
        usuario: req.usuario
    });
});

app.use('/api/actors', actorsRouter);
app.use('/api/directors', directorsRouter);
app.use('/api/movies', moviesRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor HTTP iniciado en http://localhost:${PORT}`);
    console.log("GOOGLE_CLIENT_ID:", process.env.GOOGLE_CLIENT_ID);
});
