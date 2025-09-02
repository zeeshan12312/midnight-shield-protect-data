import { useState, useEffect } from 'react';

export default function VerificationStatus({ userAddress }) {
    const [verificationStatus, setVerificationStatus] = useState(null);
    const [loading, setLoading] = useState(false);

    const checkVerification = async () => {
        setLoading(true);
        
        // Mock verification check - in real app would query the contract
        setTimeout(() => {
            setVerificationStatus({
                isVerified: Math.random() > 0.5,
                timestamp: new Date().toISOString(),
                commitment: '0x' + Math.random().toString(16).substring(2, 18)
            });
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="verification-status">
            <h3>Verification Status</h3>
            
            <button onClick={checkVerification} disabled={loading}>
                {loading ? 'Checking...' : 'Check Verification Status'}
            </button>

            {verificationStatus && (
                <div className={`status ${verificationStatus.isVerified ? 'verified' : 'unverified'}`}>
                    <h4>{verificationStatus.isVerified ? '✅ Verified' : '❌ Not Verified'}</h4>
                    {verificationStatus.isVerified && (
                        <div>
                            <p><strong>Verified:</strong> {new Date(verificationStatus.timestamp).toLocaleString()}</p>
                            <p><strong>Commitment:</strong> {verificationStatus.commitment}...</p>
                            <p>✨ You can now access age-restricted services while keeping your data private!</p>
                        </div>
                    )}
                </div>
            )}

            <style jsx>{`
                .verification-status {
                    padding: 2.5rem;
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 20px;
                    margin: 2rem 0;
                    backdrop-filter: blur(20px);
                }
                
                .verification-status h3 {
                    color: #00d4ff;
                    margin-bottom: 1.5rem;
                    font-size: 1.4rem;
                }
                
                button {
                    background: linear-gradient(45deg, #28a745, #20c997);
                    color: white;
                    border: none;
                    padding: 1rem 2rem;
                    border-radius: 50px;
                    cursor: pointer;
                    font-size: 1rem;
                    font-weight: bold;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    transition: all 0.3s ease;
                    box-shadow: 0 8px 25px rgba(40,167,69,0.3);
                    position: relative;
                    overflow: hidden;
                }
                
                button::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
                    transition: left 0.5s;
                }
                
                button:hover::before {
                    left: 100%;
                }
                
                button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 12px 35px rgba(40,167,69,0.4);
                }
                
                button:disabled {
                    background: linear-gradient(45deg, #666, #888);
                    cursor: not-allowed;
                    transform: none;
                    box-shadow: none;
                }
                
                .status {
                    margin-top: 2rem;
                    padding: 2rem;
                    border-radius: 15px;
                    animation: statusSlide 0.5s ease-out;
                }
                
                .verified {
                    background: linear-gradient(135deg, rgba(0,255,136,0.15), rgba(40,167,69,0.1));
                    border: 1px solid rgba(0,255,136,0.4);
                    color: #00ff88;
                    box-shadow: 0 0 30px rgba(0,255,136,0.2);
                }
                
                .verified h4 {
                    color: #00ff88;
                    font-size: 1.3rem;
                    margin-bottom: 1rem;
                }
                
                .unverified {
                    background: linear-gradient(135deg, rgba(255,107,157,0.15), rgba(255,0,64,0.1));
                    border: 1px solid rgba(255,107,157,0.4);
                    color: #ff6b9d;
                    box-shadow: 0 0 30px rgba(255,107,157,0.2);
                }
                
                .unverified h4 {
                    color: #ff6b9d;
                    font-size: 1.3rem;
                    margin-bottom: 1rem;
                }
                
                @keyframes statusSlide {
                    from {
                        opacity: 0;
                        transform: translateX(-20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
            `}</style>
        </div>
    );
}