import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { Toaster } from "@/components/ui/toaster";
import BecomeAMember from "@/pages/BecomeAMember";
import nwiLogo from "@/assets/logo.png";

export default function EmergencyApp() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <header className="border-b border-border bg-card">
          <div className="container-section flex items-center gap-3 py-4 sm:gap-4">
            <img src={nwiLogo} alt="Northern Women Initiative logo" className="h-12 w-12 shrink-0 rounded-full object-contain sm:h-14 sm:w-14" />
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Northern Women Initiative</p>
              <h1 className="mt-1 break-words text-base font-semibold sm:text-xl">Official Membership Registration</h1>
            </div>
          </div>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/become-a-member" replace />} />
            <Route path="/become-a-member" element={<BecomeAMember standalone />} />
            <Route path="/membership-application" element={<BecomeAMember applicationOnly standalone />} />
            <Route path="*" element={<Navigate to="/become-a-member" replace />} />
          </Routes>
        </main>

        <footer className="border-t border-border bg-card py-5 text-center text-sm text-muted-foreground">
          Northern Women Initiative - Membership Registration
        </footer>
        <Toaster />
      </div>
    </BrowserRouter>
  );
}
