import {
  useEffect,
  useState
} from "react";

import SummaryCard from
"../components/SummaryCard";

import {
  getBillingSummary
} from "../services/billingService";

const Billing = () => {

  const [summary,
  setSummary] = useState({});

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary =
    async () => {

      try {

        const data =
          await getBillingSummary();

        setSummary(data);

      } catch (error) {
        console.log(error);
      }
    };

  return (
    <div>

      <h1 className="
      text-4xl
      font-bold
      text-cyan-400
      mb-8
      ">
        Billing Dashboard
      </h1>

      <div className="
      grid
      grid-cols-1
      md:grid-cols-2
      lg:grid-cols-5
      gap-6
      ">

        <SummaryCard
          title="Revenue"
          value={`₹${summary.totalRevenue || 0}`}
        />

        <SummaryCard
          title="Paid"
          value={`₹${summary.paidAmount || 0}`}
        />

        <SummaryCard
          title="Pending"
          value={`₹${summary.pendingAmount || 0}`}
        />

        <SummaryCard
          title="Overdue"
          value={`₹${summary.overdueAmount || 0}`}
        />

        <SummaryCard
          title="Invoices"
          value={
            summary.totalInvoices || 0
          }
        />

      </div>

    </div>
  );
};

export default Billing;