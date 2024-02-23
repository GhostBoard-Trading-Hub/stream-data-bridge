module.exports = {
    apps: [
        {
            name: "stream-data-bridge-scrapper",
            script: "./openClient.js",
            watch: true,
            env: {
                "TZ": "America/New_York"
            },
        }
    ]
}