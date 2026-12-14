/* ==========================================================================
   KruduTeh — Core Interactive Engine (Products, Smart Picker, Compare,
   Modal Inspector + Zoom + Hotspots, Autonomy Calculator, Wishlist & Cart)
   ========================================================================== */

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. SVG FALLBACK GENERATOR (Clean Black & Emerald Device Illustrations)
  // --------------------------------------------------------------------------
  window.getFallbackSvg = function (type) {
    const illustrations = {
      smartphone: `<rect x="145" y="38" width="110" height="204" rx="20" fill="#121815" stroke="#22C55E" stroke-width="4"/><rect x="155" y="54" width="90" height="172" rx="12" fill="#090D0B"/><rect x="182" y="45" width="36" height="6" rx="3" fill="#4ADE80"/><circle cx="176" cy="82" r="10" fill="#18221D" stroke="#4ADE80" stroke-width="2.5"/><circle cx="176" cy="108" r="10" fill="#18221D" stroke="#22C55E" stroke-width="2.5"/>`,
      audio: `<path d="M110 155 C110 92, 290 92, 290 155" fill="none" stroke="#22C55E" stroke-width="8" stroke-linecap="round"/><rect x="92" y="142" width="34" height="68" rx="16" fill="#121815" stroke="#4ADE80" stroke-width="3.5"/><rect x="274" y="142" width="34" height="68" rx="16" fill="#121815" stroke="#4ADE80" stroke-width="3.5"/><circle cx="200" cy="180" r="24" fill="none" stroke="#22C55E" stroke-width="2" stroke-dasharray="5 5"/>`,
      watch: `<rect x="172" y="34" width="56" height="44" rx="8" fill="#18221D" stroke="#22C55E" stroke-width="3"/><rect x="172" y="202" width="56" height="44" rx="8" fill="#18221D" stroke="#22C55E" stroke-width="3"/><rect x="142" y="72" width="116" height="136" rx="28" fill="#121815" stroke="#4ADE80" stroke-width="4"/><circle cx="200" cy="140" r="34" fill="none" stroke="#22C55E" stroke-width="3"/><polyline points="200,120 200,140 216,148" fill="none" stroke="#4ADE80" stroke-width="3" stroke-linecap="round"/>`,
      power: `<rect x="95" y="74" width="210" height="136" rx="18" fill="#121815" stroke="#22C55E" stroke-width="4"/><rect x="115" y="96" width="84" height="46" rx="8" fill="#090D0B" stroke="#4ADE80" stroke-width="2"/><polygon points="158,104 146,120 156,120 152,134 166,117 156,117" fill="#4ADE80"/><rect x="220" y="102" width="24" height="24" rx="4" fill="#18221D" stroke="#22C55E" stroke-width="2"/><rect x="256" y="102" width="24" height="24" rx="4" fill="#18221D" stroke="#22C55E" stroke-width="2"/><line x1="120" y1="175" x2="280" y2="175" stroke="#22C55E" stroke-width="6" stroke-linecap="round"/>`
    };
    const shape = illustrations[type] || illustrations.smartphone;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="280" viewBox="0 0 400 280">
      <rect width="400" height="280" fill="#090D0B"/>
      <circle cx="200" cy="140" r="115" fill="#22C55E" fill-opacity="0.06"/>
      ${shape}
      <text x="200" y="264" fill="#4ADE80" font-family="Inter, sans-serif" font-size="12" font-weight="700" text-anchor="middle">KruduTeh Verified Hardware</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  };

  // --------------------------------------------------------------------------
  // 2. CATALOG DATA (8 REAL MODELS WITH REAL PHOTOS, SPECS & HOTSPOTS)
  // --------------------------------------------------------------------------
  const PRODUCTS = [
    {
      id: 'iphone-15-128',
      name: 'Apple iPhone 15 128GB Black',
      category: 'smartphones',
      categoryLabel: 'Смартфони',
      price: 31999,
      popular: true,
      fallbackType: 'smartphone',
      goals: ['work', 'sport'],
      goalReason: 'Потужний чип A16 Bionic, камера 48 МП для контенту та універсальний порт USB-C для роботи й подорожей.',
      autonomyHours: 20,
      autonomyLabel: 'До 20 год відео',
      weight: '171 г',
      protection: 'IP68 (до 6 м)',
      warranty: '12 міс. KruduTeh',
      shortSpecs: [
        'Екран 6.1" Super Retina XDR OLED (2556×1179)',
        'Процесор Apple A16 Bionic, порт USB-C',
        'Основна камера 48 МП + 12 МП, захист IP68'
      ],
      fullSpecs: {
        'Дисплей': '6.1" Super Retina XDR OLED, 2556×1179, до 2000 ніт',
        'Процесор': 'Apple A16 Bionic (6 ядер CPU, 5 ядер GPU)',
        'Пам’ять': '128 ГБ NVMe',
        'Камери': '48 МП основна (OIS) + 12 МП ультраширока, фронтальна 12 МП',
        'Роз’єм та захист': 'USB-C, вологозахист IP68, Face ID, NFC',
        'Автономність': 'До 20 годин відтворення відео, швидка зарядка PD'
      },
      kit: ['Смартфон iPhone 15 128GB Black', 'Кабель USB-C — USB-C (плетений)', 'Скріпка SIM, документація, гарантійний талон KruduTeh'],
      checklist: ['100% ємність акумулятора (0 циклів)', 'Перевірка True Tone, Face ID та OLED-матриці', 'Офіційна активація та чистий IMEI'],
      images: [
        { label: 'Основний ракурс', url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=900&q=80' },
        { label: 'Блок камер 48 МП', url: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&w=900&q=80' },
        { label: 'Дисплей та корпус', url: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=900&q=80' }
      ],
      hotspots: [
        { x: 28, y: 28, title: 'Камера 48 МП з 2x оптичним зумом', desc: 'Деталізовані фото вдень і вночі + портрети нового покоління.' },
        { x: 56, y: 52, title: 'Dynamic Island + Super Retina XDR', desc: 'Яскравість до 2000 ніт на сонці та інтерактивні сповіщення.' },
        { x: 50, y: 84, title: 'Універсальний порт USB-C', desc: 'Заряджайте смартфон, MacBook та AirPods одним кабелем.' }
      ]
    },
    {
      id: 'galaxy-s24-256',
      name: 'Samsung Galaxy S24 8/256GB Onyx Black',
      category: 'smartphones',
      categoryLabel: 'Смартфони',
      price: 29499,
      popular: false,
      fallbackType: 'smartphone',
      goals: ['work'],
      goalReason: '256 ГБ пам’яті, плавний 120 Гц AMOLED-екран і функції Galaxy AI для швидкої роботи з документами й нотатками.',
      autonomyHours: 22,
      autonomyLabel: '4000 мА·год (до 22 год)',
      weight: '167 г',
      protection: 'IP68 (Armor Aluminum)',
      warranty: '12 міс. KruduTeh',
      shortSpecs: [
        'Екран 6.2" Dynamic AMOLED 2X 120 Гц',
        'Процесор Exynos 2400, пам’ять 8/256 ГБ',
        'Камера 50 МП + 12 МП + 10 МП (3x зум), IP68'
      ],
      fullSpecs: {
        'Дисплей': '6.2" Dynamic AMOLED 2X, FHD+, 1–120 Гц, 2600 ніт',
        'Процесор': 'Samsung Exynos 2400 (10 ядер, трасування променів)',
        'Пам’ять': '8 ГБ LPDDR5X / 256 ГБ UFS 4.0',
        'Камери': '50 МП (OIS) + 12 МП ультраширока + 10 МП телефото (3x оптичний зум)',
        'Акумулятор': '4000 мА·год, швидка зарядка 25 Вт + бездротова 15 Вт',
        'Захист та зв’язок': 'IP68, Wi-Fi 6E, Bluetooth 5.3, NFC, ультразвуковий сканер'
      },
      kit: ['Смартфон Galaxy S24 8/256GB', 'Кабель USB Type-C', 'Інструмент вилучення SIM, гарантійний талон KruduTeh'],
      checklist: ['Діагностика ШІМ та 120 Гц адаптивної частоти', 'Тест 3x телеоб’єктива та оптичної стабілізації', 'Перевірка герметичності корпусу та NFC'],
      images: [
        { label: 'Фронтальний вигляд', url: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=80' },
        { label: 'Модуль 3 камер', url: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80' },
        { label: 'Ергономіка корпусу', url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80' }
      ],
      hotspots: [
        { x: 30, y: 26, title: 'Потрійна камера з 3x оптичним зумом', desc: 'Окремий телеоб’єктив 10 МП для чітких кадрів на відстані.' },
        { x: 52, y: 48, title: 'Dynamic AMOLED 2X 120 Гц', desc: 'Надтонкі симетричні рамки та пікова яскравість 2600 ніт.' },
        { x: 48, y: 78, title: 'Акумулятор 4000 мА·год + Galaxy AI', desc: 'Енергоефективний техпроцес 4 нм для повного робочого дня.' }
      ]
    },
    {
      id: 'sony-wh1000xm5',
      name: 'Sony WH-1000XM5 Black',
      category: 'audio',
      categoryLabel: 'Аудіо',
      price: 13499,
      popular: true,
      fallbackType: 'audio',
      goals: ['work', 'audio'],
      goalReason: 'Еталонне шумозаглушення на 8 мікрофонах та 30 годин автономності — ідеально для концентрації в офісі, вдома чи в дорозі.',
      autonomyHours: 30,
      autonomyLabel: 'До 30 год (ANC увімк.)',
      weight: '250 г',
      protection: 'Жорсткий кейс у комплекті',
      warranty: '12 міс. KruduTeh',
      shortSpecs: [
        'Активне шумозаглушення (ANC) на базі 8 мікрофонів',
        'Bluetooth 5.2, підтримка кодека LDAC, Multipoint',
        'Автономність до 30 годин, 3 хв зарядки = 3 год'
      ],
      fullSpecs: {
        'Тип конструкції': 'Повнорозмірні закриті бездротові навушники',
        'Шумозаглушення': 'Dual Processor (QN1 + V1), 8 мікрофонів ANC',
        'Кодеки та зв’язок': 'Bluetooth 5.2, LDAC, AAC, SBC, Multipoint на 2 пристрої',
        'Автономність': 'До 30 годин з ANC (до 40 год без ANC)',
        'Швидка зарядка': 'USB-C PD: 3 хвилини зарядки = до 3 годин музики',
        'Вага': '250 г, м’які амбушюри зі спіненого поліуретану'
      },
      kit: ['Навушники Sony WH-1000XM5 Black', 'Складаний захисний футляр', 'Аудіокабель 3.5 мм + кабель USB-C'],
      checklist: ['Баланс лівого/правого драйвера 30 мм', 'Тест 8 мікрофонів ANC та режиму прозорості', 'Перевірка сенсорної панелі та Multipoint'],
      images: [
        { label: 'Загальний вигляд', url: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=900&q=80' },
        { label: 'Акустичні чаші', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80' },
        { label: 'Деталі оголів’я', url: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80' }
      ],
      hotspots: [
        { x: 34, y: 45, title: '8 мікрофонів + 2 процесори ANC', desc: 'Відсікають гул транспорту, офісу та вітер під час дзвінків.' },
        { x: 65, y: 54, title: 'Сенсорне керування на чаші', desc: 'Жести гучності, перемикання треків і режим швидкої уваги.' },
        { x: 50, y: 22, title: 'Ультралегке оголів’я 250 г', desc: 'Комфортна посадка навіть після 6–8 годин роботи.' }
      ]
    },
    {
      id: 'airpods-pro-2-usbc',
      name: 'Apple AirPods Pro 2 (USB-C)',
      category: 'audio',
      categoryLabel: 'Аудіо',
      price: 9799,
      popular: false,
      fallbackType: 'audio',
      goals: ['work', 'sport', 'audio'],
      goalReason: 'Компактні TWS-навушники до 10 000 ₴ із чипом Apple H2, адаптивним шумозаглушенням і захистом від пилу та поту IP54.',
      autonomyHours: 30,
      autonomyLabel: 'До 6 год (30 год з кейсом)',
      weight: '50.8 г (з кейсом)',
      protection: 'IP54 (навушники і кейс)',
      warranty: '12 міс. KruduTeh',
      shortSpecs: [
        'Чип Apple H2, адаптивне ANC та режим прозорості',
        'Персоналізоване просторове аудіо',
        'Захист IP54, кейс MagSafe (USB-C), до 30 год роботи'
      ],
      fullSpecs: {
        'Аудіопроцесор': 'Apple H2 (у навушниках) + U1 (у зарядному кейсі)',
        'Режими звуку': 'Активне шумозаглушення (2x), Адаптивний режим, Прозорість',
        'Захист': 'IP54 (захист від пилу, поту та бризок)',
        'Автономність': 'До 6 годин на одному заряді, до 30 годин із кейсом',
        'Зарядка кейса': 'USB-C, MagSafe, Apple Watch Charger, Qi',
        'Комплектація амбушюр': '4 розміри силіконових насадок (XS, S, M, L)'
      },
      kit: ['Навушники AirPods Pro 2', 'Зарядний футляр MagSafe (USB-C) з динаміком', 'Кабель USB-C, 4 пари амбушюр XS/S/M/L'],
      checklist: ['Перевірка серійного номера кейса та кожного навушника', 'Тест герметичності посадки та чипа H2', 'Діагностика динаміка пошуку кейса та MagSafe'],
      images: [
        { label: 'Навушники та кейс', url: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=900&q=80' },
        { label: 'Кейс USB-C', url: 'https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?auto=format&fit=crop&w=900&q=80' },
        { label: 'Посадка та сенсор', url: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=900&q=80' }
      ],
      hotspots: [
        { x: 42, y: 38, title: 'Чип Apple H2', desc: 'Удвічі ефективніше шумозаглушення та кришталеві високі частоти.' },
        { x: 64, y: 62, title: 'Сенсорне регулювання гучності', desc: 'Плавний свайп по ніжці навушника змінює гучність без смартфона.' },
        { x: 50, y: 82, title: 'Кейс MagSafe USB-C (IP54)', desc: 'Вбудований динамік для пошуку через «Локатор» і петля для шнурка.' }
      ]
    },
    {
      id: 'apple-watch-s9-45',
      name: 'Apple Watch Series 9 GPS 45mm Midnight',
      category: 'watches',
      categoryLabel: 'Смарт-годинники',
      price: 16299,
      popular: false,
      fallbackType: 'watch',
      goals: ['work', 'sport'],
      goalReason: 'Яскравий дисплей 2000 ніт, керування жестом Double Tap, моніторинг серця та безшовна інтеграція з iPhone.',
      autonomyHours: 36,
      autonomyLabel: 'До 18–36 год (режим економії)',
      weight: '38.7 г',
      protection: 'WR50 + IP6X',
      warranty: '12 міс. KruduTeh',
      shortSpecs: [
        'Always-On Retina LTPO OLED до 2000 ніт',
        'Чип S9 SiP, пульсоксиметр (SpO2), ЕКГ, GPS',
        'Водозахист WR50, автономність до 18–36 годин'
      ],
      fullSpecs: {
        'Дисплей': '45 мм Always-On Retina LTPO OLED, яскравість до 2000 ніт',
        'Процесор': 'Apple S9 SiP із 4-ядерним Neural Engine',
        'Датчики здоров’я': 'ЕКГ, рівень кисню в крові (SpO2), пульс, температура',
        'Навігація та спорт': 'GPS, GLONASS, Galileo, альтиметр, плавання WR50',
        'Автономність': 'До 18 год стандартно / до 36 год у режимі низького заряду',
        'Корпус': 'Авіаційний алюміній Midnight, захист від пилу IP6X'
      },
      kit: ['Apple Watch Series 9 45mm Midnight', 'Спортивний ремінець Midnight Sport Band', 'Магнітний кабель швидкої зарядки USB-C'],
      checklist: ['Тест датчиків пульсу, SpO2 та Digital Crown', 'Перевірка OLED-матриці та відсутності прив’язки Apple ID', 'Тест швидкої зарядки до 80% за 45 хв'],
      images: [
        { label: 'Циферблат 45 мм', url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=80' },
        { label: 'На руці', url: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=900&q=80' },
        { label: 'Корпус Midnight', url: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=900&q=80' }
      ],
      hotspots: [
        { x: 50, y: 42, title: 'Retina OLED 2000 ніт', desc: 'Ідеальна читабельність показників на яскравому сонці.' },
        { x: 74, y: 38, title: 'Digital Crown + S9 SiP', desc: 'Миттєвий відгук інтерфейсу та підтримка жесту Double Tap.' },
        { x: 50, y: 68, title: 'Оптичні датчики здоров’я', desc: 'Цілодобовий контроль пульсу, сну, SpO2 та тренувань.' }
      ]
    },
    {
      id: 'garmin-forerunner-265',
      name: 'Garmin Forerunner 265 Black',
      category: 'watches',
      categoryLabel: 'Смарт-годинники',
      price: 18990,
      popular: true,
      fallbackType: 'watch',
      goals: ['sport', 'power'],
      goalReason: 'До 13 днів автономності без розетки, дводіапазонний GPS SatIQ та професійна аналітика відновлення HRV для бігу й подорожей.',
      autonomyHours: 312,
      autonomyLabel: 'До 13 днів (312 год)',
      weight: '47 г',
      protection: '5 ATM (плавання)',
      warranty: '24 міс. офіційна',
      shortSpecs: [
        'Спортивний годинник 46 мм, сенсорний AMOLED-дисплей',
        'Дводіапазонний GPS, моніторинг сну, HRV та відновлення',
        'Водозахист 5 ATM, до 13 днів без підзарядки'
      ],
      fullSpecs: {
        'Дисплей': '1.3" сенсорний AMOLED (416×416), скло Corning Gorilla Glass 3',
        'Навігація': 'Multi-Band GNSS (GPS, GLONASS, Galileo) із технологією SatIQ',
        'Спортивна аналітика': 'Training Readiness, статус HRV, VO2 Max, пульс, SpO2',
        'Автономність': 'До 13 днів у режимі смарт-годинника, до 20 год із GPS',
        'Пам’ять і функції': '8 ГБ для офлайн-музики (Spotify), Garmin Pay (NFC)',
        'Водозахист': '5 ATM (підходить для басейну та відкритої води)'
      },
      kit: ['Смарт-годинник Garmin Forerunner 265 Black', 'Фірмовий кабель зарядки/даних USB-C', 'Інструкція та офіційний гарантійний талон на 24 міс.'],
      checklist: ['Калібрування барометричного альтиметра та GPS', 'Перевірка оптичного пульсометра Elevate Gen 4', 'Тест 5 фізичних кнопок та сенсорного AMOLED-екрана'],
      images: [
        { label: 'AMOLED дисплей', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80' },
        { label: 'Тренування та GPS', url: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=80' },
        { label: 'Спортивний корпус', url: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=900&q=80' }
      ],
      hotspots: [
        { x: 50, y: 46, title: 'Яскравий AMOLED + 5 кнопок', desc: 'Зручне керування як сенсором, так і кнопками під час бігу чи дощу.' },
        { x: 26, y: 34, title: 'Multi-Band GPS SatIQ', desc: 'Максимальна точність треку навіть у щільній міській забудові або в горах.' },
        { x: 50, y: 74, title: 'До 13 днів автономної роботи', desc: 'Забудьте про щоденну зарядку у відрядженнях і походах.' }
      ]
    },
    {
      id: 'anker-powercore-737',
      name: 'Anker PowerCore 737 (GaNPrime 24000 mAh, 140W)',
      category: 'power',
      categoryLabel: 'Живлення та зарядні станції',
      price: 5499,
      popular: false,
      fallbackType: 'power',
      goals: ['work', 'sport', 'power'],
      goalReason: 'Потужність 140 Вт (PD 3.1) заряджає навіть MacBook Pro, а смарт-OLED екран показує точні вати та час до розряду.',
      autonomyHours: 5.5,
      autonomyLabel: '86.4 Вт·год (~5.5 год роутера)',
      weight: '630 г',
      protection: 'ActiveShield 2.0 (темп. контроль)',
      warranty: '18 міс. KruduTeh',
      shortSpecs: [
        'Ємність 24 000 мА·год (86.4 Вт·год), потужність до 140 Вт',
        'Порти: 2× USB-C (PD 3.1) + 1× USB-A',
        'Розумний кольоровий OLED-дисплей потужності'
      ],
      fullSpecs: {
        'Ємність батареї': '24 000 мА·год / 86.4 Вт·год (дозволено в ручну поклажу літака)',
        'Максимальна потужність': '140 Вт двосторонній Power Delivery 3.1',
        'Інтерфейси': '2× USB-C (до 140 Вт), 1× USB-A (до 18 Вт)',
        'Дисплей': 'Інтелектуальний кольоровий OLED-екран (Вт, температура, час)',
        'Зарядка самого повербанка': 'Від 0% до 100% за ~52 хвилини (від 140 Вт адаптера)',
        'Безпека': 'Технологія GaNPrime + ActiveShield 2.0 (3 млн перевірок на добу)'
      },
      kit: ['Повербанк Anker 737 Power Bank (24K)', 'Кабель USB-C — USB-C 140W (0.6 м)', 'Захисний дорожній чохол, інструкція, гарантія 18 міс.'],
      checklist: ['Навантажувальний тест 140 Вт по лінії PD 3.1', 'Калібрування телеметрії смарт-дисплея', 'Перевірка температурних датчиків ActiveShield 2.0'],
      images: [
        { label: 'Корпус та OLED-екран', url: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=900&q=80' },
        { label: 'Порти 140W USB-C', url: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80' },
        { label: 'Робота з ноутбуком', url: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=900&q=80' }
      ],
      hotspots: [
        { x: 48, y: 34, title: 'Кольоровий OLED-дисплей', desc: 'Показує вхідну/вихідну потужність у ватах і точний час до розряду.' },
        { x: 50, y: 66, title: '140 Вт Power Delivery 3.1', desc: 'Повноцінно живить і швидко заряджає потужні ноутбуки та роутери.' },
        { x: 74, y: 50, title: '86.4 Вт·год (24 000 mAh)', desc: 'Оптимальний баланс ємності, компактності та ресурсу батареї.' }
      ]
    },
    {
      id: 'ecoflow-river-2-pro',
      name: 'EcoFlow RIVER 2 Pro (768 Вт·год, 800 Вт)',
      category: 'power',
      categoryLabel: 'Живлення та зарядні станції',
      price: 24999,
      popular: true,
      fallbackType: 'power',
      goals: ['work', 'power'],
      goalReason: 'Довговічний акумулятор LiFePO4 (3000+ циклів), чиста синусоїда 800 Вт та рекордна зарядка від розетки всього за 70 хвилин.',
      autonomyHours: 43,
      autonomyLabel: '768 Вт·год (~43 год роутера)',
      weight: '7.8 кг',
      protection: 'BMS + LiFePO4 (10 років ресурсу)',
      warranty: '24 міс. офіційна',
      shortSpecs: [
        'Акумулятор LiFePO4 768 Вт·год (3000+ циклів)',
        'Потужність 800 Вт (пікова X-Boost до 1600 Вт)',
        'Повна зарядка від мережі за 70 хв, Wi-Fi / Bluetooth'
      ],
      fullSpecs: {
        'Ємність та хімія': '768 Вт·год, LiFePO4 (LFP) — понад 3000 циклів до 80% ємності',
        'Вихідна потужність': '800 Вт чиста синусоїда (X-Boost до 1600 Вт)',
        'Виходи': '3× розетки 230В, 3× USB-A, 1× USB-C (100 Вт), автоприкурювач 12В',
        'Швидкість зарядки': 'Від 0% до 100% за 70 хвилин (X-Stream від мережі 220В)',
        'Режим ДБЖ (EPS)': 'Автоматичне перемикання менш ніж за 30 мс',
        'Вага та керування': '7.8 кг, мобільний додаток EcoFlow (Wi-Fi + Bluetooth)'
      },
      kit: ['Зарядна станція EcoFlow RIVER 2 Pro', 'Кабель зарядки від мережі AC 220В', 'Автомобільний зарядний кабель, кабель DC5521, гарантія 24 міс.'],
      checklist: ['Тест інвертора 800 Вт під навантаженням', 'Перевірка перемикання EPS (< 30 мс) для роутера та ПК', 'Діагностика балансування комірок LiFePO4'],
      images: [
        { label: 'Фронтальна панель', url: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=80' },
        { label: 'Порти та розетки 230В', url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80' },
        { label: 'Резервне живлення дому', url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80' }
      ],
      hotspots: [
        { x: 32, y: 44, title: '3 розетки 230В (чиста синусоїда)', desc: 'Безпечне живлення газових котлів, моніторів, ноутбуків та роутерів.' },
        { x: 54, y: 34, title: 'Інформативний дисплей + додаток', desc: 'Контроль потужності, рівня заряду та лімітів через Wi-Fi/Bluetooth.' },
        { x: 74, y: 62, title: 'LiFePO4 768 Вт·год • Зарядка 70 хв', desc: 'Ресурс понад 3000 циклів та швидке поповнення між графіками світла.' }
      ]
    }
  ];

  // --------------------------------------------------------------------------
  // 3. LOCALSTORAGE STATE (Cart, Wishlist, Compare, Promo)
  // --------------------------------------------------------------------------
  const STORAGE_KEYS = {
    CART: 'kruduteh_cart_v1',
    WISHLIST: 'kruduteh_wishlist_v1',
    COMPARE: 'kruduteh_compare_v1',
    PROMO: 'kruduteh_promo_v1'
  };

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  let state = {
    cart: readStorage(STORAGE_KEYS.CART, []), // [{ id, qty }]
    wishlist: readStorage(STORAGE_KEYS.WISHLIST, []), // [id]
    compare: readStorage(STORAGE_KEYS.COMPARE, []), // [id] max 3
    promoApplied: readStorage(STORAGE_KEYS.PROMO, false)
  };

  function formatPrice(num) {
    return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₴';
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      setTimeout(() => toast.remove(), 250);
    }, 2600);
  }

  function updateHeaderBadges() {
    const totalCartQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const cartEl = document.getElementById('cartCount');
    const wishEl = document.getElementById('wishlistCount');
    const compEl = document.getElementById('compareCount');
    const inlineCompEl = document.getElementById('inlineCompareCount');

    if (cartEl) cartEl.textContent = totalCartQty;
    if (wishEl) wishEl.textContent = state.wishlist.length;
    if (compEl) compEl.textContent = state.compare.length;
    if (inlineCompEl) inlineCompEl.textContent = state.compare.length;
  }

  // --------------------------------------------------------------------------
  // 4. CART, WISHLIST & COMPARE ACTIONS
  // --------------------------------------------------------------------------
  function addToCart(productId, qty = 1) {
    const product = getProductById(productId);
    if (!product) return;
    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ id: productId, qty });
    }
    writeStorage(STORAGE_KEYS.CART, state.cart);
    updateHeaderBadges();
    showToast(`✓ «${product.name}» додано до кошика`);
  }

  function updateCartQty(productId, delta) {
    const idx = state.cart.findIndex((item) => item.id === productId);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    writeStorage(STORAGE_KEYS.CART, state.cart);
    updateHeaderBadges();
    renderCartModal();
  }

  function toggleWishlist(productId) {
    const product = getProductById(productId);
    if (!product) return;
    const idx = state.wishlist.indexOf(productId);
    if (idx === -1) {
      state.wishlist.push(productId);
      showToast(`♥ Додано в «Обране»: ${product.name}`);
    } else {
      state.wishlist.splice(idx, 1);
      showToast(`Видалено з «Обраного»: ${product.name}`);
    }
    writeStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
    updateHeaderBadges();
    refreshProductCardsUI();
    if (document.getElementById('wishlistModal')?.classList.contains('open')) {
      renderWishlistModal();
    }
  }

  function toggleCompare(productId) {
    const product = getProductById(productId);
    if (!product) return;
    const idx = state.compare.indexOf(productId);
    if (idx !== -1) {
      state.compare.splice(idx, 1);
      showToast(`Прибрано з порівняння: ${product.name}`);
    } else {
      if (state.compare.length >= 3) {
        showToast('Максимум 3 товари для порівняння. Приберіть один або відкрийте таблицю.');
        openModal('compareModal');
        renderCompareModal();
        return;
      }
      state.compare.push(productId);
      showToast(`⚖ Додано до порівняння (${state.compare.length}/3): ${product.name}`);
    }
    writeStorage(STORAGE_KEYS.COMPARE, state.compare);
    updateHeaderBadges();
    refreshProductCardsUI();
  }

  function refreshProductCardsUI() {
    document.querySelectorAll('[data-wish-id]').forEach((btn) => {
      const id = btn.getAttribute('data-wish-id');
      btn.classList.toggle('active', state.wishlist.includes(id));
    });
    document.querySelectorAll('[data-compare-id]').forEach((btn) => {
      const id = btn.getAttribute('data-compare-id');
      const active = state.compare.includes(id);
      btn.classList.toggle('active', active);
      btn.textContent = active ? '✓ У порівнянні' : 'Порівняти';
    });
  }

  // --------------------------------------------------------------------------
  // 5. PRODUCT CARD RENDERER
  // --------------------------------------------------------------------------
  function createProductCardHTML(product) {
    const isWished = state.wishlist.includes(product.id);
    const isCompared = state.compare.includes(product.id);
    const specsHTML = product.shortSpecs.map((s) => `<li>${s}</li>`).join('');

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="card-media">
          <img
            src="${product.images[0].url}"
            alt="${product.name}"
            loading="lazy"
            onerror="this.onerror=null;this.src=window.getFallbackSvg('${product.fallbackType}');"
          />
          <div class="card-badges">
            <span class="verified-pill">✓ Перевірено KruduTeh</span>
            <button type="button" class="wish-icon-btn ${isWished ? 'active' : ''}" data-wish-id="${product.id}" title="Додати в Обране" aria-label="Додати в Обране">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="${isWished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
          </div>
          <button type="button" class="quick-inspect-overlay" data-inspect-id="${product.id}">
            🔍 Оглянути товар + Hotspots
          </button>
        </div>

        <div class="card-body">
          <div class="card-category">${product.categoryLabel}</div>
          <h3 class="card-title">${product.name}</h3>
          <ul class="card-specs">${specsHTML}</ul>

          <div class="card-footer">
            <div class="price-row">
              <span class="price-value">${formatPrice(product.price)}</span>
              <span class="stock-label">● В наявності</span>
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-primary btn-sm" data-buy-id="${product.id}">Купити</button>
              <button type="button" class="btn-compare-toggle ${isCompared ? 'active' : ''}" data-compare-id="${product.id}">
                ${isCompared ? '✓ У порівнянні' : 'Порівняти'}
              </button>
              <button type="button" class="btn btn-outline btn-sm" data-inspect-id="${product.id}" title="Детальний огляд">Огляд</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  // --------------------------------------------------------------------------
  // 6. MODAL INSPECTOR (ANGLES + MAGNIFIER ZOOM + GREEN HOTSPOTS + SPECS)
  // --------------------------------------------------------------------------
  function openProductInspector(productId) {
    const product = getProductById(productId);
    const body = document.getElementById('inspectorBody');
    if (!product || !body) return;

    const hotspotsHTML = product.hotspots
      .map(
        (h, i) => `
        <button
          type="button"
          class="hotspot-pin ${i === 0 ? 'active' : ''}"
          style="left:${h.x}%;top:${h.y}%;"
          data-hotspot-idx="${i}"
          title="${h.title}"
        >${i + 1}</button>`
      )
      .join('');

    const anglesHTML = product.images
      .map(
        (img, i) => `
        <button type="button" class="angle-btn ${i === 0 ? 'active' : ''}" data-angle-idx="${i}">
          <img src="${img.url}" alt="${img.label}" onerror="this.onerror=null;this.src=window.getFallbackSvg('${product.fallbackType}');" />
          <span>${img.label}</span>
        </button>`
      )
      .join('');

    const specsRows = Object.entries(product.fullSpecs)
      .map(([k, v]) => `<tr><td>${k}</td><td><strong>${v}</strong></td></tr>`)
      .join('');

    const kitList = product.kit.map((item) => `<li>${item}</li>`).join('');
    const checkList = product.checklist.map((item) => `<li>${item}</li>`).join('');

    body.innerHTML = `
      <div class="inspector-grid">
        <div>
          <div class="inspector-stage" id="inspectorStage">
            <img
              id="inspectorMainImg"
              src="${product.images[0].url}"
              alt="${product.name}"
              onerror="this.onerror=null;this.src=window.getFallbackSvg('${product.fallbackType}');"
            />
            ${hotspotsHTML}
            <span class="zoom-hint-badge">🔍 Наведіть курсор для збільшення (2×)</span>
          </div>

          <div class="hotspot-tooltip-box" id="hotspotDetailBox">
            <strong class="accent">Точка #1: ${product.hotspots[0].title}</strong> — ${product.hotspots[0].desc}
          </div>

          <div class="angle-thumbs" id="inspectorAngles">
            ${anglesHTML}
          </div>
        </div>

        <div>
          <span class="eyebrow">${product.categoryLabel} • Інтерактивний огляд</span>
          <h2 id="inspectorTitle" style="margin-bottom:8px;">${product.name}</h2>
          <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
            <span class="price-value" style="font-size:1.65rem;">${formatPrice(product.price)}</span>
            <span class="verified-pill">Гарантія: ${product.warranty}</span>
          </div>

          <table class="specs-table">${specsRows}</table>

          <div class="lab-checklist-box">
            <strong>✓ Чекліст «Перевірено KruduTeh»:</strong>
            <ul class="check-list" style="margin-top:6px;">${checkList}</ul>
          </div>

          <div class="lab-checklist-box">
            <strong>📦 Комплектація постачання:</strong>
            <ul class="card-specs" style="margin:6px 0 0;">${kitList}</ul>
          </div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" data-buy-id="${product.id}">Додати в кошик</button>
            <button type="button" class="btn btn-outline" data-compare-id="${product.id}">
              ${state.compare.includes(product.id) ? '✓ У порівнянні' : 'Порівняти'}
            </button>
            <button type="button" class="btn btn-ghost" data-wish-id="${product.id}">
              ${state.wishlist.includes(product.id) ? '♥ В обраному' : '♡ В обране'}
            </button>
          </div>
        </div>
      </div>
    `;

    // Interactive Magnifier Zoom on mousemove
    const stage = document.getElementById('inspectorStage');
    const mainImg = document.getElementById('inspectorMainImg');
    if (stage && mainImg) {
      stage.addEventListener('mousemove', (e) => {
        if (e.target.classList.contains('hotspot-pin')) {
          stage.classList.remove('zoomed');
          return;
        }
        const rect = stage.getBoundingClientRect();
        const xPct = ((e.clientX - rect.left) / rect.width) * 100;
        const yPct = ((e.clientY - rect.top) / rect.height) * 100;
        mainImg.style.transformOrigin = `${xPct}% ${yPct}%`;
        stage.classList.add('zoomed');
      });
      stage.addEventListener('mouseleave', () => {
        stage.classList.remove('zoomed');
        mainImg.style.transformOrigin = 'center center';
      });
    }

    // Angle switchers
    body.querySelectorAll('[data-angle-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-angle-idx'));
        mainImg.src = product.images[idx].url;
        body.querySelectorAll('[data-angle-idx]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Hotspot clickers
    const tooltipBox = document.getElementById('hotspotDetailBox');
    body.querySelectorAll('[data-hotspot-idx]').forEach((pin) => {
      pin.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = Number(pin.getAttribute('data-hotspot-idx'));
        const spot = product.hotspots[idx];
        body.querySelectorAll('[data-hotspot-idx]').forEach((p) => p.classList.remove('active'));
        pin.classList.add('active');
        if (tooltipBox && spot) {
          tooltipBox.innerHTML = `<strong class="accent">Точка #${idx + 1}: ${spot.title}</strong> — ${spot.desc}`;
        }
      });
    });

    openModal('inspectorModal');
  }

  // --------------------------------------------------------------------------
  // 7. COMPARE MODAL (HIGHLIGHTS BEST PRICE & BEST AUTONOMY IN GREEN)
  // --------------------------------------------------------------------------
  function renderCompareModal() {
    const body = document.getElementById('compareBody');
    if (!body) return;

    const items = state.compare.map(getProductById).filter(Boolean);
    if (items.length === 0) {
      body.innerHTML = `
        <div style="text-align:center;padding:32px 16px;">
          <p style="color:var(--text-secondary);margin-bottom:16px;">Список порівняння порожній. Натисніть «Порівняти» на 2–3 картках товарів у каталозі.</p>
          <a href="catalog.html" class="btn btn-primary">Перейти до каталогу</a>
        </div>
      `;
      return;
    }

    const minPrice = Math.min(...items.map((p) => p.price));
    const maxAutonomy = Math.max(...items.map((p) => p.autonomyHours));

    const headerCols = items
      .map(
        (p) => `
        <td>
          <img src="${p.images[0].url}" alt="${p.name}" style="width:100%;height:110px;object-fit:cover;border-radius:10px;margin-bottom:10px;" onerror="this.onerror=null;this.src=window.getFallbackSvg('${p.fallbackType}');" />
          <strong>${p.name}</strong>
          <div style="margin-top:8px;display:flex;gap:6px;">
            <button type="button" class="btn btn-primary btn-sm" data-buy-id="${p.id}">Купити</button>
            <button type="button" class="btn btn-ghost btn-sm" data-remove-compare="${p.id}">Прибрати</button>
          </div>
        </td>`
      )
      .join('');

    const priceCols = items
      .map(
        (p) =>
          `<td class="${items.length > 1 && p.price === minPrice ? 'compare-best' : ''}">${formatPrice(p.price)}${
            items.length > 1 && p.price === minPrice ? ' ★ Вигідніша ціна' : ''
          }</td>`
      )
      .join('');

    const autonomyCols = items
      .map(
        (p) =>
          `<td class="${items.length > 1 && p.autonomyHours === maxAutonomy ? 'compare-best' : ''}">${p.autonomyLabel}${
            items.length > 1 && p.autonomyHours === maxAutonomy ? ' ★ Краща автономність' : ''
          }</td>`
      )
      .join('');

    const categoryCols = items.map((p) => `<td>${p.categoryLabel}</td>`).join('');
    const protectionCols = items.map((p) => `<td>${p.protection}</td>`).join('');
    const weightCols = items.map((p) => `<td>${p.weight}</td>`).join('');
    const warrantyCols = items.map((p) => `<td>${p.warranty}</td>`).join('');
    const specsCols = items
      .map((p) => `<td><ul class="card-specs" style="margin:0;">${p.shortSpecs.map((s) => `<li>${s}</li>`).join('')}</ul></td>`)
      .join('');

    body.innerHTML = `
      <div class="compare-table-wrap">
        <table class="compare-table">
          <tr><th>Модель</th>${headerCols}</tr>
          <tr><th>Ціна</th>${priceCols}</tr>
          <tr><th>Автономність / ресурс</th>${autonomyCols}</tr>
          <tr><th>Категорія</th>${categoryCols}</tr>
          <tr><th>Захист / надійність</th>${protectionCols}</tr>
          <tr><th>Вага</th>${weightCols}</tr>
          <tr><th>Гарантія</th>${warrantyCols}</tr>
          <tr><th>Ключові характеристики</th>${specsCols}</tr>
        </table>
      </div>
    `;

    body.querySelectorAll('[data-remove-compare]').forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleCompare(btn.getAttribute('data-remove-compare'));
        renderCompareModal();
      });
    });
  }

  // --------------------------------------------------------------------------
  // 8. WISHLIST & CART MODALS (WITH PROMO CODE KRUDU10)
  // --------------------------------------------------------------------------
  function renderWishlistModal() {
    const body = document.getElementById('wishlistBody');
    if (!body) return;
    const items = state.wishlist.map(getProductById).filter(Boolean);

    if (items.length === 0) {
      body.innerHTML = `
        <div style="text-align:center;padding:28px 12px;">
          <p style="color:var(--text-secondary);margin-bottom:14px;">У списку «Обране» поки немає товарів.</p>
          <a href="catalog.html" class="btn btn-primary">Перейти до каталогу</a>
        </div>
      `;
      return;
    }

    body.innerHTML = items
      .map(
        (p) => `
        <div class="drawer-item">
          <div class="drawer-item-info">
            <img src="${p.images[0].url}" alt="${p.name}" onerror="this.onerror=null;this.src=window.getFallbackSvg('${p.fallbackType}');" />
            <div>
              <strong>${p.name}</strong>
              <div class="accent" style="font-weight:700;margin-top:3px;">${formatPrice(p.price)}</div>
            </div>
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn btn-primary btn-sm" data-buy-id="${p.id}">У кошик</button>
            <button type="button" class="btn btn-ghost btn-sm" data-wish-id="${p.id}">✕</button>
          </div>
        </div>`
      )
      .join('');
  }

  function renderCartModal() {
    const body = document.getElementById('cartBody');
    if (!body) return;

    if (state.cart.length === 0) {
      body.innerHTML = `
        <div style="text-align:center;padding:30px 12px;">
          <p style="color:var(--text-secondary);margin-bottom:16px;">Ваш кошик порожній. Додайте перевірені гаджети з каталогу KruduTeh!</p>
          <a href="catalog.html" class="btn btn-primary">Обрати техніку</a>
        </div>
      `;
      return;
    }

    let subtotal = 0;
    const itemsHTML = state.cart
      .map((entry) => {
        const p = getProductById(entry.id);
        if (!p) return '';
        const lineTotal = p.price * entry.qty;
        subtotal += lineTotal;
        return `
          <div class="drawer-item">
            <div class="drawer-item-info">
              <img src="${p.images[0].url}" alt="${p.name}" onerror="this.onerror=null;this.src=window.getFallbackSvg('${p.fallbackType}');" />
              <div>
                <strong>${p.name}</strong>
                <div style="font-size:0.85rem;color:var(--text-secondary);">${formatPrice(p.price)} × ${entry.qty}</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:12px;">
              <div class="qty-controls">
                <button type="button" data-qty-dec="${p.id}" aria-label="Зменшити">−</button>
                <span>${entry.qty}</span>
                <button type="button" data-qty-inc="${p.id}" aria-label="Збільшити">+</button>
              </div>
              <strong class="accent" style="min-width:92px;text-align:right;">${formatPrice(lineTotal)}</strong>
            </div>
          </div>
        `;
      })
      .join('');

    const discount = state.promoApplied ? Math.round(subtotal * 0.1) : 0;
    const finalTotal = subtotal - discount;

    body.innerHTML = `
      <div>${itemsHTML}</div>

      <div class="promo-bar">
        <input type="text" id="promoInput" placeholder="Введіть промокод (спробуйте KRUDU10)" value="${state.promoApplied ? 'KRUDU10' : ''}" />
        <button type="button" class="btn btn-outline" id="applyPromoBtn">Застосувати</button>
      </div>
      <div style="font-size:0.82rem;color:${state.promoApplied ? 'var(--accent-lime)' : 'var(--text-secondary)'};">
        ${state.promoApplied ? '✓ Промокод KRUDU10 активовано: знижка 10% застосована!' : 'Підказка: використайте промокод KRUDU10 для знижки 10%.'}
      </div>

      <div class="cart-summary-box">
        <div class="summary-line">
          <span>Сума товарів:</span>
          <span>${formatPrice(subtotal)}</span>
        </div>
        <div class="summary-line">
          <span>Знижка за промокодом:</span>
          <span class="accent">−${formatPrice(discount)}</span>
        </div>
        <div class="summary-line">
          <span>Передпродажна перевірка KruduTeh Lab:</span>
          <span class="accent">Безкоштовно</span>
        </div>
        <div class="summary-total">
          <span>До сплати:</span>
          <span>${formatPrice(finalTotal)}</span>
        </div>

        <button type="button" class="btn btn-primary btn-block" id="checkoutOrderBtn" style="margin-top:16px;">
          Оформити замовлення (${formatPrice(finalTotal)})
        </button>
      </div>
    `;

    body.querySelectorAll('[data-qty-dec]').forEach((btn) =>
      btn.addEventListener('click', () => updateCartQty(btn.getAttribute('data-qty-dec'), -1))
    );
    body.querySelectorAll('[data-qty-inc]').forEach((btn) =>
      btn.addEventListener('click', () => updateCartQty(btn.getAttribute('data-qty-inc'), 1))
    );

    const promoBtn = document.getElementById('applyPromoBtn');
    const promoInput = document.getElementById('promoInput');
    if (promoBtn && promoInput) {
      promoBtn.addEventListener('click', () => {
        const code = promoInput.value.trim().toUpperCase();
        if (code === 'KRUDU10') {
          state.promoApplied = true;
          writeStorage(STORAGE_KEYS.PROMO, true);
          showToast('🎉 Промокод KRUDU10 активовано (−10%)!');
          renderCartModal();
        } else {
          state.promoApplied = false;
          writeStorage(STORAGE_KEYS.PROMO, false);
          showToast('Промокод не знайдено. Спробуйте KRUDU10');
          renderCartModal();
        }
      });
    }

    const checkoutBtn = document.getElementById('checkoutOrderBtn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        state.cart = [];
        writeStorage(STORAGE_KEYS.CART, []);
        updateHeaderBadges();
        body.innerHTML = `
          <div class="form-success-box" style="text-align:center;padding:28px;">
            <h3 class="accent" style="margin-bottom:8px;">✓ Замовлення прийнято в обробку!</h3>
            <p>Інженер KruduTeh розпочав перевірку ваших пристроїв за 5-етапним чеклістом. Очікуйте підтвердження у SMS / Telegram.</p>
          </div>
        `;
      });
    }
  }

  // --------------------------------------------------------------------------
  // 9. SMART PICKER IN 3 CLICKS (INDEX.HTML)
  // --------------------------------------------------------------------------
  function initSmartPicker() {
    const goalGroup = document.getElementById('pickerGoalGroup');
    const budgetGroup = document.getElementById('pickerBudgetGroup');
    const resultsBox = document.getElementById('pickerResults');
    const runBtn = document.getElementById('runPickerBtn');
    if (!goalGroup || !budgetGroup || !resultsBox) return;

    let selectedGoal = 'work';
    let selectedBudget = 35000;

    function renderRecommendations() {
      let matches = PRODUCTS.filter((p) => p.goals.includes(selectedGoal) && p.price <= selectedBudget);
      if (matches.length === 0) {
        matches = PRODUCTS.filter((p) => p.price <= selectedBudget).slice(0, 2);
      }

      resultsBox.innerHTML = matches
        .slice(0, 3)
        .map(
          (p) => `
          <div class="picker-match-card">
            <div class="match-top">
              <img src="${p.images[0].url}" alt="${p.name}" onerror="this.onerror=null;this.src=window.getFallbackSvg('${p.fallbackType}');" />
              <div>
                <span class="card-category">${p.categoryLabel}</span>
                <h4 style="font-size:1rem;">${p.name}</h4>
                <strong class="accent">${formatPrice(p.price)}</strong>
              </div>
            </div>
            <div class="match-reason">${p.goalReason}</div>
            <div class="match-footer">
              <button type="button" class="btn btn-outline btn-sm" data-inspect-id="${p.id}">🔍 Оглянути</button>
              <button type="button" class="btn btn-primary btn-sm" data-buy-id="${p.id}">Купити</button>
            </div>
          </div>`
        )
        .join('');
    }

    goalGroup.querySelectorAll('[data-goal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        goalGroup.querySelectorAll('[data-goal]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        selectedGoal = btn.getAttribute('data-goal');
        renderRecommendations();
      });
    });

    budgetGroup.querySelectorAll('[data-budget]').forEach((btn) => {
      btn.addEventListener('click', () => {
        budgetGroup.querySelectorAll('[data-budget]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        selectedBudget = Number(btn.getAttribute('data-budget'));
        renderRecommendations();
      });
    });

    if (runBtn) {
      runBtn.addEventListener('click', () => {
        renderRecommendations();
        showToast('✓ Рекомендації оновлено під ваші параметри');
      });
    }

    renderRecommendations();
  }

  // --------------------------------------------------------------------------
  // 10. POPULAR GRID (INDEX.HTML) & FULL CATALOG FILTERING (CATALOG.HTML)
  // --------------------------------------------------------------------------
  function initHomePopularGrid() {
    const grid = document.getElementById('popularProductsGrid');
    if (!grid) return;
    const popular = PRODUCTS.filter((p) => p.popular).slice(0, 4);
    grid.innerHTML = popular.map(createProductCardHTML).join('');
  }

  function initCatalogPage() {
    const grid = document.getElementById('catalogProductsGrid');
    if (!grid) return;

    const searchInput = document.getElementById('catalogSearch');
    const sortSelect = document.getElementById('catalogSort');
    const tabsBox = document.getElementById('categoryTabs');
    const countLabel = document.getElementById('catalogResultCount');
    const inlineCompareBtn = document.getElementById('catalogOpenCompareBtn');

    // Read optional ?cat= from URL
    const urlParams = new URLSearchParams(window.location.search);
    let currentCat = urlParams.get('cat') || 'all';
    let searchQuery = '';
    let sortBy = 'default';

    if (tabsBox) {
      tabsBox.querySelectorAll('[data-category]').forEach((tab) => {
        tab.classList.toggle('active', tab.getAttribute('data-category') === currentCat);
        tab.addEventListener('click', () => {
          tabsBox.querySelectorAll('[data-category]').forEach((t) => t.classList.remove('active'));
          tab.classList.add('active');
          currentCat = tab.getAttribute('data-category');
          renderCatalog();
        });
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value.trim().toLowerCase();
        renderCatalog();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        sortBy = sortSelect.value;
        renderCatalog();
      });
    }

    if (inlineCompareBtn) {
      inlineCompareBtn.addEventListener('click', () => {
        openModal('compareModal');
        renderCompareModal();
      });
    }

    function renderCatalog() {
      let filtered = PRODUCTS.filter((p) => {
        const matchesCat = currentCat === 'all' || p.category === currentCat;
        const haystack = `${p.name} ${p.categoryLabel} ${p.shortSpecs.join(' ')}`.toLowerCase();
        const matchesSearch = !searchQuery || haystack.includes(searchQuery);
        return matchesCat && matchesSearch;
      });

      if (sortBy === 'price-asc') {
        filtered = [...filtered].sort((a, b) => a.price - b.price);
      } else if (sortBy === 'price-desc') {
        filtered = [...filtered].sort((a, b) => b.price - a.price);
      } else if (sortBy === 'name-asc') {
        filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
      }

      if (countLabel) {
        countLabel.textContent = `Показано ${filtered.length} з ${PRODUCTS.length} моделей`;
      }

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div style="grid-column:1/-1;text-align:center;padding:36px;background:var(--bg-surface);border:1px solid var(--border-color);border-radius:16px;">
            <p style="color:var(--text-secondary);">За вашим запитом моделей не знайдено. Спробуйте змінити категорію або пошуковий запит.</p>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered.map(createProductCardHTML).join('');
    }

    renderCatalog();
  }

  // --------------------------------------------------------------------------
  // 11. AUTONOMY CALCULATOR (SERVICES.HTML)
  // --------------------------------------------------------------------------
  function initAutonomyCalculator() {
    const sourceGroup = document.getElementById('calcSourceGroup');
    const loadGroup = document.getElementById('calcLoadGroup');
    const rangeInput = document.getElementById('customWattsRange');
    const wattsValLabel = document.getElementById('customWattsVal');
    const outputPanel = document.getElementById('calcOutputPanel');
    if (!sourceGroup || !outputPanel) return;

    const SOURCES = {
      ecoflow: {
        id: 'ecoflow-river-2-pro',
        name: 'EcoFlow RIVER 2 Pro',
        capacityWh: 768,
        maxWatts: 800,
        efficiency: 0.85,
        price: 24999
      },
      anker: {
        id: 'anker-powercore-737',
        name: 'Anker PowerCore 737 (24 000 mAh)',
        capacityWh: 86.4,
        maxWatts: 140,
        efficiency: 0.88,
        price: 5499
      }
    };

    let selectedSourceKey = 'ecoflow';
    let watts = 15;
    let loadName = 'Wi-Fi роутер + ONU (15 Вт)';

    function renderCalcOutput() {
      const src = SOURCES[selectedSourceKey];
      const usableWh = src.capacityWh * src.efficiency;
      const overloaded = watts > src.maxWatts;
      const hours = usableWh / watts;
      const wholeHours = Math.floor(hours);
      const mins = Math.round((hours - wholeHours) * 60);
      const phoneCharges = Math.floor(usableWh / 16.5); // ~4500mAh smartphone = 16.5Wh

      outputPanel.innerHTML = `
        <div>
          <span class="eyebrow">Результат розрахунку</span>
          <h3 style="font-size:1.15rem;">${src.name}</h3>
          <p style="font-size:0.84rem;color:var(--text-secondary);margin-top:4px;">Навантаження: ${loadName} (${watts} Вт)</p>

          ${
            overloaded
              ? `<div style="margin:16px 0;padding:12px;border-radius:10px;background:rgba(239,68,68,0.14);border:1px solid #EF4444;font-size:0.86rem;">
                  ⚠️ Потужність ${watts} Вт перевищує номінал ${src.name} (${src.maxWatts} Вт). Оберіть EcoFlow RIVER 2 Pro!
                 </div>`
              : `<div class="calc-big-result">${wholeHours} год ${mins} хв</div>
                 <p style="font-size:0.86rem;color:var(--text-secondary);">
                   Орієнтовний час безперервної роботи з урахуванням ККД інвертора/контролера (${Math.round(src.efficiency * 100)}%).
                 </p>`
          }

          <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border-color);font-size:0.86rem;">
            <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
              <span style="color:var(--text-secondary);">Еквівалент зарядок смартфона:</span>
              <strong class="accent">~${phoneCharges} повних циклів</strong>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <span style="color:var(--text-secondary);">Корисна енергія накопичувача:</span>
              <strong>${usableWh.toFixed(1)} Вт·год</strong>
            </div>
          </div>
        </div>

        <div style="margin-top:20px;display:flex;flex-direction:column;gap:8px;">
          <button type="button" class="btn btn-primary btn-block" data-buy-id="${src.id}">
            Додати ${src.name.split(' ')[0]} у кошик (${formatPrice(src.price)})
          </button>
          <button type="button" class="btn btn-outline btn-block" data-inspect-id="${src.id}">
            Детальний огляд моделі
          </button>
        </div>
      `;
    }

    sourceGroup.querySelectorAll('[data-source]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sourceGroup.querySelectorAll('[data-source]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        selectedSourceKey = btn.getAttribute('data-source');
        renderCalcOutput();
      });
    });

    if (loadGroup) {
      loadGroup.querySelectorAll('[data-load]').forEach((btn) => {
        btn.addEventListener('click', () => {
          loadGroup.querySelectorAll('[data-load]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          watts = Number(btn.getAttribute('data-watts'));
          loadName = btn.querySelector('span')?.textContent || `${watts} Вт`;
          if (rangeInput) rangeInput.value = watts;
          if (wattsValLabel) wattsValLabel.textContent = `${watts} Вт`;
          renderCalcOutput();
        });
      });
    }

    if (rangeInput) {
      rangeInput.addEventListener('input', () => {
        watts = Number(rangeInput.value);
        loadName = 'Користувацьке навантаження';
        if (wattsValLabel) wattsValLabel.textContent = `${watts} Вт`;
        loadGroup?.querySelectorAll('[data-load]').forEach((b) => b.classList.remove('active'));
        renderCalcOutput();
      });
    }

    renderCalcOutput();
  }

  // --------------------------------------------------------------------------
  // 12. CONTACT FORM VALIDATION (CONTACTS.HTML)
  // --------------------------------------------------------------------------
  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cfName').value.trim();
      const phone = document.getElementById('cfPhone').value.trim();
      const email = document.getElementById('cfEmail').value.trim();
      const message = document.getElementById('cfMessage').value.trim();

      let valid = true;
      const setErr = (id, msg) => {
        const el = document.getElementById(id);
        if (el) el.textContent = msg;
      };

      setErr('errName', '');
      setErr('errPhone', '');
      setErr('errEmail', '');
      setErr('errMessage', '');

      if (name.length < 2) {
        setErr('errName', 'Вкажіть ваше ім’я (мінімум 2 символи).');
        valid = false;
      }
      if (phone.length < 5) {
        setErr('errPhone', 'Вкажіть коректний номер телефону або @username.');
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setErr('errEmail', 'Введіть коректну адресу електронної пошти.');
        valid = false;
      }
      if (message.length < 8) {
        setErr('errMessage', 'Опишіть ваше запитання (мінімум 8 символів).');
        valid = false;
      }

      if (!valid) return;

      const successBox = document.getElementById('contactSuccessBox');
      if (successBox) successBox.hidden = false;
      showToast('✓ Повідомлення надіслано інженеру KruduTeh');
      form.reset();
    });
  }

  // --------------------------------------------------------------------------
  // 13. GLOBAL MODAL & EVENT DELEGATION
  // --------------------------------------------------------------------------
  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.modal-backdrop.open')) {
      document.body.style.overflow = '';
    }
  }

  function initGlobalEvents() {
    // Mobile burger menu
    const burgerBtn = document.getElementById('burgerBtn');
    const mainNav = document.getElementById('mainNav');
    if (burgerBtn && mainNav) {
      burgerBtn.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        burgerBtn.setAttribute('aria-expanded', String(isOpen));
      });
    }

    // Header buttons
    document.getElementById('openCompareBtn')?.addEventListener('click', () => {
      openModal('compareModal');
      renderCompareModal();
    });

    document.getElementById('openWishlistBtn')?.addEventListener('click', () => {
      openModal('wishlistModal');
      renderWishlistModal();
    });

    document.getElementById('openCartBtn')?.addEventListener('click', () => {
      openModal('cartModal');
      renderCartModal();
    });

    document.getElementById('clearCompareBtn')?.addEventListener('click', () => {
      state.compare = [];
      writeStorage(STORAGE_KEYS.COMPARE, []);
      updateHeaderBadges();
      refreshProductCardsUI();
      renderCompareModal();
    });

    // Close modals on X button or backdrop click
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach((m) => closeModal(m.id));
      }
    });

    // Delegated clicks for Buy / Inspect / Wishlist / Compare anywhere on page
    document.addEventListener('click', (e) => {
      const buyBtn = e.target.closest('[data-buy-id]');
      if (buyBtn) {
        addToCart(buyBtn.getAttribute('data-buy-id'), 1);
        return;
      }

      const inspectBtn = e.target.closest('[data-inspect-id]');
      if (inspectBtn) {
        openProductInspector(inspectBtn.getAttribute('data-inspect-id'));
        return;
      }

      const wishBtn = e.target.closest('[data-wish-id]');
      if (wishBtn) {
        toggleWishlist(wishBtn.getAttribute('data-wish-id'));
        return;
      }

      const compBtn = e.target.closest('[data-compare-id]');
      if (compBtn) {
        toggleCompare(compBtn.getAttribute('data-compare-id'));
      }
    });
  }

  // --------------------------------------------------------------------------
  // 14. BOOTSTRAP ON DOM READY
  // --------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    updateHeaderBadges();
    initGlobalEvents();
    initSmartPicker();
    initHomePopularGrid();
    initCatalogPage();
    initAutonomyCalculator();
    initContactForm();
  });
})();
