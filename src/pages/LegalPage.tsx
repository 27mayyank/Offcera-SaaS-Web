import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LegalPages } from '../components/LegalPages';
import { PageRoute } from '../types';

export const LegalPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const getRouteFromPath = (): PageRoute => {
    const path = location.pathname;
    if (path.includes('privacy')) return 'privacy-policy' as any;
    if (path.includes('terms')) return 'terms-conditions' as any;
    if (path.includes('cookie')) return 'cookie-policy' as any;
    if (path.includes('refund')) return 'refund-enquiry-policy' as any;
    return 'privacy-policy' as any;
  };

  const mapToPropRoute = (r: PageRoute) => {
    if (r === 'privacy-policy') return 'privacy';
    if (r === 'terms-conditions') return 'terms';
    if (r === 'cookie-policy') return 'cookie-policy';
    if (r === 'refund-enquiry-policy') return 'refund-policy';
    return 'privacy';
  };

  return (
    <LegalPages
      route={mapToPropRoute(getRouteFromPath()) as any}
      onNavigateHome={() => navigate('/')}
    />
  );
};
