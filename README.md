# AEDropshipSimpleSDK TypeScript

Welcome to **AEDropshipSimpleSDK TypeScript**! This project provides a simple and efficient TypeScript SDK for integrating with the AliExpress Open Platform specifically for dropshipping (DS) business scenarios.

## Table of Contents

- [Background](#background)
- [Features](#features)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Problem Solved](#problem-solved)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

## Background

Despite the robust capabilities of the AliExpress Open Platform, there was a noticeable absence of an official SDK tailored to dropshipping business scenarios. **AEDropshipSimpleSDK TypeScript** was developed to fill this gap, providing TypeScript/Node.js developers with a straightforward and reliable means to connect to AliExpress's Open Platform.

## Features

- **Comprehensive API Coverage**: Provides extensive support for AliExpress dropshipping functionalities, including creating orders, querying order status, and tracking shipments.

- **TypeScript Support**: Full TypeScript support with comprehensive type definitions and IntelliSense.

- **Easy Configuration**: Simplifies the setup process with environment variables or configuration files, allowing developers to quickly get started.

- **Robust Security**: Implements secure communication protocols with built-in request signing to ensure data integrity and confidentiality.

- **Modular Design**: Offers a clean, modular codebase that is easy to understand and extend, allowing developers to customize and expand functionality as needed.

- **Error Handling and Logging**: Equipped with effective error handling mechanisms and logging capabilities to facilitate debugging and monitoring.

- **Active Community Support**: Benefit from active contributions and support from a growing community of developers using the SDK.

## Installation

### From npm (Recommended)

```bash
npm install aedropship-simple-sdk
```

### From Source

```bash
# Clone the repository
git clone https://github.com/richardyanhao/AEDropshipSimpleSDK-TypeScript.git

# Navigate into the project directory
cd AEDropshipSimpleSDK-TypeScript

# Install dependencies
npm install

# Build the project
npm run build
```

## Configuration

Before using the SDK, ensure you have configured your environment variables or create a `.env` file with the following:

```bash
# .env file
CLIENT_ID=your_client_id
CLIENT_SECRET=your_client_secret
```

Or set environment variables:

```bash
export CLIENT_ID=your_client_id
export CLIENT_SECRET=your_client_secret
```

## Usage

### Basic Usage

```typescript
import { AeDropShipperClient } from 'aedropship-simple-sdk';

// Initialize the client
const client = new AeDropShipperClient();

// Example: Query product details
const result = await client.getProductDetails(
  'your_access_token',
  'product_id',
  'US',
  'USD',
  'en_US',
  false
);
console.log(result);

// Example: Create token
const tokenResponse = await client.createToken('authorization_code');
console.log(tokenResponse);

// Example: Refresh token
const newToken = await client.refreshToken('refresh_token');
console.log(newToken);
```

### Advanced Usage

```typescript
import { AeDropShipperClient } from 'aedropship-simple-sdk';

const client = new AeDropShipperClient();

// Text search
const searchResults = await client.textSearch(
  'your_access_token',
  'smartphone',
  'en_US',
  'US',
  200000000,
  'SALE_PRICE_ASC',
  20,
  1,
  'USD',
  '{}'
);

// Image search
const imageResults = await client.dsImageSearchV2(
  'your_access_token',
  '/path/to/image.jpg',
  'USD',
  'en_US',
  'SALE_PRICE',
  'ASC',
  'US',
  'similar'
);

// Create order
const orderResult = await client.createOrder(
  'your_access_token',
  '{"key": "value"}',
  '{"order_data": "..."}'
);
```

## Problem Solved

AEDropshipSimpleSDK TypeScript addresses several key issues:

- **Lack of Official SDK**: Provides a dedicated TypeScript SDK for DS business scenarios not covered by AliExpress's existing offerings.
- **Ease of Use**: Simplifies the process of integrating with AliExpress's API, making it accessible even for those without extensive technical expertise.
- **Centralized API Management**: Offers a modular design that enhances code maintainability and readability.

## Development

### Prerequisites

- Node.js >= 14.0.0
- npm or yarn

### Setup

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Lint code
npm run lint

# Format code
npm run format
```

### Available Scripts

- `npm run build` - Build the TypeScript project
- `npm run dev` - Build in watch mode
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage
- `npm run lint` - Lint code with ESLint
- `npm run lint:fix` - Fix linting issues
- `npm run format` - Format code with Prettier
- `npm run clean` - Clean build directory

## Contributing

We welcome contributions! Please read our Contributing Guidelines before submitting a Pull Request.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the Apache License, Version 2.0. See the [LICENSE](LICENSE) file for more details.

## Contact

For any questions or suggestions, please contact us at yanhaorichard@gmail.com.

## Changelog

### 1.0.0 (2025-01-XX)
- Initial release
- Support for all major AliExpress dropshipping APIs
- Comprehensive error handling and logging
- Secure request signing implementation
- Full TypeScript support
