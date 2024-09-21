async function fetchSpxExposure() {
    if (!started) return;
    console.log(`Fetching exposure`)

    const response = await fetch(
        "https://app.quantdata.us/api/exposure/options/strikes?expirationDate=&exposureAggregationType=PER_ONE_PERCENT_MOVE&exposureType=GAMMA&ticker=SPX",
        {
            method: "GET",
            headers: {
                Authorization: "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJjcmVhdGlvblRpbWUiOiIyMDI0LTA1LTExVDA0OjU4OjEwLjY2NTA1MDgyN1oiLCJpc3MiOiJRdWFudCBEYXRhIiwidXNlcklkIjoxOTg5MzE2MH0.IZhpMFw0kixuKiH6CrI3kgAYcN0EoHDdQZ1Z1SePuaQ",
                "Content-Type": "application/json",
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
                "Referer": "https://app.quantdata.us/options-exposure",
                "origin": ""
            },
            redirect: "follow"
        }
    );

    if (!response.ok) {
        if (response.status == 401) {
            login();
        }

        throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.text();

    fetch(`${apiUrl}/exposure`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ exposure: JSON.parse(data).exposureData, symbol: "spx" })
    }).then(response => {
        if (response.ok) log('Data sent successfully', "Exposure");
        else log('Failed to send data:', response.statusText);
    }).catch(error => log('Error sending data:', error));
}