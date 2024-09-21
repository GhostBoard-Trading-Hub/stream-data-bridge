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
        exp: formatDate(record.Expiration, 1),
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

    newRecord.combinedDateTime = new Date(`${formatDate(record.CreatedDate)} ${newRecord.time}`)

    const concatenatedValues = Object.values(newRecord).join("");

    newRecord.id = await hash(concatenatedValues)

    return newRecord;
}