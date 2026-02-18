const functions = require('@google-cloud/functions-framework');

functions.http('getMetrics', (req, res) => {
  // --- CONFIGURAÇÃO DE CORS (Crucial para React) ---
  res.set('Access-Control-Allow-Origin', '*'); // Em produção, troque '*' pelo domínio do seu site
  res.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');

  // Responde rápido se for pre-flight request do navegador
  if (req.method === 'OPTIONS') {
    res.status(204).send('');
    return;
  }

  // --- LÓGICA DE NEGÓCIO ---
  // Simulando dados reais. No futuro, você pode conectar com a API do Google Monitoring.
  const data = {
    cpu: Math.floor(Math.random() * 40) + 10, // Simula entre 10% e 50%
    memory: Math.floor(Math.random() * 60) + 20,
    activeUsers: Math.floor(Math.random() * 200) + 50,
    status: Math.random() > 0.9 ? 'Instável' : 'Operacional', // 10% chance de erro
    timestamp: new Date().toLocaleTimeString('pt-BR'),
    region: 'southamerica-east1'
  };

  res.status(200).json(data);
});