import { PieChart } from "lucide-react";

// Just a placeholder logo using Lucide icons.
// Easy to replace with an <img src="..." /> if the prospect provides a logo.
export default function CompanyLogo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <PieChart className={className} />
  );
}