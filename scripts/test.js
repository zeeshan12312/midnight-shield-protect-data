const IdentityProver = require('../src/lib/midnight');

async function runTests() {
    console.log('🧪 Testing Protect That Data ZK Circuits...\n');
    
    const prover = new IdentityProver();
    
    // Test 1: Valid adult user
    console.log('Test 1: Valid adult user (age 25)');
    try {
        const identity1 = { age: 25, locationCode: 1, salt: 12345 };
        const commitment1 = await prover.generateCommitment(identity1.age, identity1.locationCode, identity1.salt);
        const proof1 = await prover.generateProof(identity1.age, identity1.locationCode, identity1.salt, commitment1);
        const valid1 = await prover.verifyProof(proof1, commitment1);
        console.log(`✅ Result: ${valid1 ? 'PASS' : 'FAIL'}\n`);
    } catch (error) {
        console.log(`❌ Result: FAIL - ${error.message}\n`);
    }
    
    // Test 2: Underage user (should fail)
    console.log('Test 2: Underage user (age 16)');
    try {
        const identity2 = { age: 16, locationCode: 1, salt: 12345 };
        const commitment2 = await prover.generateCommitment(identity2.age, identity2.locationCode, identity2.salt);
        const proof2 = await prover.generateProof(identity2.age, identity2.locationCode, identity2.salt, commitment2);
        console.log(`❌ Result: FAIL - Should have rejected underage user\n`);
    } catch (error) {
        console.log(`✅ Result: PASS - Correctly rejected: ${error.message}\n`);
    }
    
    // Test 3: Invalid location
    console.log('Test 3: Invalid location code (999)');
    try {
        const identity3 = { age: 25, locationCode: 999, salt: 12345 };
        const commitment3 = await prover.generateCommitment(identity3.age, identity3.locationCode, identity3.salt);
        const proof3 = await prover.generateProof(identity3.age, identity3.locationCode, identity3.salt, commitment3);
        console.log(`❌ Result: FAIL - Should have rejected invalid location\n`);
    } catch (error) {
        console.log(`✅ Result: PASS - Correctly rejected: ${error.message}\n`);
    }
    
    console.log('🎉 All tests completed!');
}

if (require.main === module) {
    runTests().catch(console.error);
}

module.exports = { runTests };