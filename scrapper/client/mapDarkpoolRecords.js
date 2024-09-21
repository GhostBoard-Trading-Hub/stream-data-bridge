async function mapDarkpoolRecords(record) {

    const newRecord = {
        date: record[0],
        time: record[1],
        symbol: record[2],
        volume: record[3],
        price: record[4],
        pct_avg30d: record[5],
        notional: record[6],
        message: record[7],
        type: record[8],
        security_type: record[9],
        industry: record[10],
        sector: record[11],
        avg30d: record[12],
        float: record[13],
        earnings: record[14]
    };

    const concatenatedValues = Object.values(newRecord).join("");

    newRecord.id = await hash(concatenatedValues)

    return newRecord;
}