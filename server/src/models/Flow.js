const mongoose = require('mongoose');

const FlowSchema = new mongoose.Schema(
    {
        date: { type: String, required: true },
        time: { type: String, required: true },
        combinedDateTime: { type: Date },
        symbol: { type: String, required: true },
        type: { type: String, required: true },
        volume: { type: String, required: true },
        price: { type: String, required: true },
        side: { type: String },
        cp: { type: String, required: true },
        strike: { type: String, required: true },
        spot: { type: String, required: true },
        premium: { type: Number, required: true },
        exp: { type: String, required: true },
        color: { type: String, required: true },
        iv: { type: String, required: true },
        dte: { type: String, required: true },
        er: { type: String, required: true },
        stock_etf: { type: String, required: true },
        sector: { type: String, required: true },
        uoa: { type: String, required: true },
        weekly: { type: String, required: true },
        mktcap: { type: String, required: true },
        oi: { type: String, required: true },
        id: { type: String, unique: true }
    },
    { collection: "Flow", timestamps: false }
)


FlowSchema.methods.toJSONFor = function () {
    return {
        date: this.date,
        time: this.time,
        combinedDateTime: this.combinedDateTime,
        symbol: this.symbol,
        type: this.type,
        volume: this.volume,
        price: this.price,
        side: this.side,
        cp: this.cp,
        strike: this.strike,
        spot: this.spot,
        premium: this.premium,
        exp: this.exp,
        color: this.color,
        iv: this.iv,
        dte: this.dte,
        er: this.er,
        stock_etf: this.stock_etf,
        sector: this.sector,
        uoa: this.uoa,
        weekly: this.weekly,
        mktcap: this.mktcap,
        oi: this.oi,
        id: this.id
    }
}

module.exports = mongoose.model('Flow', FlowSchema);