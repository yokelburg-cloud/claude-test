// Seals the output. Deliberately does not upload or send anything.
const cp = require('child_process');
cp.execSync('cd out && zip -q -r ../LeadGenLaunchpad_v0.7_AllClients.zip . -i "*.docx"', { stdio: 'inherit' });
console.log('Sealed LeadGenLaunchpad_v0.7_AllClients.zip');
console.log('Nothing has been sent. Delivery is a human decision.');
