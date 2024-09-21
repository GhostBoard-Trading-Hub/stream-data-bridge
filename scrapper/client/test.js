var bearer = null;
var pending = false;
var connection = null;

async function login() {
    if (pending) return;

    console.log(`Login attempt`)

    pending = true;

    const response = await fetch("https://api.blackboxstocks.com/api/v2/account/login", {
        method: "POST",
        body: "{\"username\":\"maazpanchbhaya@hotmail.com\",\"password\":\"MeapPaem@7861\",\"device\":\"web\"}",
        "headers": {
            "accept": "application/json",
            "accept-language": "en-US,en;q=0.9",
            "content-type": "application/json",
            "sec-ch-ua": "\"Not_A Brand\";v=\"8\", \"Chromium\";v=\"120\", \"Opera GX\";v=\"106\"",
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": "\"Windows\"",
            "sec-fetch-dest": "empty",
            "sec-fetch-mode": "cors",
            "sec-fetch-site": "same-site",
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

async function runAsync() {
    await login();

    console.log(getBearer())

    connection = new signalR.HubConnectionBuilder()
        .withUrl(`https://services.blackboxstocks.com/options`, {
            skipNegotiation: true,
            transport: signalR.HttpTransportType.WebSockets,
            logger: console.log,
            logMessageContent: false,
            accessTokenFactory: getBearer,
        })
        .withAutomaticReconnect()
        .build();

    connection.on("send", data => {
        console.log(data);
    });

    connection.on("UpdateOptionsFlow", async records => {
        fetch('http://138.197.36.68:3005/flow', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ flow: await Promise.all(records.map(mapFlowRecord)) })
        }).then(response => {
            if (response.ok) console.log('Flow data sent successfully');
            else console.error('Failed to send data:', response.statusText);
        }).catch(error => console.error('Error sending data:', error));

        //console.log("UpdateOptionsFlow", records)
        //console.log("UpdateOptionsFlow", JSON.stringify({ flow: await Promise.all(records.map(mapFlowRecord)) }))
    });

    connection.on("GetTopGainersTimeSort", async records => {
        records = records.map(mapFlowAiRecord);

        records = records.filter(item => (item.symbol.length >= 4 || ["AMD", "BA", "CVS", "SE", "C", "SQ", "LVS", "CCL", "MU", "DIS", "V", "PDD", "NKE", "FDX", "UPS", "PFE", "LI", "OXY", "XOM", "HD", "CAT", "AMC", "GME", "CZR", "HOOD", "RUN", "NIO", "BILL", "JD", "DE"].includes(item.symbol)));
        records = records.filter(item => item.strike > 13);

        fetch('http://138.197.36.68:3005/flowAi', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ flowAi: await Promise.all(records) })
        }).then(response => {
            if (response.ok) console.log('FlowAI data sent successfully');
            else console.error('Failed to send data:', response.statusText);
        }).catch(error => console.error('Error sending data:', error));

        //console.log("GetTopGainersTimeSort", records)
    });

    await connection.start();
    console.log('Connected!');
    invoke();

    console.log('Reconnecting...');
}

function invoke() {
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

    connection.invoke("GetTopGainersTimeSort")
        .catch(err => {
            console.error(err);
        });
}

runAsync();

setInterval(runAsync, 15 * 60 * 1000);
