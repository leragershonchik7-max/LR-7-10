const axios = require('axios');

const fetchData = async (url) => {
    let result = { data: [], isLoading: true, error: null };
    try {
        const response = await axios.get(url);
        result.data = response.data;
    } catch (e) {
        result.error = e.message;
    } finally {
        result.isLoading = false;
    }
    return result;
};

module.exports = fetchData;