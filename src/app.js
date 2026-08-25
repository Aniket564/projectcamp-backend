
import express from 'express';
import cors from 'cors';
import cookieParser from "cookie-parser";

const app = express();

// basic configuration
app.use(express.json({limit: "16kb"}));
app.use(express.urlencoded({extended:true, limit: "16kb"}));
app.use(express.static("public"));
// app.use((req, res, next) => {
//     console.log("========== REQUEST ==========");
//     console.log("METHOD:", req.method);
//     console.log("URL:", req.url);
//     console.log("BODY:", req.body);
//     next();
// });
app.use(cookieParser());
// cors configuration
app.use(cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}))

// import routes
import healthCheckRouter from './routes/healthcheck_routes.js';
import authRouter from './routes/auth_routes.js'
import projectRouter from './routes/project_routes.js'

app.use("/api/v1/healthcheck", healthCheckRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/projects", projectRouter);


app.get('/', (req, res) => {
  res.send('Hello World!')
}) 

export default app;
