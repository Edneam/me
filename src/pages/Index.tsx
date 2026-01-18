import { useState } from "react";
import { LoginPage } from "@/pages/Login";
import { ResponsiveLayout } from "@/components/ResponsiveLayout";

const Index = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return <ResponsiveLayout />;
};

export default Index;
