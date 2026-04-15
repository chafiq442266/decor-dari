const productData = [
    {
        id: 'table-basse-oslo',
        title: 'Table Basse Oslo',
        category: 'tables',
        categoryLabel: 'Table Basse',
        style: 'moderne',
        description: 'Table basse MDF au style scandinave, idéale pour salon élégant et contemporain.',
        price: '1 850 DH',
        image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=800&q=80',
        availableColors: [
            { id: 'blanc', label: 'Blanc', value: '#ffffff' },
            { id: 'noir', label: 'Noir', value: '#1a1a1a' },
            { id: 'bois', label: 'Bois Naturel', value: '#8b6914' }
        ]
    },
    {
        id: 'meuble-tv-bahia',
        title: 'Meuble TV Bahia',
        category: 'meubles',
        categoryLabel: 'Meuble TV',
        style: 'luxe',
        description: 'Meuble TV moderne avec rangements discrets et finition réflective pour un salon chic.',
        price: '2 450 DH',
        image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
        availableColors: [
            { id: 'bois', label: 'Bois', value: '#8b6914' },
            { id: 'gris', label: 'Gris', value: '#6b7280' },
            { id: 'noir', label: 'Noir', value: '#1a1a1a' }
        ]
    },
    {
        id: 'bureau-soleil',
        title: 'Bureau Soleil',
        category: 'bureaux',
        categoryLabel: 'Bureau',
        style: 'minimaliste',
        description: 'Bureau en MDF premium, conçu pour un espace de travail inspirant et fonctionnel.',
        price: '1 950 DH',
        image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?w=800&q=80',
        availableColors: [
            { id: 'blanc', label: 'Blanc', value: '#ffffff' },
            { id: 'bois', label: 'Bois', value: '#8b6914' },
            { id: 'gold', label: 'Gold', value: '#d4af37' }
        ]
    },
    {
        id: 'etagere-murale',
        title: 'Étagère Murale',
        category: 'muraux',
        categoryLabel: 'Murale',
        style: 'moderne',
        description: 'Étagère murale élégante pour organiser vos livres et objets décoratifs.',
        price: '1 250 DH',
        image: 'https://images.unsplash.com/photo-1530731141654-5993c3016c77?w=800&q=80',
        availableColors: [
            { id: 'blanc', label: 'Blanc', value: '#ffffff' },
            { id: 'noir', label: 'Noir', value: '#1a1a1a' },
            { id: 'bois', label: 'Bois', value: '#8b6914' }
        ]
    },
    {
        id: 'console-zen',
        title: 'Console Zen',
        category: 'meubles',
        categoryLabel: 'Console',
        style: 'minimaliste',
        description: 'Console d’entrée raffinée en MDF, parfaite pour un hall moderne et léger.',
        price: '1 650 DH',
        image: 'https://images.unsplash.com/photo-1493666438817-866a91353ca9?w=800&q=80',
        availableColors: [
            { id: 'bois', label: 'Bois', value: '#8b6914' },
            { id: 'gris', label: 'Gris', value: '#6b7280' },
            { id: 'blanc', label: 'Blanc', value: '#ffffff' }
        ]
    },
    {
        id: 'bibliotheque-atelier',
        title: 'Bibliothèque Atelier',
        category: 'rangements',
        categoryLabel: 'Rangement',
        style: 'luxe',
        description: 'Bibliothèque en MDF avec compartiments variés pour un salon ou bureau sophistiqué.',
        price: '2 950 DH',
        image: 'https://images.unsplash.com/photo-1512901543525-9fe6bfb5a876?w=800&q=80',
        availableColors: [
            { id: 'noir', label: 'Noir', value: '#1a1a1a' },
            { id: 'bois', label: 'Bois', value: '#8b6914' },
            { id: 'gold', label: 'Gold', value: '#d4af37' }
        ]
    },
    {
        id: 'panneau-design',
        title: 'Panneau Design',
        category: 'panneaux',
        categoryLabel: 'Panneau 3D',
        style: 'moderne',
        description: 'Panneau décoratif mural 3D en MDF, parfait pour un accent contemporain dans votre pièce.',
        price: '850 DH',
        image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?w=800&q=80',
        availableColors: [
            { id: 'blanc', label: 'Blanc', value: '#ffffff' },
            { id: 'gris', label: 'Gris', value: '#6b7280' },
            { id: 'noir', label: 'Noir', value: '#1a1a1a' }
        ]
    },
    {
        id: 'table-ceramique',
        title: 'Table Basse Céramique',
        category: 'tables',
        categoryLabel: 'Table Basse',
        style: 'luxe',
        description: 'Table basse en MDF et céramique pour un salon élégant avec finition haut de gamme.',
        price: '2 200 DH',
        image: 'https://images.unsplash.com/photo-1567016436405-73c6162e7060?w=800&q=80',
        availableColors: [
            { id: 'gris', label: 'Gris', value: '#6b7280' },
            { id: 'bois', label: 'Bois', value: '#8b6914' },
            { id: 'gold', label: 'Gold', value: '#d4af37' }
        ]
    },
    {
        id: 'bureau-retrouve',
        title: 'Bureau Retrouvé',
        category: 'bureaux',
        categoryLabel: 'Bureau',
        style: 'classique',
        description: 'Bureau MDF avec tiroirs intégrés et plateau spacieux, conçu pour travailler avec style.',
        price: '2 100 DH',
        image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
        availableColors: [
            { id: 'bois', label: 'Bois', value: '#8b6914' },
            { id: 'noir', label: 'Noir', value: '#1a1a1a' },
            { id: 'blanc', label: 'Blanc', value: '#ffffff' }
        ]
    },
    {
        id: 'coffre-rangement',
        title: 'Coffre de Rangement',
        category: 'rangements',
        categoryLabel: 'Rangement',
        style: 'minimaliste',
        description: 'Coffre bas en MDF pour rangement malin, idéal pour salon ou chambre.',
        price: '1 150 DH',
        image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
        availableColors: [
            { id: 'blanc', label: 'Blanc', value: '#ffffff' },
            { id: 'bois', label: 'Bois', value: '#8b6914' },
            { id: 'gris', label: 'Gris', value: '#6b7280' }
        ]
    },
    {
        id: 'meuble-audio',
        title: 'Meuble Audio',
        category: 'meubles',
        categoryLabel: 'Meuble TV',
        style: 'moderne',
        description: 'Meuble TV avec compartiments audio pour une installation home cinéma soignée.',
        price: '2 300 DH',
        image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=800&q=80',
        availableColors: [
            { id: 'noir', label: 'Noir', value: '#1a1a1a' },
            { id: 'bois', label: 'Bois', value: '#8b6914' },
            { id: 'gold', label: 'Gold', value: '#d4af37' }
        ]
    },
    {
        id: 'etagere-bureau',
        title: 'Étagère Bureau',
        category: 'rangements',
        categoryLabel: 'Rangement',
        style: 'moderne',
        description: 'Étagère murale pour bureau, idéale pour organiser dossiers et décorations.',
        price: '1 350 DH',
        image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?w=800&q=80',
        availableColors: [
            { id: 'blanc', label: 'Blanc', value: '#ffffff' },
            { id: 'gris', label: 'Gris', value: '#6b7280' },
            { id: 'bois', label: 'Bois', value: '#8b6914' }
        ]
    }
];

function initProductGrid() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    const categoryFilter = document.getElementById('categoryFilter');
    const styleFilter = document.getElementById('styleFilter');
    const searchInput = document.getElementById('searchInput');
    const colorButtons = document.querySelectorAll('.color-filters button');
    let selectedColorFilter = 'all';

    function renderProductCard(product) {
        const productCard = document.createElement('article');
        productCard.className = 'product-card';
        productCard.dataset.id = product.id;
        productCard.dataset.category = product.category;
        productCard.dataset.style = product.style;
        productCard.dataset.selectedColor = product.availableColors[0].id;

        const colorButtonsHtml = product.availableColors.map((color, idx) => {
            return `
                <button type="button" class="color-dot${idx === 0 ? ' active' : ''}" data-color="${color.id}" title="${color.label}" style="background: ${color.value};"></button>
            `;
        }).join('');

        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.title}">
                <span class="product-badge">${product.categoryLabel}</span>
            </div>
            <div class="product-info">
                <span class="product-category">${product.categoryLabel}</span>
                <h3 class="product-title">${product.title}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-colors">${colorButtonsHtml}</div>
                <div class="product-footer">
                    <span class="product-price">${product.price}</span>
                    <a href="produit-detail.html?id=${product.id}" class="btn-view">Voir</a>
                </div>
            </div>
        `;

        const colorDotButtons = productCard.querySelectorAll('.product-colors .color-dot');
        colorDotButtons.forEach((button) => {
            button.addEventListener('click', () => {
                const selectedColor = product.availableColors.find((color) => color.id === button.dataset.color);
                if (!selectedColor) return;
                updateProductColor(productCard, selectedColor);
            });
        });

        updateProductColor(productCard, product.availableColors[0]);
        return productCard;
    }

    function updateProductColor(card, color) {
        const buttons = card.querySelectorAll('.product-colors .color-dot');
        buttons.forEach((button) => {
            button.classList.toggle('active', button.dataset.color === color.id);
        });
        const image = card.querySelector('.product-image img');
        image.style.filter = color.id === 'blanc' ? 'brightness(1.05)' : 'none';
        card.style.border = `2px solid ${color.value}`;
        card.style.boxShadow = `0 14px 30px rgba(0,0,0,0.08), 0 0 0 1px ${color.value}`;
    }

    function filterProducts() {
        const category = categoryFilter ? categoryFilter.value : 'all';
        const style = styleFilter ? styleFilter.value : 'all';
        const search = searchInput ? searchInput.value.trim().toLowerCase() : '';

        productsGrid.innerHTML = '';

        productData.filter((product) => {
            const matchesCategory = category === 'all' || product.category === category;
            const matchesStyle = style === 'all' || product.style === style;
            const matchesSearch = !search || product.title.toLowerCase().includes(search) || product.description.toLowerCase().includes(search);
            const matchesColor = selectedColorFilter === 'all' || product.availableColors.some((color) => color.id === selectedColorFilter);
            return matchesCategory && matchesStyle && matchesSearch && matchesColor;
        }).forEach((product) => {
            productsGrid.appendChild(renderProductCard(product));
        });
    }

    if (categoryFilter) categoryFilter.addEventListener('change', filterProducts);
    if (styleFilter) styleFilter.addEventListener('change', filterProducts);
    if (searchInput) searchInput.addEventListener('input', filterProducts);
    if (colorButtons.length) {
        colorButtons.forEach((button) => {
            button.addEventListener('click', () => {
                colorButtons.forEach((btn) => btn.classList.remove('active'));
                button.classList.add('active');
                selectedColorFilter = button.dataset.color || 'all';
                filterProducts();
            });
        });
    }

    filterProducts();
}

function initPageScripts() {
    initProductGrid();
}

document.addEventListener('DOMContentLoaded', initPageScripts);
