import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import MainLayout from './layouts/MainLayout';
import DailyPulse from './components/dashboard/tier1/DailyPulse';
import InventoryHealth from './components/dashboard/tier2/InventoryHealth';
import BuyingIntelligence from './components/dashboard/tier3/BuyingIntelligence';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<DailyPulse />} />
            <Route path="/inventory" element={<InventoryHealth />} />
            <Route path="/buying" element={<BuyingIntelligence />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
