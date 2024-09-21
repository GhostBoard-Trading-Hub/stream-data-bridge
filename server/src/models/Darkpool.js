const mongoose = require('mongoose');

const DarkpoolSchema = new mongoose.Schema(
    {
        date: { type: String, required: true },
        time: { type: String, required: true },
        symbol: { type: String, required: true },
        volume: { type: String },
        price: { type: String, required: true },
        pct_avg30d: { type: String },
        notional: { type: String },
        message: { type: String, required: true },
        type: { type: String, required: true },
        security_type: { type: String },
        industry: { type: String },
        sector: { type: String },
        avg30d: { type: String },
        float: { type: String },
        earnings: { type: String },
        id: { type: String, unique: true },
        hidden: { type: Boolean, default: false }
    },
    { collection: "Darkpool", timestamps: false }
)

DarkpoolSchema.methods.toJSONFor = function () {
    return {
        date: this.date,
        time: this.time,
        symbol: this.symbol,
        volume: this.volume,
        price: this.price,
        pct_avg30d: this.pct_avg30d,
        notional: this.notional,
        message: this.message,
        type: this.type,
        security_type: this.security_type,
        industry: this.industry,
        sector: this.sector,
        avg30d: this.avg30d,
        float: this.float,
        earnings: this.earnings,
        id: this.id
    }
}

module.exports = mongoose.model('Darkpool', DarkpoolSchema);