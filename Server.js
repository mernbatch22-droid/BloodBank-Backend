const express = require("express");
require("dotenv").config()
const cors = require('cors');
const DatabaseConnection = require("./configuration/Database.js")
const authRoute = require("./routes/AuthRoute.js")
const app = express()
app.use(cors({ origin: "https://bloodbank-frontend1.onrender.com", credentials: true }));

const port = process.env.PORT || 3000;
const cookie = require("cookie-parser")
app.listen(port, () => {
    console.log(`Server start at ${port}`);
})

app.use(express.json())
app.use(cookie());



DatabaseConnection();

app.use("/api/v1", authRoute)
const donateKhoonRoutes = require("./routes/DonateRoute.js");
app.use("/api/v1/blood", donateKhoonRoutes);


app.get("/", (req, res) => {
    res.json({
        message: "We are running"
    })

})
