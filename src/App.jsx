import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from './firebase';
import { seedFirestore } from './utils/seedData';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import EmergencyPage from './pages/EmergencyPage';
import NGOsPage from './pages/NGOsPage';
import NearbyMePage from './pages/NearbyMePage';
import NGORegistrationPage from './pages/NGORegistrationPage';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import NGODetailPage from './pages/NGODetailPage';
import EmergencyDetailPage from './pages/EmergencyDetailPage';
import VolunteerApplyPage from './pages/VolunteerApplyPage';
import ItemDonatePage from './pages/ItemDonatePage';
import VolunteerOpportunitiesPage from './pages/VolunteerOpportunitiesPage';
import DonateItemsDirectoryPage from './pages/DonateItemsDirectoryPage';

function AppInner() {
  useEffect(() => {
    const seed = async () => {
      try {
        const snap = await getDocs(collection(db, 'ngos'));
        if (snap.empty) await seedFirestore();
      } catch (e) { console.log('Seed skipped:', e.message); }
    };
    seed();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/emergency" element={<EmergencyPage />} />
        <Route path="/ngos" element={<NGOsPage />} />
        <Route path="/nearby" element={<NearbyMePage />} />
        <Route path="/register-ngo" element={<NGORegistrationPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/ngos/:id" element={<NGODetailPage />} />
        <Route path="/emergency/:id" element={<EmergencyDetailPage />} />
        <Route path="/volunteer-apply" element={<VolunteerApplyPage />} />
        <Route path="/item-donation" element={<ItemDonatePage />} />
        <Route path="/volunteer" element={<VolunteerOpportunitiesPage />} />
        <Route path="/donate-items" element={<DonateItemsDirectoryPage />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppInner />
      </BrowserRouter>
    </AuthProvider>
  );
}
