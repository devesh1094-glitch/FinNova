import axios from "axios";

const BASE_URL = "http://localhost:3000/api/auth";

export const login = async (username: string, password: string) => {

    const response = await axios.post(`${BASE_URL}/login`, {
        username,
        password
    });

    return response.data;
};