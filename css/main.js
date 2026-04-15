/**
 * DECOR DARI - Premium MDF Furniture
 * Main JavaScript File
 */

// ============================================
// DONNÉES PRODUITS
// ============================================
const products = [
    {
        id: 1,
        name: "Table Basse Élégance",
        category: "tables",
        categoryName: "Tables Basses",
        price: "À partir de 2 500 DH",
        description: "Table basse moderne en MDF laqué avec finition glossy. Design épuré aux lignes géométriques parfaites pour un salon contemporain.",
        image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800&q=80",
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
            "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80"
        ],
        colors: ["blanc", "noir", "bois"],
        sizes: ["100x50x40", "120x60x45", "140x70x45"],
        features: [
            "MDF haute densité 18mm",
            "Finition laquée UV",
            "Résistant aux rayures",
            "Fabrication artisanale"
        ],
        badge: "Best-seller",
        style: "moderne"
    },
    {
        id: 2,
        name: "Panneau Mural 3D Géométrique",
        category: "panneaux",
        categoryName: "Panneaux 3D",
        price: "À partir de 350 DH/m²",
        description: "Panneaux décoratifs 3D en MDF pour habiller vos murs avec style. Créez des effets de lumière et d'ombre uniques.",
        image: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800&q=80",
            "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80"
        ],
        colors: ["blanc", "gris", "bois"],
        sizes: ["50x50", "100x100"],
        features: [
            "Design géométrique moderne",
            "Peinture personnalisable",
            "Installation facile",
            "Isolation phonique"
        ],
        badge: "Nouveau",
        style: "moderne"
    },
    {
        id: 3,
        name: "Bureau Executive Pro",
        category: "bureaux",
        categoryName: "Bureaux",
        price: "À partir de 4 500 DH",
        description: "Bureau professionnel en MDF avec finition bois naturel. Design ergonomique avec rangements intégrés.",
        image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&q=80",
            "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80"
        ],
        colors: ["bois", "noir", "blanc"],
        sizes: ["140x70x75", "160x80x75"],
        features: [
            "Structure renforcée",
            "Tiroirs avec amortisseurs",
            "Passe-câbles intégré",
            "Finition vernis mat"
        ],
        badge: null,
        style: "classique"
    },
    {
        id: 4,
        name: "Étagère Murale Design",
        category: "meubles",
        categoryName: "Meubles",
        price: "À partir de 1 200 DH",
        description: "Étagère murale asymétrique en MDF laqué. Design contemporain pour mettre en valeur vos objets décoratifs.",
        image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80",
            "https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=800&q=80"
        ],
        colors: ["blanc", "noir", "gold"],
        sizes: ["Standard"],
        features: [
            "Fixation invisible",
            "Charge max 15kg",
            "Design asymétrique",
            "Prêt à poser"
        ],
        badge: "Populaire",
        style: "minimaliste"
    },
    {
        id: 5,
        name: "Console d'Entrée Luxe",
        category: "meubles",
        categoryName: "Meubles",
        price: "À partir de 3 200 DH",
        description: "Console élégante avec tiroirs et miroir assorti. Parfaite pour créer une entrée accueillante et raffinée.",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
            "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80"
        ],
        colors: ["bois", "blanc", "noir"],
        sizes: ["120x40x85", "140x45x85"],
        features: [
            "2 tiroirs spacieux",
            "Finition laquée premium",
            "Pieds en métal doré",
            "Montage inclus"
        ],
        badge: null,
        style: "luxe"
    },
    {
        id: 6,
        name: "Décoration Murale Arabesque",
        category: "muraux",
        categoryName: "Décorations Murales",
        price: "À partir de 800 DH",
        description: "Panneau décoratif avec motifs arabesques découpés au laser. Fusion parfaite entre tradition et modernité.",
        image: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800&q=80",
            "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80"
        ],
        colors: ["gold", "bois", "blanc"],
        sizes: ["60x60", "80x80", "100x100"],
        features: [
            "Découpe laser précise",
            "Motif personnalisable",
            "Effet ombre portée",
            "Fixation murale fournie"
        ],
        badge: "Tendance",
        style: "classique"
    }
];

// ============================================
// UTILITAIRES
// ============================================

// Récupérer les paramètres URL
function getUrlParams() {
    const params = new URLSearchParams(window.location.search);
    return {
        id: params.get('id'),
        cat: params.get('cat')
    };
}

// Formater le prix
function formatPrice(price) {
    return price;
}

// ============================================
// NAVIGATION
// ============================================

// Navbar scroll effect
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
}

// Menu mobile
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    if (!menuToggle) return;
    
    // Créer le menu mobile s'il n'existe pas
    if (!document.querySelector('.mobile-menu')) {
        const mobileMenu = document.createElement('div');
        mobileMenu.className = 'mobile-menu';
        mobileMenu.innerHTML = `
            <div class="mobile-menu-header">
                <a href="index.html" class="logo">
                    <span class="logo-icon"><i class="fas fa-crown"></i></span>
                    <span class="logo-text">DECOR DARI</span>
                </a>
                <button class="mobile-menu-close"><i class="fas fa-times"></i></button>
            </div>
            <nav class="mobile-menu-links">
                <a href="index.html">Accueil</a>
                <a href="produits.html">Produits</a>
                <a href="personnaliser.html">Personnaliser</a>
                <a href="blog.html">Blog</a>
                <a href="contact.html">Contact</a>
            </nav>
        `;
        document.body.appendChild(mobileMenu);
        
        // Fermer le menu
        mobileMenu.querySelector('.mobile-menu-close').addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
        
        // Fermer au clic sur un lien
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
            });
        });
    }
    
    menuToggle.addEventListener('click', () => {
        document.querySelector('.mobile-menu').classList.add('active');
    });
}

// ============================================
// PAGE D'ACCUEIL
// ============================================

// Afficher les produits en vedette
function renderFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;
    
    const featured = products.slice(0, 4);
    
    container.innerHTML = featured.map(product => `
        <article class="product-card" data-aos="fade-up">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <div class="product-actions-overlay">
                    <button class="btn-quick-view" onclick="viewProduct(${product.id})" title="Voir détails">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-add-cart" onclick="demanderProduitDirect(${product.id})" title="Demander ce modèle">
                        <i class="fab fa-whatsapp"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.categoryName}</span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-colors">
                    ${product.colors.map(color => `
                        <span class="color-dot" style="background: ${getColorCode(color)}" title="${color}"></span>
                    `).join('')}
                </div>
                <div class="product-footer">
                    <span class="product-price">${product.price}</span>
                    <a href="produit-detail.html?id=${product.id}" class="btn-view">
                        Voir <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        </article>
    `).join('');
}

// ============================================
// PAGE PRODUITS
// ============================================

// Afficher tous les produits
function renderProducts(filter = {}) {
    const container = document.getElementById('productsGrid');
    if (!container) return;
    
    let filtered = products;
    
    // Filtrer par catégorie
    if (filter.category && filter.category !== 'all') {
        filtered = filtered.filter(p => p.category === filter.category);
    }
    
    // Filtrer par style
    if (filter.style && filter.style !== 'all') {
        filtered = filtered.filter(p => p.style === filter.style);
    }
    
    // Filtrer par couleur
    if (filter.color) {
        filtered = filtered.filter(p => p.colors.includes(filter.color));
    }
    
    // Filtrer par recherche
    if (filter.search) {
        const search = filter.search.toLowerCase();
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(search) ||
            p.description.toLowerCase().includes(search)
        );
    }
    
    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 4rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--color-gray-300); margin-bottom: 1rem;"></i>
                <h3>Aucun produit trouvé</h3>
                <p>Essayez d'autres critères de recherche</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filtered.map(product => `
        <article class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <div class="product-actions-overlay">
                    <button class="btn-quick-view" onclick="viewProduct(${product.id})" title="Voir détails">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-add-cart" onclick="demanderProduitDirect(${product.id})" title="Demander sur WhatsApp">
                        <i class="fab fa-whatsapp"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.categoryName}</span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-colors">
                    ${product.colors.map(color => `
                        <span class="color-dot" style="background: ${getColorCode(color)}" title="${color}"></span>
                    `).join('')}
                </div>
                <div class="product-footer">
                    <span class="product-price">${product.price}</span>
                    <a href="produit-detail.html?id=${product.id}" class="btn-view">
                        Voir <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        </article>
    `).join('');
}

// Initialiser les filtres
function initFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const styleFilter = document.getElementById('styleFilter');
    const searchInput = document.getElementById('searchInput');
    const colorBtns = document.querySelectorAll('.color-btn');
    
    let currentFilter = {};
    
    // Vérifier les params URL
    const params = getUrlParams();
    if (params.cat) {
        currentFilter.category = params.cat;
        if (categoryFilter) categoryFilter.value = params.cat;
    }
    
    function updateFilter() {
        renderProducts(currentFilter);
    }
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', (e) => {
            currentFilter.category = e.target.value;
            updateFilter();
        });
    }
    
    if (styleFilter) {
        styleFilter.addEventListener('change', (e) => {
            currentFilter.style = e.target.value;
            updateFilter();
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentFilter.search = e.target.value;
            updateFilter();
        });
    }
    
    colorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            colorBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter.color = btn.dataset.color;
            updateFilter();
        });
    });
    
    // Rendu initial
    renderProducts(currentFilter);
}

// ============================================
// PAGE DÉTAIL PRODUIT
// ============================================

// Afficher les détails du produit
function renderProductDetail() {
    const params = getUrlParams();
    if (!params.id) return;
    
    const product = products.find(p => p.id == params.id);
    if (!product) {
        window.location.href = 'produits.html';
        return;
    }
    
    // Mettre à jour le titre de la page
    document.title = `${product.name} | DECOR DARI`;
    
    // Mettre à jour le breadcrumb
    const breadcrumbName = document.getElementById('productName');
    if (breadcrumbName) breadcrumbName.textContent = product.name;
    
    // Mettre à jour les infos produit
    const mainImage = document.getElementById('mainImage');
    const productCategory = document.getElementById('productCategory');
    const productTitle = document.getElementById('productTitle');
    const productDescription = document.getElementById('productDescription');
    const productFeatures = document.getElementById('productFeatures');
    
    if (mainImage) {
        mainImage.src = product.image;
        mainImage.alt = product.name;
    }
    
    if (productCategory) productCategory.textContent = product.categoryName;
    if (productTitle) productTitle.textContent = product.name;
    if (productDescription) productDescription.textContent = product.description;
    
    if (productFeatures) {
        productFeatures.innerHTML = product.features.map(f => `
            <li><i class="fas fa-check"></i> ${f}</li>
        `).join('');
    }
    
    // Galerie
    const galleryThumbs = document.getElementById('galleryThumbs');
    if (galleryThumbs) {
        galleryThumbs.innerHTML = product.gallery.map((img, idx) => `
            <img src="${img}" alt="${product.name} ${idx + 1}" 
                 class="${idx === 0 ? 'active' : ''}" 
                 onclick="changeMainImage('${img}', this)">
        `).join('');
    }
    
    // Options de couleur
    const colorOptions = document.getElementById('colorOptions');
    if (colorOptions) {
        colorOptions.innerHTML = product.colors.map((color, idx) => `
            <button class="color-option ${idx === 0 ? 'active' : ''}" 
                    data-color="${color}" 
                    style="background: ${getColorCode(color)}"
                    onclick="selectColor(this, '${color}')">
                <span class="check"><i class="fas fa-check"></i></span>
            </button>
        `).join('');
    }
    
    // Options de taille
    const sizeOptions = document.getElementById('sizeOptions');
    if (sizeOptions) {
        sizeOptions.innerHTML = product.sizes.map((size, idx) => `
            <button class="size-option ${idx === 0 ? 'active' : ''}" 
                    data-size="${size}"
                    onclick="selectSize(this, '${size}')">
                ${formatSize(size)}
            </button>
        `).join('');
    }
    
    // Produits similaires
    renderRelatedProducts(product);
}

function changeMainImage(src, thumb) {
    const mainImage = document.getElementById('mainImage');
    if (mainImage) {
        mainImage.style.opacity = '0';
        setTimeout(() => {
            mainImage.src = src;
            mainImage.style.opacity = '1';
        }, 200);
    }
    
    document.querySelectorAll('.gallery-thumbs img').forEach(img => {
        img.classList.remove('active');
    });
    thumb.classList.add('active');
}

function selectColor(btn, color) {
    document.querySelectorAll('.color-option').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

function selectSize(btn, size) {
    document.querySelectorAll('.size-option').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

function formatSize(size) {
    return size.replace(/x/g, ' x ') + ' cm';
}

function renderRelatedProducts(currentProduct) {
    const container = document.getElementById('relatedProducts');
    if (!container) return;
    
    const related = products
        .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
        .slice(0, 3);
    
    if (related.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--color-gray-500);">Aucun produit similaire</p>';
        return;
    }
    
    container.innerHTML = related.map(product => `
        <article class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-actions-overlay">
                    <button class="btn-quick-view" onclick="viewProduct(${product.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.categoryName}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-footer">
                    <span class="product-price">${product.price}</span>
                    <a href="produit-detail.html?id=${product.id}" class="btn-view">Voir <i class="fas fa-arrow-right"></i></a>
                </div>
            </div>
        </article>
    `).join('');
}

// ============================================
// FONCTIONS WHATSAPP & CONTACT
// ============================================

function viewProduct(id) {
    window.location.href = `produit-detail.html?id=${id}`;
}

function demanderProduit() {
    const productTitle = document.getElementById('productTitle')?.textContent || 'Produit';
    const selectedColor = document.querySelector('.color-option.active')?.dataset.color || '';
    const selectedSize = document.querySelector('.size-option.active')?.dataset.size || '';
    
    const message = `Bonjour DECOR DARI,\n\nJe suis intéressé par : ${productTitle}\nCouleur : ${selectedColor}\nDimensions : ${selectedSize}\n\nPouvez-vous me donner plus d'informations ?`;
    
    window.open(`https://wa.me/212687133515?text=${encodeURIComponent(message)}`, '_blank');
}

function demanderProduitDirect(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    const message = `Bonjour DECOR DARI,\n\nJe suis intéressé par : ${product.name}\nCatégorie : ${product.categoryName}\n\nPouvez-vous me donner plus d'informations ?`;
    
    window.open(`https://wa.me/212687133515?text=${encodeURIComponent(message)}`, '_blank');
}

function personnaliserProduit() {
    const productTitle = document.getElementById('productTitle')?.textContent || '';
    window.location.href = `personnaliser.html?produit=${encodeURIComponent(productTitle)}`;
}

// ============================================
// FORMULAIRES
// ============================================

function initForms() {
    // Formulaire de personnalisation
    const customizeForm = document.getElementById('customizeForm');
    if (customizeForm) {
        // Préremplir si produit spécifié
        const params = new URLSearchParams(window.location.search);
        const produit = params.get('produit');
        if (produit) {
            const descField = customizeForm.querySelector('[name="description"]');
            if (descField) {
                descField.value = `Je souhaite personnaliser le produit : ${produit}\n\nMes idées : `;
            }
        }
        
        customizeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(customizeForm);
            const data = Object.fromEntries(formData);
            
            // Construire le message WhatsApp
            let message = `*Nouvelle demande personnalisée DECOR DARI*\n\n`;
            message += `*Nom:* ${data.nom}\n`;
            message += `*Téléphone:* ${data.telephone}\n`;
            if (data.email) message += `*Email:* ${data.email}\n`;
            message += `*Type:* ${data.type}\n`;
            if (data.budget) message += `*Budget:* ${data.budget} DH\n`;
            if (data.dimensions) message += `*Dimensions:* ${data.dimensions}\n`;
            
            // Couleurs
            const couleurs = formData.getAll('couleurs');
            if (couleurs.length > 0) {
                message += `*Couleurs:* ${couleurs.join(', ')}\n`;
            }
            
            message += `\n*Description:*\n${data.description}`;
            
            window.open(`https://wa.me/212687133515?text=${encodeURIComponent(message)}`, '_blank');
        });
    }
    
    // Formulaire de contact
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            let message = `*Nouveau message DECOR DARI*\n\n`;
            message += `*Nom:* ${data.nom} ${data.prenom || ''}\n`;
            message += `*Email:* ${data.email}\n`;
            message += `*Téléphone:* ${data.telephone}\n`;
            message += `*Sujet:* ${data.sujet}\n\n`;
            message += `*Message:*\n${data.message}`;
            
            window.open(`https://wa.me/212687133515?text=${encodeURIComponent(message)}`, '_blank');
            
            // Reset form
            contactForm.reset();
            alert('Votre message a été préparé pour WhatsApp !');
        });
    }
    
    // Upload de fichiers
    const fileInput = document.getElementById('fileInput');
    const filePreview = document.getElementById('filePreview');
    
    if (fileInput && filePreview) {
        fileInput.addEventListener('change', (e) => {
            const files = Array.from(e.target.files);
            filePreview.innerHTML = files.map(file => `
                <div class="preview-item">
                    <i class="fas fa-image"></i>
                    <span>${file.name}</span>
                </div>
            `).join('');
        });
    }
}

// ============================================
// UTILITAIRES COULEURS
// ============================================

function getColorCode(color) {
    const colors = {
        'blanc': '#ffffff',
        'noir': '#1a1a1a',
        'bois': '#8b6914',
        'gris': '#6b7280',
        'gold': 'linear-gradient(135deg, #ffd700, #b8860b)',
        'beige': '#f5f5dc'
    };
    return colors[color] || color;
}

// ============================================
// ANIMATIONS
// ============================================

function initAnimations() {
    // Intersection Observer pour les animations au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observer les éléments
    document.querySelectorAll('.product-card, .step-card, .blog-card, .info-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ============================================
// INITIALISATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialisations communes
    initNavbar();
    initMobileMenu();
    initForms();
    initAnimations();
    
    // Initialisations spécifiques aux pages
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    switch(currentPage) {
        case 'index.html':
        case '':
            renderFeaturedProducts();
            break;
        case 'produits.html':
            initFilters();
            break;
        case 'produit-detail.html':
            renderProductDetail();
            break;
    }
    
    // Smooth scroll pour les ancres
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});

// Export pour utilisation globale
window.viewProduct = viewProduct;
window.demanderProduit = demanderProduit;
window.demanderProduitDirect = demanderProduitDirect;
window.personnaliserProduit = personnaliserProduit;
window.changeMainImage = changeMainImage;
window.selectColor = selectColor;
window.selectSize = selectSize;