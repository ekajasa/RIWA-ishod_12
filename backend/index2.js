const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const port = 3000;

// Parser za JSON podatke
app.use(bodyParser.json());
// CORS
app.use(cors({origin: '*'}))


app.post("/api/unos", (req, res) => {
    const data = req.body;
    const ime = data.ime;
    const prezime = data.prezime;
    const godina = data.godina;
    const results = ime+" "+prezime+" "+godina;

    console.log("Konzola; "+results);
    res.send(results);
});

app.listen(port, function () {
    console.log('Node app is running on port '+ port);
});

