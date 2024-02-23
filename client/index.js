var bearer = null;

var pending = false;

async function login() {
    if (pending) return;

    console.log(`Login attempt`)

    pending = true;

    const response = await fetch("https://api.blackboxstocks.com/api/v2/account/login", {
        method: "POST",
        body: "{\"username\":\"fayaz.p@hotmail.com\",\"password\":\"Samsung25\",\"device\":\"web\"}",
        "headers": {
            "accept": "application/json",
            "accept-language": "en-US,en;q=0.9",
            "authorization": "",
            "content-type": "application/json",
            "sec-ch-ua": "\"Not_A Brand\";v=\"8\", \"Chromium\";v=\"120\", \"Opera GX\";v=\"106\"",
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": "\"Windows\"",
            "sec-fetch-dest": "empty",
            "sec-fetch-mode": "cors",
            "sec-fetch-site": "same-site",
            "Referer": "https://members.blackboxstocks.com/",
            "origin": "https://members.blackboxstocks.com/",
            "Referrer-Policy": "strict-origin-when-cross-origin",
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 OPR/106.0.0.0 (Edition std-1)"
        },
    }).then(async (response) => {
        var response = await response.text()
        console.log(response);
        return response;
    })
        .then(resposne => JSON.parse(resposne));

    bearer = `Bearer ${response.data.accessToken}`;

    console.log(`Login success: ${bearer}`)

    pending = false;
}

function getBearer() {
    return bearer.split(" ")[1];
}

(async (_) => {
    await login();

    console.log(getBearer())

    let connection = new signalR.HubConnectionBuilder()
        .withUrl(`https://services.blackboxstocks.com/options`, {
            skipNegotiation: true,
            transport: signalR.HttpTransportType.WebSockets,
            logger: console.log,
            logMessageContent: false,
            accessTokenFactory: getBearer,
        })
        //.withHubProtocol(new signalR.protocols.msgpack.MessagePackHubProtocol())
        .build();

    console.log(connection.connection)

    connection.on("send", data => {
        console.log(data);
    });

    /*connection.on("BeginBullishFeed", message => {
        console.log("BeginBullishFeed", message)
    })

    connection.on("GetBullish", message => {
        console.log("GetBullish", message)
    })

    connection.on("BeginFlowFeed", message => {
        console.log("BeginFlowFeed", message)
    })

    connection.on("BeginVolumeFeed", message => {
        console.log("BeginVolumeFeed", message)
    })

    connection.on("GetVolumeRatio", message => {
        console.log("GetVolumeRatio", message)
    })*/



    connection.on("UpdateOptionsFlow", records => {
        records = records.map(obj => {
            const newObj = {
                date: formatDate(obj.CreatedDate),
                time: formatTime(obj.Id.CreationTime),
                symbol: obj.Symbol,
                type: obj.Type,
                volume: obj.Volume,
                price: obj.ContractPrice,
                side: obj.BidAsk,
                cp: obj.CallPut,
                strike: obj.Strike,
                spot: obj.Spot,
                premium: obj.Premium,
                exp: formatDate(obj.Expiration),
                color: obj.Color,
                iv: obj.ImpliedVolatility,
                dte: obj.Dte,
                er: obj.ER,
                stock_etf: obj.StockEtf,
                sector: obj.Sector,
                uoa: obj.Uoa,
                weekly: obj.Weekly,
                mktcap: obj.MktCap,
                oi: obj.OI,
            };

            console.log(`${newObj.date} ${obj.time}`)

            newObj.combinedDateTime = new Date(`${newObj.date} ${newObj.time}`)

            const concatenatedValues = Object.values(newObj).join("");

            newObj.id = createHash("sha256").update(concatenatedValues).digest("hex");
            return newObj;
        })


        console.log("UpdateOptionsFlow", records)
    })

    var test = [
        {
            "Id": {
                "Timestamp": 1708615460,
                "Machine": 5894125,
                "Pid": 20322,
                "Increment": 12639218,
                "CreationTime": "2024-02-22T15:24:20Z"
            },
            "Order": 9890,
            "CreatedDate": "2024-02-22T15:24:17.345Z",
            "Symbol": "MSTR",
            "Type": "SWEEP",
            "Details": "100@202.078_BB",
            "BidAsk": "BB",
            "ContractPrice": 202.078,
            "Volume": 100,
            "CallPut": "CALL",
            "Strike": 500,
            "Spot": 698.835,
            "Premium": 2020780,
            "Expiration": "2024-03-01T05:00:00Z",
            "Color": "WHITE",
            "ImpliedVolatility": 1.42,
            "Dte": 8,
            "ER": "F",
            "StockEtf": "STOCK",
            "Sector": "Information Technology",
            "Uoa": "F",
            "Weekly": "F",
            "MktCap": 9769000000,
            "OI": 128,
            "Itm": 1,
            "Ex": 0,
            "DateStamp": 1708615457
        },
        {
            "Id": {
                "Timestamp": 1708615459,
                "Machine": 5894125,
                "Pid": 20322,
                "Increment": 12639217,
                "CreationTime": "2024-02-22T15:24:19Z"
            },
            "Order": 9889,
            "CreatedDate": "2024-02-22T15:24:16.745Z",
            "Symbol": "XOM",
            "Type": "SWEEP",
            "Details": "220@1.3_A",
            "BidAsk": "A",
            "ContractPrice": 1.3,
            "Volume": 220,
            "CallPut": "CALL",
            "Strike": 107,
            "Spot": 104.51,
            "Premium": 28600,
            "Expiration": "2024-03-15T04:00:00Z",
            "Color": "WHITE",
            "ImpliedVolatility": 0.23,
            "Dte": 21,
            "ER": "F",
            "StockEtf": "STOCK",
            "Sector": "Energy",
            "Uoa": "F",
            "Weekly": "F",
            "MktCap": 415512000000,
            "OI": 657,
            "Itm": 0,
            "Ex": 0,
            "DateStamp": 1708615456
        },
        {
            "Id": {
                "Timestamp": 1708615459,
                "Machine": 5894125,
                "Pid": 20322,
                "Increment": 12639216,
                "CreationTime": "2024-02-22T15:24:19Z"
            },
            "Order": 9888,
            "CreatedDate": "2024-02-22T15:24:16.505Z",
            "Symbol": "SMH",
            "Type": "ML/",
            "Details": "350@3.55",
            "BidAsk": "NONE",
            "ContractPrice": 3.55,
            "Volume": 350,
            "CallPut": "CALL",
            "Strike": 210,
            "Spot": 209.03,
            "Premium": 124250,
            "Expiration": "2024-03-01T05:00:00Z",
            "Color": "WHITE",
            "ImpliedVolatility": 0.32,
            "Dte": 8,
            "ER": "F",
            "StockEtf": "ETF",
            "Sector": "None",
            "Uoa": "F",
            "Weekly": "F",
            "MktCap": 13144000000,
            "OI": 3345,
            "Itm": 0,
            "Ex": 0,
            "DateStamp": 1708615456
        },
        {
            "Id": {
                "Timestamp": 1708615459,
                "Machine": 5894125,
                "Pid": 20322,
                "Increment": 12639215,
                "CreationTime": "2024-02-22T15:24:19Z"
            },
            "Order": 9887,
            "CreatedDate": "2024-02-22T15:24:16.505Z",
            "Symbol": "SMH",
            "Type": "ML/",
            "Details": "425@4.804_B",
            "BidAsk": "B",
            "ContractPrice": 4.804,
            "Volume": 425,
            "CallPut": "CALL",
            "Strike": 207.5,
            "Spot": 209.03,
            "Premium": 204150,
            "Expiration": "2024-03-01T05:00:00Z",
            "Color": "WHITE",
            "ImpliedVolatility": 0.32,
            "Dte": 8,
            "ER": "F",
            "StockEtf": "ETF",
            "Sector": "None",
            "Uoa": "F",
            "Weekly": "F",
            "MktCap": 13144000000,
            "OI": 1353,
            "Itm": 1,
            "Ex": 0,
            "DateStamp": 1708615456
        },
        {
            "Id": {
                "Timestamp": 1708615458,
                "Machine": 5894125,
                "Pid": 20322,
                "Increment": 12639213,
                "CreationTime": "2024-02-22T15:24:18Z"
            },
            "Order": 9886,
            "CreatedDate": "2024-02-22T15:24:15.83Z",
            "Symbol": "NVDA",
            "Type": "SWEEP",
            "Details": "126@3.892_BB",
            "BidAsk": "BB",
            "ContractPrice": 3.892,
            "Volume": 126,
            "CallPut": "CALL",
            "Strike": 800,
            "Spot": 773.6800000000001,
            "Premium": 49043,
            "Expiration": "2024-02-23T05:00:00Z",
            "Color": "MAGENTA",
            "ImpliedVolatility": 0.79,
            "Dte": 1,
            "ER": "F",
            "StockEtf": "STOCK",
            "Sector": "Information Technology",
            "Uoa": "F",
            "Weekly": "T",
            "MktCap": 1666558000000,
            "OI": 20516,
            "Itm": 0,
            "Ex": 0,
            "DateStamp": 1708615455
        },
        {
            "Id": {
                "Timestamp": 1708615458,
                "Machine": 5894125,
                "Pid": 20322,
                "Increment": 12639212,
                "CreationTime": "2024-02-22T15:24:18Z"
            },
            "Order": 9885,
            "CreatedDate": "2024-02-22T15:24:15.814Z",
            "Symbol": "NVDA",
            "Type": "BLOCK",
            "Details": "100@1.95",
            "BidAsk": "NONE",
            "ContractPrice": 1.95,
            "Volume": 100,
            "CallPut": "PUT",
            "Strike": 595,
            "Spot": 773.6800000000001,
            "Premium": 19500,
            "Expiration": "2024-03-28T04:00:00Z",
            "Color": "WHITE",
            "ImpliedVolatility": 0.51,
            "Dte": 34,
            "ER": "F",
            "StockEtf": "STOCK",
            "Sector": "Information Technology",
            "Uoa": "F",
            "Weekly": "F",
            "MktCap": 1666558000000,
            "OI": 451,
            "Itm": 0,
            "Ex": 0,
            "DateStamp": 1708615455
        },
        {
            "Id": {
                "Timestamp": 1708615458,
                "Machine": 5894125,
                "Pid": 20322,
                "Increment": 12639211,
                "CreationTime": "2024-02-22T15:24:18Z"
            },
            "Order": 9884,
            "CreatedDate": "2024-02-22T15:24:15.264Z",
            "Symbol": "SPY",
            "Type": "BLOCK",
            "Details": "101@1.13_B",
            "BidAsk": "B",
            "ContractPrice": 1.13,
            "Volume": 101,
            "CallPut": "PUT",
            "Strike": 505,
            "Spot": 504.86,
            "Premium": 11413,
            "Expiration": "2024-02-22T05:00:00Z",
            "Color": "YELLOW",
            "ImpliedVolatility": 0.1,
            "Dte": 1,
            "ER": "F",
            "StockEtf": "ETF",
            "Sector": "None",
            "Uoa": "F",
            "Weekly": "T",
            "MktCap": 425825000000,
            "OI": 63,
            "Itm": 1,
            "Ex": 0,
            "DateStamp": 1708615455
        },
        {
            "Id": {
                "Timestamp": 1708615458,
                "Machine": 5894125,
                "Pid": 20322,
                "Increment": 12639210,
                "CreationTime": "2024-02-22T15:24:18Z"
            },
            "Order": 9883,
            "CreatedDate": "2024-02-22T15:24:15.211Z",
            "Symbol": "NVDA",
            "Type": "BLOCK",
            "Details": "200@0.5_A",
            "BidAsk": "A",
            "ContractPrice": 0.5,
            "Volume": 200,
            "CallPut": "PUT",
            "Strike": 720,
            "Spot": 773.7464,
            "Premium": 10000,
            "Expiration": "2024-02-23T05:00:00Z",
            "Color": "MAGENTA",
            "ImpliedVolatility": 0.79,
            "Dte": 1,
            "ER": "F",
            "StockEtf": "STOCK",
            "Sector": "Information Technology",
            "Uoa": "F",
            "Weekly": "T",
            "MktCap": 1666558000000,
            "OI": 2518,
            "Itm": 0,
            "Ex": 0,
            "DateStamp": 1708615455
        },
        {
            "Id": {
                "Timestamp": 1708615458,
                "Machine": 5894125,
                "Pid": 20322,
                "Increment": 12639209,
                "CreationTime": "2024-02-22T15:24:18Z"
            },
            "Order": 9882,
            "CreatedDate": "2024-02-22T15:24:15.158Z",
            "Symbol": "NVDA",
            "Type": "SWEEP",
            "Details": "75@3.993_BB",
            "BidAsk": "BB",
            "ContractPrice": 3.993,
            "Volume": 75,
            "CallPut": "CALL",
            "Strike": 800,
            "Spot": 773.7464,
            "Premium": 29951,
            "Expiration": "2024-02-23T05:00:00Z",
            "Color": "MAGENTA",
            "ImpliedVolatility": 0.8,
            "Dte": 1,
            "ER": "F",
            "StockEtf": "STOCK",
            "Sector": "Information Technology",
            "Uoa": "F",
            "Weekly": "T",
            "MktCap": 1666558000000,
            "OI": 20516,
            "Itm": 0,
            "Ex": 0,
            "DateStamp": 1708615455
        },
        {
            "Id": {
                "Timestamp": 1708615458,
                "Machine": 5894125,
                "Pid": 20322,
                "Increment": 12639208,
                "CreationTime": "2024-02-22T15:24:18Z"
            },
            "Order": 9881,
            "CreatedDate": "2024-02-22T15:24:15.109Z",
            "Symbol": "NVDA",
            "Type": "BLOCK",
            "Details": "77@50.008_B",
            "BidAsk": "B",
            "ContractPrice": 50.008,
            "Volume": 77,
            "CallPut": "CALL",
            "Strike": 725,
            "Spot": 773.7464,
            "Premium": 385060,
            "Expiration": "2024-02-23T05:00:00Z",
            "Color": "WHITE",
            "ImpliedVolatility": 0.88,
            "Dte": 1,
            "ER": "F",
            "StockEtf": "STOCK",
            "Sector": "Information Technology",
            "Uoa": "F",
            "Weekly": "T",
            "MktCap": 1666558000000,
            "OI": 5355,
            "Itm": 1,
            "Ex": 0,
            "DateStamp": 1708615455
        },
        {
            "Id": {
                "Timestamp": 1708615458,
                "Machine": 5894125,
                "Pid": 20322,
                "Increment": 12639207,
                "CreationTime": "2024-02-22T15:24:18Z"
            },
            "Order": 9880,
            "CreatedDate": "2024-02-22T15:24:14.878Z",
            "Symbol": "DKNG",
            "Type": "SWEEP",
            "Details": "338@0.33_B",
            "BidAsk": "B",
            "ContractPrice": 0.33,
            "Volume": 338,
            "CallPut": "CALL",
            "Strike": 41.5,
            "Spot": 41,
            "Premium": 11154,
            "Expiration": "2024-02-23T05:00:00Z",
            "Color": "WHITE",
            "ImpliedVolatility": 0.63,
            "Dte": 1,
            "ER": "F",
            "StockEtf": "STOCK",
            "Sector": "Consumer Discretionary",
            "Uoa": "F",
            "Weekly": "T",
            "MktCap": 35014000000,
            "OI": 2888,
            "Itm": 0,
            "Ex": 0,
            "DateStamp": 1708615454
        },
        {
            "Id": {
                "Timestamp": 1708615457,
                "Machine": 5894125,
                "Pid": 20322,
                "Increment": 12639206,
                "CreationTime": "2024-02-22T15:24:17Z"
            },
            "Order": 9879,
            "CreatedDate": "2024-02-22T15:24:14.301Z",
            "Symbol": "NICE",
            "Type": "ML/",
            "Details": "1950@8.1_AA",
            "BidAsk": "AA",
            "ContractPrice": 8.1,
            "Volume": 1950,
            "CallPut": "CALL",
            "Strike": 250,
            "Spot": 250.45000000000002,
            "Premium": 1579500,
            "Expiration": "2024-03-15T04:00:00Z",
            "Color": "YELLOW",
            "ImpliedVolatility": 0.32,
            "Dte": 21,
            "ER": "T",
            "StockEtf": "STOCK",
            "Sector": "Information Technology",
            "Uoa": "F",
            "Weekly": "F",
            "MktCap": 5997000000,
            "OI": 317,
            "Itm": 1,
            "Ex": 0,
            "DateStamp": 1708615454
        },
        {
            "Id": {
                "Timestamp": 1708615457,
                "Machine": 5894125,
                "Pid": 20322,
                "Increment": 12639205,
                "CreationTime": "2024-02-22T15:24:17Z"
            },
            "Order": 9878,
            "CreatedDate": "2024-02-22T15:24:14.3Z",
            "Symbol": "NICE",
            "Type": "ML/",
            "Details": "1950@14.5_A",
            "BidAsk": "A",
            "ContractPrice": 14.5,
            "Volume": 1950,
            "CallPut": "CALL",
            "Strike": 240,
            "Spot": 250.45000000000002,
            "Premium": 2827500,
            "Expiration": "2024-03-15T04:00:00Z",
            "Color": "WHITE",
            "ImpliedVolatility": 0.34,
            "Dte": 21,
            "ER": "T",
            "StockEtf": "STOCK",
            "Sector": "Information Technology",
            "Uoa": "F",
            "Weekly": "F",
            "MktCap": 5997000000,
            "OI": 2211,
            "Itm": 1,
            "Ex": 0,
            "DateStamp": 1708615454
        },
        {
            "Id": {
                "Timestamp": 1708615457,
                "Machine": 5894125,
                "Pid": 20322,
                "Increment": 12639204,
                "CreationTime": "2024-02-22T15:24:17Z"
            },
            "Order": 9877,
            "CreatedDate": "2024-02-22T15:24:14.299Z",
            "Symbol": "NICE",
            "Type": "ML/",
            "Details": "1950@1.4_B",
            "BidAsk": "B",
            "ContractPrice": 1.4,
            "Volume": 1950,
            "CallPut": "CALL",
            "Strike": 270,
            "Spot": 250.45000000000002,
            "Premium": 273000,
            "Expiration": "2024-03-15T04:00:00Z",
            "Color": "YELLOW",
            "ImpliedVolatility": 0.29,
            "Dte": 21,
            "ER": "T",
            "StockEtf": "STOCK",
            "Sector": "Information Technology",
            "Uoa": "F",
            "Weekly": "F",
            "MktCap": 5997000000,
            "OI": 450,
            "Itm": 0,
            "Ex": 0,
            "DateStamp": 1708615454
        },
        {
            "Id": {
                "Timestamp": 1708615457,
                "Machine": 5894125,
                "Pid": 20322,
                "Increment": 12639203,
                "CreationTime": "2024-02-22T15:24:17Z"
            },
            "Order": 9876,
            "CreatedDate": "2024-02-22T15:24:14.298Z",
            "Symbol": "NICE",
            "Type": "ML/",
            "Details": "1950@31.0_B",
            "BidAsk": "B",
            "ContractPrice": 31,
            "Volume": 1950,
            "CallPut": "CALL",
            "Strike": 220,
            "Spot": 250.45000000000002,
            "Premium": 6045000,
            "Expiration": "2024-03-15T04:00:00Z",
            "Color": "WHITE",
            "ImpliedVolatility": 0.29,
            "Dte": 21,
            "ER": "T",
            "StockEtf": "STOCK",
            "Sector": "Information Technology",
            "Uoa": "F",
            "Weekly": "F",
            "MktCap": 5997000000,
            "OI": 2147,
            "Itm": 1,
            "Ex": 0,
            "DateStamp": 1708615454
        }
    ]

    fetch('http://localhost:3005/flow', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ flow: await Promise.all(test.map(mapFlowRecord)) })
    })
        .then(response => {
            if (response.ok) {
                console.log('Data sent successfully');
            } else {
                console.error('Failed to send data:', response.statusText);
            }
        })
        .catch(error => {
            console.error('Error sending data:', error);
        });

    /*connection.on("UpdateOptionsBullish", message => {
        console.log("UpdateOptionsBullish", message)
    })*/



    connection.start().then(function () {
        console.log('Connected!'); // This appears in the console
        invoke(connection);
    });

    function invoke(connection) {
        connection.invoke("BeginBullishFeed")
            .catch(err => {
                console.error(err);
            });

        connection.invoke("GetBullish")
            .catch(err => {
                console.error(err);
            });

        connection.invoke("BeginFlowFeed")
            .catch(err => {
                console.error(err);
            });

        connection.invoke("BeginVolumeFeed")
            .catch(err => {
                console.error(err);
            });

        connection.send("GetVolumeRatio")
            .catch(err => {
                console.error(err);
            });
    }

})();