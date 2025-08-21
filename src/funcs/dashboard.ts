import apiClient from "../apiClient";

const getAssets = async () => {
    const response = await apiClient.get('/admin/assets');

    return response.data;
};

const addAsset = async (data:any) => {
    const response = await apiClient.post('/admin/assets',data);

    return response.data;
};

export {
    getAssets,
    addAsset
}