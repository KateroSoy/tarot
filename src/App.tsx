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
import { Login } from './screens/Login';
import { AuthGuard } from './components/AuthGuard';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/onboarding" element={
            <AuthGuard><Onboarding /></AuthGuard>
          } />
          <Route path="/paywall" element={
            <AuthGuard><Paywall /></AuthGuard>
          } />
          <Route path="/daily-pull" element={
            <AuthGuard><DailyPull /></AuthGuard>
          } />
          <Route path="/read/:spreadId" element={
            <AuthGuard><SpreadReading /></AuthGuard>
          } />
          
          <Route path="/" element={<AuthGuard><Layout /></AuthGuard>}>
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
