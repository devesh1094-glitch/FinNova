const { authenticateUser } = require("../services/AuthService");

const login = (req, res) => {

    const { username, password } = req.body;

    const result = authenticateUser(username, password);

    res.json(result);

};

module.exports = {
    login
};