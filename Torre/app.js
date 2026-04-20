/**
 * Control Tower Portfolio - Main App Logic
 */

// 1. Translations
const i18n = {
    pt: {
        viagens_atuais: "Viagens atuais",
        veiculos_descarga: "Veículos em Descarga",
        sem_atraso: "Sem Atraso",
        possivel_atraso: "Possível Atraso",
        atrasadas: "Atrasadas",
        viagens_cliente_ativas: "Viagens por cliente (Ativas)",
        torre_controle: "Torre de Controle",
        sla: "SLA de Entrega",
        tempos_medios: "Tempos Médios",
        carga: "Carga",
        descarga: "Descarga",
        volume_cliente: "Volume por Cliente",
        volume_operacao: "Volume por Operação",
        local: "Local",
        placa: "Placa",
        tempo: "Tempo",
        h08: "< 08h",
        h0824: "08-24h",
        h24: "> 24h"
    },
    en: {
        viagens_atuais: "Current Trips",
        veiculos_descarga: "Vehicles in Unloading",
        sem_atraso: "On Time",
        possivel_atraso: "Possible Delay",
        atrasadas: "Delayed",
        viagens_cliente_ativas: "Active Trips by Client",
        torre_controle: "Control Tower Dashboard",
        sla: "Delivery SLA",
        tempos_medios: "Average Times",
        carga: "Loading",
        descarga: "Unloading",
        volume_cliente: "Volume by Client",
        volume_operacao: "Volume by Operation",
        local: "Location",
        placa: "Plate",
        tempo: "Time",
        h08: "< 08h",
        h0824: "08-24h",
        h24: "> 24h"
    },
    es: {
        viagens_atuais: "Viajes actuales",
        veiculos_descarga: "Vehículos en Descarga",
        sem_atraso: "Sin Retraso",
        possivel_atraso: "Posible Retraso",
        atrasadas: "Atrasados",
        viagens_cliente_ativas: "Viajes por cliente (Activos)",
        torre_controle: "Torre de Control",
        sla: "SLA de Entrega",
        tempos_medios: "Tiempos Promedio",
        carga: "Carga",
        descarga: "Descarga",
        volume_cliente: "Volumen por Cliente",
        volume_operacao: "Volumen por Operación",
        local: "Lugar",
        placa: "Placa",
        tempo: "Tiempo",
        h08: "< 08h",
        h0824: "08-24h",
        h24: "> 24h"
    }
};

let currentLang = 'pt';
const months = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

// 2. Global State
let map;
let markers = [];
let charts = {};

// 3. Initialization
document.addEventListener('DOMContentLoaded', () => {
    initFilters();
    initMap();
    updateDashboard();

    // Listeners
    document.getElementById('select-lang').addEventListener('change', (e) => {
        currentLang = e.target.value;
        updateI18n();
    });

    document.getElementById('select-mes').addEventListener('change', updateDashboard);
    document.getElementById('select-ano').addEventListener('change', updateDashboard);
});

function initFilters() {
    const selMes = document.getElementById('select-mes');
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    months.forEach((m, i) => {
        const opt = document.createElement('option');
        opt.value = i + 1;
        opt.textContent = m;
        if (i === currentMonth) opt.selected = true;
        selMes.appendChild(opt);
    });

    const selAno = document.getElementById('select-ano');
    if (selAno) {
        selAno.value = currentYear;
    }
}

function updateI18n() {
    const t = i18n[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) el.textContent = t[key];
    });
}

function initMap() {
    map = L.map('map', { zoomControl: false }).setView([-15.7801, -47.9292], 4);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png').addTo(map);
    setTimeout(() => { map.invalidateSize(); }, 500);
}

// 4. Data Processing
function updateDashboard() {
    const mes = parseInt(document.getElementById('select-mes').value);
    const ano = parseInt(document.getElementById('select-ano').value);

    // Filter historical data for charts/SLA
    const filteredData = window.performData.filter(d => {
        const date = new Date(d.DATA_INICIO);
        return date.getMonth() + 1 === mes && date.getFullYear() === ano;
    });

    // Real-time categorization (simulated)
    const viagensAtivas = window.performData.filter(d => d.STATUS_VIAGEM === "Viagem em Deslocamento");
    const emDescarga = window.performData.filter(d => d.STATUS_VIAGEM === "Viagem em Descarga");

    updateCards(viagensAtivas, emDescarga);
    updateCharts(filteredData);
    updateMapMarkers(viagensAtivas, emDescarga);
    updateTable(emDescarga);
    updateSLA(filteredData);
    updateAvgTimes(filteredData);
}

function updateCards(ativas, descarga) {
    let sem = 0, possi = 0, atraso = 0;
    const clientCounts = {};

    ativas.forEach(v => {
        const alerta = v.ALERTA ? v.ALERTA.toLowerCase() : '';
        if (alerta.includes('atrasa')) atraso++;
        else if (alerta.includes('possi')) possi++;
        else sem++;

        const cli = v.DESTINATARIO || 'N/A';
        clientCounts[cli] = (clientCounts[cli] || 0) + 1;
    });

    document.getElementById('count-sem-atraso').textContent = sem;
    document.getElementById('count-possivel-atraso').textContent = possi;
    document.getElementById('count-atrasadas').textContent = atraso;

    // Render bar chart for clients
    const container = document.getElementById('bar-chart-container');
    container.innerHTML = '';
    const maxVal = Math.max(...Object.values(clientCounts), 1);

    Object.entries(clientCounts).forEach(([name, count]) => {
        const bar = document.createElement('div');
        bar.className = 'flex flex-col items-center flex-1 h-full justify-end min-w-[40px] group relative mx-0.5';
        
        // Smarter label: first two words or truncate
        const nameParts = name.split(' ');
        const shortName = nameParts.length > 1 ? nameParts[0] + ' ' + nameParts[1][0] + '.' : name;
        const displayName = shortName.length > 10 ? shortName.substring(0, 8) + '..' : shortName;

        bar.innerHTML = `
            <div class="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900/95 text-white text-[10px] px-2.5 py-1.5 rounded shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 z-30 whitespace-nowrap pointer-events-none transform translate-y-2 group-hover:translate-y-0 border border-white/10">
                <div class="font-extrabold text-orange-accent">${name}</div>
                <div class="text-[9px] opacity-70">Viagens Ativas: ${count}</div>
            </div>
            <span class="text-[7px] font-black text-slate-400 uppercase mb-1.5 text-center leading-[1.1] h-6 flex items-end justify-center px-0.5" title="${name}">${displayName}</span>
            <div class="relative w-full bg-slate-100 rounded-t-lg flex flex-col justify-end overflow-hidden group-hover:bg-slate-200 transition-colors shadow-inner" style="height: 65px;">
                <div class="bg-orange-dark w-full transition-all duration-1000 ease-out rounded-t-md shadow-[0_-2px_10px_rgba(124,45,18,0.3)] group-hover:bg-orange-accent group-hover:shadow-[0_-2px_15px_rgba(249,115,22,0.5)]" style="height: ${(count / maxVal * 100)}%;">
                    <div class="w-full h-full bg-gradient-to-r from-white/10 to-transparent"></div>
                </div>
            </div>
            <span class="text-[10px] font-black text-orange-dark mt-1.5 group-hover:scale-125 transition-transform group-hover:text-orange-accent">${count}</span>
        `;
        container.appendChild(bar);
    });

    // Descarga counts
    let c8 = 0, c24 = 0, cplus = 0;
    const now = new Date();
    
    descarga.forEach(d => {
        const inicio = new Date(d.DATA_INICIO_DESCARGA);
        const diffHours = (now - inicio) / (1000 * 60 * 60);
        if (diffHours <= 8) c8++;
        else if (diffHours <= 24) c24++;
        else cplus++;
    });

    document.getElementById('desc-08h').textContent = c8;
    document.getElementById('desc-24h').textContent = c24;
    document.getElementById('desc-plush').textContent = cplus;
}

function updateTable(descarga) {
    const tbody = document.getElementById('table-descarga');
    tbody.innerHTML = '';
    const now = new Date();

    descarga.forEach(d => {
        const inicio = new Date(d.DATA_INICIO_DESCARGA);
        const diffHours = Math.max(0, Math.floor((now - inicio) / (1000 * 60 * 60)));
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="py-2 text-[10px] font-bold text-slate-600 truncate max-w-[80px]">${d.DESTINATARIO}</td>
            <td class="py-2 text-[10px] font-mono text-center text-slate-500">${d.PLACA_CONTROLE}</td>
            <td class="py-2 text-right">
                <span class="text-[10px] font-black ${diffHours > 24 ? 'text-red-600' : ''}">${diffHours}h</span>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function updateSLA(data) {
    const total = data.length;
    if (total === 0) {
        document.getElementById('sla-value').textContent = "100%";
        document.getElementById('gauge-path').style.strokeDashoffset = 0;
        return;
    }
    const ontime = data.filter(d => d.INDICADOR_ONTIME === "Viagem ONTIME").length;
    const sla = Math.round((ontime / total) * 100);
    
    document.getElementById('sla-value').textContent = `${sla}%`;
    const offset = 126 - (sla / 100) * 126;
    document.getElementById('gauge-path').style.strokeDashoffset = offset;
}

function updateAvgTimes(data) {
    if (data.length === 0) {
        document.getElementById('avg-carga').textContent = '0h';
        document.getElementById('avg-descarga').textContent = '0h';
        return;
    }
    const sumCarga = data.reduce((acc, d) => acc + (d.tempo_carga_dias || 0), 0);
    const sumDescarga = data.reduce((acc, d) => acc + (d.tempo_descarga_dias || 0), 0);
    
    const avgC = Math.round((sumCarga / data.length) * 24);
    const avgD = Math.round((sumDescarga / data.length) * 24);

    document.getElementById('avg-carga').textContent = `${avgC}h`;
    document.getElementById('avg-descarga').textContent = `${avgD}h`;
}

// 5. Charts
function updateCharts(data) {
    // Volume por Cliente
    const volCounts = {};
    data.forEach(d => {
        const cli = d.DESTINATARIO || 'N/A';
        volCounts[cli] = (volCounts[cli] || 0) + 1;
    });

    if (charts.volCli) charts.volCli.destroy();
    const ctxCli = document.getElementById('chartVolumeCliente').getContext('2d');
    charts.volCli = new Chart(ctxCli, {
        type: 'doughnut',
        data: {
            labels: Object.keys(volCounts),
            datasets: [{
                data: Object.values(volCounts),
                backgroundColor: ['#7c2d12','#9a3412','#c2410c','#ea580c','#f97316','#fb923c','#fdba74'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: false, cutout: '70%',
            plugins: {
                legend: { position: 'right', labels: { boxWidth: 8, font: { size: 9, weight: 'bold' } } },
                datalabels: { display: false }
            }
        }
    });

    // Volume por Operação
    const opCounts = {};
    data.forEach(d => {
        const op = d.OPERACAO || 'Outros';
        opCounts[op] = (opCounts[op] || 0) + 1;
    });

    if (charts.volOp) charts.volOp.destroy();
    const ctxOp = document.getElementById('chartVolumeOperacao').getContext('2d');
    charts.volOp = new Chart(ctxOp, {
        type: 'bar',
        data: {
            labels: Object.keys(opCounts),
            datasets: [{
                label: 'Volume',
                data: Object.values(opCounts),
                backgroundColor: '#f97316',
                borderRadius: 4,
                maxBarThickness: 35
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true, grid: { display: false }, ticks: { display: false }, border: { display: false } },
                x: { grid: { display: false }, ticks: { font: { size: 8, weight: 'bold' } }, border: { display: false } }
            },
            plugins: {
                legend: { display: false },
                datalabels: {
                    display: true, anchor: 'end', align: 'top', offset: 4,
                    color: '#475569', font: { weight: 'black', size: 10 }
                }
            }
        },
        plugins: [ChartDataLabels]
    });
}

// 6. Map Markers
function updateMapMarkers(ativas, descarga) {
    markers.forEach(m => map.removeLayer(m));
    markers = [];
    const allCoords = [];

    const createMapIcon = (type, colorClass, iconName) => {
        return L.divIcon({
            html: `<div class="map-icon ${colorClass}"><i class="bi ${iconName}"></i></div>`,
            className: 'custom-div-icon', iconSize: [34, 34], iconAnchor: [17, 17], popupAnchor: [0, -22]
        });
    };

    const buildPopup = (tipo, d, pos) => {
        const statusColor = d.ALERTA === 'ATRASADO' ? '#ef4444' : (d.ALERTA === 'POSSÍVEL ATRASO' ? '#f59e0b' : '#10b981');
        return `
            <div class="sascar-popup">
                <div class="flex justify-between items-center mb-1">
                    <span class="text-lg font-black">${d.PLACA_CONTROLE}</span>
                    <span class="text-[9px] font-extrabold px-2 py-0.5 rounded-full" style="background:${statusColor}22; color:${statusColor}; border:1px solid ${statusColor}44;">${d.ALERTA || tipo}</span>
                </div>
                <div class="text-[11px] font-bold opacity-80 mb-2">${d.DESTINATARIO || '—'}</div>
                <div class="popup-divider"></div>
                <div class="popup-row"><i class="bi bi-geo-alt-fill popup-icon"></i><span>${pos.cidade || '—'}, ${pos.rua || ''}</span></div>
                <div class="popup-row"><i class="bi bi-speedometer2 popup-icon"></i><span>${pos.velocidade} km/h</span></div>
                <div class="popup-row opacity-60"><i class="bi bi-clock popup-icon"></i><span>${new Date(pos.data_posicao).toLocaleString('pt-BR')}</span></div>
            </div>
        `;
    };

    // Plot Ativas
    ativas.forEach(v => {
        const pos = window.posData[v.PLACA_CONTROLE];
        if (!pos) return;
        
        let color = 'icon-green';
        if (v.ALERTA === 'ATRASADO') color = 'icon-red-pulse';
        else if (v.ALERTA === 'POSSÍVEL ATRASO') color = 'icon-yellow';

        const marker = L.marker([pos.latitude, pos.longitude], {
            icon: createMapIcon('TRUCK', color, 'bi-truck')
        }).bindPopup(buildPopup('DESLOCAMENTO', v, pos), { maxWidth: 280, className: 'leaflet-popup-glass' });
        
        marker.addTo(map);
        markers.push(marker);
        allCoords.push([pos.latitude, pos.longitude]);
    });

    // Plot Descarga
    descarga.forEach(d => {
        const pos = window.posData[d.PLACA_CONTROLE];
        if (!pos) return;

        const marker = L.marker([pos.latitude, pos.longitude], {
            icon: createMapIcon('BOX', 'icon-orange', 'bi-box-seam')
        }).bindPopup(buildPopup('DESCARGA', d, pos), { maxWidth: 280, className: 'leaflet-popup-glass' });
        
        marker.addTo(map);
        markers.push(marker);
        allCoords.push([pos.latitude, pos.longitude]);
    });

    if (allCoords.length > 0) {
        map.fitBounds(allCoords, { padding: [50, 50] });
    }
}
