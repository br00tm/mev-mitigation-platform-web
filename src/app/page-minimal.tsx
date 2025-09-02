export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          MEV Mitigation Platform
        </h1>
        
        <p className="text-xl text-gray-600 mb-8">
          Plataforma para mitigação de MEV (Maximal Extractable Value) com ordenação justa de transações
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">🛡️ Proteção contra MEV</h3>
            <p className="text-gray-600">
              Elimina extração de valor máximo através de ordenação justa
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">⚡ Commit-Reveal</h3>
            <p className="text-gray-600">
              Esquema criptográfico que garante privacidade das transações
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">📊 Analytics</h3>
            <p className="text-gray-600">
              Monitoramento em tempo real de métricas MEV
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">🌐 Descentralizado</h3>
            <p className="text-gray-600">
              Arquitetura distribuída sem pontos centrais de falha
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            Conectar Wallet
          </button>
          
          <div className="text-sm text-gray-500">
            Status da API: <span className="text-green-600">Conectado</span>
          </div>
        </div>
      </div>
    </div>
  );
}
