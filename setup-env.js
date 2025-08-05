// Script para configurar variáveis de ambiente
// Execute: node setup-env.js

import fs from 'fs';
import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🚀 Configuração do Ambiente - Estoque TI\n');

function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer);
    });
  });
}

async function setupEnvironment() {
  try {
    console.log('Por favor, forneça as credenciais do seu projeto Supabase:\n');
    
    const supabaseUrl = await askQuestion('📍 Supabase Project URL (ex: https://xxx.supabase.co): ');
    const supabaseKey = await askQuestion('🔑 Supabase Anon Key: ');
    
    const envContent = `# Configurações do Supabase
VITE_SUPABASE_URL=${supabaseUrl}
VITE_SUPABASE_ANON_KEY=${supabaseKey}
`;

    fs.writeFileSync('.env', envContent);
    
    console.log('\n✅ Arquivo .env criado com sucesso!');
    console.log('🎯 Agora você pode executar: npm run dev');
    
  } catch (error) {
    console.error('❌ Erro ao configurar ambiente:', error);
  } finally {
    rl.close();
  }
}

setupEnvironment();
