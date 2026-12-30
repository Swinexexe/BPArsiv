// --- 1. VERİ SETLERİ (Google Drive Arşivi & Final Programı) ---

const driveKlasorleri = [
    {
        ad: "(UZEM) Atatürk İlkeleri ve İnkılap Tarihi",
        dosyaSayisi: "34 Dosya",
        boyut: "37,97 MB",
        ikon: "🏛️",
        url: "https://drive.google.com/drive/folders/1yxT4Y-1UHCvUlV-HigCBHpLTs263hiji"
    },
    {
        ad: "(UZEM) İngilizce",
        dosyaSayisi: "29 Dosya",
        boyut: "2,44 GB",
        ikon: "🔤",
        url: "https://drive.google.com/drive/folders/1kPPiM6y2yj8WQblebybpLCU4l4Ekxipz"
    },
    {
        ad: "(UZEM) Türk Dili",
        dosyaSayisi: "26 Dosya",
        boyut: "978,57 MB",
        ikon: "📚",
        url: "https://drive.google.com/drive/folders/18UMzYRLBlQdat5MlAGcqHYPqB_0rUvzf"
    },
    {
        ad: "Algoritma ve Programlamaya Giriş",
        dosyaSayisi: "36 Dosya",
        boyut: "4,29 MB",
        ikon: "⚡",
        url: "https://drive.google.com/drive/folders/1KDeDt4HaxqLoH9mTFh6X7yKT2-jfBlV9"
    },
    {
        ad: "Ayrık Matematik",
        dosyaSayisi: "11 Dosya",
        boyut: "3,53 MB",
        ikon: "∑",
        url: "https://drive.google.com/drive/folders/1WrFnyqvfacslZ6TDbkcn0Tlg6LFpDqdc"
    },
    {
        ad: "Bilgisayar Bilimine Giriş",
        dosyaSayisi: "7 Dosya",
        boyut: "39,03 MB",
        ikon: "💻",
        url: "https://drive.google.com/drive/folders/1WHCSgYsrdff3pgwCTa6fkQ3_Bu4XCD7H"
    },
    {
        ad: "Görsel Tasarım",
        dosyaSayisi: "2 Dosya",
        boyut: "4,80 GB",
        ikon: "🎨",
        url: "https://drive.google.com/drive/folders/1zuQDN9kY4j32NM77VSyK0CEEs9oIP--P"
    },
    {
        ad: "Web Tasarımının Temelleri",
        dosyaSayisi: "34 Dosya",
        boyut: "4,26 MB",
        ikon: "🌐",
        url: "https://drive.google.com/drive/folders/13h9nIU_BpU1Zo_3WfZDZTpi_IlUDGs0U"
    }
];

const sinavTakvimi = [
    {
        ders: "(UZEM) Türk Dili",
        tarih: "4 Ocak 2027 Pazartesi 16:30",
        derslik: "Cevizlibağ Ana Bina 3.kat 311",
        driveUrl: "https://drive.google.com/drive/folders/1scYMtTZwSQwpsu1fWregVkqQDnm9Zq0a",
        konular: [
            { ad: "Türk Dili Tüm Üniteler", link: "https://drive.google.com/drive/folders/1scYMtTZwSQwpsu1fWregVkqQDnm9Zq0a" }
        ]
    },
    {
        ders: "(UZEM) Atatürk İlkeleri ve İnkılap Tarihi",
        tarih: "4 Ocak 2027 Pazartesi 17:15",
        derslik: "Cevizlibağ Ana Bina 3.kat 311",
        driveUrl: "https://drive.google.com/drive/folders/1scYMtTZwSQwpsu1fWregVkqQDnm9Zq0a",
        konular: [
            { ad: "Atatürk İlkeleri ve İnkılap Tarihi Tüm Üniteler", link: "https://drive.google.com/drive/folders/1scYMtTZwSQwpsu1fWregVkqQDnm9Zq0a" }
        ]
    },
    {
        ders: "(UZEM) İngilizce",
        tarih: "5 Ocak 2027 Salı 10:30",
        derslik: "Cevizlibağ Ana Bina 3.kat 311",
        driveUrl: "https://drive.google.com/drive/folders/1scYMtTZwSQwpsu1fWregVkqQDnm9Zq0a",
        konular: [
            { ad: "İngilizce UZEM Tüm Üniteler", link: "https://drive.google.com/drive/folders/1scYMtTZwSQwpsu1fWregVkqQDnm9Zq0a" }
        ]
    },
    {
        ders: "Web Tasarımının Temelleri",
        tarih: "6 Ocak 2027 Çarşamba 10:30",
        derslik: "Bayrampaşa - 504",
        driveUrl: "https://drive.google.com/drive/folders/13h9nIU_BpU1Zo_3WfZDZTpi_IlUDGs0U",
        konular: [
            { ad: "SEO (Arama Motoru Optimizasyonu)", link: "https://drive.google.com/file/d/1e9naMgzhd3YDTrd6hfTWztt13ftyvQT2/view?usp=drive_link" },
            { ad: "Tüm Konular", link: "https://drive.google.com/drive/folders/13h9nIU_BpU1Zo_3WfZDZTpi_IlUDGs0U" }
        ]
    },
    {
        ders: "Bilgisayar Bilimine Giriş",
        tarih: "7 Ocak 2027 Perşembe 11:30",
        derslik: "Bayrampaşa - 604",
        driveUrl: "https://drive.google.com/drive/folders/1WHCSgYsrdff3pgwCTa6fkQ3_Bu4XCD7H",
        konular: [
            { ad: "Donanım ( 2-3 soru )", link: "https://drive.google.com/file/d/1O7CXN5_IMY-lBkm2CxOwiheMJXbaCUPI/view?usp=drive_link" },
            { ad: "DNS, IP ne işe yarar? ( 1-2 soru )", link: "https://drive.google.com/drive/folders/1WHCSgYsrdff3pgwCTa6fkQ3_Bu4XCD7H" },
            { ad: "E-posta hesapları", link: "https://drive.google.com/drive/folders/1WHCSgYsrdff3pgwCTa6fkQ3_Bu4XCD7H" },
            { ad: "İşletim sistemleri", link: "https://drive.google.com/drive/folders/1WHCSgYsrdff3pgwCTa6fkQ3_Bu4XCD7H" },
            { ad: "Sanal makine, kali linux kodları", link: "https://drive.google.com/file/d/1I6vgRWz_1fCyEvaGuVYGtBD_PteQ2-fa/view?usp=drive_link" },
            { ad: "Word ( Genel bilgi )", link: "https://drive.google.com/file/d/1VnKALX6yNFCQqnKaOT497uScqjTAiJ08/view?usp=drive_link" },
            { ad: "Excel ( 8 soru (Excel dnası, konu parçacıkları) )", link: "https://drive.google.com/file/d/1HHqc4tnDoR1GNl60Il-Du821dW42U2hT/view?usp=drive_link" },
            { ad: "Visual Basic ( 2 soru )", link: "https://drive.google.com/drive/folders/1WHCSgYsrdff3pgwCTa6fkQ3_Bu4XCD7H" },
            { ad: "SQL Access ve Excel arasındaki farklar ve ne zaman gerekli oldukları", link: "https://drive.google.com/drive/folders/1WHCSgYsrdff3pgwCTa6fkQ3_Bu4XCD7H" },
            { ad: "Temel Programlama", link: "https://drive.google.com/drive/folders/1WHCSgYsrdff3pgwCTa6fkQ3_Bu4XCD7H" }
        ]
    },
    {
        ders: "Algoritma ve Programlamaya Giriş",
        tarih: "11 Ocak 2027 Pazartesi 11:30",
        derslik: "Bayrampaşa - 604",
        driveUrl: "https://drive.google.com/drive/folders/1KDeDt4HaxqLoH9mTFh6X7yKT2-jfBlV9",
        konular: [
            { ad: "Java Math Kütüphanesi", link: "https://drive.google.com/file/d/1L-X_OdOuv1MG7mHTgKDp3GAS8x2caREE/view?usp=drive_link" },
            { ad: "Dosyalama Sistemi", link: "https://drive.google.com/drive/folders/1KDeDt4HaxqLoH9mTFh6X7yKT2-jfBlV9" },
            { ad: "Tüm Konular", link: "https://drive.google.com/drive/folders/1KDeDt4HaxqLoH9mTFh6X7yKT2-jfBlV9" }
        ]
    },
    {
        ders: "Ayrık Matematik",
        tarih: "12 Ocak 2027 Salı 10:30",
        derslik: "Bayrampaşa - 706",
        driveUrl: "https://drive.google.com/drive/folders/1WrFnyqvfacslZ6TDbkcn0Tlg6LFpDqdc",
        konular: [
            { ad: "Tüm Konular", link: "https://drive.google.com/drive/folders/1WrFnyqvfacslZ6TDbkcn0Tlg6LFpDqdc" }
        ]
    },
    {
        ders: "Görsel Tasarım",
        tarih: "13 Ocak 2027 Çarşamba 13:30",
        derslik: "Bayrampaşa - Lab 1",
        driveUrl: "https://drive.google.com/drive/folders/1zuQDN9kY4j32NM77VSyK0CEEs9oIP--P",
        konular: [ ]
    }
];

const projeler = [
    {
        baslik: "Web Tasarımının Temelleri Dersi Proje Ödevi",
        tarih: "24 Aralık 2026 14:20 - 31 Aralık 2026 23:59",
        icerik: "• Proje Konusu: Öğrencinin tercihine bırakılmıştır<br>• Proje Sunumu: Sınıftaki tüm öğrenciler sunum yapacaktır<br> • Proje Teslimi: Projeler UZEM üzerinden teslim edilecektir<br> • Son Teslim Tarihi: 31 Aralık 2026, saat 23.59<br><br>Proje kapsamında hazırlanması gereken içerikler, teknik gereklilikler ve diğer hususlar ders yönergesinde belirtilmiştir (drivedan ulaşabilirsiniz). Projelerinizi hazırlarken yönergeyi dikkatlice incelemeniz ve belirtilen tüm gereklilikleri eksiksiz yerine getirmeniz gerekmektedir. Sunum sırasında hazırladığınız web sitesinin tasarımını, işlevlerini ve kullandığınız kodları açıklayabilecek şekilde hazırlıklı olmanız beklenmektedir. Tüm öğrencilerin projelerini tamamlamış ve sunuma hazır şekilde derse gelmeleri, ayrıca belirtilen süre içerisinde UZEM üzerinden teslim etmeleri gerekmektedir."
    },
    {
        baslik: "Görsel Tasarım Dersi Final Sınavı Projesi",
        tarih: "29 Aralık 2026 18:57 - 13 Ocak 2027 13:30",
        icerik: "• Gruplara göre ödev verilecektir.<br>• Bu ödevlerde her bir öğrenci 1 adet fotoğraf üretip bu fotoğraflarla birlikte basit bir web sitesi görseli tasarlayacaktır.<br>• Tasarlanan site görseli flash belleğe yüklenip 13 Ocak 2027 Çarşamba 13:30 tarihinde Ergüç hocaya teslim edilecektir. Grupta olup da teslim etmeye gelmeyen öğrencilere not girişi sağlanmayacaktır! <br><br> Gruplaşmayan kişiler rastgele belirlenecek olup değişiklik kabul edilmeyecektir.<br><br>Mevcut Gruplar <br><br> • Enes S**** <br> • Akasya D**** <br> • Ömer Faruk T****<br><br> • Mahmud Esad N*** T**** <br> • Yiğit Utku D**** <br> • Mehmet H**** <br> • Kasım Efe K**** <br><br> • Mustafa Semih F**** <br> • Mustafa D**** <br><br> • Ravza A**** <br> • Sultan Betül Ş**** <br> • Nur Sena Y**** <br><br> • Ender K**** <br> • Kerem Mert N**** <br> • Ali Yahya K**** <br> • Toprak K**** <br><br> • Elmurod K**** <br> • Hedyeh Sadeghi B**** <br><br> • Sude K**** <br> • Ceren M**** <br> • Selin Su T**** <br><br> • Emine V**** <br> • Sinem S**** <br> • Selin Lara A**** <br> • Esra A**** <br><br> • Yunus Emre O**** <br> • Yaren Ecrin A**** <br> • Azranur T**** <br><br> • Muhammed Eren S**** <br> • Alican K**** <br> • Beytullah D**** <br><br> • Semih Ç**** <br> • Yusuf Emir Ö**** <br><br> • Semih T**** <br> • Efe K**** <br><br><br>Grup Bilgisi Bulunmayanlar <br><br> • Yasin Caner C**** <br> • Öznur Y**** <br> • Meryem U***"
    }
];

const duyurular = [
    {
        baslik: "Kodlama Dersleri Quiz Sonuçları Dosyasının Tasarımı Güncellendi",
        tarih: "29 Aralık 2026 21:05",
        icerik: "Ders ortalaması eklendi"
    },
    {
        baslik: "Final Sınav Takvimi Yayınlandı",
        tarih: "26 Aralık 2026 10:29",
        icerik: "Final sınav programları Sınav Takvimi sekmesine eklendi. Sınavlar 4 Ocak Pazartesi günü başlayacaktır."
    },
    {
        baslik: "Drive Arşivi Toplam Boyut ve Düzenleme",
        tarih: "26 Aralık 2026",
        icerik: "Tüm ders klasörleri güncellenmiş olup toplam 181 dosya (8,31 GB) erişime açıktır."
    }
];



// --- 2. SEKME GEÇİŞLERİ ---
function switchTab(targetId) {
    document.querySelectorAll('.tab-section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

    document.getElementById(targetId).classList.add('active');
    const activeBtn = document.querySelector(`.nav-btn[data-target="${targetId}"]`);
    if (activeBtn) activeBtn.classList.add('active');
}

document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        switchTab(btn.getAttribute('data-target'));
    });
});

// --- 3. CANLI SAAT ---
function updateClock() {
    const now = new Date();
    document.getElementById('live-clock').textContent = now.toLocaleTimeString('tr-TR');
}
setInterval(updateClock, 1000);
updateClock();

// --- 4. DRIVE KLASÖRLERİNİ RENDER ET ---
const foldersGrid = document.getElementById('drive-folders-grid');
driveKlasorleri.forEach(k => {
    const card = document.createElement('div');
    card.className = 'folder-card';
    card.innerHTML = `
        <div>
            <div class="folder-top">
                <span class="folder-icon">${k.ikon}</span>
                <span class="folder-meta">${k.dosyaSayisi} • ${k.boyut}</span>
            </div>
            <h3 class="folder-title" style="margin-top: 12px;">${k.ad}</h3>
        </div>
        <a href="${k.url}" target="_blank" class="folder-link">DRIVE KLASÖRÜNÜ AÇ ↗</a>
    `;
    foldersGrid.appendChild(card);
});

// --- 5. SINAV TAKVİMİ VE MODAL ---
const examGrid = document.getElementById('exam-list-grid');
const modal = document.getElementById('exam-modal');
const closeModalBtn = document.getElementById('close-modal');

sinavTakvimi.forEach(sinav => {
    const card = document.createElement('div');
    card.className = 'exam-card';
    card.innerHTML = `
        <div class="exam-date">📅 ${sinav.tarih}</div>
        <h3 class="exam-title">${sinav.ders}</h3>
        <div class="exam-room">📍 ${sinav.derslik}</div>
        <div class="exam-hint">>_ Konuları ve Drive linklerini görmek için tıkla</div>
    `;
    card.addEventListener('click', () => openExamModal(sinav));
    examGrid.appendChild(card);
});

function openExamModal(sinav) {
    document.getElementById('modal-exam-title').textContent = sinav.ders;
    document.getElementById('modal-exam-date').textContent = `📅 ${sinav.tarih}`;
    document.getElementById('modal-exam-room').textContent = `📍 ${sinav.derslik}`;
    document.getElementById('modal-drive-btn').href = sinav.driveUrl;

    const list = document.getElementById('modal-topics-list');
    list.innerHTML = '';
    sinav.konular.forEach(konu => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>▪ ${konu.ad}</span>
            <a href="${konu.link}" target="_blank" class="topic-link">DRIVE ↗</a>
        `;
        list.appendChild(li);
    });

    modal.classList.add('open');
}

closeModalBtn.addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
});

// --- 6. PROJELERİ VE DUYURULARI RENDER ET ---
const proContainer = document.getElementById('projects-container');
projeler.forEach(d => {
    const el = document.createElement('div');
    el.className = 'projects-card';
    el.innerHTML = `
    <div class="pro-header">
    <h3 class="pro-title">${d.baslik}</h3>
    <span class="pro-date">${d.tarih}</span>
    </div>
    <p class="pro-body">${d.icerik}</p>
    `;
    proContainer.appendChild(el);
});

const annContainer = document.getElementById('announcements-container');
duyurular.forEach(d => {
    const el = document.createElement('div');
    el.className = 'announcement-card';
    el.innerHTML = `
        <div class="ann-header">
            <h3 class="ann-title">${d.baslik}</h3>
            <span class="ann-date">${d.tarih}</span>
        </div>
        <p class="ann-body">${d.icerik}</p>
    `;
    annContainer.appendChild(el);
});

// --- 7. ARKA PLAN DNA SARMALI & NOKTA ANİMASYONU (CANVAS) ---
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let angleOffset = 0;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

function drawHelix() {
    ctx.clearRect(0, 0, width, height);

    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) * 0.34;
    const points = 64;

    // İnce noktalı arka plan ızgarası
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    for (let x = 0; x < width; x += 60) {
        for (let y = 0; y < height; y += 60) {
            ctx.fillRect(x, y, 1.5, 1.5);
        }
    }

    // Dairesel Çift Sarmal (DNA Benzeri Siber Halka)
    for (let i = 0; i < points; i++) {
        const theta = (i / points) * Math.PI * 2 + angleOffset;
        const wave = Math.sin(i * 0.8 + angleOffset * 3) * 28;

        const r1 = radius + wave;
        const r2 = radius - wave;

        const x1 = centerX + Math.cos(theta) * r1;
        const y1 = centerY + Math.sin(theta) * r1;

        const x2 = centerX + Math.cos(theta) * r2;
        const y2 = centerY + Math.sin(theta) * r2;

        // İki sarmal arası ince bağlantı çizgisi
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Birinci halka noktası
        ctx.beginPath();
        ctx.arc(x1, y1, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.fill();

        // İkinci halka noktası
        ctx.beginPath();
        ctx.arc(x2, y2, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.65)';
        ctx.fill();
    }

    angleOffset += 0.0025;
    requestAnimationFrame(drawHelix);
}

drawHelix();
