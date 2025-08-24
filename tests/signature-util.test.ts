import { SignatureUtil } from '../src/utils/signature-util';

describe('SignatureUtil', () => {
  describe('generateSignature', () => {
    it('should generate signature for business API', () => {
      const params: Record<string, string> = {
        session: 'test_token',
        format: 'json',
        product_id: '123',
        ship_to_country: 'US',
      };
      const appSecret = 'test_secret';
      const apiName = 'aliexpress.ds.product.get';
      const clientId = 'test_client_id';

      const signature = SignatureUtil.generateSignature(params, appSecret, apiName, clientId);

      expect(signature).toBeDefined();
      expect(signature.length).toBe(64); // SHA256 hex string length
      expect(signature).toBe(signature.toUpperCase()); // Should be uppercase

      // Verify required parameters are added
      expect(params.sign_method).toBe('sha256');
      expect(params.timestamp).toBeDefined();
      expect(params.app_key).toBe(clientId);
      expect(params.method).toBe(apiName);
    });

    it('should generate signature for system API', () => {
      const params: Record<string, string> = {
        code: 'test_code',
        grant_type: 'authorization_code',
      };
      const appSecret = 'test_secret';
      const apiName = '/auth/token/create';
      const clientId = 'test_client_id';

      const signature = SignatureUtil.generateSignature(params, appSecret, apiName, clientId);

      expect(signature).toBeDefined();
      expect(signature.length).toBe(64);
      expect(signature).toBe(signature.toUpperCase());

      // Verify required parameters are added
      expect(params.sign_method).toBe('sha256');
      expect(params.timestamp).toBeDefined();
      expect(params.app_key).toBe(clientId);
      expect(params.method).toBeUndefined(); // System APIs don't have method parameter
    });

    it('should generate signature with empty params', () => {
      const params: Record<string, string> = {};
      const appSecret = 'test_secret';
      const apiName = 'test.api';
      const clientId = 'test_client_id';

      const signature = SignatureUtil.generateSignature(params, appSecret, apiName, clientId);

      expect(signature).toBeDefined();
      expect(signature.length).toBe(64);
      expect(signature).toBe(signature.toUpperCase());
    });

    it('should generate consistent signature structure', () => {
      const params: Record<string, string> = {
        session: 'test_token',
        format: 'json',
      };
      const appSecret = 'test_secret';
      const apiName = 'test.api';
      const clientId = 'test_client_id';

      const signature1 = SignatureUtil.generateSignature({ ...params }, appSecret, apiName, clientId);
      const signature2 = SignatureUtil.generateSignature({ ...params }, appSecret, apiName, clientId);

      // Note: Signatures will be different due to timestamp, but structure should be same
      expect(signature1.length).toBe(signature2.length);
      expect(signature1).toBe(signature1.toUpperCase());
      expect(signature2).toBe(signature2.toUpperCase());
    });
  });
});
