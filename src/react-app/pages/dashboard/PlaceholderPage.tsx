import { useLocation } from "react-router";
import { Construction } from "lucide-react";

export default function PlaceholderPage() {
  const location = useLocation();
  const pageName = location.pathname.split("/").pop() || "Page";
  const formattedName = pageName.charAt(0).toUpperCase() + pageName.slice(1);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-500/20 to-amber-500/10 flex items-center justify-center mb-6">
        <Construction className="w-10 h-10 text-orange-400" />
      </div>
      <h1 className="font-display text-2xl font-bold text-white mb-3">
        {formattedName}
      </h1>
      <p className="text-slate-400 max-w-md">
        This section is being built. Check back soon for powerful {formattedName.toLowerCase()} features.
      </p>
    </div>
  );
}
