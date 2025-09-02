# 🚀 Deployment Guide

## Prerequisites

### System Requirements

```
Operating System: macOS, Linux, or Windows
Node.js: >= 12.0.0 (recommended: 16.x or 18.x)
NPM: >= 6.0.0
Git: Latest version
Memory: >= 4GB RAM
Storage: >= 2GB free space
```

### Development Tools

```bash
# Install Node.js (using nvm)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 16
nvm use 16

# Verify installation
node --version  # Should show v16.x.x
npm --version   # Should show 8.x.x
```

## Local Development Setup

### 1. Clone Repository

```bash
git clone <repository-url>
cd protect-that-data
```

### 2. Install Dependencies

```bash
# Install all dependencies
npm install

# Verify installation
npm list --depth=0
```

### 3. Environment Configuration

```bash
# Create environment file
cp .env.example .env.local

# Edit configuration
nano .env.local
```

#### Environment Variables

```bash
# .env.local
NEXT_PUBLIC_APP_NAME="Protect That Data"
NEXT_PUBLIC_NETWORK="midnight-testnet"
NEXT_PUBLIC_CONTRACT_ADDRESS="0x..."
NEXT_PUBLIC_RPC_URL="https://rpc.midnight.network"
NEXT_PUBLIC_EXPLORER_URL="https://explorer.midnight.network"

# Development only
NODE_ENV=development
NEXT_PUBLIC_DEBUG=true
```

### 4. Start Development Server

```bash
# Start Next.js development server
npm run dev

# Server will start at http://localhost:3000
```

## Testing

### Run Test Suite

```bash
# Run all tests
npm test

# Expected output:
# 🧪 Testing Protect That Data ZK Circuits...
# Test 1: Valid adult user (age 25) ✅ PASS
# Test 2: Underage user (age 16) ✅ PASS  
# Test 3: Invalid location code (999) ✅ PASS
# 🎉 All tests completed!
```

### Circuit Compilation

```bash
# Compile ZK circuits (mock for demo)
npm run compile

# Expected output:
# Mock: Compiling ZK circuits...
```

## Production Deployment

### Build Application

```bash
# Create production build
npm run build

# Start production server
npm start
```

### Build Output Structure

```
.next/
├── static/
│   ├── chunks/          # JavaScript bundles
│   ├── css/            # Compiled CSS
│   └── media/          # Static assets
├── server/
│   └── pages/          # Server-side rendered pages
└── BUILD_ID            # Unique build identifier
```

## Blockchain Deployment

### 1. Deploy Smart Contracts

```bash
# Deploy to Midnight testnet
npm run deploy

# Expected output:
# 🚀 Deploying Protect That Data contracts...
# 📝 Compiling identity.compact...
# ⛓️  Deploying to Midnight testnet...
# ✅ Contract deployed successfully!
# 📍 Contract Address: 0xbc70ff64caf92
# 🔗 Explorer: https://explorer.midnight.network/address/0xbc70ff64caf92
# 💾 Deployment info saved to deployment.json
```

### 2. Verify Deployment

```bash
# Check deployment.json
cat deployment.json
```

```json
{
  "contractAddress": "0xbc70ff64caf92",
  "network": "midnight-testnet",
  "deployedAt": "2024-01-15T10:30:25.000Z",
  "compiler": "compact-cli",
  "version": "1.0.0"
}
```

## Cloud Deployment Options

### Option 1: Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to Vercel
vercel

# Follow prompts:
# ? Set up and deploy "protect-that-data"? [Y/n] y
# ? Which scope do you want to deploy to? [Your Account]
# ? Link to existing project? [y/N] n
# ? What's your project's name? protect-that-data
# ? In which directory is your code located? ./
```

#### Vercel Configuration

```json
// vercel.json
{
  "name": "protect-that-data",
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next"
    }
  ],
  "env": {
    "NEXT_PUBLIC_CONTRACT_ADDRESS": "@contract-address",
    "NEXT_PUBLIC_NETWORK": "midnight-testnet"
  },
  "functions": {
    "pages/api/**/*.js": {
      "maxDuration": 30
    }
  }
}
```

### Option 2: Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod --dir=.next
```

#### Netlify Configuration

```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NEXT_PUBLIC_CONTRACT_ADDRESS = "0x..."
  NEXT_PUBLIC_NETWORK = "midnight-testnet"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Option 3: Docker Deployment

#### Dockerfile

```dockerfile
# Dockerfile
FROM node:16-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm ci --only=production

# Copy source code
COPY . .

# Build application
RUN npm run build

# Expose port
EXPOSE 3000

# Start application
CMD ["npm", "start"]
```

#### Docker Compose

```yaml
# docker-compose.yml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_CONTRACT_ADDRESS=0x...
      - NEXT_PUBLIC_NETWORK=midnight-testnet
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - app
    restart: unless-stopped
```

#### Deploy with Docker

```bash
# Build and start containers
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f app
```

## IPFS Deployment

### Static Export

```bash
# Configure for static export
# next.config.js
module.exports = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  }
}

# Build static version
npm run build

# Upload to IPFS
npx ipfs-deploy out/
```

### IPFS Configuration

```bash
# Install IPFS CLI
npm install -g ipfs-deploy

# Deploy to multiple IPFS providers
ipfs-deploy out/ \
  --providers pinata,infura,fleek \
  --siteDomain protect-that-data.eth
```

## Environment-Specific Configurations

### Development

```javascript
// next.config.js (development)
module.exports = {
  env: {
    CUSTOM_KEY: 'development-value',
  },
  webpack: (config, { dev }) => {
    if (dev) {
      config.devtool = 'eval-source-map';
    }
    return config;
  }
}
```

### Staging

```javascript
// next.config.js (staging)
module.exports = {
  env: {
    CUSTOM_KEY: 'staging-value',
  },
  basePath: '/staging',
  assetPrefix: '/staging'
}
```

### Production

```javascript
// next.config.js (production)
module.exports = {
  env: {
    CUSTOM_KEY: 'production-value',
  },
  compress: true,
  poweredByHeader: false,
  generateEtags: false
}
```

## Monitoring and Analytics

### Performance Monitoring

```javascript
// pages/_app.js
import { Analytics } from '@vercel/analytics/react';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <Analytics />
    </>
  );
}
```

### Error Tracking

```javascript
// lib/sentry.js
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
});
```

### Custom Metrics

```javascript
// lib/metrics.js
export function trackProofGeneration(duration) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'proof_generated', {
      event_category: 'zk_proof',
      event_label: 'generation_time',
      value: duration
    });
  }
}
```

## Security Considerations

### Content Security Policy

```javascript
// next.config.js
const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: `
      default-src 'self';
      script-src 'self' 'unsafe-eval' 'unsafe-inline';
      style-src 'self' 'unsafe-inline';
      img-src 'self' data: https:;
      connect-src 'self' https://rpc.midnight.network;
    `.replace(/\s{2,}/g, ' ').trim()
  }
];

module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
};
```

### Environment Variables Security

```bash
# Production environment variables
NEXT_PUBLIC_CONTRACT_ADDRESS=0x...  # Safe to expose
NEXT_PUBLIC_NETWORK=midnight-mainnet  # Safe to expose

# Private variables (server-side only)
PRIVATE_KEY=...  # Never expose to client
DATABASE_URL=...  # Server-side only
API_SECRET=...  # Server-side only
```

## Troubleshooting

### Common Issues

#### Build Failures

```bash
# Clear Next.js cache
rm -rf .next

# Clear node_modules
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build
```

#### Memory Issues

```bash
# Increase Node.js memory limit
export NODE_OPTIONS="--max-old-space-size=4096"
npm run build
```

#### WebAssembly Issues

```javascript
// next.config.js
module.exports = {
  webpack: (config) => {
    config.experiments = {
      ...config.experiments,
      asyncWebAssembly: true,
    };
    return config;
  },
};
```

### Debugging

#### Enable Debug Mode

```bash
# Set debug environment
DEBUG=* npm run dev

# Or specific modules
DEBUG=midnight:* npm run dev
```

#### Browser DevTools

```javascript
// Enable in development
if (process.env.NODE_ENV === 'development') {
  console.log('Debug info:', {
    commitment,
    proof,
    timestamp: Date.now()
  });
}
```

## Maintenance

### Updates

```bash
# Check for updates
npm outdated

# Update dependencies
npm update

# Update Next.js specifically
npm install next@latest react@latest react-dom@latest
```

### Backup

```bash
# Backup deployment configuration
cp deployment.json deployment.backup.json

# Backup environment variables
cp .env.local .env.backup
```

### Health Checks

```javascript
// pages/api/health.js
export default function handler(req, res) {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version
  });
}
```

## Support

### Getting Help

- **Documentation**: Check all docs in `/docs` folder
- **GitHub Issues**: Report bugs and feature requests
- **Community**: Join Midnight developer community
- **Support**: Contact technical support team

### Reporting Issues

Include in bug reports:
- Node.js and npm versions
- Operating system
- Build logs
- Error messages
- Steps to reproduce