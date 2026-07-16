const { getApplicationHealth } = require("../services/HealthService");

const getHealth = (req, res) => {

    const health = getApplicationHealth();

    res.json(health);

};

module.exports = {
    getHealth
};
