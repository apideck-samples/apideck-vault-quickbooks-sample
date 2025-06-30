# Apideck Vault API - QuickBooks Integration Sample

This sample Next.js application demonstrates how to use [Apideck's Vault API](https://developers.apideck.com/apis/vault/reference) to create a seamless QuickBooks integration. The Vault API manages OAuth flows, API keys, access tokens, and connection states for third-party integrations.

## Features

- **Connection Management**: Check QuickBooks connection status
- **OAuth Flow**: Initiate secure QuickBooks authorization
- **Consumer Management**: Automatically create and manage consumers
- **Connection Controls**: Connect and disconnect from QuickBooks

## Getting Started

### Prerequisites

- Node.js 18+
- An Apideck account with Vault API access
- QuickBooks app configured in your Apideck dashboard

### Environment Setup

Create a `.env.local` file in the root directory:

```bash
APIDECK_API_KEY=your_apideck_api_key
APIDECK_APP_ID=your_apideck_app_id
```

**Getting your credentials:**

1. Sign up at [Apideck](https://app.apideck.com)
2. Create a new application in your dashboard
3. Navigate to API Keys section to get your `APIDECK_API_KEY` and `APIDECK_APP_ID`
4. Follow the [QuickBooks OAuth Credentials Guide](https://developers.apideck.com/connectors/quickbooks/docs/application_owner+oauth_credentials) to:
   - Set up your Intuit Developer account
   - Create a QuickBooks app and get Client ID/Secret
   - Configure the QuickBooks connector in your Apideck dashboard

### Installation & Development

Install dependencies:

```bash
npm install
# or
yarn install
```

Run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## How It Works

1. **Consumer Creation**: The app creates a unique consumer ID for each user session
2. **Connection Check**: Fetches current QuickBooks connection status via Vault API
3. **OAuth Initiation**: Redirects users through QuickBooks authorization flow
4. **Connection Management**: Allows users to connect/disconnect their QuickBooks account

## Integration Flow Diagram

![QuickBooks Integration Flow](docs/diagram.svg)

## API Routes

- `GET/DELETE /api/connection` - Manage QuickBooks connection status
- `GET /api/connect` - Initiate QuickBooks OAuth flow

## Learn More

- [Apideck Vault API Documentation](https://developers.apideck.com/apis/vault/reference)
- [Next.js Documentation](https://nextjs.org/docs)
- [QuickBooks API Integration Guide](https://developers.apideck.com/integrations/quickbooks)
