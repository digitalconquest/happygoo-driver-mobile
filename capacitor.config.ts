import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.f01f76fe87eb4305ac5754092978c416',
  appName: 'Happy Go - Driver App',
  webDir: 'dist',
  server: {
    url: 'https://f01f76fe-87eb-4305-ac57-54092978c416.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#fb9234',
      showSpinner: false
    }
  }
};

export default config;