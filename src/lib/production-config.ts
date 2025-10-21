// PRODUCTION CONFIGURATION
// File ini untuk override configuration di production

const PRODUCTION_CONFIG = {
  // GANTI INI dengan connection string Neon Anda
  databaseUrl: "postgresql://username:password@ep-example.us-east-2.aws.neon.tech/dbname?sslmode=require",
  
  // GANTI INI dengan URL Netlify Anda
  baseUrl: "https://your-app-name.netlify.app",
  
  // Environment settings
  isProduction: true,
  nodeEnv: "production"
}

export default PRODUCTION_CONFIG