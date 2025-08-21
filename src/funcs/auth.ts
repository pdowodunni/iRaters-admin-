import apiClient from "../apiClient"

const  loginUser = async (credentials: any) => {
    const response = await apiClient.post('/auth/login', credentials);
    return response.data;
  };

  export  {
    loginUser
  };