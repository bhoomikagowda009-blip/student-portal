const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const FILE = "./data.json";

app.get("/api/data", (req, res) => {
    const data = JSON.parse(fs.readFileSync(FILE));
    res.json(data);
});

app.post("/api/data", (req, res) => {
    const data = JSON.parse(fs.readFileSync(FILE));

    const newEntry = {
        id: Date.now(),
        name: req.body.name,
        email: req.body.email,
        message: req.body.message
    };

    data.push(newEntry);
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));

    res.json({ message: "Saved successfully" });
});

app.listen(3000, () => console.log("Server running on port 3000"));
