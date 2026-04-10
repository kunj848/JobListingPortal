const express = require("express");
const app = express();
const cors = require("cors");
const path = require("path");

require("dotenv").config();
const port = process.env.PORT || 5000;
require("./db.js");

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cors({
  origin: "http://127.0.0.1:5500",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"]
}));
app.get("/health", (req, res) => {
  res.json({
    success: true,
    server: "OK",
    mongo: "Connected"
  });
});
app.use("/uploads", express.static("uploads"));
// Serve frontend static files (register.html as default)
const frontendPath = path.join(__dirname, "..", "frontend");
app.use(express.static(frontendPath));
app.get("/", (req, res) => {
  res.sendFile(path.join(frontendPath, "Registeration", "register.html"));
});



const router = require("./router.js");
app.use("/users", router);


app.listen(port, () => {
    console.log(`Your App is running at ${port}`);
});