import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layout/MainLayout';
import AuthLayout from '../layout/AuthLayout';
import ProtectedRoute from '../layout/ProtectedRoute';

import Welcome from '../pages/Welcome';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import OTPVerification from '../pages/OTPVerification';
import AccountCreation from '../pages/AccountCreation';
import CollegeVerification from '../pages/CollegeVerification';
import Marketplace from '../pages/Marketplace';
import Search from '../pages/Search';
import ListingDetails from '../pages/ListingDetails';
import CreateListing from '../pages/CreateListing';
import EditListing from '../pages/EditListing';
import MyListings from '../pages/MyListings';
import Favorites from '../pages/Favorites';
import Chat from '../pages/Chat';
import Profile from '../pages/Profile';
import SellerProfile from '../pages/SellerProfile';
import Reports from '../pages/Reports';
import Notifications from '../pages/Notifications';
import Settings from '../pages/Settings';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify-otp" element={<OTPVerification />} />
        <Route path="/account-setup" element={<AccountCreation />} />
        <Route path="/college-verification" element={<CollegeVerification />} />
      </Route>

      <Route element={<MainLayout />}>
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/search" element={<Search />} />
        <Route path="/listings/:id" element={<ListingDetails />} />
        <Route path="/users/:id" element={<SellerProfile />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/sell" element={<CreateListing />} />
          <Route path="/listings/:id/edit" element={<EditListing />} />
          <Route path="/my-listings" element={<MyListings />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/messages" element={<Chat />} />
          <Route path="/messages/:conversationId" element={<Chat />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/listings/:id/report" element={<Reports />} />
        </Route>
      </Route>
    </Routes>
  );
}
