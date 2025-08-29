import React from 'react';
import {AuthenticationProvider} from './src/contexts/authentication-provider';
import Routes from './src/navigation/Routes';

export default function App() {
  return (
    <AuthenticationProvider>
      <Routes />
    </AuthenticationProvider>
  );
}
