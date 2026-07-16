const users = require("../data/users.json");

const authenticateUser = (username, password) => {

    const user = users.find(
        u => u.username === username && u.password === password
    );

    if (user) {

        return {
            success: true,
            message: "Login Successful",
            user: {
                id: user.id,
                name: user.name,
                role: user.role
            }
        };

    }

    return {
        success: false,
        message: "Invalid Username or Password"
    };

};

module.exports = {
    authenticateUser
};