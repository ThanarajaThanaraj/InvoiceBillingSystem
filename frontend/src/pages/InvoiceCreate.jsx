import { useState } from "react";
import { createInvoice } from "../services/invoiceService";

const InvoiceCreate = () => {
  const [formData, setFormData] = useState({
    vendor_name: "",
    supplier_name: "",
    product_details: "",
    quantity: "",
    price: "",
    tax: "",
    invoice_date: "",
    due_date: "",
    status: "Draft",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createInvoice(formData);

      alert("Invoice Created Successfully");

      setFormData({
        vendor_name: "",
        supplier_name: "",
        product_details: "",
        quantity: "",
        price: "",
        tax: "",
        invoice_date: "",
        due_date: "",
        status: "Draft",
      });
    } catch (error) {
      console.error(error);
      alert("Error Creating Invoice");
    }
  };

  return (
    <div className="max-w-5xl mx-auto">

      <h1 className="text-4xl font-bold text-cyan-400 mb-8">
        Create Invoice
      </h1>

      <form
        onSubmit={handleSubmit}
        className="
        bg-white/10
        backdrop-blur-xl
        p-8
        rounded-3xl
        border
        border-cyan-500/20
        "
      >

        <div className="grid md:grid-cols-2 gap-5">

          <input
            name="vendor_name"
            placeholder="Vendor Name"
            value={formData.vendor_name}
            onChange={handleChange}
            className="p-3 rounded-xl bg-black/40"
          />

          <input
            name="supplier_name"
            placeholder="Supplier Name"
            value={formData.supplier_name}
            onChange={handleChange}
            className="p-3 rounded-xl bg-black/40"
          />

          <input
            name="product_details"
            placeholder="Product Details"
            value={formData.product_details}
            onChange={handleChange}
            className="p-3 rounded-xl bg-black/40"
          />

          <input
            name="quantity"
            type="number"
            placeholder="Quantity"
            value={formData.quantity}
            onChange={handleChange}
            className="p-3 rounded-xl bg-black/40"
          />

          <input
            name="price"
            type="number"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="p-3 rounded-xl bg-black/40"
          />

          <input
            name="tax"
            type="number"
            placeholder="Tax"
            value={formData.tax}
            onChange={handleChange}
            className="p-3 rounded-xl bg-black/40"
          />

          <input
            name="invoice_date"
            type="date"
            value={formData.invoice_date}
            onChange={handleChange}
            className="p-3 rounded-xl bg-black/40"
          />

          <input
            name="due_date"
            type="date"
            value={formData.due_date}
            onChange={handleChange}
            className="p-3 rounded-xl bg-black/40"
          />

        </div>

        <button
          type="submit"
          className="
          mt-6
          px-8
          py-3
          rounded-xl
          bg-cyan-400
          text-black
          font-bold
          "
        >
          Create Invoice
        </button>

      </form>

    </div>
  );
};

export default InvoiceCreate;