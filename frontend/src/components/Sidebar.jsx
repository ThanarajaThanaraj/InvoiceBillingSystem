import { NavLink } from "react-router-dom";
import {
  FaFileInvoice,
  FaMoneyBillWave,
  FaCreditCard,
  FaChartBar,
} from "react-icons/fa";
import { motion } from "framer-motion";

const Sidebar = () => {
  const menuItems = [
    {
      name: "Invoices",
      path: "/invoices",
      icon: <FaFileInvoice />,
    },
    {
      name: "Billing",
      path: "/billing",
      icon: <FaMoneyBillWave />,
    },
    {
      name: "Payments",
      path: "/payments",
      icon: <FaCreditCard />,
    },
    {
      name: "Reports",
      path: "/reports",
      icon: <FaChartBar />,
    },
  ];

  return (
    <div
      className="
      w-72
      min-h-screen
      bg-[#08111f]
      border-r
      border-cyan-500/20
      backdrop-blur-xl
      p-6
      shadow-[0_0_30px_rgba(0,229,255,0.1)]
      "
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="
        text-4xl
        font-bold
        text-cyan-400
        mb-12
        text-center
        "
      >
        IBS
      </motion.h1>

      <nav className="space-y-4">
        {menuItems.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{
              x: 8,
              scale: 1.03,
            }}
          >
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `
                flex
                items-center
                gap-4
                p-4
                rounded-2xl
                transition-all
                duration-300
                ${
                  isActive
                    ? "bg-cyan-500/20 text-cyan-400 border border-cyan-400/30"
                    : "hover:bg-cyan-500/10 text-white"
                }
                `
              }
            >
              <span className="text-xl">
                {item.icon}
              </span>

              <span className="font-medium">
                {item.name}
              </span>
            </NavLink>
          </motion.div>
        ))}
      </nav>

      <div className="mt-20">
        <div
          className="
          bg-cyan-500/10
          border
          border-cyan-400/20
          rounded-2xl
          p-4
          text-center
          "
        >
          <h3 className="text-cyan-400 font-semibold">
            Invoice System
          </h3>

          
        </div>
      </div>
    </div>
  );
};

export default Sidebar;