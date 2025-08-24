/**
 * AEDropshipSimpleSDK TypeScript
 * 
 * A simple and efficient TypeScript SDK for integrating with the AliExpress Open Platform
 * specifically for dropshipping (DS) business scenarios.
 */

export { AeDropShipperClient } from './api/ae-drop-shipper-client';
export { TokenResponseModel, TokenResponse } from './models/token-response';
export { ApiException, AuthenticationException, ConfigurationException, RequestException } from './api/exceptions';
export { ConfigManager } from './config/config-manager';
export { SignatureUtil } from './utils/signature-util';

// Version information
export const VERSION = '1.0.0';
export const AUTHOR = 'Richard Yanhao';
export const EMAIL = 'yanhaorichard@gmail.com';
