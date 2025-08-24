import { TokenResponseModel, TokenResponse } from '../src/models/token-response';

describe('TokenResponseModel', () => {
  describe('constructor', () => {
    it('should create TokenResponse with all parameters', () => {
      const token = new TokenResponseModel({
        access_token: 'test_access_token',
        refresh_token: 'test_refresh_token',
        expires_in: 3600,
        token_type: 'Bearer',
        scope: 'read write',
      });

      expect(token.access_token).toBe('test_access_token');
      expect(token.refresh_token).toBe('test_refresh_token');
      expect(token.expires_in).toBe(3600);
      expect(token.token_type).toBe('Bearer');
      expect(token.scope).toBe('read write');
    });

    it('should create TokenResponse with default values', () => {
      const token = new TokenResponseModel({
        access_token: 'test_access_token',
        refresh_token: 'test_refresh_token',
        expires_in: 3600,
      });

      expect(token.access_token).toBe('test_access_token');
      expect(token.refresh_token).toBe('test_refresh_token');
      expect(token.expires_in).toBe(3600);
      expect(token.token_type).toBe('Bearer'); // Default value
      expect(token.scope).toBeUndefined(); // Default value
    });
  });

  describe('fromDict', () => {
    it('should create TokenResponse from complete dictionary', () => {
      const data = {
        access_token: 'test_access_token',
        refresh_token: 'test_refresh_token',
        expires_in: 3600,
        token_type: 'Bearer',
        scope: 'read write',
      };

      const token = TokenResponseModel.fromDict(data);

      expect(token.access_token).toBe('test_access_token');
      expect(token.refresh_token).toBe('test_refresh_token');
      expect(token.expires_in).toBe(3600);
      expect(token.token_type).toBe('Bearer');
      expect(token.scope).toBe('read write');
    });

    it('should create TokenResponse from minimal dictionary', () => {
      const data = {
        access_token: 'test_access_token',
        refresh_token: 'test_refresh_token',
        expires_in: 3600,
      };

      const token = TokenResponseModel.fromDict(data);

      expect(token.access_token).toBe('test_access_token');
      expect(token.refresh_token).toBe('test_refresh_token');
      expect(token.expires_in).toBe(3600);
      expect(token.token_type).toBe('Bearer'); // Default value
      expect(token.scope).toBeUndefined(); // Default value
    });

    it('should create TokenResponse from dictionary with missing values', () => {
      const data = {
        access_token: 'test_access_token',
        refresh_token: 'test_refresh_token',
        // expires_in is missing
      };

      const token = TokenResponseModel.fromDict(data);

      expect(token.access_token).toBe('test_access_token');
      expect(token.refresh_token).toBe('test_refresh_token');
      expect(token.expires_in).toBe(0); // Default value for missing field
      expect(token.token_type).toBe('Bearer');
      expect(token.scope).toBeUndefined();
    });
  });

  describe('toDict', () => {
    it('should convert TokenResponse to complete dictionary', () => {
      const token = new TokenResponseModel({
        access_token: 'test_access_token',
        refresh_token: 'test_refresh_token',
        expires_in: 3600,
        token_type: 'Bearer',
        scope: 'read write',
      });

      const result = token.toDict();

      const expected = {
        access_token: 'test_access_token',
        refresh_token: 'test_refresh_token',
        expires_in: 3600,
        token_type: 'Bearer',
        scope: 'read write',
      };
      expect(result).toEqual(expected);
    });

    it('should convert TokenResponse to minimal dictionary', () => {
      const token = new TokenResponseModel({
        access_token: 'test_access_token',
        refresh_token: 'test_refresh_token',
        expires_in: 3600,
      });

      const result = token.toDict();

      const expected = {
        access_token: 'test_access_token',
        refresh_token: 'test_refresh_token',
        expires_in: 3600,
        token_type: 'Bearer',
        // scope should not be included when undefined
      };
      expect(result).toEqual(expected);
    });
  });

  describe('utility methods', () => {
    it('should check if token is expired', () => {
      const expiredToken = new TokenResponseModel({
        access_token: 'test',
        refresh_token: 'test',
        expires_in: 0,
      });

      const validToken = new TokenResponseModel({
        access_token: 'test',
        refresh_token: 'test',
        expires_in: 3600,
      });

      expect(expiredToken.isExpired()).toBe(true);
      expect(validToken.isExpired()).toBe(false);
    });

    it('should get expiration time', () => {
      const token = new TokenResponseModel({
        access_token: 'test',
        refresh_token: 'test',
        expires_in: 3600,
      });

      const expirationTime = token.getExpirationTime();
      const now = Date.now();

      expect(expirationTime).toBeGreaterThan(now);
      expect(expirationTime).toBeLessThan(now + 3601 * 1000); // Within 1 second of expected
    });
  });
});
