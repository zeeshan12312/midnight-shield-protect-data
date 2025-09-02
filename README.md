# 🔒 Protect That Data

A privacy-preserving identity attestation DApp built with Midnight's zero-knowledge circuits. Users can prove they meet certain criteria (age 18+, location eligibility) without revealing their actual personal data.

## 🎯 Features

- **Zero-Knowledge Age Verification**: Prove you're 18+ without revealing your actual age
- **Location Privacy**: Verify location eligibility without exposing your exact location
- **Cryptographic Commitments**: Secure data binding using Pedersen commitments
- **On-Chain Verification**: Decentralized proof verification and storage
- **Privacy-First Design**: No personal data ever leaves your device in plaintext

## 🛠️ Technology Stack

- **Midnight Compact**: Zero-knowledge circuit language for privacy-preserving logic
- **MidnightJS**: JavaScript SDK for ZK proof generation and verification
- **Next.js**: React framework for the user interface
- **Ethereum-compatible**: Smart contracts deployable on Midnight network

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Midnight CLI tools
- Git

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd protect-that-data

# Install dependencies
npm install

# Compile ZK circuits
npm run compile

# Start development server
npm run dev
```

### Deployment

```bash
# Deploy contracts to Midnight testnet
npm run deploy
```

## 🔧 How It Works

### 1. Commitment Generation
```javascript
// User's private data is hashed into a commitment
commitment = pedersenHash(age, locationCode, secretSalt)
```

### 2. Zero-Knowledge Proof
The ZK circuit proves:
- `age >= 18` (without revealing actual age)
- `1 <= locationCode <= 195` (valid country without revealing which)
- User knows the preimage of the commitment

### 3. On-Chain Verification
```compact
function verify_identity(field commitment, proof identity_proof) {
    require(verify_proof(identity_proof, commitment, 18));
    verified_users[msg.sender] = true;
}
```

## 🎮 Demo Usage

1. **Open the DApp**: Navigate to the web interface
2. **Generate Attestation**: Click "Generate ZK Attestation" 
3. **View Results**: See your proof without revealing private data
4. **Check Status**: Verify your attestation status on-chain

## 🔐 Privacy Guarantees

- **Age Privacy**: Only proves age >= 18, actual age remains hidden
- **Location Privacy**: Only proves valid location, exact location remains hidden  
- **Unlinkability**: Multiple proofs cannot be linked to the same user
- **Zero-Knowledge**: Verifier learns nothing beyond the proven statement

## 📁 Project Structure

```
protect-that-data/
├── src/
│   ├── contracts/
│   │   └── identity.compact      # ZK circuit definition
│   └── lib/
│       └── midnight.js           # MidnightJS integration
├── components/
│   ├── IdentityProver.js         # Proof generation UI
│   └── VerificationStatus.js     # Status checking UI
├── pages/
│   └── index.js                  # Main application page
├── scripts/
│   └── deploy.js                 # Contract deployment
└── package.json
```

## 🧪 Testing

The application includes mock data generation for demonstration purposes. In a production environment:

- Real identity data would be securely input by users
- Proofs would be generated client-side using actual Midnight circuits
- Verification would occur on the Midnight blockchain

## 📜 License

Licensed under the Apache License 2.0. See [LICENSE](LICENSE) for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## ⚠️ Disclaimer

This is a demonstration application using mocked transactions and tokens. No real-world value is involved. The ZK circuits and proofs are simplified for educational purposes.

## 🔗 Links

- [Midnight Documentation](https://docs.midnight.network)
- [Compact Language Guide](https://docs.midnight.network/compact)
- [MidnightJS SDK](https://docs.midnight.network/midnightjs)

---

Built with ❤️ using Midnight's privacy-preserving technology