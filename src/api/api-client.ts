import axios, { AxiosResponse, AxiosRequestConfig } from 'axios';
import { RequestException } from './exceptions';

/**
 * API response wrapper
 */
export interface ApiResponse {
  statusCode: number;
  body: string;
  headers: Record<string, string>;
}

/**
 * Base API client for making HTTP requests
 */
export class ApiClient {
  private timeout: number;

  constructor(timeout: number = 30000) {
    this.timeout = timeout;
  }

  /**
   * Make GET request
   * @param url Request URL
   * @param params Query parameters
   * @param headers Request headers
   * @returns ApiResponse object
   * @throws RequestException if request fails
   */
  public async get(
    url: string,
    params?: Record<string, string>,
    headers?: Record<string, string>,
  ): Promise<ApiResponse> {
    try {
      const config: AxiosRequestConfig = {
        timeout: this.timeout,
        params,
        headers,
      };

      const response: AxiosResponse = await axios.get(url, config);
      return {
        statusCode: response.status,
        body: response.data,
        headers: response.headers as Record<string, string>,
      };
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        throw new RequestException(
          `GET request failed: ${error.message}`,
          error.response?.status,
          error.response?.data,
          error,
        );
      }
      throw new RequestException(`GET request failed: ${error.message}`, undefined, undefined, error);
    }
  }

  /**
   * Make POST request
   * @param url Request URL
   * @param data Request data
   * @param headers Request headers
   * @returns ApiResponse object
   * @throws RequestException if request fails
   */
  public async post(
    url: string,
    data?: Record<string, string>,
    headers?: Record<string, string>,
  ): Promise<ApiResponse> {
    try {
      const config: AxiosRequestConfig = {
        timeout: this.timeout,
        headers,
      };

      const response: AxiosResponse = await axios.post(url, data, config);
      return {
        statusCode: response.status,
        body: response.data,
        headers: response.headers as Record<string, string>,
      };
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        throw new RequestException(
          `POST request failed: ${error.message}`,
          error.response?.status,
          error.response?.data,
          error,
        );
      }
      throw new RequestException(`POST request failed: ${error.message}`, undefined, undefined, error);
    }
  }

  /**
   * Parse response body as JSON
   * @param response ApiResponse object
   * @returns Parsed JSON data
   * @throws Error if response body is not valid JSON
   */
  public parseJson(response: ApiResponse): any {
    try {
      return JSON.parse(response.body);
    } catch (error) {
      throw new Error(`Invalid JSON response: ${error}`);
    }
  }
}
