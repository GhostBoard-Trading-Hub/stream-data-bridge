function transformFlowAiDetail(inputString) {
    const dictionary = {
        "Repeater Bullish Flow": "Repeat Bullish",
        "Repeater Bearish Flow": "Repeat Bearish",
        "Roulette Bullish Flow": "Aggressive Bullish",
        "Roulette Bearish Flow": "Aggressive Bearish",
        "Rapidfire Bullish Flow": "Impulsive Bullish",
        "Rapidfire Bearish Flow": "Impulsive Bearish",
        "Large Bullish Flow": "Heavy Bullish",
        "Large Bearish Flow": "Heavy Bearish",
        "Swift Bullish Flow": "Premium Spike",
        "Swift Bearish Flow": "Premium Spike",
        "Steady Bullish Flow": "Premium Increase",
        "Steady Bearish Flow": "Premium Increase",
    };

    return dictionary[inputString];
}

function mapFlowAiRecord(record) {
    const newRecord = {
        date: formatDate(record.CreatedDate),
        time: formatTime24(record.Id.CreationTime).split(":"),
        symbol: record.Symbol,
        exp: formatDate(record.Expiration),
        strike: record.Strike,
        cp: record.CallPut,
        details: transformFlowAiDetail(record.Details),
        alert: record.PriceAtAlert,
        high: Math.round(record.DailyHigh * 100) / 100,
        last: record.CurrentPrice,
        gain: record.PercentGain,
    };

    newRecord.time.pop()
    newRecord.time = newRecord.time.join(":")

    newRecord

    return newRecord;
}