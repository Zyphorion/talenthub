import { useState } from "react";
import HomePage from "./pages/HomePage";
import ApplicationFormPage from "./pages/ApplicationFormPage";

export default function App() {
  const [page, setPage] = useState("home");
  const [pendingScroll, setPendingScroll] = useState(false);

  const goToHowItWorks = () => {
    if (page === "home") {
      document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
    } else {
      setPendingScroll(true);
      setPage("home");
    }
  };

  if (page === "form") {
    return (
      <ApplicationFormPage
        onNavigateHome={() => setPage("home")}
        onHowItWorksClick={goToHowItWorks}
      />
    );
  }
  return (
    <HomePage
      onNavigateToForm={() => setPage("form")}
      onHowItWorksClick={goToHowItWorks}
      pendingScrollToHowItWorks={pendingScroll}
      onScrollHandled={() => setPendingScroll(false)}
    />
  );
}
