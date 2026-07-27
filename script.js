// 1. 初始化地圖，設定中心點為宜蘭縣員山鄉（緯度：24.7431, 經度：121.7194），縮放層級設為 13
const map = L.map('map').setView([24.7431, 121.7194], 13);

// 2. 載入 OpenStreetMap 免費地圖圖資
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap 貢獻者 | 員山DOC年度特色發展'
}).addTo(map);

// 3. 地景文史資料庫 (陣列物件結構，未來可隨時新增點位)
const locationData = [
    {
        id: "spot-1",
        title: "員山機堡",
        category: "歷史建築",
        lat: 24.7460,
        lng: 121.7258,
        imageUrl: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?w=600", // 預設測試圖
        elderMemory: "阿公記得小時候常在機堡附近抓蚱蜢，當時只知道這是不能靠近的軍事禁地，現在變成大家散步的公園了。",
        historyText: "員山機堡為二戰時期日軍太平洋戰爭的神風特攻隊竹篙飛機掩體，是宜蘭極具代表性的戰爭遺構之一。",
        youtubeShortsUrl: "" // 預留影音欄位，目前留空
    },
    {
        id: "spot-2",
        title: "結頭份歌仔戲發源地",
        category: "文化發源地",
        lat: 24.7675,
        lng: 121.7161,
        imageUrl: "https://images.unsplash.com/photo-1514533450685-4493e01d1fdc?w=600",
        elderMemory: "陳阿嬤說小時候廟口只要有歌仔戲開演，全庄頭的人都會搬板凳搶第一排，非常熱鬧。",
        historyText: "結頭份被公認為臺灣本土傳統戲曲「歌仔戲」的發源地，社區內至今仍保留結頭份大樹公與歌仔戲傳承文化。",
        youtubeShortsUrl: "" // 預留影音欄位，目前留空
    }
];

// 4. 將資料點位繪製於地圖上
locationData.forEach(spot => {
    // 建立地標圖示
    const marker = L.marker([spot.lat, spot.lng]).addTo(map);
    
    // 地標點擊事件：更新右側/下方面板內容
    marker.on('click', () => {
        showSpotDetails(spot);
    });
});

// 5. 渲染景點詳細資訊至側邊面板
function showSpotDetails(spot) {
    const panelContent = document.getElementById('panel-content');
    
    // 檢查是否有影片資料（預留給未來擴充）
    let videoHTML = "";
    if (spot.youtubeShortsUrl) {
        videoHTML = `
            <div class="video-container">
                <h4>長者短影音紀錄</h4>
                <iframe width="100%" height="315" src="${spot.youtubeShortsUrl}" frameborder="0" allowfullscreen></iframe>
            </div>
        `;
    }

    panelContent.innerHTML = `
        <h2 class="spot-title">${spot.title}</h2>
        <span class="spot-tag">${spot.category}</span>
        <img src="${spot.imageUrl}" alt="${spot.title}" class="spot-image">
        
        <div class="section-box">
            <h4>老寶貝私房記憶</h4>
            <p>${spot.elderMemory}</p>
        </div>

        <div class="section-box" style="border-left-color: #2196f3;">
            <h4>地景文史簡介</h4>
            <p>${spot.historyText}</p>
        </div>

        ${videoHTML}
    `;
}

// 6. 關閉按鈕事件處理
document.getElementById('close-btn').addEventListener('click', () => {
    document.getElementById('panel-content').innerHTML = `
        <div class="placeholder-text">
            <h3>歡迎探索員山地景</h3>
            <p>請點擊地圖上的紅點標籤，查看詳細文史資訊與長者的私房記憶。</p>
        </div>
    `;
});
