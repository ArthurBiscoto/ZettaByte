/**
 * UI Shared Logic for all pages
 */

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('main-content');
    const header = document.getElementById('top-header');
    
    if (!sidebar) return;
    sidebar.classList.toggle('collapsed');
    
    const isCollapsed = sidebar.classList.contains('collapsed');
    const margin = isCollapsed ? '4.5rem' : '15rem';
    
    if (mainContent) mainContent.style.marginLeft = margin;
    if (header) header.style.marginLeft = margin;
}

function toggleFilters() {
    const container = document.getElementById('filter-container');
    const chevron = document.getElementById('filter-chevron');
    if (!container) return;

    if (container.classList.contains('filter-open')) {
        container.classList.replace('filter-open', 'filter-closed');
        if (chevron) chevron.style.transform = 'rotate(-90deg)';
    } else {
        container.classList.replace('filter-closed', 'filter-open');
        if (chevron) chevron.style.transform = 'rotate(0deg)';
    }
}

// Populate filters (Month/Year) if they exist
document.addEventListener('DOMContentLoaded', () => {
    const now = new Date();
    const currentMonth = now.getMonth() + 1; // 1-12
    const currentYear = now.getFullYear();

    const selMes = document.querySelector('select[name="mes"]');
    if (selMes) {
        selMes.innerHTML = '';
        const optAll = document.createElement('option');
        optAll.value = 'all';
        optAll.textContent = 'Todos os Meses';
        selMes.appendChild(optAll);

        const months = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
        months.forEach((m, i) => {
            const opt = document.createElement('option');
            opt.value = i + 1;
            opt.textContent = m;
            // Default to current month only if "Todos" is not preferred by context
            if (i + 1 === currentMonth) opt.selected = true;
            selMes.appendChild(opt);
        });
    }

    const selAno = document.querySelector('select[name="ano"]');
    if (selAno) {
        selAno.innerHTML = '';
        const optAll = document.createElement('option');
        optAll.value = 'all';
        optAll.textContent = 'Todos os Anos';
        selAno.appendChild(optAll);

        [2024, 2025, 2026].forEach(a => {
            const opt = document.createElement('option');
            opt.value = a;
            opt.textContent = a;
            if (a === currentYear) opt.selected = true;
            selAno.appendChild(opt);
        });
    }

    // Trigger update if the page has an update function
    if (typeof updatePageData === 'function') {
        updatePageData();
    }
});
