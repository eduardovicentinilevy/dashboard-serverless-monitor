import { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [metrics, setMetrics] = useState({
    cpu: 0,
    memory: 0,
    activeUsers: 0,
    status: 'Carregando...',
    timestamp: '--:--:--',
    region: '...'
  });

  const fetchMetrics = async () => {
    try {
      // URL do seu backend
      const response = await fetch('https://us-central1-dashboard-monitor-487800.cloudfunctions.net/monitor-api');
      const data = await response.json();
      setMetrics(data);
    } catch (error) {
      console.error("Erro:", error);
      setMetrics(prev => ({ ...prev, status: 'Offline' }));
    }
  };

  useEffect(() => {
    fetchMetrics();
    const intervalo = setInterval(fetchMetrics, 5000); 
    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="dashboard-container">
      <header className="header">
        <h1>SERVERLESS MONITOR</h1>
        <div className="badge">{metrics.region || 'Cloud'}</div>
      </header>

      <main className="grid">
        {/* Card CPU */}
        <div className="card">
          <h3>CPU USAGE</h3>
          <div className="value">{metrics.cpu}%</div>
          <div className="bar-bg">
            <div className="bar-fill" style={{width: `${metrics.cpu}%`}}></div>
          </div>
        </div>

        {/* Card Memória */}
        <div className="card">
          <h3>MEMORY</h3>
          <div className="value">{metrics.memory}%</div>
          <div className="bar-bg">
            <div className="bar-fill" style={{width: `${metrics.memory}%`, background: '#485d78'}}></div>
          </div>
        </div>

        {/* Card Usuários */}
        <div className="card">
          <h3>ACTIVE USERS</h3>
          <div className="value">{metrics.activeUsers}</div>
          <small>Tempo Real</small>
        </div>

        {/* Card Status */}
        <div className="card">
          <h3>STATUS</h3>
          {/* AQUI ESTÁ O AJUSTE: className="value status-value" */}
          <div 
            className="value status-value" 
            style={{color: metrics.status === 'Operacional' || metrics.status === 'Online' ? 'var(--sucesso)' : 'var(--erro)'}}
          >
            {metrics.status}
          </div>
          <small>Atualizado: {metrics.timestamp}</small>
        </div>
      </main>
    </div>
  );
}

export default App;