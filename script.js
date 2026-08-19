/**
 * ==========================================================================
 * BookNest - Online Bookstore Application Logic (script.js)
 * Desktop & Web Programming Lab Project
 * Built with Pure Vanilla JavaScript (ES6)
 * ==========================================================================
 * 
 * LAB VIVA TOPICS EXPLAINED IN THIS FILE:
 * 1. State Management (Books catalog, Shopping cart array, Active filters)
 * 2. DOM Selection & Manipulation (getElementById, querySelector, innerHTML)
 * 3. Array Higher-Order Methods (filter, find, findIndex, map, reduce, forEach)
 * 4. Event Handling & Delegation (click, input, submit events)
 * 5. Browser LocalStorage API (persistent cart and user session)
 * 6. Dynamic Modal & Drawer Controllers
 * ==========================================================================
 */

// ==========================================================================
// 1. DATASET: 12 CURATED SAMPLE BOOKS
// ==========================================================================
const BOOKS_DATA = [
    {
        id: 1,
        title: "The Alchemist",
        author: "Paulo Coelho",
        category: "Fiction",
        price: 14.99,
        rating: 4.8,
        reviews: 2420,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=500&q=80",
        description: "A magical story about following your dreams and listening to your heart."
    },
    {
        id: 2,
        title: "Atomic Habits",
        author: "James Clear",
        category: "Productivity",
        price: 16.99,
        rating: 4.9,
        reviews: 5310,
        image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=500&q=80",
        description: "An easy and proven way to build good habits and break bad ones."
    },
    {
        id: 3,
        title: "Rich Dad Poor Dad",
        author: "Robert T. Kiyosaki",
        category: "Finance",
        price: 15.50,
        rating: 4.7,
        reviews: 3890,
        image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=500&q=80",
        description: "What the rich teach their kids about money that the poor and middle class do not."
    },
    {
        id: 4,
        title: "Harry Potter",
        author: "J.K. Rowling",
        category: "Fiction",
        price: 18.99,
        rating: 4.9,
        reviews: 7820,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=500&q=80",
        description: "Enter the legendary wizarding world of Hogwarts and Harry Potter."
    },
    {
        id: 5,
        title: "The Psychology of Money",
        author: "Morgan Housel",
        category: "Finance",
        price: 14.50,
        rating: 4.8,
        reviews: 4120,
        image: "https://images.unsplash.com/photo-1592496431122-2349e0fbc666?auto=format&fit=crop&w=500&q=80",
        description: "Timeless lessons on wealth, greed, and happiness doing well with money."
    },
    {
        id: 6,
        title: "Ikigai",
        author: "Héctor García & Francesc Miralles",
        category: "Philosophy",
        price: 12.99,
        rating: 4.6,
        reviews: 2980,
        image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=500&q=80",
        description: "The Japanese secret to a long, purposeful, and joyful healthy life."
    },
    {
        id: 7,
        title: "Think and Grow Rich",
        author: "Napoleon Hill",
        category: "Finance",
        price: 11.99,
        rating: 4.7,
        reviews: 3410,
        image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=500&q=80",
        description: "The classic landmark bestseller on personal success and financial independence."
    },
    {
        id: 8,
        title: "The 7 Habits of Highly Effective People",
        author: "Stephen R. Covey",
        category: "Productivity",
        price: 17.50,
        rating: 4.8,
        reviews: 4620,
        image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=500&q=80",
        description: "Powerful lessons in personal change, character, and principal-centered living."
    },
    {
        id: 9,
        title: "Deep Work",
        author: "Cal Newport",
        category: "Productivity",
        price: 15.99,
        rating: 4.7,
        reviews: 2190,
        image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=500&q=80",
        description: "Rules for focused success in an increasingly distracted modern world."
    },
    {
        id: 10,
        title: "Start With Why",
        author: "Simon Sinek",
        category: "Leadership",
        price: 13.99,
        rating: 4.7,
        reviews: 2850,
        image: "https://images.unsplash.com/photo-1532012164546-f432f2e3edd7?auto=format&fit=crop&w=500&q=80",
        description: "How great leaders inspire everyone to take action and find their true purpose."
    },
    {
        id: 11,
        title: "The Power of Now",
        author: "Eckhart Tolle",
        category: "Philosophy",
        price: 13.50,
        rating: 4.6,
        reviews: 3100,
        image: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=500&q=80",
        description: "A guide to spiritual enlightenment, mindfulness, and living in the present."
    },
    {
        id: 12,
        title: "Can't Hurt Me",
        author: "David Goggins",
        category: "Self-Help",
        price: 16.50,
        rating: 4.9,
        reviews: 6240,
        image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=500&q=80",
        description: "Master your mind and defy the odds through mental toughness and resilience."
    }
];

// ==========================================================================
// 2. APPLICATION STATE
// ==========================================================================
let cart = [];               // Array of items in cart: [{ ...book, quantity }]
let selectedCategory = 'all';// Currently selected category filter
let searchQuery = '';        // Current search text query
let currentUser = null;      // Holds logged-in user details { name, email }

// ==========================================================================
// 3. DOM ELEMENT REFERENCES
// ==========================================================================
// Navigation & Header
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const hamburgerBtn = document.getElementById('hamburgerBtn');
const cartBtn = document.getElementById('cartBtn');
const cartCountBadge = document.getElementById('cartCountBadge');
const authBtn = document.getElementById('authBtn');
const authBtnText = document.getElementById('authBtnText');

// Catalog Controls & Grid
const booksGrid = document.getElementById('booksGrid');
const bookSearchInput = document.getElementById('bookSearchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const categoryFilters = document.getElementById('categoryFilters');
const resultsCount = document.getElementById('resultsCount');
const emptyBooksState = document.getElementById('emptyBooksState');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');

// Shopping Cart Drawer
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsList = document.getElementById('cartItemsList');
const emptyCartDisplay = document.getElementById('emptyCartDisplay');
const drawerCartCount = document.getElementById('drawerCartCount');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartTotal = document.getElementById('cartTotal');
const cartFooter = document.getElementById('cartFooter');
const clearCartBtn = document.getElementById('clearCartBtn');
const checkoutBtn = document.getElementById('checkoutBtn');
const startShoppingBtn = document.getElementById('startShoppingBtn');

// Checkout Modal
const checkoutModalBackdrop = document.getElementById('checkoutModalBackdrop');
const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutItemsPreview = document.getElementById('checkoutItemsPreview');
const checkoutTotalCount = document.getElementById('checkoutTotalCount');
const checkoutFinalAmount = document.getElementById('checkoutFinalAmount');
const btnTotalText = document.getElementById('btnTotalText');

// Order Success Modal
const orderSuccessModalBackdrop = document.getElementById('orderSuccessModalBackdrop');
const successDoneBtn = document.getElementById('successDoneBtn');
const receiptOrderId = document.getElementById('receiptOrderId');
const receiptCustomerName = document.getElementById('receiptCustomerName');
const receiptAddress = document.getElementById('receiptAddress');
const receiptTotal = document.getElementById('receiptTotal');

// Login / Sign Up Modal
const authModalBackdrop = document.getElementById('authModalBackdrop');
const closeAuthBtn = document.getElementById('closeAuthBtn');
const tabLogin = document.getElementById('tabLogin');
const tabSignup = document.getElementById('tabSignup');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

// Contact & Newsletter Forms
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.getElementById('newsletterForm');

// Toast Notification
const toastNotification = document.getElementById('toastNotification');
const toastMessage = document.getElementById('toastMessage');
const toastIcon = document.getElementById('toastIcon');

// ==========================================================================
// 4. INITIALIZATION FUNCTION
// ==========================================================================
function init() {
    // 1. Load saved cart & user state from localStorage
    loadCartFromStorage();
    loadUserFromStorage();

    // 2. Initial render of books catalog
    renderBooks();

    // 3. Initial update of shopping cart UI
    updateCartUI();

    // 4. Setup all interactive event listeners
    setupEventListeners();
}

// ==========================================================================
// 5. LOCALSTORAGE PERSISTENCE
// ==========================================================================
function saveCartToStorage() {
    localStorage.setItem('booknest_cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('booknest_cart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
        } catch (e) {
            cart = [];
        }
    }
}

function saveUserToStorage(user) {
    currentUser = user;
    if (user) {
        localStorage.setItem('booknest_user', JSON.stringify(user));
    } else {
        localStorage.removeItem('booknest_user');
    }
    updateUserAuthUI();
}

function loadUserFromStorage() {
    const savedUser = localStorage.getItem('booknest_user');
    if (savedUser) {
        try {
            currentUser = JSON.parse(savedUser);
        } catch (e) {
            currentUser = null;
        }
    }
    updateUserAuthUI();
}

function updateUserAuthUI() {
    if (currentUser && currentUser.name) {
        authBtnText.textContent = `Hi, ${currentUser.name.split(' ')[0]}`;
        authBtn.title = "Click to Log Out";
    } else {
        authBtnText.textContent = "Login";
        authBtn.title = "Login or Create Account";
    }
}

// ==========================================================================
// 6. EVENT LISTENERS SETUP
// ==========================================================================
function setupEventListeners() {
    // --- Mobile Hamburger Menu ---
    hamburgerBtn.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });

    // Close mobile nav menu when any nav link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
        });
    });

    // --- Search Input Listener (Real-time Filtering) ---
    bookSearchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        clearSearchBtn.style.display = searchQuery ? 'block' : 'none';
        renderBooks();
    });

    // Clear Search Button
    clearSearchBtn.addEventListener('click', () => {
        bookSearchInput.value = '';
        searchQuery = '';
        clearSearchBtn.style.display = 'none';
        bookSearchInput.focus();
        renderBooks();
    });

    // --- Category Filter Tabs ---
    categoryFilters.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;

        // Update active tab styles
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update category state & re-render
        selectedCategory = btn.getAttribute('data-category');
        renderBooks();
    });

    // Footer category link clicks
    document.querySelectorAll('.category-link').forEach(link => {
        link.addEventListener('click', (e) => {
            const cat = link.getAttribute('data-cat');
            selectedCategory = cat;
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.classList.toggle('active', b.getAttribute('data-category') === cat);
            });
            renderBooks();
        });
    });

    // Reset Filters Button
    resetFiltersBtn.addEventListener('click', () => {
        bookSearchInput.value = '';
        searchQuery = '';
        clearSearchBtn.style.display = 'none';
        selectedCategory = 'all';
        document.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.toggle('active', b.getAttribute('data-category') === 'all');
        });
        renderBooks();
    });

    // Quick Add button on featured hero banner
    const quickAddHeroBtn = document.querySelector('.quick-add-btn');
    if (quickAddHeroBtn) {
        quickAddHeroBtn.addEventListener('click', () => {
            const bookId = parseInt(quickAddHeroBtn.getAttribute('data-id'), 10);
            addToCart(bookId);
        });
    }

    // --- Cart Drawer Controls ---
    cartBtn.addEventListener('click', openCartDrawer);
    closeCartBtn.addEventListener('click', closeCartDrawer);
    cartOverlay.addEventListener('click', closeCartDrawer);
    startShoppingBtn.addEventListener('click', () => {
        closeCartDrawer();
        window.location.hash = '#books';
    });

    // Clear Cart Action
    clearCartBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        if (confirm('Are you sure you want to clear your entire cart?')) {
            cart = [];
            saveCartToStorage();
            updateCartUI();
            showToast('🗑️ Cart has been cleared');
        }
    });

    // --- Checkout Flow Controls ---
    checkoutBtn.addEventListener('click', openCheckoutModal);
    closeCheckoutBtn.addEventListener('click', closeCheckoutModal);
    checkoutModalBackdrop.addEventListener('click', (e) => {
        if (e.target === checkoutModalBackdrop) closeCheckoutModal();
    });

    checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    successDoneBtn.addEventListener('click', closeSuccessModal);

    // --- Auth Modal (Login / Sign Up) ---
    authBtn.addEventListener('click', () => {
        if (currentUser) {
            // If logged in, clicking acts as logout confirmation
            if (confirm(`Logged in as ${currentUser.name}. Do you want to log out?`)) {
                saveUserToStorage(null);
                showToast('👋 You have been logged out.');
            }
        } else {
            openAuthModal();
        }
    });

    closeAuthBtn.addEventListener('click', closeAuthModal);
    authModalBackdrop.addEventListener('click', (e) => {
        if (e.target === authModalBackdrop) closeAuthModal();
    });

    // Auth tab switching
    tabLogin.addEventListener('click', () => switchAuthTab('login'));
    tabSignup.addEventListener('click', () => switchAuthTab('signup'));

    loginForm.addEventListener('submit', handleLoginSubmit);
    signupForm.addEventListener('submit', handleSignupSubmit);

    // --- Contact Form Submission ---
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contactName').value.trim();
        showToast(`✉️ Thank you ${name}! Your message has been sent.`);
        contactForm.reset();
    });

    // --- Newsletter Form Submission ---
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('🎉 Subscribed to BookNest Student Newsletter!');
        newsletterForm.reset();
    });
}

// ==========================================================================
// 7. BOOKS CATALOG RENDERING & FILTERING
// ==========================================================================
/**
 * Filters the book dataset by search query & category, and dynamically renders cards.
 */
function renderBooks() {
    // Array filter method: Combines category filtering and keyword search
    const filtered = BOOKS_DATA.filter(book => {
        // Category check
        const matchesCategory = (selectedCategory === 'all') || 
                                (book.category.toLowerCase() === selectedCategory.toLowerCase());
        
        // Search query check (search in title or author)
        const matchesSearch = searchQuery === '' ||
                              book.title.toLowerCase().includes(searchQuery) ||
                              book.author.toLowerCase().includes(searchQuery);

        return matchesCategory && matchesSearch;
    });

    // Update results count indicator
    resultsCount.textContent = `Showing ${filtered.length} of ${BOOKS_DATA.length} books`;

    // Clear previous grid contents
    booksGrid.innerHTML = '';

    if (filtered.length === 0) {
        emptyBooksState.style.display = 'block';
    } else {
        emptyBooksState.style.display = 'none';

        // Render each book item card
        filtered.forEach(book => {
            const card = createBookCard(book);
            booksGrid.appendChild(card);
        });
    }
}

/**
 * Constructs a single book card DOM element using Template Literals.
 * @param {Object} book - The book data object
 * @returns {HTMLElement} - The created card container
 */
function createBookCard(book) {
    const card = document.createElement('article');
    card.className = 'book-card';
    card.setAttribute('data-id', book.id);

    // Generate star string (e.g. ★★★★★)
    const fullStars = '★'.repeat(Math.floor(book.rating));

    card.innerHTML = `
        <div class="book-cover-wrap">
            <img 
                src="${book.image}" 
                alt="${escapeHTML(book.title)} Cover" 
                class="book-cover-img"
                loading="lazy"
                onerror="this.src='https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=500&q=80'"
            >
            <span class="book-category-tag">${escapeHTML(book.category)}</span>
        </div>
        <div class="book-details">
            <div class="book-rating">
                <span>${fullStars}</span>
                <span>(${book.rating})</span>
            </div>
            <h3 class="book-title" title="${escapeHTML(book.title)}">${escapeHTML(book.title)}</h3>
            <p class="book-author">by ${escapeHTML(book.author)}</p>
            <div class="book-card-footer">
                <span class="book-price">$${book.price.toFixed(2)}</span>
                <button type="button" class="btn-add-cart" data-id="${book.id}">
                    <span class="cart-btn-icon">🛒</span>
                    <span>Add to Cart</span>
                </button>
            </div>
        </div>
    `;

    // Attach Add to Cart event listener
    const addBtn = card.querySelector('.btn-add-cart');
    addBtn.addEventListener('click', () => {
        addToCart(book.id);
        
        // Button feedback animation
        addBtn.classList.add('added');
        addBtn.innerHTML = `<span>✓ Added</span>`;
        setTimeout(() => {
            addBtn.classList.remove('added');
            addBtn.innerHTML = `<span class="cart-btn-icon">🛒</span><span>Add to Cart</span>`;
        }, 1200);
    });

    return card;
}

// ==========================================================================
// 8. SHOPPING CART LOGIC (ADD, REMOVE, UPDATE QUANTITY, TOTALS)
// ==========================================================================

/**
 * Adds a book to the shopping cart by ID, or increments quantity if already present.
 * @param {number} bookId 
 */
function addToCart(bookId) {
    const book = BOOKS_DATA.find(b => b.id === bookId);
    if (!book) return;

    // Check if book already exists in cart
    const existingIndex = cart.findIndex(item => item.id === bookId);

    if (existingIndex > -1) {
        // Increment quantity
        cart[existingIndex].quantity += 1;
    } else {
        // Add new item with quantity = 1
        cart.push({
            ...book,
            quantity: 1
        });
    }

    saveCartToStorage();
    updateCartUI();
    showToast(`🛒 "${book.title}" added to cart!`);
}

/**
 * Increases quantity of an item in the cart.
 * @param {number} bookId 
 */
function increaseCartQuantity(bookId) {
    const item = cart.find(item => item.id === bookId);
    if (item) {
        item.quantity += 1;
        saveCartToStorage();
        updateCartUI();
    }
}

/**
 * Decreases quantity of an item in the cart, removing it if quantity reaches 0.
 * @param {number} bookId 
 */
function decreaseCartQuantity(bookId) {
    const itemIndex = cart.findIndex(item => item.id === bookId);
    if (itemIndex > -1) {
        if (cart[itemIndex].quantity > 1) {
            cart[itemIndex].quantity -= 1;
        } else {
            // Remove from cart
            cart.splice(itemIndex, 1);
        }
        saveCartToStorage();
        updateCartUI();
    }
}

/**
 * Removes an entire item line from the cart.
 * @param {number} bookId 
 */
function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    saveCartToStorage();
    updateCartUI();
    showToast('🗑️ Item removed from cart');
}

/**
 * Updates all shopping cart UI components (navbar count, drawer list, totals).
 */
function updateCartUI() {
    // 1. Calculate Total Items Count using Array.reduce
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    // 2. Calculate Total Cart Price using Array.reduce
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // 3. Update Badges & Counts
    cartCountBadge.textContent = totalCount;
    drawerCartCount.textContent = totalCount;

    // 4. Update Price Displays
    const formattedPrice = `$${subtotal.toFixed(2)}`;
    cartSubtotal.textContent = formattedPrice;
    cartTotal.textContent = formattedPrice;

    // 5. Render Cart Items List
    cartItemsList.innerHTML = '';

    if (cart.length === 0) {
        emptyCartDisplay.style.display = 'block';
        cartFooter.style.display = 'none';
    } else {
        emptyCartDisplay.style.display = 'none';
        cartFooter.style.display = 'block';

        cart.forEach(item => {
            const itemElement = createCartItemElement(item);
            cartItemsList.appendChild(itemElement);
        });
    }
}

/**
 * Creates DOM element for a single cart item row in the slide-out drawer.
 * @param {Object} item - Cart item object
 * @returns {HTMLElement}
 */
function createCartItemElement(item) {
    const li = document.createElement('li');
    li.className = 'cart-item';

    const itemTotal = (item.price * item.quantity).toFixed(2);

    li.innerHTML = `
        <img src="${item.image}" alt="${escapeHTML(item.title)}" class="cart-item-img">
        <div class="cart-item-info">
            <h4 class="cart-item-title">${escapeHTML(item.title)}</h4>
            <p class="cart-item-author">by ${escapeHTML(item.author)}</p>
            <span class="cart-item-price">$${item.price.toFixed(2)}</span>
        </div>
        <div class="cart-item-controls">
            <div class="qty-stepper">
                <button type="button" class="qty-btn btn-decrease" aria-label="Decrease quantity">−</button>
                <span class="qty-number">${item.quantity}</span>
                <button type="button" class="qty-btn btn-increase" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="btn-remove-item" title="Remove item" aria-label="Remove item">
                🗑️ Remove
            </button>
        </div>
    `;

    // Hook events for buttons inside this row
    li.querySelector('.btn-decrease').addEventListener('click', () => decreaseCartQuantity(item.id));
    li.querySelector('.btn-increase').addEventListener('click', () => increaseCartQuantity(item.id));
    li.querySelector('.btn-remove-item').addEventListener('click', () => removeFromCart(item.id));

    return li;
}

// ==========================================================================
// 9. DRAWER & MODAL CONTROLLERS
// ==========================================================================
function openCartDrawer() {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeCartDrawer() {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// --- Checkout Modal Flow ---
function openCheckoutModal() {
    if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
    }

    closeCartDrawer();

    // Populate order summary preview in checkout modal
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const formatted = `$${subtotal.toFixed(2)}`;

    checkoutTotalCount.textContent = `${totalCount} item(s)`;
    checkoutFinalAmount.textContent = formatted;
    btnTotalText.textContent = subtotal.toFixed(2);

    checkoutItemsPreview.innerHTML = cart.map(item => `
        <div class="checkout-item-row">
            <span>${escapeHTML(item.title)} (x${item.quantity})</span>
            <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
        </div>
    `).join('');

    // Pre-fill user info if logged in
    if (currentUser) {
        document.getElementById('shippingName').value = currentUser.name || '';
        document.getElementById('shippingEmail').value = currentUser.email || '';
    }

    checkoutModalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCheckoutModal() {
    checkoutModalBackdrop.classList.remove('active');
    document.body.style.overflow = '';
}

function handleCheckoutSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('shippingName').value.trim();
    const address = document.getElementById('shippingAddress').value.trim();
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Generate random mock order ID
    const randomOrderId = '#BN-' + Math.floor(10000 + Math.random() * 90000);

    // Populate receipt confirmation
    receiptOrderId.textContent = randomOrderId;
    receiptCustomerName.textContent = name;
    receiptAddress.textContent = address;
    receiptTotal.textContent = `$${subtotal.toFixed(2)}`;

    // Clear cart after order placement
    cart = [];
    saveCartToStorage();
    updateCartUI();

    // Switch from checkout modal to success modal
    closeCheckoutModal();
    checkoutForm.reset();

    orderSuccessModalBackdrop.classList.add('active');
}

function closeSuccessModal() {
    orderSuccessModalBackdrop.classList.remove('active');
    document.body.style.overflow = '';
}

// --- Auth Modal (Login / Sign Up) ---
function openAuthModal() {
    authModalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeAuthModal() {
    authModalBackdrop.classList.remove('active');
    document.body.style.overflow = '';
}

function switchAuthTab(tab) {
    if (tab === 'login') {
        tabLogin.classList.add('active');
        tabSignup.classList.remove('active');
        loginForm.style.display = 'block';
        signupForm.style.display = 'none';
    } else {
        tabSignup.classList.add('active');
        tabLogin.classList.remove('active');
        signupForm.style.display = 'block';
        loginForm.style.display = 'none';
    }
}

function handleLoginSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const mockName = email.split('@')[0].replace(/[._]/g, ' ');
    const capitalizedName = mockName.charAt(0).toUpperCase() + mockName.slice(1);

    saveUserToStorage({
        name: capitalizedName,
        email: email
    });

    closeAuthModal();
    loginForm.reset();
    showToast(`👋 Welcome back, ${capitalizedName}!`);
}

function handleSignupSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();

    saveUserToStorage({
        name: name,
        email: email
    });

    closeAuthModal();
    signupForm.reset();
    showToast(`🎉 Account created! Welcome, ${name}.`);
}

// ==========================================================================
// 10. TOAST NOTIFICATION UTILITY
// ==========================================================================
let toastTimer = null;

function showToast(message) {
    if (toastTimer) clearTimeout(toastTimer);

    toastMessage.textContent = message;
    toastNotification.classList.add('show');

    toastTimer = setTimeout(() => {
        toastNotification.classList.remove('show');
    }, 2800);
}

/**
 * XSS sanitization helper to escape special HTML characters.
 */
function escapeHTML(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// ==========================================================================
// 11. INITIALIZE APP ON DOM READY
// ==========================================================================
document.addEventListener('DOMContentLoaded', init);
