import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { Onboarding } from './screens/Onboarding';
import { Home } from './screens/Home';
import { Read } from './screens/Read';
import { Journal } from './screens/Journal';
import { Profile } from './screens/Profile';
import { Paywall } from './screens/Paywall';
import { DailyPull } from './screens/DailyPull';
import { SpreadReading } from './screens/SpreadReading';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/paywall" element={<Paywall />} />
          <Route path="/daily-pull" element={<DailyPull />} />
          <Route path="/read/:spreadId" element={<SpreadReading />} />
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="read" element={<Read />} />
            <Route path="journal" element={<Journal />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
