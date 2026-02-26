const BASE_URL = "http://localhost:8080/api";

const getHeaders = () => {
    const token = localStorage.getItem("token");
    return {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
    };
};

export const apiGet = async (url) => {
    const response = await fetch(`${BASE_URL}${url}`,{
        headers: getHeaders()
    });
    if (!response.ok) {throw new Error(`API request failed with status ${response.status}`); }
    return response.json();
};

export const apiPost = async (url, data) => {
    const response = await fetch(`${BASE_URL}${url}`,{
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(data)
    });
    if (!response.ok) {throw new Error(`API request failed with status ${response.status}`); }
    return response.json();
}