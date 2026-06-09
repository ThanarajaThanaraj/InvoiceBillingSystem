import {
  useEffect,
  useState
} from "react";

import {
  getPayments
} from "../services/paymentService";

const Payments = () => {

  const [payments,
  setPayments] = useState([]);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments =
  async () => {

    try {

      const data =
      await getPayments();

      setPayments(data);

    } catch(error) {
      console.log(error);
    }
  };

  const getStatusColor =
  (status) => {

    if(status === "Paid")
      return "text-green-400";

    if(status === "Pending")
      return "text-yellow-400";

    return "text-red-400";
  };

  return (
    <div>

      <h1 className="
      text-4xl
      font-bold
      text-cyan-400
      mb-8
      ">
        Payment Tracking
      </h1>

      <div className="
      bg-white/10
      backdrop-blur-xl
      rounded-3xl
      border
      border-cyan-500/20
      overflow-hidden
      ">

        <table className="w-full">

          <thead>

            <tr className="
            border-b
            border-cyan-500/20
            ">

              <th className="p-4">
                Invoice ID
              </th>

              <th className="p-4">
                Transaction ID
              </th>

              <th className="p-4">
                Amount
              </th>

              <th className="p-4">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {payments.map(
              (payment) => (

              <tr
                key={payment.id}
                className="
                hover:bg-cyan-500/10
                "
              >

                <td className="p-4">
                  {payment.invoice_id}
                </td>

                <td className="p-4">
                  {payment.transaction_id}
                </td>

                <td className="p-4">
                  ₹{payment.amount}
                </td>

                <td className={`
                  p-4 font-bold
                  ${getStatusColor(
                    payment.payment_status
                  )}
                `}>
                  {
                    payment.payment_status
                  }
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Payments;