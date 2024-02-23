async function hash(string) {
    const utf8 = new TextEncoder().encode(string);
    const hashBuffer = await crypto.subtle.digest('SHA-256', utf8);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray
        .map((bytes) => bytes.toString(16).padStart(2, '0'))
        .join('');
    return hashHex;
}

async function mapFlowRecord(record) {
    const newRecord = {
        date: formatDate(record.CreatedDate),
        time: formatTime(record.Id.CreationTime),
        symbol: record.Symbol,
        type: record.Type,
        volume: record.Volume,
        price: record.ContractPrice,
        side: record.BidAsk,
        cp: record.CallPut,
        strike: record.Strike,
        spot: record.Spot,
        premium: record.Premium,
        exp: formatDate(record.Expiration),
        color: record.Color,
        iv: record.ImpliedVolatility,
        dte: record.Dte,
        er: record.ER,
        stock_etf: record.StockEtf,
        sector: record.Sector,
        uoa: record.Uoa,
        weekly: record.Weekly,
        mktcap: record.MktCap,
        oi: record.OI,
    };

    console.log(`${newRecord.date} ${newRecord.time}`)

    newRecord.combinedDateTime = new Date(`${newRecord.date} ${newRecord.time}`)

    const concatenatedValues = Object.values(newRecord).join("");

    newRecord.id = await hash(concatenatedValues)

    return newRecord;
}