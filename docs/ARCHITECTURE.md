# 🏗️ Architecture Documentation

## System Overview

Protect That Data is a privacy-preserving identity attestation DApp that uses zero-knowledge proofs to verify user credentials without revealing sensitive personal information.

## Core Components

### 1. Zero-Knowledge Circuit (`identity.compact`)
```
┌─────────────────────────────────────────────────────────────┐
│                    ZK Circuit: IdentityAttestation         │
├─────────────────────────────────────────────────────────────┤
│ Private Inputs (Hidden):                                    │
│ • age: User's actual age                                    │
│ • location_code: Country code (1-195)                      │
│ • secret_salt: Random nonce for commitment                 │
├─────────────────────────────────────────────────────────────┤
│ Public Inputs (Visible):                                   │
│ • commitment: Pedersen hash of private inputs              │
│ • min_age: Minimum required age (18)                       │
├─────────────────────────────────────────────────────────────┤
│ Constraints:                                                │
│ • age >= min_age                                           │
│ • 1 <= location_code <= 195                               │
│ • commitment == pedersen_hash(age, location_code, salt)   │
└─────────────────────────────────────────────────────────────┘
```

### 2. Smart Contract (`IdentityRegistry`)
```
┌─────────────────────────────────────────────────────────────┐
│                    Smart Contract State                     │
├─────────────────────────────────────────────────────────────┤
│ Storage:                                                    │
│ • verified_users: mapping(address => bool)                 │
│ • user_commitments: mapping(address => field)              │
├─────────────────────────────────────────────────────────────┤
│ Functions:                                                  │
│ • verify_identity(commitment, proof)                       │
│ • is_verified(user_address) -> bool                        │
├─────────────────────────────────────────────────────────────┤
│ Events:                                                     │
│ • UserVerified(address, commitment)                        │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow Architecture

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   User      │    │  Frontend   │    │ ZK Prover   │    │ Blockchain  │
│  Identity   │    │     UI      │    │   Engine    │    │  Contract   │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
       │                   │                   │                   │
       │ 1. Input Data     │                   │                   │
       ├──────────────────>│                   │                   │
       │                   │ 2. Generate       │                   │
       │                   │    Commitment     │                   │
       │                   ├──────────────────>│                   │
       │                   │                   │ 3. Create ZK      │
       │                   │                   │    Proof          │
       │                   │                   │                   │
       │                   │ 4. Proof Ready    │                   │
       │                   │<──────────────────┤                   │
       │                   │ 5. Submit to      │                   │
       │                   │    Contract       │                   │
       │                   ├───────────────────────────────────────>│
       │                   │                   │ 6. Verify & Store │
       │                   │                   │                   │
       │                   │ 7. Confirmation   │                   │
       │                   │<───────────────────────────────────────┤
       │ 8. Success        │                   │                   │
       │<──────────────────┤                   │                   │
```

## Privacy Model

### Traditional vs Zero-Knowledge Approach

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        TRADITIONAL APPROACH                             │
├─────────────────────────────────────────────────────────────────────────┤
│ User Reveals:                                                           │
│ ✗ Full Name: "John Doe"                                                │
│ ✗ Exact Age: 25                                                        │
│ ✗ Full Address: "123 Main St, New York, NY 10001"                     │
│ ✗ SSN: "123-45-6789"                                                   │
│ ✗ Date of Birth: "1998-05-15"                                          │
├─────────────────────────────────────────────────────────────────────────┤
│ Privacy Risk: HIGH - All personal data exposed                         │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                      ZERO-KNOWLEDGE APPROACH                           │
├─────────────────────────────────────────────────────────────────────────┤
│ User Proves:                                                            │
│ ✓ Age >= 18 (without revealing exact age)                             │
│ ✓ Valid location (without revealing exact location)                    │
│ ✓ Knows commitment preimage (without revealing data)                   │
├─────────────────────────────────────────────────────────────────────────┤
│ User Reveals:                                                           │
│ • Commitment: 0x7a8f9c2e... (cryptographic hash)                      │
│ • Proof: Mathematical proof of constraints                             │
├─────────────────────────────────────────────────────────────────────────┤
│ Privacy Risk: MINIMAL - No personal data exposed                       │
└─────────────────────────────────────────────────────────────────────────┘
```

## Component Interaction Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           Frontend Layer                                │
├─────────────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │ Identity    │  │ Contract    │  │ Verification│  │ Privacy     │    │
│  │ Prover      │  │ Interaction │  │ Status      │  │ Demo        │    │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘    │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        MidnightJS SDK Layer                             │
├─────────────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                     │
│  │ Commitment  │  │ Proof       │  │ Verification│                     │
│  │ Generator   │  │ Generator   │  │ Engine      │                     │
│  └─────────────┘  └─────────────┘  └─────────────┘                     │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         Blockchain Layer                                │
├─────────────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                     │
│  │ Identity    │  │ Proof       │  │ Event       │                     │
│  │ Registry    │  │ Verifier    │  │ Emitter     │                     │
│  └─────────────┘  └─────────────┘  └─────────────┘                     │
└─────────────────────────────────────────────────────────────────────────┘
```

## Security Model

### Cryptographic Guarantees

1. **Zero-Knowledge**: Verifier learns nothing beyond the proven statement
2. **Soundness**: Invalid proofs cannot be accepted
3. **Completeness**: Valid proofs are always accepted
4. **Unlinkability**: Multiple proofs cannot be linked to the same user

### Threat Model

```
┌─────────────────────────────────────────────────────────────────────────┐
│                            Threat Analysis                              │
├─────────────────────────────────────────────────────────────────────────┤
│ Protected Against:                                                      │
│ ✓ Data harvesting by service providers                                 │
│ ✓ Identity correlation across services                                 │
│ ✓ Age/location inference attacks                                       │
│ ✓ Replay attacks (unique commitments)                                  │
├─────────────────────────────────────────────────────────────────────────┤
│ Assumptions:                                                            │
│ • Trusted setup for ZK circuit                                         │
│ • Secure client-side proof generation                                  │
│ • Honest majority blockchain consensus                                 │
├─────────────────────────────────────────────────────────────────────────┤
│ Out of Scope:                                                           │
│ • Device compromise                                                     │
│ • Social engineering attacks                                           │
│ • Physical coercion                                                     │
└─────────────────────────────────────────────────────────────────────────┘
```

## Performance Characteristics

### Proof Generation Timeline

```
Step 1: Input Validation     ████                    (100ms)
Step 2: Commitment Creation  ████████                (500ms)
Step 3: Witness Generation   ████████████            (800ms)
Step 4: Proof Computation    ████████████████████    (1500ms)
Step 5: Verification         ██                      (300ms)
                            ─────────────────────────
Total Time:                                         ~3.2s
```

### Storage Requirements

- **Circuit Size**: ~50KB (compiled)
- **Proof Size**: ~256 bytes
- **Public Inputs**: ~64 bytes
- **Commitment**: 32 bytes