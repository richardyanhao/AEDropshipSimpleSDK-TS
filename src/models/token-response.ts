/**
 * Token response model for AEDropshipSimpleSDK
 */
export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  token_type?: string;
  scope?: string;
}

/**
 * Token response class with utility methods
 */
export class TokenResponseModel implements TokenResponse {
  public access_token: string;
  public refresh_token: string;
  public expires_in: number;
  public token_type: string;
  public scope?: string;

  constructor(data: TokenResponse) {
    this.access_token = data.access_token;
    this.refresh_token = data.refresh_token;
    this.expires_in = data.expires_in;
    this.token_type = data.token_type || 'Bearer';
    this.scope = data.scope;
  }

  /**
   * Create TokenResponse from dictionary
   * @param data Dictionary containing token data
   * @returns TokenResponse instance
   */
  public static fromDict(data: Record<string, any>): TokenResponseModel {
    return new TokenResponseModel({
      access_token: data.access_token || '',
      refresh_token: data.refresh_token || '',
      expires_in: data.expires_in || 0,
      token_type: data.token_type || 'Bearer',
      scope: data.scope,
    });
  }

  /**
   * Convert TokenResponse to dictionary
   * @returns Dictionary representation
   */
  public toDict(): Record<string, any> {
    const result: Record<string, any> = {
      access_token: this.access_token,
      refresh_token: this.refresh_token,
      expires_in: this.expires_in,
      token_type: this.token_type,
    };

    if (this.scope) {
      result.scope = this.scope;
    }

    return result;
  }

  /**
   * Check if token is expired
   * @returns True if token is expired
   */
  public isExpired(): boolean {
    return this.expires_in <= 0;
  }

  /**
   * Get expiration time in milliseconds
   * @returns Expiration time in milliseconds
   */
  public getExpirationTime(): number {
    return Date.now() + this.expires_in * 1000;
  }
}
