import * as fs from 'fs';
import * as path from 'path';
import { ApiClient, ApiResponse } from './api-client';
import { ApiException } from './exceptions';
import { ConfigManager } from '../config/config-manager';
import {
  BASE_URL_FOR_BUSINESS,
  API_PRODUCT_DETAIL,
  API_FREIGHT_QUERY,
  API_CREATE_ORDER,
  API_QUERY_ORDER,
  API_QUERY_ORDER_TRACKING,
  API_DS_FEED_ITEM_IDS_GET,
  API_DS_ALIEXPRESS_ADDRESS_GET,
  API_DS_IMAGE_SEARCH,
  API_DS_CATEGORY_GET,
  API_DS_FEED_NAME_GET,
  API_DS_MEMBER_BENEFIT_GET,
  API_DS_TEXT_SEARCH,
} from '../utils/constants';
import { SignatureUtil } from '../utils/signature-util';

/**
 * Business API for handling dropshipping operations
 */
export class BusinessApi {
  private apiClient: ApiClient;
  private clientId: string;
  private clientSecret: string;

  constructor() {
    this.apiClient = new ApiClient();
    this.clientId = ConfigManager.getClientId();
    this.clientSecret = ConfigManager.getClientSecret();
  }

  /**
   * Get product details
   * @param accessToken Access token
   * @param productId Product ID
   * @param shipToCountry Destination country
   * @param targetCurrency Target currency
   * @param targetLanguage Target language
   * @param removePersonalBenefit Flag to remove personal benefit
   * @returns Product details response
   */
  public async getProductDetails(
    accessToken: string,
    productId: string,
    shipToCountry: string,
    targetCurrency: string,
    targetLanguage: string,
    removePersonalBenefit: boolean,
  ): Promise<string> {
    const params: Record<string, string> = {
      ship_to_country: shipToCountry,
      product_id: productId,
      target_currency: targetCurrency,
      target_language: targetLanguage,
      remove_personal_benefit: removePersonalBenefit.toString(),
    };

    return this.executeBusinessRequest(API_PRODUCT_DETAIL, accessToken, params);
  }

  /**
   * Query freight information
   * @param accessToken Access token
   * @param queryDeliveryReq Delivery query request
   * @returns Freight information response
   */
  public async queryFreight(accessToken: string, queryDeliveryReq: string): Promise<string> {
    const params: Record<string, string> = {
      queryDeliveryReq,
    };

    return this.executeBusinessRequest(API_FREIGHT_QUERY, accessToken, params);
  }

  /**
   * Get DS feed item IDs
   * @param accessToken Access token
   * @param pageSize Page size
   * @param feedName Feed name
   * @param searchId Search ID
   * @returns DS feed item IDs response
   */
  public async getDsFeedItemIds(
    accessToken: string,
    pageSize: number,
    feedName: string,
    searchId: string,
  ): Promise<string> {
    const params: Record<string, string> = {
      page_size: pageSize.toString(),
      feed_name: feedName,
      search_id: searchId,
    };

    return this.executeBusinessRequest(API_DS_FEED_ITEM_IDS_GET, accessToken, params);
  }

  /**
   * Get DS AliExpress address
   * @param accessToken Access token
   * @param language Language preference
   * @param countryCode Country code
   * @param isMultiLanguage Multi-language flag
   * @returns DS AliExpress address response
   */
  public async getDsAliexpressAddress(
    accessToken: string,
    language: string,
    countryCode: string,
    isMultiLanguage: string,
  ): Promise<string> {
    const params: Record<string, string> = {
      language,
      countryCode,
      isMultiLanguage,
    };

    return this.executeBusinessRequest(API_DS_ALIEXPRESS_ADDRESS_GET, accessToken, params);
  }

  /**
   * Perform image search using DS
   * @param accessToken Access token
   * @param imagePath Image file path
   * @param currency Currency preference
   * @param lang Language preference
   * @param sortType Sort type
   * @param sortOrder Sort order
   * @param shipTo Shipping destination
   * @param searchType Search type
   * @returns Image search results
   */
  public async dsImageSearchV2(
    accessToken: string,
    imagePath: string,
    currency: string,
    lang: string,
    sortType: string,
    sortOrder: string,
    shipTo: string,
    searchType: string,
  ): Promise<string> {
    const imageBase64 = this.convertImageToBase64(imagePath);

    const param0Map = {
      image_base64: imageBase64,
      currency,
      lang,
      sort_type: sortType,
      sort_order: sortOrder,
      ship_to: shipTo,
      search_type: searchType,
    };

    const param0Json = JSON.stringify(param0Map);
    const params: Record<string, string> = {
      param0: param0Json,
    };

    return this.executeBusinessRequest(API_DS_IMAGE_SEARCH, accessToken, params);
  }

  /**
   * Get DS category information
   * @param accessToken Access token
   * @param categoryId Category ID
   * @param language Language preference
   * @param appSignature Application signature
   * @returns DS category information response
   */
  public async dsCategoryGet(
    accessToken: string,
    categoryId: string,
    language: string,
    appSignature: string,
  ): Promise<string> {
    const params: Record<string, string> = {
      categoryId,
      language,
      app_signature: appSignature,
    };

    return this.executeBusinessRequest(API_DS_CATEGORY_GET, accessToken, params);
  }

  /**
   * Get feed name information
   * @param accessToken Access token
   * @param appSignature Application signature
   * @returns Feed name information response
   */
  public async feednameGet(accessToken: string, appSignature: string): Promise<string> {
    const params: Record<string, string> = {
      app_signature: appSignature,
    };

    return this.executeBusinessRequest(API_DS_FEED_NAME_GET, accessToken, params);
  }

  /**
   * Get member benefit information
   * @param accessToken Access token
   * @returns Member benefit information response
   */
  public async memberBenefitGet(accessToken: string): Promise<string> {
    const params: Record<string, string> = {};

    return this.executeBusinessRequest(API_DS_MEMBER_BENEFIT_GET, accessToken, params);
  }

  /**
   * Perform text search
   * @param accessToken Access token
   * @param keyword Search keyword
   * @param local Local preference
   * @param countryCode Country code
   * @param categoryId Category ID
   * @param sortBy Sort by preference
   * @param pageSize Page size
   * @param pageIndex Page index
   * @param currency Currency preference
   * @param searchExtend Search extension
   * @returns Text search results
   */
  public async textSearch(
    accessToken: string,
    keyword: string,
    local: string,
    countryCode: string,
    categoryId: number,
    sortBy: string,
    pageSize: number,
    pageIndex: number,
    currency: string,
    searchExtend: string,
  ): Promise<string> {
    const params: Record<string, string> = {
      keyWord: keyword,
      local,
      countryCode,
      categoryId: categoryId.toString(),
      sortBy,
      pageSize: pageSize.toString(),
      pageIndex: pageIndex.toString(),
      currency,
      searchExtend,
    };

    return this.executeBusinessRequest(API_DS_TEXT_SEARCH, accessToken, params);
  }

  /**
   * Create a new order
   * @param accessToken Access token
   * @param dsExtendRequest DS extend request
   * @param paramPlaceOrderRequest Place order request parameter
   * @returns Order creation response
   */
  public async createOrder(
    accessToken: string,
    dsExtendRequest: string,
    paramPlaceOrderRequest: string,
  ): Promise<string> {
    const params: Record<string, string> = {
      ds_extend_request: dsExtendRequest,
      param_place_order_request4_open_api_d_t_o: paramPlaceOrderRequest,
    };

    return this.executeBusinessRequest(API_CREATE_ORDER, accessToken, params);
  }

  /**
   * Query order information
   * @param accessToken Access token
   * @param singleOrderQuery Single order query request
   * @returns Order information response
   */
  public async queryOrder(accessToken: string, singleOrderQuery: string): Promise<string> {
    const params: Record<string, string> = {
      single_order_query: singleOrderQuery,
    };

    return this.executeBusinessRequest(API_QUERY_ORDER, accessToken, params);
  }

  /**
   * Query order tracking information
   * @param accessToken Access token
   * @param aeOrderId AE order ID
   * @param language Language preference (default: en_US)
   * @returns Order tracking information response
   */
  public async queryOrderTracking(
    accessToken: string,
    aeOrderId: string,
    language: string = 'en_US',
  ): Promise<string> {
    const params: Record<string, string> = {
      ae_order_id: aeOrderId,
      language,
    };

    return this.executeBusinessRequest(API_QUERY_ORDER_TRACKING, accessToken, params);
  }

  /**
   * Convert image file to base64 string
   * @param imagePath Path to image file
   * @returns Base64 encoded image string
   * @throws ApiException if image file cannot be read
   */
  private convertImageToBase64(imagePath: string): string {
    try {
      const imageData = fs.readFileSync(imagePath);
      return imageData.toString('base64');
    } catch (error) {
      throw new ApiException(`Failed to read image file: ${error}`, error as Error);
    }
  }

  /**
   * Execute business API request
   * @param apiPath API path
   * @param accessToken Access token
   * @param additionalParams Additional parameters
   * @returns Response body as string
   * @throws ApiException if request fails
   */
  private async executeBusinessRequest(
    apiPath: string,
    accessToken: string,
    additionalParams: Record<string, string>,
  ): Promise<string> {
    try {
      additionalParams.session = accessToken;
      additionalParams.format = 'json';

      // Generate signature
      const sign = SignatureUtil.generateSignature(
        additionalParams,
        this.clientSecret,
        apiPath,
        this.clientId,
      );
      additionalParams.sign = sign;

      // Make request
      let response: ApiResponse;
      if (apiPath === API_DS_IMAGE_SEARCH) {
        response = await this.apiClient.post(BASE_URL_FOR_BUSINESS, additionalParams);
      } else {
        response = await this.apiClient.get(BASE_URL_FOR_BUSINESS, additionalParams);
      }

      if (response.statusCode === 200) {
        return response.body;
      } else {
        throw new ApiException(`Business request failed with status code: ${response.statusCode}`);
      }
    } catch (error) {
      if (error instanceof ApiException) {
        throw error;
      }
      throw new ApiException(`Error executing business request: ${error}`, error as Error);
    }
  }
}
