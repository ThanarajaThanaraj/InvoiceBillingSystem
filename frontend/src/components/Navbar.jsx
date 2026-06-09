const Navbar = () => {
  return (
    <div
      className="
      h-20
      px-8
      flex
      items-center
      justify-between
      border-b
      border-cyan-500/20
      bg-[#08111f]
      "
    >
      <h1 className="text-3xl font-bold text-cyan-400">
        Invoice Billing System
      </h1>

      <div
        className="
        bg-cyan-500/20
        px-4
        py-2
        rounded-xl
        "
      >
        Admin
      </div>
    </div>
  );
};

export default Navbar;