#!/usr/bin/env node
/**
 * Basic usage example for AEDropshipSimpleSDK TypeScript
 */

import { AeDropShipperClient, TokenResponseModel } from '../src';

async function main() {
  // Set up environment variables (in production, use .env file)
  process.env.CLIENT_ID = 'your_client_id_here';
  process.env.CLIENT_SECRET = 'your_client_secret_here';

  // Initialize the client
  const client = new AeDropShipperClient();

  try {
    // Example 1: Create a token (you would get the code from AliExpress OAuth flow)
    console.log('=== Example 1: Token Creation ===');
    // const tokenResponse = await client.createToken('your_authorization_code');
    // console.log(`Access Token: ${tokenResponse.access_token}`);
    // console.log(`Refresh Token: ${tokenResponse.refresh_token}`);
    // console.log(`Expires In: ${tokenResponse.expires_in}`);
    console.log('Token creation example (commented out - requires real authorization code)');

    // Example 2: Get product details
    console.log('\n=== Example 2: Product Details ===');
    // const productDetails = await client.getProductDetails(
    //   'your_access_token',
    //   '123456789',
    //   'US',
    //   'USD',
    //   'en_US',
    //   false
    // );
    // console.log(`Product Details: ${productDetails}`);
    console.log('Product details example (commented out - requires real access token)');

    // Example 3: Text search
    console.log('\n=== Example 3: Text Search ===');
    // const searchResults = await client.textSearch(
    //   'your_access_token',
    //   'smartphone',
    //   'en_US',
    //   'US',
    //   200000000,
    //   'SALE_PRICE_ASC',
    //   20,
    //   1,
    //   'USD',
    //   '{}'
    // );
    // console.log(`Search Results: ${searchResults}`);
    console.log('Text search example (commented out - requires real access token)');

    // Example 4: Query order tracking
    console.log('\n=== Example 4: Order Tracking ===');
    // const trackingInfo = await client.queryOrderTracking(
    //   'your_access_token',
    //   '123456789',
    //   'en_US'
    // );
    // console.log(`Tracking Info: ${trackingInfo}`);
    console.log('Order tracking example (commented out - requires real access token)');

    console.log('\n=== SDK Initialization Successful ===');
    console.log('The SDK is ready to use! Uncomment the examples above and provide real credentials to test the APIs.');

  } catch (error) {
    console.error(`Error: ${error}`);
  }
}

if (require.main === module) {
  main().catch(console.error);
}
