// Configurações Globais (Parâmetros)
let settings = {
    diesel: 6.10,
    consumo: 2.5,
    manutencaoKm: 0.80,
    salario: 150,
    margemLucro: 0.20, // 20%
    impostos: 0.15     // 15%
};

// Elementos do DOM - Main Forms
const openParamsBtn = document.getElementById('openParams');
const closeParamsBtn = document.getElementById('closeParams');
const paramsModal = document.getElementById('paramsModal');
const paramsForm = document.getElementById('paramsForm');
const freightForm = document.getElementById('freightForm');

// Elementos de Display da Sidebar (Espelhamento)
const infoDiesel = document.getElementById('infoDiesel');
const infoConsumo = document.getElementById('infoConsumo');
const infoMargem = document.getElementById('infoMargem');

// Elementos de Entrada do Modal
const inputDiesel = document.getElementById('paramDiesel');
const inputConsumo = document.getElementById('paramConsumo');
const inputMargem = document.getElementById('paramMargem');
const inputMaint = document.getElementById('paramMaint');
const inputSalary = document.getElementById('paramSalary');
const inputTaxes = document.getElementById('paramTaxes');

// Elementos de Display de Resultado
const displayTotalFreight = document.getElementById('totalFreight');
const displayFuelCost = document.getElementById('fuelCostDisplay');
const displayMaintCost = document.getElementById('maintCostDisplay');
const displayTaxesCost = document.getElementById('taxesCostDisplay');
const displayRealProfit = document.getElementById('realProfitDisplay');

/**
 * Inicialização
 */
function init() {
    refreshUIDisplays();
    
    // Popular Modal com valores iniciais
    inputDiesel.value = settings.diesel;
    inputConsumo.value = settings.consumo;
    inputMargem.value = settings.margemLucro * 100;
    inputMaint.value = settings.manutencaoKm;
    inputSalary.value = settings.salario;
    inputTaxes.value = settings.impostos * 100;

    setupEventListeners();
}

/**
 * Atualiza os indicadores visuais da sidebar
 */
function refreshUIDisplays() {
    infoDiesel.innerText = settings.diesel.toLocaleString('pt-BR', { minimumFractionDigits: 2 });
    infoConsumo.innerText = settings.consumo.toLocaleString('pt-BR', { minimumFractionDigits: 1 });
    infoMargem.innerText = (settings.margemLucro * 100).toFixed(0);
}

/**
 * Listeners
 */
function setupEventListeners() {
    // Modal toggle
    openParamsBtn.addEventListener('click', () => paramsModal.classList.add('active'));
    closeParamsBtn.addEventListener('click', () => paramsModal.classList.remove('active'));
    
    window.addEventListener('click', (e) => {
        if (e.target === paramsModal) paramsModal.classList.remove('active');
    });

    // Salvar Parâmetros (Modal)
    paramsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        settings.diesel = parseFloat(inputDiesel.value);
        settings.consumo = parseFloat(inputConsumo.value);
        settings.margemLucro = parseFloat(inputMargem.value) / 100;
        settings.manutencaoKm = parseFloat(inputMaint.value);
        settings.salario = parseFloat(inputSalary.value);
        settings.impostos = parseFloat(inputTaxes.value) / 100;
        
        refreshUIDisplays();
        paramsModal.classList.remove('active');
        
        if (document.getElementById('distance').value) calculate();
    });

    // Calcular Frete (Form Principal)
    freightForm.addEventListener('submit', (e) => {
        e.preventDefault();
        calculate();
    });
}

/**
 * Lógica de Cálculo (Markup)
 */
function calculate() {
    const km = parseFloat(document.getElementById('distance').value);
    const extraCosts = parseFloat(document.getElementById('extraCosts').value) || 0;

    if (isNaN(km)) return;

    // 1. Custos Operacionais
    const fuelCost = (km / settings.consumo) * settings.diesel;
    const maintCost = km * settings.manutencaoKm;
    const operationalCosts = fuelCost + maintCost + settings.salario + extraCosts;

    // 2. Markup (Preço = Custos / (1 - (Margem + Impostos)))
    const divisor = 1 - (settings.margemLucro + settings.impostos);
    const totalPrice = divisor > 0 ? (operationalCosts / divisor) : (operationalCosts * 2); // Fallback de markup

    // 3. Breakdown
    const taxesAmount = totalPrice * settings.impostos;
    const profitAmount = totalPrice * settings.margemLucro;

    // 4. Update UI
    updateResultUI({
        total: totalPrice,
        fuel: fuelCost,
        maint: maintCost,
        taxes: taxesAmount,
        profit: profitAmount
    });
}

/**
 * Atualização dos resultados em tela
 */
function updateResultUI(data) {
    const formatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

    displayTotalFreight.innerText = formatter.format(data.total);
    displayFuelCost.innerText = formatter.format(data.fuel);
    displayMaintCost.innerText = formatter.format(data.maint);
    displayTaxesCost.innerText = formatter.format(data.taxes);
    displayRealProfit.innerText = formatter.format(data.profit);

    const resultCard = document.querySelector('.result-card');
    resultCard.classList.remove('calculate-anim');
    void resultCard.offsetWidth;
    resultCard.classList.add('calculate-anim');
}

init();
