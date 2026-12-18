const cors = require('cors')
const express = require('express');
const app = express();

const allowedOrigins = ["http://localhost:3000"]
app.use(cors({
    origin: allowedOrigins
}))

app.get("/", (req, res) =>{
    res.send("Hello World, Server is Running");
})

app.listen(3000, () => {
    console.log("Server is Running");
}) 