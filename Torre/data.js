/**
 * Control Tower Portfolio - Simulated Data
 * Massively expanded version with enriched performance data for all records.
 */

const performanceData = [
  // --- VIAGENS EM DESLOCAMENTO (9 TOTAL - FOR INDEX AND LIVE PAGES) ---
  { "NUM_ROMANEIO": 206001, "CARREGAMENTO": "ARAUCÁRIA/PR", "DESTINO": "CASTELO/ES", "CLIENTE": "CIA UNIÃO", "REMETENTE": "UNIDADE ARAUCÁRIA", "DESTINATARIO": "CIA UNIÃO", "DATA_INICIO": "2026-04-13T09:00:00", "PLACA_CONTROLE": "RHF7E95", "OPERACAO": "Transferência", "STATUS_VIAGEM": "Viagem em Deslocamento", "INDICADOR_ONTIME": "Viagem ONTIME", "ALERTA": "SEM ATRASO", "PESO_TOTAL": 15000, "tempo_carga_dias": 0.4, "tempo_viagem_dias": 1.5, "tempo_descarga_dias": 0.0 },
  { "NUM_ROMANEIO": 206002, "CARREGAMENTO": "JOINVILLE/SC", "DESTINO": "RIO DE JANEIRO/RJ", "CLIENTE": "CD RIO", "REMETENTE": "FILIAL SUL", "DESTINATARIO": "CD RIO", "DATA_INICIO": "2026-04-14T10:00:00", "PLACA_CONTROLE": "BDX0I52", "OPERACAO": "Transferência", "STATUS_VIAGEM": "Viagem em Deslocamento", "INDICADOR_ONTIME": "Viagem em Atraso", "ALERTA": "ATRASADO", "PESO_TOTAL": 8000, "tempo_carga_dias": 0.6, "tempo_viagem_dias": 2.1, "tempo_descarga_dias": 0.0 },
  { "NUM_ROMANEIO": 206003, "CARREGAMENTO": "CUIABÁ/MT", "DESTINO": "SÃO PAULO/SP", "CLIENTE": "MOINHO CENTRAL", "REMETENTE": "FAZENDA MT", "DESTINATARIO": "MOINHO CENTRAL", "DATA_INICIO": "2026-04-15T08:00:00", "PLACA_CONTROLE": "FTP2G29", "OPERACAO": "Venda Ordem", "STATUS_VIAGEM": "Viagem em Deslocamento", "INDICADOR_ONTIME": "Viagem ONTIME", "ALERTA": "SEM ATRASO", "PESO_TOTAL": 32000, "tempo_carga_dias": 0.3, "tempo_viagem_dias": 0.8, "tempo_descarga_dias": 0.0 },
  { "NUM_ROMANEIO": 206004, "CARREGAMENTO": "BETIM/MG", "DESTINO": "CURITIBA/PR", "CLIENTE": "DISTRIB. SUL", "REMETENTE": "FÁBRICA MG", "DESTINATARIO": "DISTRIB. SUL", "DATA_INICIO": "2026-04-15T10:00:00", "PLACA_CONTROLE": "FRE8A29", "OPERACAO": "Venda Direta", "STATUS_VIAGEM": "Viagem em Deslocamento", "INDICADOR_ONTIME": "Viagem ONTIME", "ALERTA": "SEM ATRASO", "PESO_TOTAL": 12000, "tempo_carga_dias": 0.5, "tempo_viagem_dias": 0.7, "tempo_descarga_dias": 0.0 },
  { "NUM_ROMANEIO": 206005, "CARREGAMENTO": "MANAUS/AM", "DESTINO": "CAMPINAS/SP", "CLIENTE": "HUB CAMPINAS", "REMETENTE": "HUB NORTE", "DESTINATARIO": "HUB CAMPINAS", "DATA_INICIO": "2026-04-10T07:00:00", "PLACA_CONTROLE": "JKL4B12", "OPERACAO": "Transferência", "STATUS_VIAGEM": "Viagem em Deslocamento", "INDICADOR_ONTIME": "Viagem em Atraso", "ALERTA": "ATRASADO", "PESO_TOTAL": 5400, "tempo_carga_dias": 0.8, "tempo_viagem_dias": 5.2, "tempo_descarga_dias": 0.0 },
  { "NUM_ROMANEIO": 206006, "CARREGAMENTO": "SANTOS/SP", "DESTINO": "GOIÂNIA/GO", "CLIENTE": "CD GOIÁS", "REMETENTE": "PORTO", "DESTINATARIO": "CD GOIÁS", "DATA_INICIO": "2026-04-14T11:00:00", "PLACA_CONTROLE": "MNP9C88", "OPERACAO": "Venda Ordem", "STATUS_VIAGEM": "Viagem em Deslocamento", "INDICADOR_ONTIME": "Viagem ONTIME", "ALERTA": "SEM ATRASO", "PESO_TOTAL": 28000, "tempo_carga_dias": 0.4, "tempo_viagem_dias": 1.2, "tempo_descarga_dias": 0.0 },
  { "NUM_ROMANEIO": 206007, "CARREGAMENTO": "GRAVATAÍ/RS", "DESTINO": "BRASÍLIA/DF", "CLIENTE": "GOV-DISTRIB", "REMETENTE": "FILIAL RS", "DESTINATARIO": "GOV-DISTRIB", "DATA_INICIO": "2026-04-15T02:00:00", "PLACA_CONTROLE": "XZY1D55", "OPERACAO": "Venda Direta", "STATUS_VIAGEM": "Viagem em Deslocamento", "INDICADOR_ONTIME": "Viagem ONTIME", "ALERTA": "SEM ATRASO", "PESO_TOTAL": 10000, "tempo_carga_dias": 0.3, "tempo_viagem_dias": 0.9, "tempo_descarga_dias": 0.0 },
  { "NUM_ROMANEIO": 206008, "CARREGAMENTO": "RECIFE/PE", "DESTINO": "SALVADOR/BA", "CLIENTE": "MERCADO BAHIA", "REMETENTE": "FILIAL PE", "DESTINATARIO": "MERCADO BAHIA", "DATA_INICIO": "2026-04-15T09:00:00", "PLACA_CONTROLE": "ABC2E44", "OPERACAO": "Transferência", "STATUS_VIAGEM": "Viagem em Deslocamento", "INDICADOR_ONTIME": "Viagem ONTIME", "ALERTA": "SEM ATRASO", "PESO_TOTAL": 9000, "tempo_carga_dias": 0.5, "tempo_viagem_dias": 0.6, "tempo_descarga_dias": 0.0 },
  { "NUM_ROMANEIO": 206009, "CARREGAMENTO": "BELÉM/PA", "DESTINO": "SÃO LUÍS/MA", "CLIENTE": "FILIAL MA", "REMETENTE": "FILIAL PA", "DESTINATARIO": "FILIAL MA", "DATA_INICIO": "2026-04-14T18:00:00", "PLACA_CONTROLE": "GHJ7K33", "OPERACAO": "Venda Direta", "STATUS_VIAGEM": "Viagem em Deslocamento", "INDICADOR_ONTIME": "Viagem ONTIME", "ALERTA": "SEM ATRASO", "PESO_TOTAL": 12000, "tempo_carga_dias": 0.4, "tempo_viagem_dias": 1.1, "tempo_descarga_dias": 0.0 },

  // --- VIAGENS EM DESCARGA (3 TOTAL) ---
  { "NUM_ROMANEIO": 206010, "CARREGAMENTO": "CURITIBA/PR", "DESTINO": "SÃO PAULO/SP", "CLIENTE": "CENTRAL SP", "REMETENTE": "FILIAL PR", "DESTINATARIO": "CENTRAL SP", "DATA_INICIO": "2026-04-13T08:00:00", "DATA_INICIO_DESCARGA": "placeholder", "PLACA_CONTROLE": "RHI4A43", "OPERACAO": "Venda Ordem", "STATUS_VIAGEM": "Viagem em Descarga", "INDICADOR_ONTIME": "Viagem ONTIME", "tempo_carga_dias": 0.5, "tempo_viagem_dias": 1.8, "tempo_descarga_dias": 1.3 },
  { "NUM_ROMANEIO": 206011, "CARREGAMENTO": "BLUMENAU/SC", "DESTINO": "LONDRINA/PR", "CLIENTE": "CD LONDRINA", "REMETENTE": "FÁBRICA SC", "DESTINATARIO": "CD LONDRINA", "DATA_INICIO": "2026-04-15T00:00:00", "DATA_INICIO_DESCARGA": "placeholder", "PLACA_CONTROLE": "QWE1R22", "OPERACAO": "Venda Direta", "STATUS_VIAGEM": "Viagem em Descarga", "INDICADOR_ONTIME": "Viagem ONTIME", "tempo_carga_dias": 0.4, "tempo_viagem_dias": 0.7, "tempo_descarga_dias": 0.2 },
  { "NUM_ROMANEIO": 206012, "CARREGAMENTO": "UBERLÂNDIA/MG", "DESTINO": "RIBEIRÃO PRETO/SP", "CLIENTE": "CLIENTE RP", "REMETENTE": "HUB MG", "DESTINATARIO": "CLIENTE RP", "DATA_INICIO": "2026-04-14T22:00:00", "DATA_INICIO_DESCARGA": "placeholder", "PLACA_CONTROLE": "PLM3N44", "OPERACAO": "Venda Direta", "STATUS_VIAGEM": "Viagem em Descarga", "INDICADOR_ONTIME": "Viagem ONTIME", "tempo_carga_dias": 0.6, "tempo_viagem_dias": 0.6, "tempo_descarga_dias": 0.6 }
];

// --- AUXILIARY DATA GENERATOR ---
const historicClients = ["CIA UNIÃO", "CD RIO", "MOINHO CENTRAL", "DISTRIB. SUL", "HUB CAMPINAS", "CD GOIÁS", "GOV-DISTRIB", "MERCADO BAHIA", "FILIAL MA", "CENTRAL SP"];
const historicDests = ["SÃO PAULO/SP", "RIO DE JANEIRO/RJ", "CURITIBA/PR", "BELO HORIZONTE/MG", "RECIFE/PE", "BRASÍLIA/DF", "GOIÂNIA/GO", "SALVADOR/BA", "FOZ DO IGUAÇU/PR", "PORTO ALEGRE/RS"];
const historicOps = ["Venda Direta", "Transferência", "Venda Ordem", "Exportação"];

function populatePeriod(month, year, count, ontimeRatio) {
    for (let i = 0; i < count; i++) {
        const day = Math.floor(Math.random() * 28) + 1;
        const isOntime = Math.random() < ontimeRatio;
        const c = historicClients[Math.floor(Math.random() * historicClients.length)];
        const d = historicDests[Math.floor(Math.random() * historicDests.length)];
        const op = historicOps[Math.floor(Math.random() * historicOps.length)];
        const weight = 5000 + Math.random() * 25000;
        
        // Status distribution: Concluded (80%), Planejada (20%)
        const status = i < (count * 0.8) ? "Viagem Concluída" : "Planejada";
        
        performanceData.push({
            "NUM_ROMANEIO": 300000 + (year * month) + i,
            "CARREGAMENTO": "ARAUCÁRIA/PR", 
            "DESTINO": d, 
            "CLIENTE": c, 
            "REMETENTE": "UNIDADE PR",
            "DESTINATARIO": c,
            "DATA_INICIO": `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}T08:00:00`,
            "DATA_TERMINO": status === "Viagem Concluída" ? `${year}-${month.toString().padStart(2, '0')}-${(day + 2).toString().padStart(2, '0')}T18:00:00` : null,
            "STATUS_VIAGEM": status,
            "INDICADOR_ONTIME": isOntime ? "Viagem ONTIME" : "Viagem em Atraso",
            "OPERACAO": status === "Planejada" ? "Venda Direta" : op, // Planejadas usually standard ops
            "PESO_TOTAL": weight,
            "tempo_carga_dias": parseFloat((0.2 + Math.random() * 0.5).toFixed(2)),
            "tempo_viagem_dias": status === "Planejada" ? 0.0 : parseFloat((1.0 + Math.random() * 2.5).toFixed(2)),
            "tempo_descarga_dias": status === "Planejada" ? 0.0 : parseFloat((0.1 + Math.random() * 0.8).toFixed(2))
        });
    }
}

populatePeriod(4, 2026, 150, 0.82); // April 2026 (Now)
populatePeriod(3, 2026, 80, 0.78);
populatePeriod(2, 2026, 70, 0.85);

const positionsData = {
  "RHF7E95": { "latitude": -23.55, "longitude": -46.63, "cidade": "Sertãozinho", "ignicao": 1, "velocidade": 82 },
  "BDX0I52": { "latitude": -22.90, "longitude": -43.17, "cidade": "Rio de Janeiro", "ignicao": 1, "velocidade": 65 },
  "FTP2G29": { "latitude": -15.79, "longitude": -47.88, "cidade": "Brasília", "ignicao": 1, "velocidade": 80 },
  "FRE8A29": { "latitude": -23.22, "longitude": -45.90, "cidade": "São José dos Campos", "ignicao": 1, "velocidade": 88 },
  "JKL4B12": { "latitude": -3.11, "longitude": -60.02, "cidade": "Manaus Outside", "ignicao": 1, "velocidade": 45 },
  "MNP9C88": { "latitude": -23.96, "longitude": -46.33, "cidade": "Santos Port", "ignicao": 1, "velocidade": 30 },
  "XZY1D55": { "latitude": -29.91, "longitude": -51.01, "cidade": "Gravataí Area", "ignicao": 1, "velocidade": 75 },
  "ABC2E44": { "latitude": -8.04, "longitude": -34.87, "cidade": "Recife Coastal", "ignicao": 1, "velocidade": 60 },
  "GHJ7K33": { "latitude": -1.45, "longitude": -48.49, "cidade": "Belém Area", "ignicao": 1, "velocidade": 40 },
  "RHI4A43": { "latitude": -23.55, "longitude": -46.63, "cidade": "São Paulo", "ignicao": 0, "velocidade": 0 },
  "QWE1R22": { "latitude": -23.33, "longitude": -51.16, "cidade": "Londrina CD", "ignicao": 0, "velocidade": 0 },
  "PLM3N44": { "latitude": -21.17, "longitude": -47.81, "cidade": "Ribeirão Preto", "ignicao": 0, "velocidade": 0 }
};

(function() {
    const now = new Date();
    for (let plate in positionsData) { positionsData[plate].data_posicao = now.toISOString(); }
    performanceData.forEach(d => {
        if (d.STATUS_VIAGEM === "Viagem em Descarga") {
            const startTime = new Date(now);
            if (d.NUM_ROMANEIO === 206010) startTime.setHours(startTime.getHours() - 32);
            else if (d.NUM_ROMANEIO === 206011) startTime.setHours(startTime.getHours() - 4);
            else startTime.setHours(startTime.getHours() - 15);
            d.DATA_INICIO_DESCARGA = startTime.toISOString();
        }
    });
    window.performData = performanceData;
    window.posData = positionsData;
    console.log("SIMULATION: Database initialized with " + performanceData.length + " total records.");
})();
