const mongoose = require('mongoose');

const ExposureSchema = new mongoose.Schema({
    date: { type: String },
    data: {},
    symbol: { type: String, required: true },
}, { collection: "Exposure", timestamps: false })

ExposureSchema.methods.toJSONFor = async function () {
    return {
        date: this.date,
        data: this.data,
        symbol: this.symbol
    };
}

module.exports = mongoose.model('Exposure', ExposureSchema);