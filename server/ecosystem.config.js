module.exports = {
    apps: [
        {
            name: "stream-data-bridge-server",
            script: "./src/index.js",
            watch: true,
            env: {
                "PORT": 3005,
                "NODE_ENV": "production",
                "MONGO_URL": "mongodb+srv://doadmin:fFhT8v0746gn53E2@private-ghostboar-db-68f4e75c.mongo.ondigitalocean.com/ghostboard?tls=true&authSource=admin&replicaSet=ghostboar-db",
                "MONGO_DB_NAME": "ghostboard",
                "TZ": "America/New_York"
            },
            env_development: {
                "PORT": 3005,
                "NODE_ENV": "development",
                "MONGO_URL": "mongodb+srv://doadmin:fFhT8v0746gn53E2@ghostboar-db-283608d8.mongo.ondigitalocean.com/ghostboardDevelopment?tls=true&authSource=admin&replicaSet=ghostboar-db",
                "MONGO_DB_NAME": "ghostboardDevelopment",
                "TZ": "America/New_York"
            },
        }
    ]
}