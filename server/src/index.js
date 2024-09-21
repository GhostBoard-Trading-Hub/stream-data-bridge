const express = require("express")
const app = express()

const cors = require('cors');

const mongoose = require('mongoose')
const mongooseConnection = mongoose.connect(process.env.MONGO_URL)

const Flow = require("./models/Flow");
const FlowAI = require("./models/FlowAi");
const Darkpool = require("./models/Darkpool");
const Exposure = require("./models/Exposure")
const NetPremium = require("./models/NetPremium")

app.use(cors());
app.use(express.json({ limit: "50mb" }));

app.post("/flow", (req, res) => {

    console.log("Got Flow records")

    Flow.insertMany(req.body.flow)
        .then(() => console.log("Flow inserted successful"))
        .catch((err) => {
            if (err.code != 11000) {
                console.error(err);
            }
        });

    res.json({})
})


app.post("/flowAi", (req, res) => {
    console.log("Got FlowAI records")

    const currentDate = new Date(Date.now()).toLocaleString().split(',')[0];

    var record = { date: currentDate, value: req.body.flowAi }

    FlowAI.updateOne({ date: currentDate }, { $set: record }, { upsert: true }).catch((err) => {
        if (err.code != 11000) {
            console.error(err);
        }
    });

    res.json({})
})

app.post("/darkpool", (req, res) => {
    console.log("Got Darkpool records")

    req.body.darkpool.forEach((darkpoolRow) => {
        var darkpool = new Darkpool(darkpoolRow);

        darkpool.save().catch((err) => {
            if (err.code != 11000) {
                console.log(darkpoolRow)
                console.error(err);
            }
        });
    });

    res.json({})
})

app.post("/exposure", (req, res) => {
    console.log("Got Exposure records")

    const currentDate = new Date(Date.now()).toLocaleString().split(',')[0];

    var record = { date: currentDate, data: req.body.exposure, symbol: req.body.symbol }

    Exposure.findOneAndUpdate({ date: currentDate, symbol: req.body.symbol }, record, { upsert: true }).catch((err) => {
        if (err.code != 11000) {
            console.error(err);
        }
    });

    res.json({})
})

app.post("/netPremiumFlow", (req, res) => {
    console.log("Got netPremiumFlow records")

    req.body.darkpool.forEach((darkpoolRow) => {
        var darkpool = new Darkpool(darkpoolRow);

        darkpool.save().catch((err) => {
            if (err.code != 11000) {
                console.log(darkpoolRow)
                console.error(err);
            }
        });
    });

    res.json({})
})

app.post("/netPremium", (req, res) => {
    console.log("Got NetPremium records")

    const currentDate = new Date(Date.now()).toLocaleString().split(',')[0];

    var record = { date: currentDate, symbol: req.body.symbol, timestamps: req.body.timestamps, callNetFlow: req.body.callNetFlow, putNetFlow: req.body.putNetFlow, referencePricesInCents: req.body.referencePricesInCents }

    NetPremium.updateOne({ date: currentDate, symbol: req.body.symbol }, record, { upsert: true }).catch((err) => {
        if (err.code != 11000) {
            console.error(err);
        }
    });

    res.json({})
})

app.listen(process.env.PORT, _ => {
    console.log(`App listening on port ${process.env.PORT}`)
})