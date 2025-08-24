import { SystemApi } from './system-api';
import { BusinessApi } from './business-api';
import { ApiException } from './exceptions';
import { TokenResponseModel } from '../models/token-response';

/**
 * Main client for handling API requests in Ae Drop Shipper.
 * This client provides a unified interface for both system and business API operations.
 */
export class AeDropShipperClient {
  private systemApi: SystemApi;
  private businessApi: BusinessApi;

  constructor() {
    this.systemApi = new SystemApi();
    this.businessApi = new BusinessApi();
  }

  /**
   * Create a new token using the provided authorization code.
   * @param code Authorization code
   * @returns TokenResponse object containing token information
   * @throws ApiException if an error occurs during token creation
   */
  public async createToken(code: string): Promise<TokenResponseModel> {
    return this.systemApi.createToken(code);
  }

  /**
   * Refresh the token using the provided refresh token.
   * @param refreshToken Refresh token
   * @returns TokenResponse object containing new token information
   * @throws ApiException if an error occurs during token refresh
   */
  public async refreshToken(refreshToken: string): Promise<TokenResponseModel> {
    return this.systemApi.refreshToken(refreshToken);
  }

  /**
   * Retrieve product details.
   * @param accessToken Access token
   * @param productId Product ID
   * @param shipToCountry Destination country
   * @param targetCurrency Target currency
   * @param targetLanguage Target language
   * @param removePersonalBenefit Flag to remove personal benefit
   * @returns String representing product details
   * @throws ApiException if an error occurs during API request
   */
  public async getProductDetails(
    accessToken: string,
    productId: string,
    shipToCountry: string,
    targetCurrency: string,
    targetLanguage: string,
    removePersonalBenefit: boolean,
  ): Promise<string> {
    return this.businessApi.getProductDetails(
      accessToken,
      productId,
      shipToCountry,
      targetCurrency,
      targetLanguage,
      removePersonalBenefit,
    );
  }

  /**
   * Query freight information.
   * @param accessToken Access token
   * @param queryDeliveryReq Delivery query request
   * @returns String representing freight information
   * @throws ApiException if an error occurs during API request
   */
  public async queryFreight(accessToken: string, queryDeliveryReq: string): Promise<string> {
    return this.businessApi.queryFreight(accessToken, queryDeliveryReq);
  }

  /**
   * Create a new order.
   * @param accessToken Access token
   * @param dsExtendRequest DS extend request
   * @param paramPlaceOrderRequest Place order request parameter
   * @returns String representing order creation response
   * @throws ApiException if an error occurs during API request
   */
  public async createOrder(
    accessToken: string,
    dsExtendRequest: string,
    paramPlaceOrderRequest: string,
  ): Promise<string> {
    return this.businessApi.createOrder(accessToken, dsExtendRequest, paramPlaceOrderRequest);
  }

  /**
   * Query order information.
   * @param accessToken Access token
   * @param singleOrderQuery Single order query request
   * @returns String representing order information
   * @throws ApiException if an error occurs during API request
   */
  public async queryOrder(accessToken: string, singleOrderQuery: string): Promise<string> {
    return this.businessApi.queryOrder(accessToken, singleOrderQuery);
  }

  /**
   * Query order tracking information.
   * @param accessToken Access token
   * @param aeOrderId AE order ID
   * @param language Language preference (default: en_US)
   * @returns String representing order tracking information
   * @throws ApiException if an error occurs during API request
   */
  public async queryOrderTracking(
    accessToken: string,
    aeOrderId: string,
    language: string = 'en_US',
  ): Promise<string> {
    return this.businessApi.queryOrderTracking(accessToken, aeOrderId, language);
  }

  /**
   * Retrieve DS feed item IDs.
   * @param accessToken Access token
   * @param pageSize Page size
   * @param feedName Feed name
   * @param searchId Search ID
   * @returns String representing DS feed item IDs
   * @throws ApiException if an error occurs during API request
   */
  public async getDsFeedItemIds(
    accessToken: string,
    pageSize: number,
    feedName: string,
    searchId: string,
  ): Promise<string> {
    return this.businessApi.getDsFeedItemIds(accessToken, pageSize, feedName, searchId);
  }

  /**
   * Retrieve DS AliExpress address.
   * @param accessToken Access token
   * @param language Language preference
   * @param countryCode Country code
   * @param isMultiLanguage Multi-language flag
   * @returns String representing DS AliExpress address
   * @throws ApiException if an error occurs during API request
   */
  public async getDsAliexpressAddress(
    accessToken: string,
    language: string,
    countryCode: string,
    isMultiLanguage: string,
  ): Promise<string> {
    return this.businessApi.getDsAliexpressAddress(
      accessToken,
      language,
      countryCode,
      isMultiLanguage,
    );
  }

  /**
   * Retrieve DS category information.
   * @param accessToken Access token
   * @param categoryId Category ID
   * @param language Language preference
   * @param appSignature Application signature
   * @returns String representing DS category information
   * @throws ApiException if an error occurs during API request
   */
  public async dsCategoryGet(
    accessToken: string,
    categoryId: string,
    language: string,
    appSignature: string,
  ): Promise<string> {
    return this.businessApi.dsCategoryGet(accessToken, categoryId, language, appSignature);
  }

  /**
   * Retrieve feed name information.
   * @param accessToken Access token
   * @param appSignature Application signature
   * @returns String representing feed name information
   * @throws ApiException if an error occurs during API request
   */
  public async feednameGet(accessToken: string, appSignature: string): Promise<string> {
    return this.businessApi.feednameGet(accessToken, appSignature);
  }

  /**
   * Retrieve member benefit information.
   * @param accessToken Access token
   * @returns String representing member benefit information
   * @throws ApiException if an error occurs during API request
   */
  public async memberBenefitGet(accessToken: string): Promise<string> {
    return this.businessApi.memberBenefitGet(accessToken);
  }

  /**
   * Perform a text search.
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
   * @returns String representing search results
   * @throws ApiException if an error occurs during API request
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
    return this.businessApi.textSearch(
      accessToken,
      keyword,
      local,
      countryCode,
      categoryId,
      sortBy,
      pageSize,
      pageIndex,
      currency,
      searchExtend,
    );
  }

  /**
   * Perform an image search using DS.
   * @param accessToken Access token
   * @param imagePath Image file path
   * @param currency Currency preference
   * @param lang Language preference
   * @param sortType Sort type
   * @param sortOrder Sort order
   * @param shipTo Shipping destination
   * @param searchType Search type
   * @returns String representing image search results
   * @throws ApiException if an error occurs during API request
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
    return this.businessApi.dsImageSearchV2(
      accessToken,
      imagePath,
      currency,
      lang,
      sortType,
      sortOrder,
      shipTo,
      searchType,
    );
  }
}
