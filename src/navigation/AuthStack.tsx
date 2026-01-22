import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../screens/LoginPage/LoginPage";
import SignUpPage from "../screens/SignUpPage/SignUpPage";

export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
};

const AuthStack: React.FC = () => {
  return (
    <Routes>
      {/* Login Page */}
      <Route path="/login" element={<LoginPage />} />

      {/* Signup Page */}
      <Route path="/signup" element={<SignUpPage />} />

      {/* Redirect any unknown route to login */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
};

export default AuthStack;
