import axios from 'axios';

const API_KEY = '53386491-b3a2590d4f5418fef9d867789';
const BASE_URL = 'https://pixabay.com/api/';

export async function getImagesByQuery(query, page) {
    const PARAMS = {
    q: query,
    key: API_KEY,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: true,
    per_page: 15,
    page,         
    };

    const response = await axios.get(BASE_URL, { params: PARAMS });
    return response.data;
}