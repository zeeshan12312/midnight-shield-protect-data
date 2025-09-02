import { useState } from 'react';

export default function PrivacyDemo() {
    const [showComparison, setShowComparison] = useState(false);

    const traditionalData = {
        name: "John Doe",
        age: 25,
        location: "New York, USA",
        ssn: "123-45-6789"
    };

    const zkData = {
        ageProof: "✅ Age >= 18",
        locationProof: "✅ Valid jurisdiction",
        commitment: "0x7a8f9c2e...",
        revealed: "Nothing else!"
    };

    return (
        <div className="privacy-demo">
            <h3>🔍 Privacy Comparison</h3>
            
            <button onClick={() => setShowComparison(!showComparison)}>
                {showComparison ? 'Hide' : 'Show'} Traditional vs ZK Approach
            </button>

            {showComparison && (
                <div className="comparison">
                    <div className="traditional">
                        <h4>❌ Traditional Verification</h4>
                        <div className="data-box bad">
                            <p><strong>Name:</strong> {traditionalData.name}</p>
                            <p><strong>Age:</strong> {traditionalData.age}</p>
                            <p><strong>Location:</strong> {traditionalData.location}</p>
                            <p><strong>SSN:</strong> {traditionalData.ssn}</p>
                            <p className="warning">⚠️ All personal data exposed!</p>
                        </div>
                    </div>

                    <div className="zk-approach">
                        <h4>✅ Zero-Knowledge Approach</h4>
                        <div className="data-box good">
                            <p><strong>Age Verification:</strong> {zkData.ageProof}</p>
                            <p><strong>Location Check:</strong> {zkData.locationProof}</p>
                            <p><strong>Commitment:</strong> {zkData.commitment}</p>
                            <p><strong>Personal Data:</strong> {zkData.revealed}</p>
                            <p className="success">🛡️ Privacy preserved!</p>
                        </div>
                    </div>
                </div>
            )}

            <style jsx>{`
                .privacy-demo {
                    padding: 3rem;
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 20px;
                    margin: 3rem 0;
                    backdrop-filter: blur(20px);
                    position: relative;
                }
                
                .privacy-demo h3 {
                    color: #ff6b9d;
                    margin-bottom: 2rem;
                    font-size: 1.5rem;
                    text-align: center;
                }
                
                button {
                    background: linear-gradient(45deg, #17a2b8, #20c997);
                    color: white;
                    border: none;
                    padding: 1rem 2rem;
                    border-radius: 50px;
                    cursor: pointer;
                    margin: 0 auto 2rem auto;
                    display: block;
                    font-size: 1rem;
                    font-weight: bold;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    transition: all 0.3s ease;
                    box-shadow: 0 8px 25px rgba(23,162,184,0.3);
                }
                
                button:hover {
                    transform: translateY(-2px) scale(1.05);
                    box-shadow: 0 12px 35px rgba(23,162,184,0.4);
                }
                
                .comparison {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 3rem;
                    margin-top: 2rem;
                }
                
                .traditional,
                .zk-approach {
                    position: relative;
                }
                
                .traditional h4,
                .zk-approach h4 {
                    text-align: center;
                    margin-bottom: 1.5rem;
                    font-size: 1.2rem;
                }
                
                .data-box {
                    padding: 2rem;
                    border-radius: 15px;
                    border: 2px solid;
                    position: relative;
                    overflow: hidden;
                    transition: all 0.3s ease;
                }
                
                .data-box:hover {
                    transform: scale(1.02);
                }
                
                .bad {
                    background: linear-gradient(135deg, rgba(220,53,69,0.15), rgba(248,215,218,0.1));
                    border-color: #dc3545;
                    color: #ff6b9d;
                    box-shadow: 0 0 30px rgba(220,53,69,0.2);
                }
                
                .bad::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: linear-gradient(45deg, transparent, rgba(220,53,69,0.1), transparent);
                    animation: dangerPulse 3s ease-in-out infinite;
                }
                
                .good {
                    background: linear-gradient(135deg, rgba(0,255,136,0.15), rgba(40,167,69,0.1));
                    border-color: #00ff88;
                    color: #00ff88;
                    box-shadow: 0 0 30px rgba(0,255,136,0.2);
                }
                
                .good::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: linear-gradient(45deg, transparent, rgba(0,255,136,0.1), transparent);
                    animation: successPulse 3s ease-in-out infinite;
                }
                
                .warning {
                    font-weight: bold;
                    color: #ff0040;
                    text-shadow: 0 0 10px rgba(255,0,64,0.5);
                    animation: warningBlink 2s infinite;
                }
                
                .success {
                    font-weight: bold;
                    color: #00ff88;
                    text-shadow: 0 0 10px rgba(0,255,136,0.5);
                    animation: successGlow 2s ease-in-out infinite;
                }
                
                @keyframes dangerPulse {
                    0%, 100% { opacity: 0.3; }
                    50% { opacity: 0.6; }
                }
                
                @keyframes successPulse {
                    0%, 100% { opacity: 0.3; }
                    50% { opacity: 0.6; }
                }
                
                @keyframes warningBlink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.7; }
                }
                
                @keyframes successGlow {
                    0%, 100% { text-shadow: 0 0 10px rgba(0,255,136,0.5); }
                    50% { text-shadow: 0 0 20px rgba(0,255,136,0.8); }
                }
                
                @media (max-width: 768px) {
                    .comparison {
                        grid-template-columns: 1fr;
                        gap: 2rem;
                    }
                    .privacy-demo {
                        padding: 2rem;
                    }
                }
            `}</style>
        </div>
    );
}