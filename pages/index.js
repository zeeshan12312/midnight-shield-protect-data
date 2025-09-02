import Head from 'next/head';
import { useState } from 'react';
import IdentityProver from '../components/IdentityProver';
import VerificationStatus from '../components/VerificationStatus';
import ContractInteraction from '../components/ContractInteraction';
import PrivacyDemo from '../components/PrivacyDemo';

export default function Home() {
    const [proof, setProof] = useState(null);
    const [commitment, setCommitment] = useState(null);
    return (
        <div className="container">
            <Head>
                <title>Protect That Data - Privacy-Preserving Identity Attestation</title>
                <meta name="description" content="Zero-knowledge identity verification using Midnight" />
            </Head>

            <div className="stars"></div>
            <div className="floating-shapes">
                <div className="shape shape-1"></div>
                <div className="shape shape-2"></div>
                <div className="shape shape-3"></div>
            </div>
            
            <main>
                <div className="hero">
                    <div className="logo-container">
                        <div className="logo-ring"></div>
                        <div className="logo-center">🔒</div>
                    </div>
                    <h1 className="glitch" data-text="Protect That Data">Protect That Data</h1>
                    <p className="subtitle">
                        <span className="highlight">Privacy-preserving</span> identity attestation using 
                        <span className="tech-highlight">Midnight's zero-knowledge circuits</span>
                    </p>
                </div>

                <div className="features">
                    <div className="feature" data-tilt>
                        <div className="feature-icon">🎭</div>
                        <h3>Zero-Knowledge Proofs</h3>
                        <p>Prove you're 18+ without revealing your actual age</p>
                        <div className="feature-glow"></div>
                    </div>
                    <div className="feature" data-tilt>
                        <div className="feature-icon">🌍</div>
                        <h3>Location Privacy</h3>
                        <p>Verify location eligibility without exposing where you are</p>
                        <div className="feature-glow"></div>
                    </div>
                    <div className="feature" data-tilt>
                        <div className="feature-icon">🔐</div>
                        <h3>Cryptographic Security</h3>
                        <p>Powered by Midnight's Compact language and ZK circuits</p>
                        <div className="feature-glow"></div>
                    </div>
                </div>

                <IdentityProver onProofGenerated={(p, c) => { setProof(p); setCommitment(c); }} />
                <ContractInteraction proof={proof} commitment={commitment} />
                <VerificationStatus />
                <PrivacyDemo />

                <div className="info">
                    <h3>🚀 How It Works</h3>
                    <div className="steps">
                        <div className="step">
                            <div className="step-number">1</div>
                            <div className="step-content">
                                <h4>Generate Commitment</h4>
                                <p>Your private data is hashed into a cryptographic commitment</p>
                            </div>
                        </div>
                        <div className="step">
                            <div className="step-number">2</div>
                            <div className="step-content">
                                <h4>Create ZK Proof</h4>
                                <p>Prove you meet criteria without revealing actual values</p>
                            </div>
                        </div>
                        <div className="step">
                            <div className="step-number">3</div>
                            <div className="step-content">
                                <h4>Verify On-Chain</h4>
                                <p>Proof is verified and stored on Midnight blockchain</p>
                            </div>
                        </div>
                        <div className="step">
                            <div className="step-number">4</div>
                            <div className="step-content">
                                <h4>Access Services</h4>
                                <p>Use verification to access services privately</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <style jsx>{`
                .container {
                    min-height: 100vh;
                    padding: 0 2rem;
                    background: radial-gradient(ellipse at top, #1e3c72 0%, #2a5298 50%, #0f0c29 100%);
                    color: white;
                    position: relative;
                    overflow-x: hidden;
                }
                
                .stars {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: 
                        radial-gradient(2px 2px at 20px 30px, #eee, transparent),
                        radial-gradient(2px 2px at 40px 70px, rgba(255,255,255,0.8), transparent),
                        radial-gradient(1px 1px at 90px 40px, #fff, transparent),
                        radial-gradient(1px 1px at 130px 80px, rgba(255,255,255,0.6), transparent),
                        radial-gradient(2px 2px at 160px 30px, #ddd, transparent);
                    background-repeat: repeat;
                    background-size: 200px 100px;
                    animation: sparkle 20s linear infinite;
                    z-index: 0;
                }
                
                .floating-shapes {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    pointer-events: none;
                    z-index: 1;
                }
                
                .shape {
                    position: absolute;
                    border-radius: 50%;
                    background: linear-gradient(45deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05));
                    animation: float 6s ease-in-out infinite;
                }
                
                .shape-1 {
                    width: 80px;
                    height: 80px;
                    top: 20%;
                    left: 10%;
                    animation-delay: 0s;
                }
                
                .shape-2 {
                    width: 120px;
                    height: 120px;
                    top: 60%;
                    right: 15%;
                    animation-delay: 2s;
                }
                
                .shape-3 {
                    width: 60px;
                    height: 60px;
                    top: 80%;
                    left: 70%;
                    animation-delay: 4s;
                }
                
                main {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 2rem 0;
                    position: relative;
                    z-index: 2;
                }
                
                .hero {
                    text-align: center;
                    margin-bottom: 4rem;
                }
                
                .logo-container {
                    position: relative;
                    display: inline-block;
                    margin-bottom: 2rem;
                }
                
                .logo-ring {
                    width: 120px;
                    height: 120px;
                    border: 3px solid rgba(255,255,255,0.3);
                    border-radius: 50%;
                    position: relative;
                    animation: rotate 10s linear infinite;
                }
                
                .logo-ring::before {
                    content: '';
                    position: absolute;
                    top: -3px;
                    left: -3px;
                    right: -3px;
                    bottom: -3px;
                    border: 2px solid transparent;
                    border-top: 2px solid #00d4ff;
                    border-radius: 50%;
                    animation: rotate 3s linear infinite reverse;
                }
                
                .logo-center {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    font-size: 3rem;
                    animation: pulse 2s ease-in-out infinite;
                }
                
                .glitch {
                    font-size: 4rem;
                    font-weight: bold;
                    text-transform: uppercase;
                    position: relative;
                    margin: 1rem 0;
                    animation: glitch 2s infinite;
                }
                
                .glitch::before,
                .glitch::after {
                    content: attr(data-text);
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                }
                
                .glitch::before {
                    animation: glitch-1 0.5s infinite;
                    color: #00d4ff;
                    z-index: -1;
                }
                
                .glitch::after {
                    animation: glitch-2 0.5s infinite;
                    color: #ff0040;
                    z-index: -2;
                }
                
                .subtitle {
                    font-size: 1.3rem;
                    margin-bottom: 3rem;
                    opacity: 0.9;
                    line-height: 1.6;
                }
                
                .highlight {
                    background: linear-gradient(45deg, #00d4ff, #ff0040);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    font-weight: bold;
                }
                
                .tech-highlight {
                    color: #00ff88;
                    font-weight: bold;
                    text-shadow: 0 0 10px rgba(0,255,136,0.5);
                }
                
                .features {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
                    gap: 2rem;
                    margin-bottom: 4rem;
                }
                
                .feature {
                    background: rgba(255, 255, 255, 0.05);
                    padding: 2rem;
                    border-radius: 20px;
                    backdrop-filter: blur(20px);
                    border: 1px solid rgba(255,255,255,0.1);
                    position: relative;
                    overflow: hidden;
                    transition: all 0.3s ease;
                    cursor: pointer;
                }
                
                .feature:hover {
                    transform: translateY(-10px);
                    box-shadow: 0 20px 40px rgba(0,0,0,0.3);
                }
                
                .feature-icon {
                    font-size: 3rem;
                    margin-bottom: 1rem;
                    display: block;
                    animation: bounce 2s infinite;
                }
                
                .feature-glow {
                    position: absolute;
                    top: -50%;
                    left: -50%;
                    width: 200%;
                    height: 200%;
                    background: radial-gradient(circle, rgba(0,212,255,0.1) 0%, transparent 70%);
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }
                
                .feature:hover .feature-glow {
                    opacity: 1;
                }
                
                .info {
                    background: rgba(255, 255, 255, 0.05);
                    padding: 3rem;
                    border-radius: 20px;
                    margin-top: 3rem;
                    backdrop-filter: blur(20px);
                    border: 1px solid rgba(255,255,255,0.1);
                }
                
                .steps {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 2rem;
                    margin-top: 2rem;
                }
                
                .step {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    padding: 1.5rem;
                    background: rgba(255,255,255,0.05);
                    border-radius: 15px;
                    transition: all 0.3s ease;
                }
                
                .step:hover {
                    background: rgba(255,255,255,0.1);
                    transform: scale(1.02);
                }
                
                .step-number {
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    background: linear-gradient(45deg, #00d4ff, #ff0040);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                    font-size: 1.2rem;
                    flex-shrink: 0;
                }
                
                .step-content h4 {
                    margin: 0 0 0.5rem 0;
                    color: #00ff88;
                }
                
                .step-content p {
                    margin: 0;
                    opacity: 0.8;
                    font-size: 0.9rem;
                }
                
                @keyframes sparkle {
                    from { transform: translateX(0); }
                    to { transform: translateX(-200px); }
                }
                
                @keyframes float {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-20px) rotate(180deg); }
                }
                
                @keyframes rotate {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                
                @keyframes pulse {
                    0%, 100% { transform: translate(-50%, -50%) scale(1); }
                    50% { transform: translate(-50%, -50%) scale(1.1); }
                }
                
                @keyframes glitch {
                    0%, 100% { transform: translate(0); }
                    20% { transform: translate(-2px, 2px); }
                    40% { transform: translate(-2px, -2px); }
                    60% { transform: translate(2px, 2px); }
                    80% { transform: translate(2px, -2px); }
                }
                
                @keyframes glitch-1 {
                    0%, 100% { transform: translate(0); }
                    20% { transform: translate(-2px, 2px); }
                    40% { transform: translate(-2px, -2px); }
                    60% { transform: translate(2px, 2px); }
                    80% { transform: translate(2px, -2px); }
                }
                
                @keyframes glitch-2 {
                    0%, 100% { transform: translate(0); }
                    20% { transform: translate(2px, -2px); }
                    40% { transform: translate(2px, 2px); }
                    60% { transform: translate(-2px, -2px); }
                    80% { transform: translate(-2px, 2px); }
                }
                
                @keyframes bounce {
                    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
                    40% { transform: translateY(-10px); }
                    60% { transform: translateY(-5px); }
                }
                
                @media (max-width: 768px) {
                    .glitch { font-size: 2.5rem; }
                    .features { grid-template-columns: 1fr; }
                    .steps { grid-template-columns: 1fr; }
                    .step { flex-direction: column; text-align: center; }
                }
            `}</style>

            <style jsx global>{`
                * {
                    box-sizing: border-box;
                }
                body {
                    margin: 0;
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                }
            `}</style>
        </div>
    );
}