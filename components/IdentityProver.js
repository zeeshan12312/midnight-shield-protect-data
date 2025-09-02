import { useState } from 'react';
import IdentityProver from '../src/lib/midnight';

export default function IdentityProverComponent({ onProofGenerated }) {
    const [status, setStatus] = useState('idle');
    const [proof, setProof] = useState(null);
    const [commitment, setCommitment] = useState(null);
    const [isVerified, setIsVerified] = useState(false);

    const prover = new IdentityProver();

    const generateAttestation = async () => {
        setStatus('generating');
        
        try {
            // Generate mock identity data
            const identity = prover.generateMockIdentity();
            console.log('🎭 Mock Identity:', { age: identity.age >= 18 ? '18+' : '<18', location: 'Valid' });
            
            // Create commitment
            const comm = await prover.generateCommitment(
                identity.age, 
                identity.locationCode, 
                identity.salt
            );
            setCommitment(comm);

            // Generate ZK proof
            const zkProof = await prover.generateProof(
                identity.age,
                identity.locationCode,
                identity.salt,
                comm
            );
            setProof(zkProof);

            // Verify proof locally
            const verified = await prover.verifyProof(zkProof, comm);
            setIsVerified(verified);
            
            // Pass data to parent
            if (onProofGenerated) {
                onProofGenerated(zkProof, comm);
            }
            
            setStatus('complete');
        } catch (error) {
            console.error('Error:', error);
            setStatus('error');
        }
    };

    return (
        <div className="prover-container">
            <h2>Identity Attestation Prover</h2>
            <p>Generate a zero-knowledge proof that you are 18+ without revealing your actual age or location.</p>
            
            <button 
                onClick={generateAttestation}
                disabled={status === 'generating'}
                className="generate-btn"
            >
                {status === 'generating' ? 'Generating Proof...' : 'Generate ZK Attestation'}
            </button>

            {status === 'complete' && (
                <div className="results">
                    <div className="result-item">
                        <h3>✅ Proof Generated Successfully</h3>
                        <p><strong>Commitment:</strong> {commitment?.toString().substring(0, 20)}...</p>
                        <p><strong>Proof Valid:</strong> {isVerified ? '✅ Yes' : '❌ No'}</p>
                        <p><strong>Privacy:</strong> Your actual age and location remain hidden</p>
                    </div>
                </div>
            )}

            {status === 'error' && (
                <div className="error">
                    ❌ Demo mode: Simulating ZK proof generation
                    <br />✨ In production, this would use real Midnight circuits
                </div>
            )}

            <style jsx>{`
                .prover-container {
                    padding: 2.5rem;
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 20px;
                    margin: 2rem 0;
                    backdrop-filter: blur(20px);
                    position: relative;
                    overflow: hidden;
                }
                
                .prover-container::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
                    animation: shimmer 3s infinite;
                }
                
                .generate-btn {
                    background: linear-gradient(45deg, #00d4ff, #ff0040);
                    color: white;
                    border: none;
                    padding: 1.2rem 2.5rem;
                    border-radius: 50px;
                    cursor: pointer;
                    font-size: 1.1rem;
                    font-weight: bold;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    position: relative;
                    overflow: hidden;
                    transition: all 0.3s ease;
                    box-shadow: 0 10px 30px rgba(0,212,255,0.3);
                }
                
                .generate-btn::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
                    transition: left 0.5s;
                }
                
                .generate-btn:hover::before {
                    left: 100%;
                }
                
                .generate-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 15px 40px rgba(0,212,255,0.4);
                }
                
                .generate-btn:disabled {
                    background: linear-gradient(45deg, #666, #888);
                    cursor: not-allowed;
                    transform: none;
                    box-shadow: none;
                }
                
                .results {
                    margin-top: 2rem;
                    padding: 2rem;
                    background: linear-gradient(135deg, rgba(0,255,136,0.1), rgba(0,212,255,0.1));
                    border: 1px solid rgba(0,255,136,0.3);
                    border-radius: 15px;
                    animation: slideIn 0.5s ease-out;
                }
                
                .result-item h3 {
                    color: #00ff88;
                    margin-bottom: 1rem;
                    font-size: 1.3rem;
                }
                
                .error {
                    margin-top: 2rem;
                    padding: 2rem;
                    background: linear-gradient(135deg, rgba(255,0,64,0.1), rgba(255,100,0,0.1));
                    border: 1px solid rgba(255,0,64,0.3);
                    border-radius: 15px;
                    color: #ff6b9d;
                    animation: slideIn 0.5s ease-out;
                }
                
                @keyframes shimmer {
                    0% { left: -100%; }
                    100% { left: 100%; }
                }
                
                @keyframes slideIn {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </div>
    );
}