import { HomeIcon } from "lucide-react";
import Index from "./pages/Index.jsx";
import ChildDashboard from "./pages/ChildDashboard.jsx";
import ChildOverview from "./pages/ChildOverview.jsx";
import ChildHealthStats from "./pages/ChildHealthStats.jsx";
import ChildMedicineBox from "./pages/ChildMedicineBox.jsx";
import ChildHealthMonitor from "./pages/ChildHealthMonitor.jsx";
import ChildProfile from "./pages/ChildProfile.jsx";
import ElderlyDashboard from "./pages/ElderlyDashboard.jsx";
import ElderlyMedicineBox from "./pages/ElderlyMedicineBox.jsx";
import ElderlyHelp from "./pages/ElderlyHelp.jsx";
import ElderlySymptomReport from "./pages/ElderlySymptomReport.jsx";
import ElderlyProfile from "./pages/ElderlyProfile.jsx";
import EmergencyCall from "./pages/EmergencyCall.jsx";

/**
 * Central place for defining the navigation items. Used for navigation components and routing.
 */
export const navItems = [
  {
    title: "Home",
    to: "/",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <Index />,
  },
  {
    title: "Child Dashboard",
    to: "/child",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <ChildDashboard />,
  },
  {
    title: "Child Overview",
    to: "/child/overview",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <ChildOverview />,
  },
  {
    title: "Child Health Stats",
    to: "/child/health-stats",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <ChildHealthStats />,
  },
  {
    title: "Child Medicine Box",
    to: "/child/medicine-box",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <ChildMedicineBox />,
  },
  {
    title: "Child Health Monitor",
    to: "/child/health-monitor",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <ChildHealthMonitor />,
  },
  {
    title: "Child Profile",
    to: "/child/profile",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <ChildProfile />,
  },
  {
    title: "Elderly Dashboard",
    to: "/elderly",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <ElderlyDashboard />,
  },
  {
    title: "Elderly Medicine Box",
    to: "/elderly/medicine-box",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <ElderlyMedicineBox />,
  },
  {
    title: "Elderly Help",
    to: "/elderly/help",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <ElderlyHelp />,
  },
  {
    title: "Elderly Symptom Report",
    to: "/elderly/symptom-report",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <ElderlySymptomReport />,
  },
  {
    title: "Elderly Profile",
    to: "/elderly/profile",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <ElderlyProfile />,
  },
  {
    title: "Emergency Call",
    to: "/elderly/emergency-call",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <EmergencyCall />,
  },
];
