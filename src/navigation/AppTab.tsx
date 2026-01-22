import React from "react";
import { NavLink, Routes, Route, useLocation } from "react-router-dom";
import HomePage from "../screens/HomePage/HomePage";
import MovieListingPage from "../screens/MovieDetailsPage/MovieDetailsPage";
import CinemaListingPage from "../screens/CinemaListingPage/CinemaListingPage";
import ProfilePage from "../screens/ProfilePage/ProfilePage";
import { House, Clapperboard, CircleUser } from "lucide-react";

export type AppTabParamList = {
  Home: undefined;
  Shows: { movieId?: string; search?: string } | undefined;
  Profile: undefined;
};

const TABS: { name: keyof AppTabParamList; path: string; Icon: any }[] = [
  { name: "Home", path: "/home", Icon: House },
  { name: "Shows", path: "/shows", Icon: Clapperboard },
  { name: "Profile", path: "/profile", Icon: CircleUser },
];

const AppTab: React.FC = () => {
  const location = useLocation();

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/home" element={<HomePage />} />
          <Route path="/shows" element={<CinemaListingPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          {/* Redirect unknown routes to home */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>

      {/* Custom Bottom Tab Bar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          height: 60,
          backgroundColor: "#2b4551ff",
          paddingTop: 5,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          position: "sticky",
          bottom: 0,
        }}
      >
        {TABS.map((tab) => {
          const isActive = location.pathname === tab.path;
          return (
            <NavLink
              key={tab.name}
              to={tab.path}
              style={{ textDecoration: "none", color: isActive ? "#00b3ffff" : "#b5b5b5ff", display: "flex", flexDirection: "column", alignItems: "center", fontSize: 12 }}
            >
              <tab.Icon size={isActive ? 26 : 24} />
              {tab.name}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};

export default AppTab;
