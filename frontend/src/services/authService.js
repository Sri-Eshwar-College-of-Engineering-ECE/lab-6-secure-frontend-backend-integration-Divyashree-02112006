import axios from "axios";

const API = "http://localhost:8080/auth";

// LOGIN
export const login = async (username, password) => {
    const res = await axios.post(`${API}/login`, {
        username,
        password
    });

    localStorage.setItem("token", res.data.token);
    return res;
};

// REGISTER
export const register = async (user) => {
    return axios.post(`${API}/register`, user);
};

// INTERCEPTOR (attach token automatically)
axios.interceptors.request.use(config => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = "Bearer " + token;
    }
    return config;
});