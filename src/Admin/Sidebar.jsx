import { List, PlusCircle, ShoppingBag } from "lucide-react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-full sm:w-64 min-h-0 sm:min-h-screen bg-white border-b sm:border-r border-gray-200 py-4 sm:pt-8 px-4 flex flex-row sm:flex-col gap-3 overflow-x-auto justify-start sm:justify-start">

      <NavLink to="/admin-dashboard/add-items"
        className={({ isActive }) =>
          `flex items-center gap-3 p-3 rounded-md border text-sm font-medium flex-shrink-0
          ${isActive ? "bg-gray-100" : "hover:bg-gray-50"}`
        }
      >
        <PlusCircle size={20} />
        Add Items
      </NavLink>

      <NavLink to="/admin-dashboard/list-items"
        className={({ isActive }) =>
          `flex items-center gap-3 p-3 rounded-md border text-sm font-medium flex-shrink-0
          ${isActive ? "bg-gray-100" : "hover:bg-gray-50"}`
        }
      >
        <List size={20} />
        List Items
      </NavLink>

      <NavLink to="/admin-dashboard/orders"
        className={({ isActive }) =>
          `flex items-center gap-3 p-3 rounded-md border text-sm font-medium flex-shrink-0
          ${isActive ? "bg-gray-100" : "hover:bg-gray-50"}`
        }
      >
        <ShoppingBag size={20} />
        Orders
      </NavLink>

    </aside>
  );
};

export default Sidebar;