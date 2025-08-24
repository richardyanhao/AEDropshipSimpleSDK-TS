/**
 * Test setup file for Jest
 */

// Set up environment variables for testing
process.env.CLIENT_ID = 'test_client_id';
process.env.CLIENT_SECRET = 'test_client_secret';

// Global test timeout
jest.setTimeout(10000);
