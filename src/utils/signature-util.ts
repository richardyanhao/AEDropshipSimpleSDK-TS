import * as crypto from 'crypto';

/**
 * Signature utility for generating API request signatures
 */
export class SignatureUtil {
  private static readonly CHARSET_UTF8 = 'UTF-8';

  /**
   * Generate signature for API request
   * @param params Request parameters
   * @param appSecret Application secret
   * @param apiName API method name
   * @param clientId Client ID
   * @returns Generated signature string
   */
  public static generateSignature(
    params: Record<string, string>,
    appSecret: string,
    apiName: string,
    clientId: string,
  ): string {
    const timestamp = Date.now().toString();
    params.sign_method = 'sha256';
    params.timestamp = timestamp;
    params.app_key = clientId;

    // Check if it's a system interface
    const isSystemInterface = [
      '/auth/token/create',
      '/auth/token/refresh',
    ].includes(apiName);

    // For business interfaces, add apiName as method parameter
    if (!isSystemInterface) {
      params.method = apiName;
    }

    // Sort all keys
    const keys = Object.keys(params).sort();

    // Concatenate all key-value pairs
    let query = '';
    if (isSystemInterface) {
      // For system interfaces, prepend apiName
      query += apiName;
    }

    for (const key of keys) {
      const value = params[key];
      if (SignatureUtil.areNotEmpty(key, value)) {
        query += key + value;
      }
    }

    // Sign the request
    const bytesData = SignatureUtil.encryptHMACSHA256(query, appSecret);
    return SignatureUtil.bytesToHex(bytesData).toUpperCase();
  }

  /**
   * Encrypt data using HMAC-SHA256
   * @param data Data to encrypt
   * @param secret Secret key
   * @returns Encrypted bytes
   */
  private static encryptHMACSHA256(data: string, secret: string): Buffer {
    try {
      const secretKey = Buffer.from(secret, SignatureUtil.CHARSET_UTF8);
      const dataBytes = Buffer.from(data, SignatureUtil.CHARSET_UTF8);

      const hmac = crypto.createHmac('sha256', secretKey);
      hmac.update(dataBytes);
      return hmac.digest();
    } catch (error) {
      throw new Error(`Error during HMAC-SHA256 encryption: ${error}`);
    }
  }

  /**
   * Convert bytes to hexadecimal string
   * @param bytesData Bytes to convert
   * @returns Hexadecimal string
   */
  private static bytesToHex(bytesData: Buffer): string {
    return bytesData.toString('hex');
  }

  /**
   * Check if key and value are not empty
   * @param key Key to check
   * @param value Value to check
   * @returns True if both key and value are not empty
   */
  private static areNotEmpty(key: string, value: string): boolean {
    return key !== null && value !== null && key !== '' && value !== '';
  }
}
