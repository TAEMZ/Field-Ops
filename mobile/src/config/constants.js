import Constants from 'expo-constants';

const getApiBaseUrl = () => {
  // Production cPanel domain URL
  if (!__DEV__) {
    return 'https://tradegrid.misraklabs.com/api';
  }
  
  // Local Development (Metro IP)
  const hostUri = Constants.expoConfig?.hostUri || Constants.manifest2?.extra?.expoGo?.debuggerHost || '';
  if (hostUri) {
    const ip = hostUri.split(':')[0];
    return `http://${ip}:8000/api`;
  }
  
  return 'https://tradegrid.misraklabs.com/api';
};

export const API_BASE_URL = getApiBaseUrl();
export const APP_NAME = 'TradeGrid FieldOps';
export const VERSION = '1.0.0';
