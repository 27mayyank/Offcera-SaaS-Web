import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * WhyOffceraPage has been merged directly into AboutPage (About Us).
 * This component redirects any direct render to /about.
 */
export const WhyOffceraPage: React.FC = () => {
  return <Navigate to="/about" replace />;
};
