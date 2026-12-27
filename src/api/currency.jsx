import axios from "axios";

const api = axios.create({
    baseURL: `https://v6.exchangerate-api.com/v6/${import.meta.env.VITE_API_KEY}`,
});

export const getCurrenyConverter = async (fromCurrency, toCurrency, amount) => {
    return await api.get(`/pair/${fromCurrency}/${toCurrency}/${amount}`);
};
