//Create Server

const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth.routes");
const foodRoutes = require("./routes/food.routes");
const foodPartnerRoutes = require("./routes/food-partner.routes");
const foodPartnerController = require("./controllers/food-partner.controller");
const authMiddleware = require("./middlewares/auth.middleware");
const cors = require("cors");

const allowedOrigins = new Set([
  "http://localhost:5173",
  "http://127.0.0.1:5173",
]);

// parse incoming JSON and cookies
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.has(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Origin is not allowed by CORS"));
    },
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/", (req,res)=>{
    res.send("Hello World");
})

app.use("/api/auth", authRoutes)
app.use("/api/food", foodRoutes)
app.use("/api/food-partner", foodPartnerRoutes)

// Safety route: ensure /api/food-partner/:id is reachable even if router mounting fails.
app.get(
    "/api/food-partner/:id",
    authMiddleware.authUserMiddleware,
    foodPartnerController.getFoodPartnerById
  )

module.exports= app;