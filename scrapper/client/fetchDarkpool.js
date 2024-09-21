async function fetchDarkpool() {
    if (!started) return;
    console.log(`Fetching darkpool`)

    const response = await fetch(
        "https://api.blackboxstocks.com/api/v2/download/downloadAlertStream",
        {
            method: "POST",
            body: JSON.stringify({ symbols: [], market: "Nasdaq", filter: 11056, startDate: null, endDate: null }),
            headers: {
                Authorization: bearer,
                "Content-Type": "application/json",
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 OPR/106.0.0.0 (Edition std-1)"
            },
        }
    );

    if (!response.ok) {
        if (response.status == 401) {
            login();
        }

        throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const csvData = await response.text();

    var data = CSVToArray(csvData);

    data.shift();
    data.shift();

    fetch(`${apiUrl}/darkpool`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ darkpool: (await Promise.all(data.map(mapDarkpoolRecords))).filter(item => item.symbol) })
    }).then(response => {
        if (response.ok) log('Data sent successfully', "Darkpool");
        else log('Failed to send data:', response.statusText);
    }).catch(error => log('Error sending data:', error));
}