/**
 * Constants for AEDropshipSimpleSDK TypeScript
 */

// Signature methods
export const SIGN_METHOD_SHA256 = 'sha256';
export const SIGN_METHOD_HMAC_SHA256 = 'HmacSHA256';

// Base URLs
export const BASE_URL_FOR_SYSTEM = 'https://api-sg.aliexpress.com/rest';
export const BASE_URL_FOR_BUSINESS = 'https://api-sg.aliexpress.com/sync';

// System API Endpoints
export const API_TOKEN_CREATE = '/auth/token/create';
export const API_TOKEN_REFRESH = '/auth/token/refresh';

// Business API Endpoints
export const API_PRODUCT_DETAIL = 'aliexpress.ds.product.get';
export const API_FREIGHT_QUERY = 'aliexpress.ds.freight.query';
export const API_CREATE_ORDER = 'aliexpress.ds.order.create';
export const API_QUERY_ORDER = 'aliexpress.trade.ds.order.get';
export const API_QUERY_ORDER_TRACKING = 'aliexpress.ds.order.tracking.get';
export const API_DS_FEED_ITEM_IDS_GET = 'aliexpress.ds.feed.itemids.get';
export const API_DS_ALIEXPRESS_ADDRESS_GET = 'aliexpress.ds.address.get';
export const API_DS_IMAGE_SEARCH = 'aliexpress.ds.image.searchV2';
export const API_DS_CATEGORY_GET = 'aliexpress.ds.category.get';
export const API_DS_FEED_NAME_GET = 'aliexpress.ds.feedname.get';
export const API_DS_MEMBER_BENEFIT_GET = 'aliexpress.ds.member.benefit.get';
export const API_DS_TEXT_SEARCH = 'aliexpress.ds.text.search';
