const express = require("express")
const app = express()

const cors = require('cors');

const mongoose = require('mongoose')
const mongooseConnection = mongoose.connect(process.env.MONGO_URL)

const Flow = require("./models/Flow");

app.use(cors());
app.use(express.json());

app.post("/flow", (req, res) => {
    console.log()

    Flow.insertMany(req.body.flow).then(() => {
        console.log("Batch insert successful");
    })
        .catch((err) => {

            console.error(err);

        });
})

app.listen(process.env.PORT, _ => {
    console.log(`App listening on port ${process.env.PORT}`)
})