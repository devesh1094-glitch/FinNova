const getApplicationHealth = () => {
    return {
        status: "UP",
        application: "VaultPay",
        version: "1.0.0"
    };
};

module.exports = {
    getApplicationHealth
};