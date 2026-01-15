document.addEventListener('DOMContentLoaded', () => {
    if (typeof REPORT_DATA !== 'undefined') {
        renderDashboard(REPORT_DATA);
    } else {
        console.error('REPORT_DATA를 찾을 수 없습니다.');
        document.querySelector('header').innerHTML += `<p style="color: #fb7185; margin-top: 1rem;">보고서 데이터를 찾을 수 없습니다. data.js 파일이 정상적으로 로드되었는지 확인해 주세요.</p>`;
    }
});

function renderDashboard(data) {
    // 헤더 업데이트
    document.querySelector('header p').textContent = data.date.replace(/-/g, '. ');
    document.querySelector('header p:last-child').textContent = data.overview;

    // 보유 종목 렌더링
    const holdingsList = document.querySelector('#holdings-list');
    holdingsList.innerHTML = '';
    data.holdings.forEach(stock => {
        const isUp = stock.return.startsWith('+');
        const stockItem = `
            <div class="stock-item">
                <div class="stock-info">
                    <div class="name">${stock.name}</div>
                    <div class="price">평단: ${stock.avgPrice} / 현재: ${stock.currentPrice}</div>
                </div>
                <div class="stock-status">
                    <div class="return ${isUp ? 'up' : 'down'}">${stock.return}</div>
                    <span class="badge ${stock.advice.includes('HOLD') ? 'hold' : 'buy'}">${stock.advice}</span>
                </div>
                <div class="reason-text">
                    ${stock.reason}
                </div>
                ${stock.image ? `
                <div class="chart-container">
                    <img src="../${stock.image}" alt="${stock.name} 차트" class="stock-chart" onclick="window.open(this.src)">
                    <div class="chart-label">실시간 차트 분석 (Toss)</div>
                </div>` : ''}
            </div>
        `;
        holdingsList.innerHTML += stockItem;
    });

    // 관심 종목 렌더링
    const watchlistList = document.querySelector('#watchlist-list');
    watchlistList.innerHTML = '';
    data.watchlist.forEach(stock => {
        const stockItem = `
            <div class="stock-item">
                <div class="stock-info">
                    <div class="name">${stock.name}</div>
                    <div class="price">현재가: ${stock.currentPrice} / 전망: ${stock.outlook}</div>
                </div>
                <div class="stock-status">
                    <span class="badge buy">${stock.advice}</span>
                </div>
                <div class="reason-text">
                    ${stock.reason}
                </div>
                ${stock.image ? `
                <div class="chart-container">
                    <img src="../${stock.image}" alt="${stock.name} 차트" class="stock-chart" onclick="window.open(this.src)">
                    <div class="chart-label">실시간 차트 분석 (Toss)</div>
                </div>` : ''}
            </div>
        `;
        watchlistList.innerHTML += stockItem;
    });

    // 종합 조언 렌더링
    const adviceText = document.querySelector('.advice-text');
    adviceText.innerHTML = `
        <p style="margin-bottom: 1rem;"><strong>📌 매수 추천:</strong> ${data.strategy.buy}</p>
        <p style="margin-bottom: 1rem;"><strong>⚠️ 매도 고려:</strong> ${data.strategy.sellConsider}</p>
        <div style="margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid rgba(255,255,255,0.1);">
            ${data.strategy.summary.replace(/현대차|로봇|AI 반도체|마이크로소프트|앤비디아/g, '<strong>$&</strong>')}
        </div>
    `;
}
