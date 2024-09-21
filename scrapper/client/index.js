const optionsHubUrl = "https://services.blackboxstocks.com/options";
const alertStreamHubUrl = "https://services.blackboxstocks.com/alertstream";
const apiUrl = "http://138.197.36.68:3005";

var bearer = null;
var pending = false;

var quantBearer = null;
var quantPending = null;

function log(title, details, auth = false) {
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between lh-sm';

    // Create the content for the list item
    const div = document.createElement('div');
    const h6 = document.createElement('h6');
    h6.className = 'my-0';
    h6.textContent = title;

    div.appendChild(h6);

    const span = document.createElement('span');
    span.className = 'text-body-secondary';
    span.textContent = details;

    // Append content to the list item
    li.appendChild(div);
    li.appendChild(span);

    // Append the list item to the authLogs list
    const authLogsList = document.getElementById(auth ? "authLogs" : "logs");
    authLogsList.prepend(li);
}

async function quantLogin() {
    if (quantPending) return;

    quantPending = true;

    document.getElementById("authStatusBadge").innerHTML = "Pending"

    log("Login attempt", "Login attempt", true)

    const response = await fetch("https://app.quantdata.us/api/login", {
        method: "POST",
        body: "username=fayaz&password=%40bW%23r3Jw3qM985x",
        "headers": {
            "accept": "application/json",
            "accept-language": "en,en-US;q=0.9",
            "cache-control": "no-cache",
            "content-type": "application/x-www-form-urlencoded",
            "pragma": "no-cache",
            "priority": "u=1, i",
            "sec-ch-ua": "\"Chromium\";v=\"124\", \"Google Chrome\";v=\"124\", \"Not-A.Brand\";v=\"99\"",
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": "\"Windows\"",
            "sec-fetch-dest": "empty",
            "sec-fetch-mode": "cors",
            "sec-fetch-site": "same-origin",
            "cookie": "_ga=GA1.3.1308607121.1715405148; _gid=GA1.3.1896742279.1715405148; _gat_UA-210397953-1=1; _ga_YGJ6CZ21GK=GS1.3.1715403481.1.1.1715405149.0.0.0; intercom-id-rxw83n6n=8cbee9c7-fd76-49c6-b94f-f5432ac0aef3; intercom-session-rxw83n6n=; intercom-device-id-rxw83n6n=d2ae9537-b67a-4d20-b1ff-29f34dc5615b",
            "Referer": "https://app.quantdata.us/login?redirectTo=%2F",
            "Referrer-Policy": "strict-origin-when-cross-origin"
        },
    }).then(async (response) => {
        var response = await response.json()
        return response;
    })

    //.then(resposne => { JSON.parse(resposne) });

    quantBearer = `Bearer ${response?.data?.accessToken}`;

    log(quantBearer, "Login success", true)

    quantPending = false;

    document.getElementById("authStatusBadge").innerHTML = "Authorized"
}

async function login() {
    quantLogin()
    if (pending) return;

    pending = true;

    document.getElementById("authStatusBadge").innerHTML = "Pending"

    log("Login attempt", "Login attempt", true)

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
        var response = await response.json()
        return response;
    })
    //.then(resposne => { JSON.parse(resposne) });

    bearer = `Bearer ${response?.data?.accessToken}`;

    log(bearer, "Login success", true)

    pending = false;

    document.getElementById("authStatusBadge").innerHTML = "Authorized"
}

function getBearer() {
    return bearer.split(" ")[1];
}

async function restart() {
    log("restarting", "");

    optionsConnection = new signalR.HubConnectionBuilder()
        .withUrl(optionsHubUrl, {
            skipNegotiation: true,
            transport: signalR.HttpTransportType.WebSockets,
            logger: console.log,
            logMessageContent: false,
            accessTokenFactory: getBearer,
        })
        .withAutomaticReconnect()
        .build();

    optionsConnection.on("UpdateOptionsFlow", async records => {
        fetch(`${apiUrl}/flow`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ flow: await Promise.all(records.map(mapFlowRecord)) })
        }).then(response => {
            if (response.ok) log('Data sent successfully', "flow");
            else log('Failed to send data:', response.statusText);
        }).catch(error => log('Error sending data:', error));
    });

    optionsConnection.on("GetTopGainersTimeSort", async records => {
        records = records.map(mapFlowAiRecord);

        records = records.filter(item => (item.symbol.length >= 4 || ["AMD", "BA", "CVS", "SE", "C", "SQ", "LVS", "CCL", "MU", "DIS", "V", "PDD", "NKE", "FDX", "UPS", "PFE", "LI", "OXY", "XOM", "HD", "CAT", "AMC", "GME", "CZR", "HOOD", "RUN", "NIO", "BILL", "JD", "DE"].includes(item.symbol)));
        records = records.filter(item => item.strike > 13);

        fetch(`${apiUrl}/flowAi`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ flowAi: await Promise.all(records) })
        }).then(response => {
            if (response.ok) log('Data sent successfully', "flowAi");
            else log('Failed to send data:', response.statusText);
        }).catch(error => log('Error sending data:', error));
    });

    await optionsConnection.start();

    /*alertStreamConnection = new signalR.HubConnectionBuilder()
        .withUrl(alertStreamHubUrl, {
            skipNegotiation: true,
            transport: signalR.HttpTransportType.WebSockets,
            logger: console.log,
            logMessageContent: false,
            accessTokenFactory: getBearer,
        })
        .withAutomaticReconnect()
        .build();

    alertStreamConnection.on("UpdateAlertStream", async (records) => {
        console.log(records)
    })

    await alertStreamConnection.start();*/

    log("Connection stablished", "scrapper")
    invoke();
}

function invoke() {
    optionsConnection.invoke("BeginBullishFeed")
        .catch(err => {
            console.error(err);
        });

    optionsConnection.invoke("GetBullish")
        .catch(err => {
            console.error(err);
        });

    optionsConnection.invoke("BeginFlowFeed")
        .catch(err => {
            console.error(err);
        });

    optionsConnection.invoke("GetTopGainersTimeSort")
        .catch(err => {
            console.error(err);
        });
}

var started = false;



async function start() {
    started = true;
    setTimeout(fetchDarkpool, 10000)
    setInterval(fetchDarkpool, 10 * 60 * 1000)

    setTimeout(fetchSpyExposure, 1000)
    setInterval(fetchSpyExposure, 10 * 60 * 100)

    setTimeout(fetchSpxExposure, 1000)
    setInterval(fetchSpxExposure, 10 * 60 * 100)

    setTimeout(fetchNetPremiumFlow, 1000)
    setInterval(fetchNetPremiumFlow, 10 * 60 * 100)


    await login();
    await restart();
}

function stopConnection() {
    started = false;
    log("Stopping connection", "scrapper")
    connection.stop();
}

setTimeout(start, 1000)
setInterval(start, 60 * 60 * 1000);

document.getElementById('restartReAauthButton').addEventListener('click', start);
document.getElementById('restartButton').addEventListener('click', restart);
document.getElementById('reAuthButton').addEventListener('click', login);
document.getElementById('stop').addEventListener('click', stopConnection);