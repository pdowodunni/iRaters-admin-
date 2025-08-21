
import axios from 'axios';

export const baseURL = `http://localhost:3000/api/v1`;


const apiClient = axios.create({
    baseURL,
    headers: {
        // 'Content-Type': 'application/json',
    },
});


apiClient.interceptors.request.use((config: any) => {
    if (typeof window !== 'undefined') {
        const storedData = sessionStorage.getItem('irater-user');
        if (storedData) {
            try {
                const parsedData = JSON.parse(storedData);
                const accessToken = parsedData.access_token;
                console.log(accessToken)
                if (accessToken) {
                    config.headers['Authorization'] = `Bearer ${accessToken}`;
                }
            } catch (err) {
                console.error('Failed to parse irater_user from localStorage:', err);
            }
        }
    }

    const fullUrl = apiClient.getUri(config);
    console.log('Full Request URL:', fullUrl);

    return config;
}, (error: any) => {
    return Promise.reject(error);
});


export default apiClient;