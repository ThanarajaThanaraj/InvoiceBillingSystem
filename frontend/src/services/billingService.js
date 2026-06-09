import axios from "axios";

const API_URL =
  "http://127.0.0.1:8000/billing";

export const getBillingSummary =
  async () => {

    const response =
      await axios.get(
        `${API_URL}/summary`
      );

    return response.data;
};