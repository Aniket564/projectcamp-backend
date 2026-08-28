import express from 'express';
import cors from 'cors';
import cookieParser from "cookie-parser";

const app = express();

// Basic configuration
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));

app.use(cookieParser());

// CORS
app.use(cors({
    origin: [
        "http://localhost:3000",
        "http://localhost:5173",
        "https://projectcamp-frontend.vercel.app"
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// Routes
import healthCheckRouter from './routes/healthcheck_routes.js';
import authRouter from './routes/auth_routes.js';
import projectRouter from './routes/project_routes.js';

app.use("/api/v1/healthcheck", healthCheckRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/projects", projectRouter);

app.get('/', (req, res) => {
    res.send('Hello World!');
});

export default app;