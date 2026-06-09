import { motion } from "framer-motion";

const SummaryCard = ({
  title,
  value
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      whileHover={{
        scale: 1.05
      }}
      className="
      bg-white/10
      backdrop-blur-xl
      border
      border-cyan-500/20
      rounded-3xl
      p-6
      shadow-lg
      "
    >
      <h3 className="text-gray-400">
        {title}
      </h3>

      <h1 className="
      text-3xl
      font-bold
      text-cyan-400
      mt-2
      ">
        {value}
      </h1>
    </motion.div>
  );
};

export default SummaryCard;