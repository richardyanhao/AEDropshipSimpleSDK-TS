import { ApiClient, ApiResponse } from './api-client';
import { ApiException } from './exceptions';
import { ConfigManager } from '../config/config-manager';
import { BASE_URL_FOR_SYSTEM, API_TOKEN_CREATE, API_TOKEN_REFRESH } from '../utils/constants';
import { SignatureUtil } from '../utils/signature-util';
import { TokenResponseModel } from '../models/token-response';

/**
 * System API for handling authentication and token management
 */
export class SystemApi {
  private apiClient: ApiClient;
  private clientId: string;
  private clientSecret: string;

  constructor() {
    this.apiClient = new ApiClient();
    this.clientId = ConfigManager.getClientId();
    this.clientSecret = ConfigManager.getClientSecret();
  }

  /**
   * Create a new token using authorization code
   * @param code Authorization code
   * @returns TokenResponse object
   * @throws ApiException if token creation fails
   */
  public async createToken(code: string): Promise<TokenResponseModel> {
    try {
      const params: Record<string, string> = {
        code,
        grant_type: 'authorization_code',
      };

      const response = await this.executeSystemRequest(API_TOKEN_CREATE, params);
      const responseData = this.apiClient.parseJson(response);

      // Check for error response
      if (responseData.error) {
        throw new ApiException(
          `Token creation failed: ${responseData.error_description || 'Unknown error'}`,
        );
      }

      return TokenResponseModel.fromDict(responseData);
    } catch (error) {
      if (error instanceof ApiException) {
        throw error;
      }
      throw new ApiException(`Failed to create token: ${error}`, error as Error);
    }
  }

  /**
   * Refresh token using refresh token
   * @param refreshToken Refresh token
   * @returns TokenResponse object
   * @throws ApiException if token refresh fails
   */
  public async refreshToken(refreshToken: string): Promise<TokenResponseModel> {
    try {
      const params: Record<string, string> = {
        refresh_token: refreshToken,
        grant_type: 'refresh_token',
      };

      const response = await this.executeSystemRequest(API_TOKEN_REFRESH, params);
      const responseData = this.apiClient.parseJson(response);

      // Check for error response
      if (responseData.error) {
        throw new ApiException(
          `Token refresh failed: ${responseData.error_description || 'Unknown error'}`,
        );
      }

      return TokenResponseModel.fromDict(responseData);
    } catch (error) {
      if (error instanceof ApiException) {
        throw error;
      }
      throw new ApiException(`Failed to refresh token: ${error}`, error as Error);
    }
  }

  /**
   * Execute system API request
   * @param apiPath API path
   * @param additionalParams Additional parameters
   * @returns ApiResponse object
   * @throws ApiException if request fails
   */
  private async executeSystemRequest(
    apiPath: string,
    additionalParams: Record<string, string>,
  ): Promise<ApiResponse> {
    try {
      // Generate signature
      const sign = SignatureUtil.generateSignature(
        additionalParams,
        this.clientSecret,
        apiPath,
        this.clientId,
      );
      additionalParams.sign = sign;

      // Make request
      const response = await this.apiClient.get(BASE_URL_FOR_SYSTEM, additionalParams);

      if (response.statusCode === 200) {
        return response;
      } else {
        throw new ApiException(`System request failed with status code: ${response.statusCode}`);
      }
    } catch (error) {
      if (error instanceof ApiException) {
        throw error;
      }
      throw new ApiException(`Error executing system request: ${error}`, error as Error);
    }
  }
}
