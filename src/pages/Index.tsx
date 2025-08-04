import { useState } from "react";
import { LoginForm } from "@/components/auth/login-form";
import { BottomNavigation } from "@/components/ui/bottom-navigation";
import { Home } from "./Home";
import { Orders } from "./Orders";
import { Profile } from "./Profile";

const Index = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [activeTab, setActiveTab] = useState("home");
  const [isOnline, setIsOnline] = useState(false);

  const handleLogin = (phone: string) => {
    setPhoneNumber(phone);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setPhoneNumber("");
    setActiveTab("home");
    setIsOnline(false);
  };

  const handleToggleOnline = () => {
    setIsOnline(!isOnline);
  };

  if (!isLoggedIn) {
    return <LoginForm onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <Home isOnline={isOnline} onToggleOnline={handleToggleOnline} />;
      case "orders":
        return <Orders isOnline={isOnline} />;
      case "profile":
        return <Profile isOnline={isOnline} phoneNumber={phoneNumber} onLogout={handleLogout} />;
      default:
        return <Home isOnline={isOnline} onToggleOnline={handleToggleOnline} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderContent()}
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default Index;
