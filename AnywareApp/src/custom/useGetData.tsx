import axios from "axios";

export const getData = async (url: string) => {
  try {
    const baseUrl = "http://localhost:3000";
    const response = await axios.get(`${baseUrl}/${url}`);

    if (Array.isArray(response.data)) {
      return [...response.data].reverse();
    }

    if (Array.isArray(response.data?.data)) {
      return {
        ...response.data,
        data: [...response.data.data].reverse(),
      };
    }
    return response.data;
  } catch (error: any) {
    console.error("Error fetching data:", error.response?.data || error.message);
    return null;
  }
};
