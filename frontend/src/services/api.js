import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

export const api = {
    diagnosePlant: async (imageFile) => {
        const formData = new FormData();
        formData.append('file', imageFile);
        const response = await axios.post(`${API_URL}/diagnose/plant`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    },

    diagnoseAnimal: async (symptoms) => {
        const response = await axios.post(`${API_URL}/diagnose/animal`, { symptoms });
        return response.data;
    },

    getRecommendations: async (diagnosis) => {
        const response = await axios.post(`${API_URL}/recommend/input`, { diagnosis });
        return response.data;
    },

    getSuitability: async (data) => {
        const response = await axios.post(`${API_URL}/plan/suitability`, data);
        return response.data;
    },

    chat: async (message) => {
        const response = await axios.post(`${API_URL}/chat`, { message });
        return response.data;
    }
};
