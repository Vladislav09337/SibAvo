// ============================================================
// База данных товаров SibAvto (30 товаров, 10 брендов)
// ============================================================

const BRANDS = [
    { id: 'bosch', name: 'Bosch' },
    { id: 'denso', name: 'Denso' },
    { id: 'mann', name: 'Mann-Filter' },
    { id: 'ngk', name: 'NGK' },
    { id: 'brembo', name: 'Brembo' },
    { id: 'sachs', name: 'Sachs' },
    { id: 'hella', name: 'Hella' },
    { id: 'varta', name: 'Varta' },
    { id: 'mobil', name: 'Mobil' },
    { id: 'castrol', name: 'Castrol' }
];

const PRODUCTS = [
    // ======================== BOSCH (3) ========================
    {
        id: 1,
        brand: 'bosch',
        name: 'Тормозные колодки передние Bosch',
        article: 'BOS-0986AB1234',
        category: 'Тормозная система',
        price: 3500,
        quantity: 15,
        status: 'in_stock',
        car: 'Toyota',
        images: [
            'images/products/product-1/1.jpg',
            'images/products/product-1/2.jpg',
            'images/products/product-1/3.jpg',
            'images/products/product-1/4.jpg'
        ]
    },
    {
        id: 2,
        brand: 'bosch',
        name: 'Тормозной диск передний Bosch',
        article: 'BOS-0986479',
        category: 'Тормозная система',
        price: 5500,
        quantity: 10,
        status: 'in_stock',
        car: 'Toyota',
        images: ['images/parts/1.webp']
    },
    {
        id: 3,
        brand: 'bosch',
        name: 'Аккумулятор Bosch 70Ah',
        article: 'BOS-S5',
        category: 'Электрика',
        price: 9500,
        quantity: 4,
        status: 'in_stock',
        car: 'Skoda',
        images: ['images/parts/2.webp']
    },

    // ======================== DENSO (3) ========================
    {
        id: 4,
        brand: 'denso',
        name: 'Свечи зажигания Denso (комплект 4 шт.)',
        article: 'DEN-90919-01253',
        category: 'Электрика',
        price: 1200,
        quantity: 30,
        status: 'in_stock',
        car: 'Toyota',
        images: ['images/verified/4.webp'],
        photoSource: "https://www.cars-equipment.com/en/shop/engine-parts-20/oem-sc20hr11-90919-01253-denso-spark/"
    },
    {
        id: 5,
        brand: 'denso',
        name: 'Свеча зажигания Denso иридиевая',
        article: 'DEN-IK20',
        category: 'Электрика',
        price: 950,
        quantity: 45,
        status: 'in_stock',
        car: 'Kia',
        images: ['images/parts/3.webp']
    },
    {
        id: 6,
        brand: 'denso',
        name: 'Датчик кислорода Denso',
        article: 'DEN-234-4138',
        category: 'Электрика',
        price: 4200,
        quantity: 8,
        status: 'in_stock',
        car: 'Mazda',
        images: ['images/verified/6.webp'],
        photoSource: "https://www.autopartsandstuff.com/products/denso-234-4138-oxygen-sensor"
    },

    // ======================== MANN-FILTER (3) ========================
    {
        id: 7,
        brand: 'mann',
        name: 'Масляный фильтр Mann-Filter',
        article: 'MAN-W9142',
        category: 'Фильтры',
        price: 450,
        quantity: 50,
        status: 'in_stock',
        car: 'Volkswagen',
        images: ['images/verified/7.webp'],
        photoSource: "https://www.mann-filter.com/us-en/catalog/search-results/product.html/w914/2_mann-filter.html"
    },
    {
        id: 8,
        brand: 'mann',
        name: 'Воздушный фильтр Mann',
        article: 'MAN-C25114',
        category: 'Фильтры',
        price: 750,
        quantity: 35,
        status: 'in_stock',
        car: 'Toyota',
        images: ['images/verified/8.webp'],
        photoSource: "https://www.mann-filter.com/in-en/catalogue/search-results/product.html/c25114_mann-filter.html"
    },
    {
        id: 9,
        brand: 'mann',
        name: 'Салонный фильтр Mann угольный',
        article: 'MAN-CUK26009',
        category: 'Фильтры',
        price: 890,
        quantity: 40,
        status: 'in_stock',
        car: 'Kia',
        images: ['images/verified/9.webp'],
        photoSource: "https://www.motointegrator.nl/producten/1266291-cabinefilter-mann-filter-cuk-26-009"
    },

    // ======================== NGK (3) ========================
    {
        id: 10,
        brand: 'ngk',
        name: 'Свеча зажигания NGK иридиевая',
        article: 'NGK-IFR6T11',
        category: 'Электрика',
        price: 850,
        quantity: 25,
        status: 'in_stock',
        car: 'Kia',
        images: ['images/verified/10.webp'],
        photoSource: "https://www.winparts.nl/motordelen-toebehoren/bougies/c53/bougie-ifr6t11-ifr6t11-ngk/p93918.html"
    },
    {
        id: 11,
        brand: 'ngk',
        name: 'Свеча зажигания NGK стандарт',
        article: 'NGK-BKR6EIX',
        category: 'Электрика',
        price: 650,
        quantity: 30,
        status: 'in_stock',
        car: 'Hyundai',
        images: ['images/parts/3.webp']
    },
    {
        id: 12,
        brand: 'ngk',
        name: 'Свеча зажигания NGK платиновая',
        article: 'NGK-PFR6B',
        category: 'Электрика',
        price: 1200,
        quantity: 15,
        status: 'in_stock',
        car: 'Toyota',
        images: ['images/verified/12.webp'],
        photoSource: "https://www.winparts.be/motordelen-toebehoren/bougies/c53/bougie-pfr6b-pfr6b-ngk/p112983.html"
    },

    // ======================== BREMBO (3) ========================
    {
        id: 13,
        brand: 'brembo',
        name: 'Тормозные колодки Brembo',
        article: 'BREM-P85020',
        category: 'Тормозная система',
        price: 4200,
        quantity: 8,
        status: 'in_stock',
        car: 'Kia',
        images: ['images/verified/13.webp'],
        photoSource: "https://www.bremboparts.com/europe/nl/catalogue/pad/P_85_020"
    },
    {
        id: 14,
        brand: 'brembo',
        name: 'Тормозной диск Brembo',
        article: 'BREM-09A41511',
        category: 'Тормозная система',
        price: 6800,
        quantity: 5,
        status: 'in_stock',
        car: 'Hyundai',
        images: ['images/parts/1.webp']
    },
    {
        id: 15,
        brand: 'brembo',
        name: 'Тормозной суппорт Brembo',
        article: 'BREM-F50',
        category: 'Тормозная система',
        price: 28500,
        quantity: 2,
        status: 'on_order',
        car: 'BMW',
        images: ['images/parts/8.webp']
    },

    // ======================== SACHS (3) ========================
    {
        id: 16,
        brand: 'sachs',
        name: 'Амортизатор передний Sachs',
        article: 'SACH-314567',
        category: 'Подвеска',
        price: 7200,
        quantity: 12,
        status: 'in_stock',
        car: 'Toyota',
        images: ['images/parts/9.webp']
    },
    {
        id: 17,
        brand: 'sachs',
        name: 'Амортизатор задний Sachs',
        article: 'SACH-315678',
        category: 'Подвеска',
        price: 6500,
        quantity: 8,
        status: 'in_stock',
        car: 'Volkswagen',
        images: ['images/verified/17.webp'],
        photoSource: "https://spareto.com/products/sachs-shock-absorber/315-678"
    },
    {
        id: 18,
        brand: 'sachs',
        name: 'Комплект сцепления Sachs',
        article: 'SACH-3000950',
        category: 'Трансмиссия',
        price: 15800,
        quantity: 4,
        status: 'in_stock',
        car: 'Volkswagen',
        images: ['images/parts/11.webp']
    },

    // ======================== HELLA (3) ========================
    {
        id: 19,
        brand: 'hella',
        name: 'Лампа H7 галогенная Hella',
        article: 'HEL-H7',
        category: 'Электрика',
        price: 550,
        quantity: 40,
        status: 'in_stock',
        car: 'Kia',
        images: ['images/parts/12.webp']
    },
    {
        id: 20,
        brand: 'hella',
        name: 'Лампа H4 Hella',
        article: 'HEL-H4',
        category: 'Электрика',
        price: 480,
        quantity: 35,
        status: 'in_stock',
        car: 'Lada',
        images: ['images/parts/13.webp']
    },
    {
        id: 21,
        brand: 'hella',
        name: 'Противотуманная фара Hella',
        article: 'HEL-1NL008',
        category: 'Электрика',
        price: 4200,
        quantity: 6,
        status: 'in_stock',
        car: 'Toyota',
        images: ['images/parts/14.webp']
    },

    // ======================== VARTA (3) ========================
    {
        id: 22,
        brand: 'varta',
        name: 'Аккумулятор Varta 60Ah',
        article: 'VAR-A15',
        category: 'Электрика',
        price: 7800,
        quantity: 6,
        status: 'in_stock',
        car: 'Lada',
        images: ['images/parts/2.webp']
    },
    {
        id: 23,
        brand: 'varta',
        name: 'Аккумулятор Varta 74Ah',
        article: 'VAR-D59',
        category: 'Электрика',
        price: 9200,
        quantity: 5,
        status: 'in_stock',
        car: 'Volkswagen',
        images: ['images/parts/2.webp']
    },
    {
        id: 24,
        brand: 'varta',
        name: 'Аккумулятор Varta 90Ah',
        article: 'VAR-G14',
        category: 'Электрика',
        price: 12500,
        quantity: 3,
        status: 'in_stock',
        car: 'Toyota',
        images: ['images/parts/2.webp']
    },

    // ======================== MOBIL (3) ========================
    {
        id: 25,
        brand: 'mobil',
        name: 'Масло Mobil 5W-40 (4л)',
        article: 'MOB-5W40',
        category: 'Масла',
        price: 3800,
        quantity: 30,
        status: 'in_stock',
        car: 'все',
        images: ['images/parts/15.webp']
    },
    {
        id: 26,
        brand: 'mobil',
        name: 'Масло Mobil 5W-30 (4л)',
        article: 'MOB-5W30',
        category: 'Масла',
        price: 3600,
        quantity: 25,
        status: 'in_stock',
        car: 'все',
        images: ['images/parts/15.webp']
    },
    {
        id: 27,
        brand: 'mobil',
        name: 'Масло Mobil 0W-40 (4л)',
        article: 'MOB-0W40',
        category: 'Масла',
        price: 4200,
        quantity: 18,
        status: 'in_stock',
        car: 'BMW',
        images: ['images/parts/15.webp']
    },

    // ======================== CASTROL (3) ========================
    {
        id: 28,
        brand: 'castrol',
        name: 'Масло Castrol 5W-30 (4л)',
        article: 'CAS-5W30',
        category: 'Масла',
        price: 4200,
        quantity: 25,
        status: 'in_stock',
        car: 'Volkswagen',
        images: ['images/parts/15.webp']
    },
    {
        id: 29,
        brand: 'castrol',
        name: 'Масло Castrol 5W-40 (4л)',
        article: 'CAS-5W40',
        category: 'Масла',
        price: 4000,
        quantity: 28,
        status: 'in_stock',
        car: 'все',
        images: ['images/parts/15.webp']
    },
    {
        id: 30,
        brand: 'castrol',
        name: 'Тормозная жидкость Castrol DOT4',
        article: 'CAS-DOT4',
        category: 'Жидкости',
        price: 950,
        quantity: 25,
        status: 'in_stock',
        car: 'все',
        images: ['images/parts/16.webp']
    }
];

window.SIBAVTO_BRANDS = BRANDS;
window.SIBAVTO_PRODUCTS = PRODUCTS;