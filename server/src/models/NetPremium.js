const mongoose = require('mongoose');

const NetPremiumSchema = new mongoose.Schema({
    date: { type: String },
    symbol: { type: String, required: true },
    timestamps: { type: Array },
    callNetFlow: { type: Object },
    putNetFlow: { type: Object },
    referencePricesInCents: { type: Object },
}, { collection: "NetPremium", timestamps: false });


NetPremiumSchema.methods.toJSONFor = async function () {
    return {
        date: this.date,
        symbol: this.symbol,
        timestamps: this.timestamps,
        callNetFlow: this.callNetFlow,
        putNetFlow: this.putNetFlow,
        referencePricesInCents: this.referencePricesInCents,
    };
};

module.exports = mongoose.model('NetPremium', NetPremiumSchema);