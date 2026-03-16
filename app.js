'use strict';

/* ═══════════════════════════════════════════════
   MOCK DATA  (demo mode — no API key needed)
   Mirrors exact Alpha Vantage response shapes.
═══════════════════════════════════════════════ */
const MOCK = {
  AAPL: {
    overview: {
      Symbol: 'AAPL', Name: 'Apple Inc.', Exchange: 'NASDAQ', Currency: 'USD',
      Sector: 'Technology', Industry: 'Consumer Electronics',
      MarketCapitalization: '2940000000000', PERatio: '29.4', ForwardPE: '26.1',
      EPS: '6.43', '52WeekHigh': '199.62', '52WeekLow': '164.08',
      DividendYield: '0.0051', Beta: '1.24', AnalystTargetPrice: '210.50',
      PriceToBookRatio: '45.2', ProfitMargin: '0.254',
    },
    quote: { '05. price': '189.30', '09. change': '2.34', '10. change percent': '1.25%' },
    incomeStatement: {
      quarterlyReports: [
        { fiscalDateEnding: '2024-09-30', totalRevenue: '94930000000', netIncome: '14736000000', grossProfit: '43887000000', operatingIncome: '29594000000', ebitda: '31392000000' },
        { fiscalDateEnding: '2024-06-30', totalRevenue: '85777000000', netIncome: '21448000000', grossProfit: '39672000000', operatingIncome: '25355000000', ebitda: '27008000000' },
        { fiscalDateEnding: '2024-03-31', totalRevenue: '90753000000', netIncome: '23636000000', grossProfit: '42270000000', operatingIncome: '27898000000', ebitda: '29746000000' },
        { fiscalDateEnding: '2023-12-31', totalRevenue: '119575000000', netIncome: '33916000000', grossProfit: '54855000000', operatingIncome: '40367000000', ebitda: '42625000000' },
      ]
    },
    earnings: {
      quarterlyEarnings: [
        { fiscalDateEnding: '2024-09-30', reportedEPS: '1.64', estimatedEPS: '1.60', surprise: '0.04', surprisePercentage: '2.5' },
        { fiscalDateEnding: '2024-06-30', reportedEPS: '1.40', estimatedEPS: '1.35', surprise: '0.05', surprisePercentage: '3.7' },
        { fiscalDateEnding: '2024-03-31', reportedEPS: '1.53', estimatedEPS: '1.50', surprise: '0.03', surprisePercentage: '2.0' },
        { fiscalDateEnding: '2023-12-31', reportedEPS: '2.18', estimatedEPS: '2.11', surprise: '0.07', surprisePercentage: '3.3' },
      ]
    }
  },
  MSFT: {
    overview: {
      Symbol: 'MSFT', Name: 'Microsoft Corporation', Exchange: 'NASDAQ', Currency: 'USD',
      Sector: 'Technology', Industry: 'Software—Infrastructure',
      MarketCapitalization: '3100000000000', PERatio: '36.2', ForwardPE: '30.8',
      EPS: '11.45', '52WeekHigh': '468.35', '52WeekLow': '362.90',
      DividendYield: '0.0072', Beta: '0.90', AnalystTargetPrice: '500.00',
      PriceToBookRatio: '13.4', ProfitMargin: '0.357',
    },
    quote: { '05. price': '415.32', '09. change': '-1.20', '10. change percent': '-0.29%' },
    incomeStatement: {
      quarterlyReports: [
        { fiscalDateEnding: '2024-09-30', totalRevenue: '65585000000', netIncome: '24667000000', grossProfit: '45169000000', operatingIncome: '30552000000', ebitda: '34478000000' },
        { fiscalDateEnding: '2024-06-30', totalRevenue: '64727000000', netIncome: '22036000000', grossProfit: '43723000000', operatingIncome: '27925000000', ebitda: '32023000000' },
        { fiscalDateEnding: '2024-03-31', totalRevenue: '61858000000', netIncome: '21939000000', grossProfit: '42440000000', operatingIncome: '27575000000', ebitda: '31461000000' },
        { fiscalDateEnding: '2023-12-31', totalRevenue: '62020000000', netIncome: '21870000000', grossProfit: '43182000000', operatingIncome: '27032000000', ebitda: '31141000000' },
      ]
    },
    earnings: {
      quarterlyEarnings: [
        { fiscalDateEnding: '2024-09-30', reportedEPS: '3.30', estimatedEPS: '3.11', surprise: '0.19', surprisePercentage: '6.1' },
        { fiscalDateEnding: '2024-06-30', reportedEPS: '2.95', estimatedEPS: '2.94', surprise: '0.01', surprisePercentage: '0.3' },
        { fiscalDateEnding: '2024-03-31', reportedEPS: '2.94', estimatedEPS: '2.83', surprise: '0.11', surprisePercentage: '3.9' },
        { fiscalDateEnding: '2023-12-31', reportedEPS: '2.93', estimatedEPS: '2.78', surprise: '0.15', surprisePercentage: '5.4' },
      ]
    }
  },
  GOOGL: {
    overview: {
      Symbol: 'GOOGL', Name: 'Alphabet Inc.', Exchange: 'NASDAQ', Currency: 'USD',
      Sector: 'Technology', Industry: 'Internet Content & Information',
      MarketCapitalization: '2100000000000', PERatio: '23.8', ForwardPE: '20.4',
      EPS: '7.52', '52WeekHigh': '193.31', '52WeekLow': '130.67',
      DividendYield: '0.0021', Beta: '1.06', AnalystTargetPrice: '208.00',
      PriceToBookRatio: '7.2', ProfitMargin: '0.271',
    },
    quote: { '05. price': '178.65', '09. change': '0.85', '10. change percent': '0.48%' },
    incomeStatement: {
      quarterlyReports: [
        { fiscalDateEnding: '2024-09-30', totalRevenue: '88268000000', netIncome: '19689000000', grossProfit: '46530000000', operatingIncome: '285210000000', ebitda: '31600000000' },
        { fiscalDateEnding: '2024-06-30', totalRevenue: '84742000000', netIncome: '23619000000', grossProfit: '46350000000', operatingIncome: '27426000000', ebitda: '30300000000' },
        { fiscalDateEnding: '2024-03-31', totalRevenue: '80539000000', netIncome: '23662000000', grossProfit: '44263000000', operatingIncome: '25472000000', ebitda: '28000000000' },
        { fiscalDateEnding: '2023-12-31', totalRevenue: '86310000000', netIncome: '20402000000', grossProfit: '45293000000', operatingIncome: '23697000000', ebitda: '27100000000' },
      ]
    },
    earnings: {
      quarterlyEarnings: [
        { fiscalDateEnding: '2024-09-30', reportedEPS: '2.12', estimatedEPS: '1.85', surprise: '0.27', surprisePercentage: '14.6' },
        { fiscalDateEnding: '2024-06-30', reportedEPS: '1.89', estimatedEPS: '1.84', surprise: '0.05', surprisePercentage: '2.7' },
        { fiscalDateEnding: '2024-03-31', reportedEPS: '1.89', estimatedEPS: '1.51', surprise: '0.38', surprisePercentage: '25.2' },
        { fiscalDateEnding: '2023-12-31', reportedEPS: '1.64', estimatedEPS: '1.60', surprise: '0.04', surprisePercentage: '2.5' },
      ]
    }
  }
};


/* ═══════════════════════════════════════════════
   ALPHA VANTAGE API MODULE
═══════════════════════════════════════════════ */
const API = {
  BASE: 'https://www.alphavantage.co/query',

  async _fetch(params) {
    const url = new URL(API.BASE);
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
    const res = await fetch(url.toString());
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.Information) throw new Error('API_LIMIT');
    if (data.Note) throw new Error('API_LIMIT');
    return data;
  },

  fetchOverview:         (sym, key) => API._fetch({ function: 'OVERVIEW',          symbol: sym, apikey: key }),
  fetchIncomeStatement:  (sym, key) => API._fetch({ function: 'INCOME_STATEMENT',  symbol: sym, apikey: key }),
  fetchEarnings:         (sym, key) => API._fetch({ function: 'EARNINGS',          symbol: sym, apikey: key }),
  fetchQuote:            (sym, key) => API._fetch({ function: 'GLOBAL_QUOTE',      symbol: sym, apikey: key }),
};


/* ═══════════════════════════════════════════════
   DATA TRANSFORM LAYER
═══════════════════════════════════════════════ */
function fmt(n) {
  if (n === null || n === undefined || n === 'None' || n === '-' || isNaN(Number(n))) return '—';
  const num = Number(n);
  if (Math.abs(num) >= 1e12) return '$' + (num / 1e12).toFixed(2) + 'T';
  if (Math.abs(num) >= 1e9)  return '$' + (num / 1e9).toFixed(2)  + 'B';
  if (Math.abs(num) >= 1e6)  return '$' + (num / 1e6).toFixed(2)  + 'M';
  return num.toLocaleString();
}

function fmtNum(n, decimals = 2) {
  if (!n || n === 'None') return '—';
  return Number(n).toFixed(decimals);
}

function fmtPct(n) {
  if (!n || n === 'None') return '—';
  return (Number(n) * 100).toFixed(2) + '%';
}

function toNum(n) {
  if (!n || n === 'None') return null;
  return Number(n);
}

function extractStats(overview, quoteData) {
  const q = quoteData?.['Global Quote'] || {};
  const price    = q['05. price']   || overview['200DayMovingAverage'];
  const changePct = q['10. change percent'] || '0%';

  return [
    { label: 'Market Cap',      value: fmt(overview.MarketCapitalization) },
    { label: 'P/E Ratio',       value: fmtNum(overview.PERatio) },
    { label: 'Forward P/E',     value: fmtNum(overview.ForwardPE) },
    { label: 'EPS (TTM)',       value: overview.EPS !== 'None' ? '$' + fmtNum(overview.EPS) : '—' },
    { label: '52-Week High',    value: overview['52WeekHigh'] !== 'None' ? '$' + fmtNum(overview['52WeekHigh']) : '—' },
    { label: '52-Week Low',     value: overview['52WeekLow']  !== 'None' ? '$' + fmtNum(overview['52WeekLow'])  : '—' },
    { label: 'Beta',            value: fmtNum(overview.Beta) },
    { label: 'Dividend Yield',  value: fmtPct(overview.DividendYield) },
    { label: 'Analyst Target',  value: overview.AnalystTargetPrice !== 'None' ? '$' + fmtNum(overview.AnalystTargetPrice) : '—' },
    { label: 'Profit Margin',   value: fmtPct(overview.ProfitMargin) },
    { label: 'Price/Book',      value: fmtNum(overview.PriceToBookRatio) },
  ];
}

function fmtQuarter(dateStr) {
  if (!dateStr) return '?';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
}

function extractRevenue(incomeStatement) {
  const reports = [...(incomeStatement.quarterlyReports || [])].slice(0, 4).reverse();
  return {
    labels:    reports.map(r => fmtQuarter(r.fiscalDateEnding)),
    revenue:   reports.map(r => toNum(r.totalRevenue)),
    netIncome: reports.map(r => toNum(r.netIncome)),
  };
}

function extractEPS(earnings) {
  const rows = [...(earnings.quarterlyEarnings || [])].slice(0, 4).reverse();
  return {
    labels:    rows.map(r => fmtQuarter(r.fiscalDateEnding)),
    reported:  rows.map(r => toNum(r.reportedEPS)),
    estimated: rows.map(r => toNum(r.estimatedEPS)),
    surprise:  rows.map(r => toNum(r.surprisePercentage)),
  };
}

function extractMargins(incomeStatement) {
  const reports = [...(incomeStatement.quarterlyReports || [])].slice(0, 4).reverse();
  return {
    labels:          reports.map(r => fmtQuarter(r.fiscalDateEnding)),
    grossProfit:     reports.map(r => toNum(r.grossProfit)),
    operatingIncome: reports.map(r => toNum(r.operatingIncome)),
    ebitda:          reports.map(r => toNum(r.ebitda)),
  };
}

function extractSurprise(earnings) {
  return [...(earnings.quarterlyEarnings || [])].slice(0, 4).map(r => ({
    quarter:    fmtQuarter(r.fiscalDateEnding),
    reported:   toNum(r.reportedEPS),
    estimated:  toNum(r.estimatedEPS),
    surprise:   toNum(r.surprisePercentage),
  }));
}


/* ═══════════════════════════════════════════════
   DOM RENDERERS
═══════════════════════════════════════════════ */
function renderHeader(overview, quoteData) {
  const q = quoteData?.['Global Quote'] || quoteData || {};
  const price  = q['05. price']            || null;
  const change = q['09. change']           || null;
  const changePct = (q['10. change percent'] || '').replace('%', '').trim();

  document.getElementById('company-name').textContent = overview.Name || overview.Symbol;
  document.getElementById('ticker-badge').textContent = overview.Symbol;
  document.getElementById('exchange-sector').textContent =
    [overview.Exchange, overview.Currency, overview.Sector, overview.Industry]
      .filter(Boolean).join(' · ');

  const priceEl  = document.getElementById('current-price');
  const changeEl = document.getElementById('price-change');

  if (price) {
    priceEl.textContent = '$' + Number(price).toFixed(2);
    const pct = Number(changePct);
    const sign = pct >= 0 ? '▲' : '▼';
    changeEl.textContent = `${sign} ${Math.abs(pct).toFixed(2)}%`;
    changeEl.className = 'price-change ' + (pct >= 0 ? 'up' : 'down');
  } else {
    priceEl.textContent = '—';
    changeEl.textContent = '';
  }

  // Remove skeleton classes
  ['company-name','ticker-badge','exchange-sector','current-price','price-change']
    .forEach(id => document.getElementById(id).classList.remove('skeleton-text'));
}

function renderStats(stats) {
  const grid = document.getElementById('stats-grid');
  grid.innerHTML = stats.map(s => `
    <div class="stat-card">
      <div class="stat-label">${s.label}</div>
      <div class="stat-value">${s.value}</div>
    </div>
  `).join('');
}

function renderSurprise(rows) {
  const el = document.getElementById('surprise-summary');
  el.innerHTML = rows.map(r => {
    const pct = r.surprise;
    let badge, pctClass;
    if (pct === null) {
      badge = '<span class="surprise-badge badge-met">N/A</span>';
      pctClass = '';
    } else if (pct > 0) {
      badge = '<span class="surprise-badge badge-beat">BEAT</span>';
      pctClass = 'up';
    } else if (pct < 0) {
      badge = '<span class="surprise-badge badge-miss">MISS</span>';
      pctClass = 'down';
    } else {
      badge = '<span class="surprise-badge badge-met">MET</span>';
      pctClass = '';
    }
    const pctStr = pct !== null ? (pct > 0 ? '+' : '') + pct.toFixed(1) + '%' : '—';
    return `
      <div class="surprise-row">
        <span class="surprise-quarter">${r.quarter}</span>
        <span class="surprise-eps">EPS ${r.reported !== null ? '$' + r.reported.toFixed(2) : '—'}</span>
        ${badge}
        <span class="surprise-pct ${pctClass}">${pctStr}</span>
      </div>
    `;
  }).join('');
}


/* ═══════════════════════════════════════════════
   CHART RENDERERS
═══════════════════════════════════════════════ */
const charts = {};

const CHART_DEFAULTS = {
  plugins: {
    legend: { labels: { color: '#94a3b8', font: { size: 11 } } },
    tooltip: { backgroundColor: '#1e293b', titleColor: '#e2e8f0', bodyColor: '#94a3b8', borderColor: '#334155', borderWidth: 1 }
  },
  scales: {
    x: { ticks: { color: '#94a3b8' }, grid: { color: '#1e293b' } },
    y: { ticks: { color: '#94a3b8' }, grid: { color: '#273449' } }
  }
};

function fmtAxisVal(val) {
  if (val >= 1e12) return '$' + (val / 1e12).toFixed(1) + 'T';
  if (val >= 1e9)  return '$' + (val / 1e9).toFixed(1)  + 'B';
  if (val >= 1e6)  return '$' + (val / 1e6).toFixed(1)  + 'M';
  return val;
}

function destroyChart(id) {
  if (charts[id]) { charts[id].destroy(); delete charts[id]; }
}

function renderRevenueChart(data) {
  destroyChart('revenue');
  const ctx = document.getElementById('revenue-chart').getContext('2d');
  charts.revenue = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.labels,
      datasets: [
        {
          label: 'Revenue',
          data: data.revenue,
          backgroundColor: 'rgba(59,130,246,0.75)',
          borderRadius: 4,
        },
        {
          label: 'Net Income',
          data: data.netIncome,
          backgroundColor: 'rgba(34,197,94,0.75)',
          borderRadius: 4,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      ...CHART_DEFAULTS,
      plugins: {
        ...CHART_DEFAULTS.plugins,
        tooltip: {
          ...CHART_DEFAULTS.plugins.tooltip,
          callbacks: { label: ctx => ` ${ctx.dataset.label}: ${fmtAxisVal(ctx.raw)}` }
        }
      },
      scales: {
        x: CHART_DEFAULTS.scales.x,
        y: {
          ...CHART_DEFAULTS.scales.y,
          ticks: { color: '#94a3b8', callback: fmtAxisVal }
        }
      }
    }
  });
}

function renderEPSChart(data) {
  destroyChart('eps');
  const ctx = document.getElementById('eps-chart').getContext('2d');

  const beatColors = data.reported.map((r, i) => {
    const e = data.estimated[i];
    if (r === null || e === null) return 'rgba(148,163,184,0.5)';
    return r >= e ? 'rgba(34,197,94,0.8)' : 'rgba(239,68,68,0.8)';
  });

  charts.eps = new Chart(ctx, {
    data: {
      labels: data.labels,
      datasets: [
        {
          type: 'bar',
          label: 'Estimated EPS',
          data: data.estimated,
          backgroundColor: 'rgba(148,163,184,0.3)',
          borderRadius: 4,
          yAxisID: 'y',
        },
        {
          type: 'bar',
          label: 'Reported EPS',
          data: data.reported,
          backgroundColor: beatColors,
          borderRadius: 4,
          yAxisID: 'y',
        },
        {
          type: 'line',
          label: 'Surprise %',
          data: data.surprise,
          borderColor: 'rgba(245,158,11,0.9)',
          backgroundColor: 'rgba(245,158,11,0.1)',
          pointBackgroundColor: 'rgba(245,158,11,1)',
          pointRadius: 5,
          tension: 0.3,
          yAxisID: 'y2',
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      ...CHART_DEFAULTS,
      plugins: {
        ...CHART_DEFAULTS.plugins,
        tooltip: {
          ...CHART_DEFAULTS.plugins.tooltip,
          callbacks: {
            label: ctx => {
              if (ctx.dataset.label === 'Surprise %') return ` Surprise: ${ctx.raw !== null ? ctx.raw.toFixed(1) + '%' : '—'}`;
              return ` ${ctx.dataset.label}: ${ctx.raw !== null ? '$' + ctx.raw.toFixed(2) : '—'}`;
            }
          }
        }
      },
      scales: {
        x: CHART_DEFAULTS.scales.x,
        y: {
          ...CHART_DEFAULTS.scales.y,
          ticks: { color: '#94a3b8', callback: v => '$' + v.toFixed(2) }
        },
        y2: {
          position: 'right',
          ticks: { color: '#f59e0b', callback: v => v + '%' },
          grid: { drawOnChartArea: false }
        }
      }
    }
  });
}

function renderMarginChart(data) {
  destroyChart('margin');
  const ctx = document.getElementById('margin-chart').getContext('2d');
  charts.margin = new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.labels,
      datasets: [
        {
          label: 'Gross Profit',
          data: data.grossProfit,
          borderColor: 'rgba(59,130,246,0.9)',
          backgroundColor: 'rgba(59,130,246,0.08)',
          pointRadius: 5,
          tension: 0.3,
          fill: true,
        },
        {
          label: 'Operating Income',
          data: data.operatingIncome,
          borderColor: 'rgba(34,197,94,0.9)',
          backgroundColor: 'transparent',
          pointRadius: 5,
          tension: 0.3,
        },
        {
          label: 'EBITDA',
          data: data.ebitda,
          borderColor: 'rgba(245,158,11,0.9)',
          backgroundColor: 'transparent',
          pointRadius: 5,
          tension: 0.3,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      ...CHART_DEFAULTS,
      plugins: {
        ...CHART_DEFAULTS.plugins,
        tooltip: {
          ...CHART_DEFAULTS.plugins.tooltip,
          callbacks: { label: ctx => ` ${ctx.dataset.label}: ${fmtAxisVal(ctx.raw)}` }
        }
      },
      scales: {
        x: CHART_DEFAULTS.scales.x,
        y: {
          ...CHART_DEFAULTS.scales.y,
          ticks: { color: '#94a3b8', callback: fmtAxisVal }
        }
      }
    }
  });
}


/* ═══════════════════════════════════════════════
   SESSION CACHE
═══════════════════════════════════════════════ */
const Cache = {
  set(symbol, data) {
    sessionStorage.setItem('sa_' + symbol, JSON.stringify({ data, ts: Date.now() }));
  },
  get(symbol) {
    try {
      const raw = sessionStorage.getItem('sa_' + symbol);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch { return null; }
  }
};


/* ═══════════════════════════════════════════════
   API KEY MANAGEMENT
═══════════════════════════════════════════════ */
const KeyStore = {
  get: ()    => localStorage.getItem('av_api_key'),
  set: (key) => localStorage.setItem('av_api_key', key),
  clear: ()  => localStorage.removeItem('av_api_key'),
};

function updateKeyUI() {
  const key = KeyStore.get();
  const status = document.getElementById('key-status');
  const clearBtn = document.getElementById('clear-key-btn');
  if (key) {
    status.textContent = '🔑 API key saved';
    clearBtn.classList.remove('hidden');
  } else {
    status.textContent = 'Demo mode — AAPL, MSFT, GOOGL use built-in data';
    clearBtn.classList.add('hidden');
  }
}


/* ═══════════════════════════════════════════════
   UI STATE HELPERS
═══════════════════════════════════════════════ */
function showEmpty()   {
  document.getElementById('empty-state').classList.remove('hidden');
  document.getElementById('error-state').classList.add('hidden');
  document.getElementById('results').classList.add('hidden');
}

function showError(title, msg) {
  document.getElementById('empty-state').classList.add('hidden');
  document.getElementById('error-state').classList.remove('hidden');
  document.getElementById('results').classList.add('hidden');
  document.getElementById('error-title').textContent   = title;
  document.getElementById('error-message').textContent = msg;
}

function showResults() {
  document.getElementById('empty-state').classList.add('hidden');
  document.getElementById('error-state').classList.add('hidden');
  document.getElementById('results').classList.remove('hidden');
}

function setLoading(on) {
  const btn   = document.getElementById('analyze-btn');
  const input = document.getElementById('ticker-input');
  btn.disabled   = on;
  input.disabled = on;
  btn.textContent = on ? 'Loading…' : 'Analyze';
}


/* ═══════════════════════════════════════════════
   MAIN CONTROLLER
═══════════════════════════════════════════════ */
async function analyze(rawSymbol) {
  const symbol = rawSymbol.toUpperCase().trim().replace(/[^A-Z.]/g, '');
  if (!symbol) return;

  document.getElementById('ticker-input').value = symbol;
  setLoading(true);

  // Check session cache
  const cached = Cache.get(symbol);
  if (cached) {
    renderAll(cached.data, true, cached.ts);
    setLoading(false);
    return;
  }

  // Demo mode for known mock tickers
  const apiKey = KeyStore.get();
  if (MOCK[symbol] && !apiKey) {
    const data = MOCK[symbol];
    Cache.set(symbol, data);
    renderAll(data, false, null);
    setLoading(false);
    return;
  }

  // Require API key for live data
  if (!apiKey) {
    showError(
      'API Key Required',
      `Live data requires a free Alpha Vantage API key. Enter it in the banner above, or try AAPL, MSFT, or GOOGL in demo mode.`
    );
    document.getElementById('api-banner').classList.remove('hidden');
    setLoading(false);
    return;
  }

  // Fetch from API
  try {
    const [overview, incomeStatement, earnings, quoteRaw] = await Promise.all([
      API.fetchOverview(symbol, apiKey),
      API.fetchIncomeStatement(symbol, apiKey),
      API.fetchEarnings(symbol, apiKey),
      API.fetchQuote(symbol, apiKey),
    ]);

    if (!overview.Symbol) {
      showError('Symbol Not Found', `"${symbol}" didn't return any data. Check the ticker and try again.`);
      setLoading(false);
      return;
    }

    // Normalize quote shape for mock-compat
    const quote = quoteRaw?.['Global Quote']
      ? quoteRaw['Global Quote']
      : quoteRaw;

    const data = { overview, incomeStatement, earnings, quote };
    Cache.set(symbol, data);
    renderAll(data, false, null);
  } catch (err) {
    if (err.message === 'API_LIMIT') {
      showError(
        'API Rate Limit Reached',
        'Alpha Vantage free tier allows 25 requests/day (~6 lookups). Try again tomorrow or check your key.'
      );
    } else {
      showError('Fetch Error', err.message || 'An unexpected error occurred.');
    }
  }

  setLoading(false);
}

function renderAll(data, fromCache, cacheTs) {
  showResults();

  const { overview, incomeStatement, earnings, quote } = data;

  // Normalize quote — mock stores flat, API wraps in 'Global Quote'
  const flatQuote = quote?.['Global Quote'] ? quote['Global Quote'] : quote;

  renderHeader(overview, { 'Global Quote': flatQuote });
  renderStats(extractStats(overview, { 'Global Quote': flatQuote }));
  renderRevenueChart(extractRevenue(incomeStatement));
  renderEPSChart(extractEPS(earnings));
  renderMarginChart(extractMargins(incomeStatement));
  renderSurprise(extractSurprise(earnings));

  // Cache badge
  const badge = document.getElementById('cache-badge');
  if (fromCache && cacheTs) {
    const mins = Math.round((Date.now() - cacheTs) / 60000);
    badge.textContent = `Cached · ${mins < 1 ? 'just now' : mins + 'm ago'}`;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }
}


/* ═══════════════════════════════════════════════
   EVENT LISTENERS
═══════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  updateKeyUI();

  // Show banner if no key
  if (!KeyStore.get()) {
    document.getElementById('api-banner').classList.remove('hidden');
  }

  // Analyze button
  document.getElementById('analyze-btn').addEventListener('click', () => {
    analyze(document.getElementById('ticker-input').value);
  });

  // Enter key
  document.getElementById('ticker-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') analyze(e.target.value);
  });

  // Demo chips
  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => analyze(chip.dataset.ticker));
  });

  // Save API key
  document.getElementById('save-key-btn').addEventListener('click', () => {
    const key = document.getElementById('api-key-input').value.trim();
    if (!key) return;
    KeyStore.set(key);
    document.getElementById('api-banner').classList.add('hidden');
    updateKeyUI();
  });

  // Dismiss banner (demo mode)
  document.getElementById('dismiss-banner-btn').addEventListener('click', () => {
    document.getElementById('api-banner').classList.add('hidden');
  });

  // Clear API key
  document.getElementById('clear-key-btn').addEventListener('click', () => {
    KeyStore.clear();
    updateKeyUI();
    document.getElementById('api-banner').classList.remove('hidden');
  });
});
