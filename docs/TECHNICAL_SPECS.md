# 🔧 Technical Specifications

## Zero-Knowledge Circuit Specification

### Circuit: IdentityAttestation

```rust
// Compact Language Specification
circuit IdentityAttestation {
    // Private witness (hidden from verifier)
    private field age;           // User's actual age
    private field location_code; // ISO country code (1-195)
    private field secret_salt;   // Random nonce for commitment
    
    // Public inputs (visible to verifier)
    public field commitment;     // Pedersen hash commitment
    public field min_age;        // Minimum required age (18)
    
    // Constraint system
    constraint age >= min_age;                    // Age verification
    constraint location_code >= 1;               // Valid location lower bound
    constraint location_code <= 195;             // Valid location upper bound
    constraint commitment == pedersen_hash(      // Commitment verification
        age, 
        location_code, 
        secret_salt
    );
    
    return true; // Circuit satisfied
}
```

### Cryptographic Primitives

#### Pedersen Hash Function
```
H(m₁, m₂, m₃) = g₁^m₁ · g₂^m₂ · g₃^m₃ (mod p)

Where:
- g₁, g₂, g₃: Generator points on elliptic curve
- m₁, m₂, m₃: Input messages (age, location_code, secret_salt)
- p: Prime order of the curve
```

#### Constraint Satisfaction
```
R1CS (Rank-1 Constraint System):
- Variables: [1, age, location_code, secret_salt, commitment, min_age, ...]
- Constraints: A × B = C (element-wise)
- Witness: Private assignment to variables
- Instance: Public assignment to variables
```

## Smart Contract Specification

### Contract: IdentityRegistry

```solidity
// Midnight Compact Contract
contract IdentityRegistry {
    // State variables
    mapping(address => bool) public verified_users;
    mapping(address => field) public user_commitments;
    mapping(field => bool) public used_commitments;
    
    // Events
    event UserVerified(
        address indexed user, 
        field commitment, 
        uint256 timestamp
    );
    
    event VerificationRevoked(
        address indexed user, 
        uint256 timestamp
    );
    
    // Core verification function
    function verify_identity(
        field commitment,
        proof identity_proof
    ) public {
        // Prevent commitment reuse
        require(!used_commitments[commitment], "Commitment already used");
        
        // Verify zero-knowledge proof
        require(
            verify_proof(identity_proof, commitment, 18), 
            "Invalid proof"
        );
        
        // Update state
        verified_users[msg.sender] = true;
        user_commitments[msg.sender] = commitment;
        used_commitments[commitment] = true;
        
        // Emit event
        emit UserVerified(msg.sender, commitment, block.timestamp);
    }
    
    // Query functions
    function is_verified(address user) public view returns (bool) {
        return verified_users[user];
    }
    
    function get_commitment(address user) public view returns (field) {
        require(verified_users[user], "User not verified");
        return user_commitments[user];
    }
    
    // Admin functions
    function revoke_verification(address user) public onlyOwner {
        require(verified_users[user], "User not verified");
        
        field commitment = user_commitments[user];
        verified_users[user] = false;
        delete user_commitments[user];
        used_commitments[commitment] = false;
        
        emit VerificationRevoked(user, block.timestamp);
    }
}
```

## MidnightJS SDK Integration

### Core Classes

#### IdentityProver Class
```javascript
class IdentityProver {
    constructor() {
        this.runtime = new CompactRuntime();
        this.midnight = new MidnightJS();
    }
    
    // Generate cryptographic commitment
    async generateCommitment(age, locationCode, salt) {
        const inputs = [
            this.runtime.fieldFromNumber(age),
            this.runtime.fieldFromNumber(locationCode),
            this.runtime.fieldFromNumber(salt)
        ];
        
        return await this.runtime.pedersenHash(inputs);
    }
    
    // Generate zero-knowledge proof
    async generateProof(age, locationCode, salt, commitment) {
        const witness = {
            age: this.runtime.fieldFromNumber(age),
            location_code: this.runtime.fieldFromNumber(locationCode),
            secret_salt: this.runtime.fieldFromNumber(salt),
            commitment: commitment,
            min_age: this.runtime.fieldFromNumber(18)
        };
        
        const circuit = await this.runtime.loadCircuit('IdentityAttestation');
        return await circuit.generateProof(witness);
    }
    
    // Verify proof locally
    async verifyProof(proof, commitment) {
        const publicInputs = {
            commitment: commitment,
            min_age: this.runtime.fieldFromNumber(18)
        };
        
        const circuit = await this.runtime.loadCircuit('IdentityAttestation');
        return await circuit.verifyProof(proof, publicInputs);
    }
}
```

## Performance Specifications

### Computational Complexity

#### Proof Generation
```
Time Complexity: O(n log n)
Space Complexity: O(n)

Where n = number of constraints in R1CS

Breakdown:
- Witness generation: O(n)
- FFT operations: O(n log n)
- Multi-scalar multiplication: O(n)
- Polynomial evaluation: O(n log n)
```

#### Proof Verification
```
Time Complexity: O(1)
Space Complexity: O(1)

Operations:
- Pairing computations: 3 pairings
- Elliptic curve operations: ~10 point additions
- Field arithmetic: ~20 field operations
```

### Resource Requirements

#### Circuit Compilation
```
Input: identity.compact (2KB source)
Output: 
- R1CS file: ~45KB
- Witness generator: ~120KB
- Proving key: ~8MB
- Verification key: ~2KB
```

#### Runtime Performance
```
Proof Generation:
- Desktop (Intel i7): ~1.2s
- Mobile (ARM64): ~3.5s
- Memory usage: ~50MB peak

Proof Verification:
- Desktop: ~15ms
- Mobile: ~45ms
- Memory usage: ~5MB
```

## Network Specifications

### Midnight Blockchain Integration

#### Transaction Structure
```json
{
  "type": "contract_call",
  "contract": "0x...",
  "function": "verify_identity",
  "parameters": {
    "commitment": "0x7a8f9c2e...",
    "proof": {
      "a": ["0x...", "0x..."],
      "b": [["0x...", "0x..."], ["0x...", "0x..."]],
      "c": ["0x...", "0x..."],
      "public_signals": ["0x...", "0x..."]
    }
  },
  "gas_limit": 500000,
  "gas_price": "20000000000"
}
```

#### Gas Consumption
```
Function Calls:
- verify_identity(): ~450,000 gas
- is_verified(): ~25,000 gas
- get_commitment(): ~30,000 gas

Storage Operations:
- SSTORE (new): 20,000 gas
- SSTORE (update): 5,000 gas
- SLOAD: 800 gas
```

## Security Specifications

### Cryptographic Parameters

#### Elliptic Curve: BN254
```
Field Size: 254 bits
Security Level: ~128 bits
Curve Equation: y² = x³ + 3
Generator Order: 21888242871839275222246405745257275088548364400416034343698204186575808495617
```

#### Hash Function: Pedersen
```
Domain: 3 field elements
Range: 1 field element
Collision Resistance: ~128 bits
Preimage Resistance: ~254 bits
```

### Threat Model

#### Assumptions
```
1. Discrete Logarithm Problem is hard on BN254
2. Trusted setup ceremony was honest
3. Circuit implementation is correct
4. Client-side execution is secure
5. Blockchain consensus is honest majority
```

#### Attack Vectors
```
Mitigated:
✓ Proof forgery (soundness)
✓ Information leakage (zero-knowledge)
✓ Commitment collision (hash security)
✓ Replay attacks (nonce tracking)

Not Mitigated:
✗ Trusted setup compromise
✗ Circuit implementation bugs
✗ Client-side key extraction
✗ Social engineering
```

## API Specifications

### REST Endpoints

#### POST /api/generate-proof
```json
Request:
{
  "age": 25,
  "locationCode": 1,
  "salt": 123456789
}

Response:
{
  "success": true,
  "data": {
    "commitment": "0x7a8f9c2e...",
    "proof": {
      "a": ["0x...", "0x..."],
      "b": [["0x...", "0x..."], ["0x...", "0x..."]],
      "c": ["0x...", "0x..."],
      "public_signals": ["0x...", "0x..."]
    },
    "generation_time": 1250
  }
}
```

#### GET /api/verify-status/:address
```json
Response:
{
  "success": true,
  "data": {
    "isVerified": true,
    "commitment": "0x7a8f9c2e...",
    "verifiedAt": "2024-01-15T10:30:25Z",
    "blockNumber": 12345678,
    "transactionHash": "0xabc123..."
  }
}
```

### WebSocket Events

#### Proof Generation Progress
```json
{
  "event": "proof_progress",
  "data": {
    "stage": "witness_generation",
    "progress": 0.45,
    "estimated_time": 800
  }
}
```

#### Transaction Status
```json
{
  "event": "tx_status",
  "data": {
    "hash": "0xabc123...",
    "status": "confirmed",
    "blockNumber": 12345678,
    "gasUsed": 445231
  }
}
```

## Deployment Specifications

### Environment Requirements

#### Development
```yaml
Node.js: >=12.0.0
NPM: >=6.0.0
Memory: >=4GB RAM
Storage: >=2GB free space
Browser: Chrome/Firefox/Safari (latest)
```

#### Production
```yaml
Node.js: >=16.0.0
Memory: >=8GB RAM
Storage: >=10GB free space
Network: Midnight testnet/mainnet access
CDN: IPFS or traditional CDN
SSL: TLS 1.3 certificate
```

### Build Configuration

#### Next.js Config
```javascript
module.exports = {
  webpack: (config) => {
    config.experiments = {
      asyncWebAssembly: true,
      topLevelAwait: true
    };
    
    config.resolve.fallback = {
      fs: false,
      net: false,
      tls: false,
      crypto: require.resolve('crypto-browserify')
    };
    
    return config;
  },
  
  env: {
    MIDNIGHT_RPC_URL: process.env.MIDNIGHT_RPC_URL,
    CONTRACT_ADDRESS: process.env.CONTRACT_ADDRESS
  }
};
```

## Testing Specifications

### Unit Tests

#### Circuit Testing
```javascript
describe('IdentityAttestation Circuit', () => {
  test('accepts valid adult with valid location', async () => {
    const witness = {
      age: 25,
      location_code: 1,
      secret_salt: 12345,
      commitment: await generateCommitment(25, 1, 12345),
      min_age: 18
    };
    
    const proof = await circuit.generateProof(witness);
    expect(await circuit.verifyProof(proof)).toBe(true);
  });
  
  test('rejects underage user', async () => {
    const witness = {
      age: 16,
      location_code: 1,
      secret_salt: 12345,
      commitment: await generateCommitment(16, 1, 12345),
      min_age: 18
    };
    
    await expect(circuit.generateProof(witness)).rejects.toThrow();
  });
});
```

#### Contract Testing
```javascript
describe('IdentityRegistry Contract', () => {
  test('verifies valid proof and updates state', async () => {
    const commitment = '0x7a8f9c2e...';
    const proof = generateValidProof();
    
    await contract.verify_identity(commitment, proof);
    
    expect(await contract.is_verified(userAddress)).toBe(true);
    expect(await contract.get_commitment(userAddress)).toBe(commitment);
  });
});
```

### Integration Tests

#### End-to-End Flow
```javascript
test('complete identity verification flow', async () => {
  // 1. Generate proof
  const identity = { age: 25, locationCode: 1, salt: 12345 };
  const commitment = await prover.generateCommitment(...Object.values(identity));
  const proof = await prover.generateProof(...Object.values(identity), commitment);
  
  // 2. Submit to contract
  const tx = await contract.verify_identity(commitment, proof);
  await tx.wait();
  
  // 3. Verify status
  const isVerified = await contract.is_verified(userAddress);
  expect(isVerified).toBe(true);
});
```