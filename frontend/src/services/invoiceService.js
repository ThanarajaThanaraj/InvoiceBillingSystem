import axios from "axios";

const API_URL = "http://127.0.0.1:8000/invoice";

export const createInvoice = async (invoiceData) => {
  const response = await axios.post(
    `${API_URL}/create`,
    invoiceData
  );

  return response.data;
};

export const getInvoices = async () => {
  const response = await axios.get(
    `${API_URL}/list`
  );

  return response.data;
};