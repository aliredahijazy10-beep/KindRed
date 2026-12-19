import dotenv from "dotenv";
dotenv.config();
import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors";
import path from "path";
import userRoutes from "./routes/user_routes.js";
import requestRoutes from "./routes/request_routes.js";
import donorRoutes from "./routes/donor_routes.js";
import responseRoutes from "./routes/response_routes.js";
import adminRoutes from "./routes/admin_routes.js";

const app = express();
const PORT = process.env.PORT || 4000;
// One or more addresses, separated by commas:
// FRONTEND_URL=http://localhost:5174,http://192.168.1.20:5174
const FRONTEND_URL = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((url) => url.trim());
app.use(cookieParser());
app.use(
  cors({
    origin: FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
    optionsSuccessStatus: 200,
    maxAge: 600,
    credentials: true, // We need this in order to send token as cookies
  }),
);

app.use(express.json());

app.use("/auth", userRoutes);
app.use("/requests", requestRoutes);
app.use("/donors", donorRoutes);
app.use("/responses", responseRoutes);
app.use("/admins", adminRoutes);

// ---------- Online: also send the React pages ----------
// "npm run build" in frontend creates frontend/dist. The backend sends those
// files, so the site and the API share one address (and one login cookie).
if (process.env.NODE_ENV === "production") {
  const frontendDist = path.join(import.meta.dirname, "../../frontend/dist");
  app.use(express.static(frontendDist));

  // Any other page (e.g. /admin_requests/7 after a refresh) → React decides
  app.get("/{*page}", (req, res) => {
    res.sendFile(path.join(frontendDist, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
