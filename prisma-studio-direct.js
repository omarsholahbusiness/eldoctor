// Script to run Prisma Studio with Accelerate connection (which has the data)
const { execSync } = require('child_process');
require('dotenv').config();

console.log('🚀 Starting Prisma Studio with Accelerate connection...');
console.log('📊 Using DATABASE_URL (Accelerate) which has the user data...\n');

try {
  execSync('npx prisma studio --port 5556 --browser none', {
    stdio: 'inherit',
    env: {
      ...process.env,
      // Use Accelerate URL which has the actual data
      DATABASE_URL: process.env.DATABASE_URL
    }
  });
} catch (error) {
  console.error('Error starting Prisma Studio:', error.message);
  process.exit(1);
}

