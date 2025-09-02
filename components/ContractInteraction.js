import { useState } from 'react';

export default function ContractInteraction({ proof, commitment }) {
    const [txStatus, setTxStatus] = useState('idle');
    const [txHash, setTxHash] = useState(null);

    const submitToContract = async () => {
        if (!proof || !commitment) return;
        
        setTxStatus('submitting');
        
        // Mock contract interaction
        try {
            await new Promise(resolve => setTimeout(resolve, 2000));
            const mockTxHash = '0x' + Math.random().toString(16).substring(2, 66);
            setTxHash(mockTxHash);
            setTxStatus('confirmed');
        } catch (error) {
            setTxStatus('failed');
        }
    };

    return (
        <div className="contract-interaction">
            <h3>📜 Submit to Blockchain</h3>
            
            <button 
                onClick={submitToContract}
                disabled={!proof || txStatus === 'submitting'}
                className="submit-btn"
            >
                {txStatus === 'submitting' ? 'Submitting...' : 'Submit Proof to Contract'}
            </button>

            {txStatus === 'confirmed' && (
                <div className="success">
                    ✅ Proof verified and stored on-chain!
                    <br />
                    <small>Tx: {txHash?.substring(0, 20)}...</small>
                </div>
            )}

            <style jsx>{`
                .contract-interaction {
                    padding: 2.5rem;
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 20px;
                    margin: 2rem 0;
                    backdrop-filter: blur(20px);
                    position: relative;
                }
                
                .contract-interaction h3 {
                    color: #ff6b9d;
                    margin-bottom: 1.5rem;
                    font-size: 1.4rem;
                }
                
                .submit-btn {
                    background: linear-gradient(45deg, #6f42c1, #9b59b6);
                    color: white;
                    border: none;
                    padding: 1.2rem 2.5rem;
                    border-radius: 50px;
                    cursor: pointer;
                    font-size: 1.1rem;
                    font-weight: bold;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    transition: all 0.3s ease;
                    box-shadow: 0 10px 30px rgba(111,66,193,0.3);
                    position: relative;
                    overflow: hidden;
                }
                
                .submit-btn::after {
                    content: '';
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    width: 0;
                    height: 0;
                    border-radius: 50%;
                    background: rgba(255,255,255,0.3);
                    transform: translate(-50%, -50%);
                    transition: width 0.6s, height 0.6s;
                }
                
                .submit-btn:hover::after {
                    width: 300px;
                    height: 300px;
                }
                
                .submit-btn:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 15px 40px rgba(111,66,193,0.4);
                }
                
                .submit-btn:disabled {
                    background: linear-gradient(45deg, #666, #888);
                    cursor: not-allowed;
                    transform: none;
                    box-shadow: none;
                }
                
                .success {
                    margin-top: 2rem;
                    padding: 2rem;
                    background: linear-gradient(135deg, rgba(0,255,136,0.15), rgba(0,200,100,0.1));
                    border: 1px solid rgba(0,255,136,0.4);
                    border-radius: 15px;
                    color: #00ff88;
                    font-weight: bold;
                    animation: successPulse 2s ease-in-out infinite;
                }
                
                @keyframes successPulse {
                    0%, 100% { box-shadow: 0 0 20px rgba(0,255,136,0.3); }
                    50% { box-shadow: 0 0 30px rgba(0,255,136,0.6); }
                }
            `}</style>
        </div>
    );
}