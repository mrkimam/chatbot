require('dotenv').config();

console.log('AUTH_PASSWORD from env:', JSON.stringify(process.env.AUTH_PASSWORD));
console.log('Length:', process.env.AUTH_PASSWORD?.length);

const testPassword = 'Testchatbot112@';
console.log('Test password:', JSON.stringify(testPassword));
console.log('Length:', testPassword.length);
console.log('Match:', process.env.AUTH_PASSWORD === testPassword);

// Check character by character
const envPw = process.env.AUTH_PASSWORD || '';
for (let i = 0; i < Math.max(envPw.length, testPassword.length); i++) {
    console.log(`Char ${i}: env=${envPw.charCodeAt(i)} test=${testPassword.charCodeAt(i)}`);
}
