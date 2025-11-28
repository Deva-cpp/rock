import React from "react";
import { LogOut, Settings, Shield, Users } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

const Header = () => {
  const { currentUser, handleLogout } = useAuth();

  const getUserRole = (user) => {
    const roles = {
      system_admin: {
        name: "System Administrator",
        icon: Settings,
        color: "text-purple-600",
      },
      mine_control: {
        name: "Mine Control Operator",
        icon: Shield,
        color: "text-blue-600",
      },
      cave_miner: { name: "Cave Miner", icon: Users, color: "text-green-600" },
    };
    return roles[user] || roles.mine_control;
  };

  const role = getUserRole(currentUser);

  return (
    <div className="bg-white sticky top-0 z-20 border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`rounded-full p-2 bg-gray-100 ${role.color}`}>
            <role.icon className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm text-gray-500">RockShield AI</div>
            <div className="font-semibold">{role.name}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleLogout}
            className="px-3 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-800 flex items-center gap-1 transition-colors"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
