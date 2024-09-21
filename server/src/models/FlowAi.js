const mongoose = require('mongoose');

const FlowItemSchema = new mongoose.Schema({
    date: { type: String, required: true },
    symbol: { type: String, required: true },
    time: { type: String, required: true },
    exp: { type: String, required: true },
    strike: { type: String, required: true },
    cp: { type: String, required: true },
    details: { type: String },
    alert: { type: String, required: true },
    high: { type: String, required: true },
    last: { type: String, required: true },
    gain: { type: String, required: true }
}, { _id: false });

const FlowAISchema = new mongoose.Schema(
    {
        date: { type: String, unique: true },
        value: [FlowItemSchema]
    },
    { collection: "FlowAI", timestamps: false }
);

FlowAISchema.methods.toJSONFor = async function () {
    return {
        date: this.date,
        value: this.value
    };
};

module.exports = mongoose.model('FlowAI', FlowAISchema);