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

    connection.on("UpdateOptionsFlow", async records => {
        fetch('http://localhost:3005/flow', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ flow: await Promise.all(records.map(mapFlowRecord)) })
        }).then(response => {
            if (response.ok) console.log('Data sent successfully');
            else console.error('Failed to send data:', response.statusText);
        }).catch(error => console.error('Error sending data:', error));

        console.log("UpdateOptionsFlow", records)
    })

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