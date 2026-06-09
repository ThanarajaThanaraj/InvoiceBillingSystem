import { useEffect, useState } from "react";
import { getInvoices } from "../services/invoiceService";

const InvoiceList = () => {
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const data = await getInvoices();
      setInvoices(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>

      <h1 className="text-4xl font-bold text-cyan-400 mb-8">
        Invoice List
      </h1>

      <div className="overflow-x-auto">

        <table className="w-full bg-white/10 rounded-3xl">

          <thead>

            <tr className="border-b border-cyan-500/20">

              <th className="p-4">Invoice No</th>
              <th className="p-4">Vendor</th>
              <th className="p-4">Supplier</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Status</th>

            </tr>

          </thead>

          <tbody>

            {invoices.map((invoice) => (
              <tr
                key={invoice.id}
                className="hover:bg-cyan-500/10"
              >
                <td className="p-4">
                  {invoice.invoice_number}
                </td>

                <td className="p-4">
                  {invoice.vendor_name}
                </td>

                <td className="p-4">
                  {invoice.supplier_name}
                </td>

                <td className="p-4">
                  ₹{invoice.total_amount}
                </td>

                <td className="p-4">
                  {invoice.status}
                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default InvoiceList;