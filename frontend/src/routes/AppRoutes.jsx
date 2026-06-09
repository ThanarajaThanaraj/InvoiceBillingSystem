import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";

import Billing from "../pages/Billing";
import InvoiceList from "../pages/InvoiceList";
import InvoiceCreate from "../pages/InvoiceCreate";
import Payments from "../pages/Payments";
import Reports from "../pages/Reports";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<DashboardLayout />}>

          <Route
            index
            element={<Navigate to="/billing" />}
          />

          <Route
            path="billing"
            element={<Billing />}
          />

          <Route
            path="invoices"
            element={<InvoiceList />}
          />

          <Route
            path="create-invoice"
            element={<InvoiceCreate />}
          />

          <Route
            path="payments"
            element={<Payments />}
          />

          <Route
            path="reports"
            element={<Reports />}
          />

        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;