// Keto Databases
const ketoDatabase = [
    { id: 'avocado', name: 'אבוקדו', emoji: '🥑', netCarbs: 2, fat: 15, protein: 2, calories: 160 },
    { id: 'eggs', name: 'ביצים', emoji: '🥚', netCarbs: 1, fat: 10, protein: 13, calories: 143 },
    { id: 'butter', name: 'חמאה', emoji: '🧈', netCarbs: 0.1, fat: 81, protein: 0.9, calories: 717 },
    { id: 'ribeye', name: 'סטייק אנטריקוט', emoji: '🥩', netCarbs: 0, fat: 22, protein: 24, calories: 291 },
    { id: 'macadamia', name: 'אגוזי מקדמיה', emoji: '🌰', netCarbs: 5, fat: 76, protein: 8, calories: 718 },
    { id: 'salmon', name: 'סלמון', emoji: '🐟', netCarbs: 0, fat: 13, protein: 20, calories: 208 },
    { id: 'bacon', name: 'בייקון', emoji: '🥓', netCarbs: 1.4, fat: 42, protein: 37, calories: 541 },
    { id: 'spinach', name: 'תרד', emoji: '🌿', netCarbs: 1.4, fat: 0.4, protein: 2.9, calories: 23 },
    { id: 'cheese', name: 'גבינת צ\'דר', emoji: '🧀', netCarbs: 1.3, fat: 33, protein: 25, calories: 403 },
    { id: 'olive-oil', name: 'שמן זית', emoji: '🫒', netCarbs: 0, fat: 100, protein: 0, calories: 884 },
    { id: 'chicken-thigh', name: 'ירך עוף', emoji: '🍗', netCarbs: 0, fat: 10, protein: 20, calories: 179 },
    { id: 'ground-beef', name: 'בקר טחון', emoji: '🥩', netCarbs: 0, fat: 20, protein: 17, calories: 257 },
    { id: 'heavy-cream', name: 'שמנת מתוקה', emoji: '🥛', netCarbs: 2.8, fat: 36, protein: 2, calories: 340 },
    { id: 'broccoli', name: 'ברוקולי', emoji: '🥦', netCarbs: 4, fat: 0.4, protein: 2.8, calories: 34 },
    { id: 'raspberries', name: 'פטל', emoji: '🍓', netCarbs: 5.5, fat: 0.7, protein: 1.2, calories: 52 },
    { id: 'almonds', name: 'שקדים', emoji: '🥜', netCarbs: 9, fat: 49, protein: 21, calories: 579 },
    { id: 'cream-cheese', name: 'גבינת שמנת', emoji: '🧈', netCarbs: 4, fat: 34, protein: 6, calories: 342 },
    { id: 'zucchini', name: 'קישוא', emoji: '🥒', netCarbs: 2.1, fat: 0.3, protein: 1.2, calories: 17 },
    { id: 'cauliflower', name: 'כרובית', emoji: '🥦', netCarbs: 3, fat: 0.3, protein: 1.9, calories: 25 },
    { id: 'pecans', name: 'פקאן', emoji: '🌰', netCarbs: 4, fat: 72, protein: 9, calories: 691 }
];

const mealsDatabase = [
    { id: 'm-keto-sandwich', name: 'כריך קטו לארוחת בוקר', emoji: '🥪', netCarbs: 8, fat: 37, protein: 31, calories: 489 },
    { id: 'm-avo-toast', name: 'טוסט אבוקדו קטו', emoji: '🍞', netCarbs: 5, fat: 21, protein: 8, calories: 230 },
    { id: 'm-salmon-pie', name: 'פשטידת סלמון קטו', emoji: '🥧', netCarbs: 9, fat: 45, protein: 25, calories: 560 },
    { id: 'm-caesar', name: 'סלט קיסר קטו', emoji: '🥗', netCarbs: 5, fat: 38, protein: 22, calories: 450 },
    { id: 'm-garlic-salmon', name: 'סלמון בחמאת שום', emoji: '🐟', netCarbs: 4, fat: 19, protein: 32, calories: 320 },
    { id: 'm-beef-stirfry', name: 'מוקפץ בקר קטו', emoji: '🥘', netCarbs: 7, fat: 14, protein: 24, calories: 257 },
    { id: 'm-philly', name: 'מחבת מסוג פילי צ\'יז קטו', emoji: '🍳', netCarbs: 2, fat: 32, protein: 28, calories: 426 },
    { id: 'm-egg-bites', name: 'מאפינס ביצים קטו', emoji: '🧁', netCarbs: 5, fat: 6, protein: 9, calories: 110 }
];

// State
let mealItems = [];
let currentDatabase = 'ingredients'; // 'ingredients' or 'meals'
let searchQuery = '';

// DOM Elements
const catalogGrid = document.getElementById('orbit-container');
const mealPlate = document.getElementById('meal-plate');
const plateItems = document.getElementById('plate-items');
const platePlaceholder = document.getElementById('plate-placeholder');
const searchInput = document.getElementById('search-input');
const btnIngredients = document.getElementById('btn-ingredients');
const btnMeals = document.getElementById('btn-meals');
const btnAddHistory = document.getElementById('btn-add-history');
const historyList = document.getElementById('history-list');

let mealHistory = [];

const statCarbs = document.getElementById('total-net-carbs');
const statFat = document.getElementById('total-fat');
const statProtein = document.getElementById('total-protein');
const statCalories = document.getElementById('total-calories');

const barCarbs = document.getElementById('bar-carbs');
const barFat = document.getElementById('bar-fat');
const barProtein = document.getElementById('bar-protein');

const ratioFat = document.getElementById('ratio-fat');
const ratioProtein = document.getElementById('ratio-protein');
const ratioCarbs = document.getElementById('ratio-carbs');

const ratioBarFat = document.getElementById('ratio-bar-fat');
const ratioBarProtein = document.getElementById('ratio-bar-protein');
const ratioBarCarbs = document.getElementById('ratio-bar-carbs');

// Initialize
function init() {
    setupEventListeners();
    renderCatalog();
    setupDragAndDrop();
    updateMacros();
}

function setupEventListeners() {
    // Search
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase();
        renderCatalog();
    });

    // Toggles
    btnIngredients.addEventListener('click', () => {
        currentDatabase = 'ingredients';
        btnIngredients.classList.add('active');
        btnMeals.classList.remove('active');
        renderCatalog();
    });

    btnMeals.addEventListener('click', () => {
        currentDatabase = 'meals';
        btnMeals.classList.add('active');
        btnIngredients.classList.remove('active');
        renderCatalog();
    });

    btnAddHistory.addEventListener('click', () => {
        if (mealItems.length > 0) {
            logMealToHistory();
        }
    });
}

function getCurrentData() {
    const data = currentDatabase === 'ingredients' ? ketoDatabase : mealsDatabase;
    if (!searchQuery) return data;
    return data.filter(item => item.name.toLowerCase().includes(searchQuery));
}

// Render Catalog in Orbit
function renderCatalog() {
    // Keep the central plate, remove old orbiting cards
    const cards = catalogGrid.querySelectorAll('.ingredient-card');
    cards.forEach(card => card.remove());

    const dataToRender = getCurrentData();

    if (dataToRender.length === 0) {
        return; // Plate still visible, just no orbiting items
    }

    const radius = 230; // Radius of the orbit from center
    const centerX = catalogGrid.offsetWidth / 2;
    const centerY = catalogGrid.offsetHeight / 2;
    const angleStep = (Math.PI * 2) / dataToRender.length;

    dataToRender.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'ingredient-card';
        card.draggable = true;

        // Tooltip data
        card.setAttribute('data-tooltip', item.name);

        // Position on circle using basic trig
        const angle = index * angleStep - Math.PI / 2; // -90deg to start at top
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        // Transform handles the exact centering of the card itself
        card.style.transform = `translate(${x}px, ${y}px)`;

        // For hover lift effect to build on base transform, we'll configure it via CSS variable
        card.style.setProperty('--base-x', `${x}px`);
        card.style.setProperty('--base-y', `${y}px`);

        // Inline CSS override for the hover since standard CSS transform will wipe out these coordinates
        card.addEventListener('mouseenter', () => {
            card.style.transform = `translate(${x}px, ${y - 10}px) scale(1.15)`;
            card.style.zIndex = '50';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = `translate(${x}px, ${y}px) scale(1)`;
            card.style.zIndex = '5';
        });

        // Pass item id and type so drop zone knows where to look
        const dragPayload = JSON.stringify({ id: item.id, type: currentDatabase });

        card.innerHTML = `
            <div class="ingredient-image-placeholder">${item.emoji}</div>
        `;

        // Drag events
        card.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('application/json', dragPayload);
            e.dataTransfer.effectAllowed = 'copy';
            setTimeout(() => card.style.opacity = '0.5', 0);
        });

        card.addEventListener('dragend', () => {
            card.style.opacity = '1';
        });

        catalogGrid.appendChild(card);
    });
}

// Setup Drag and Drop on Meal Plate
function setupDragAndDrop() {
    mealPlate.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
        mealPlate.classList.add('drag-over');
    });

    mealPlate.addEventListener('dragleave', () => {
        mealPlate.classList.remove('drag-over');
    });

    mealPlate.addEventListener('drop', (e) => {
        e.preventDefault();
        mealPlate.classList.remove('drag-over');

        try {
            const payload = JSON.parse(e.dataTransfer.getData('application/json'));
            let item;

            if (payload.type === 'ingredients') {
                item = ketoDatabase.find(i => i.id === payload.id);
            } else if (payload.type === 'meals') {
                item = mealsDatabase.find(i => i.id === payload.id);
            }

            // Fallback for old drops or bugs
            if (!item) {
                const plainId = e.dataTransfer.getData('text/plain');
                item = ketoDatabase.find(i => i.id === plainId);
            }

            if (item) {
                addMealItem(item, payload.type || 'ingredients');
            }
        } catch (err) {
            console.error("Drag drop parse error", err);
        }
    });
}

function addMealItem(item, type = 'ingredients') {
    // Generate unique instance ID
    const instanceId = Date.now().toString() + Math.random().toString(36).substring(2, 7);
    const amount = type === 'meals' ? 1 : 100;
    const mealItem = { ...item, instanceId, type, amount };

    mealItems.push(mealItem);
    renderMealPlate();
    updateMacros();
}

function updateItemAmount(instanceId, newAmount) {
    const item = mealItems.find(i => i.instanceId === instanceId);
    if (item) {
        item.amount = Number(newAmount) || 0;
        updateMacros();
        renderMealPlate();
    }
}

function removeMealItem(instanceId) {
    mealItems = mealItems.filter(item => item.instanceId !== instanceId);
    renderMealPlate();
    updateMacros();
}

function renderMealPlate() {
    plateItems.innerHTML = '';

    if (mealItems.length === 0) {
        platePlaceholder.style.opacity = '1';
    } else {
        platePlaceholder.style.opacity = '0';

        mealItems.forEach(item => {
            const li = document.createElement('li');
            li.className = 'plate-item';

            const isMeal = item.type === 'meals';
            const unit = isMeal ? 'מנות' : 'גרם';
            const baseAmount = isMeal ? 1 : 100;
            const ratio = item.amount / baseAmount;

            const r = num => Math.round(num * 10) / 10;
            const fat = r(item.fat * ratio);
            const protein = r(item.protein * ratio);
            const netCarbs = r(item.netCarbs * ratio);

            li.innerHTML = `
                <div class="plate-item-header">
                    <div class="plate-item-name">${item.emoji} ${item.name}</div>
                    <button class="plate-item-remove" onclick="removeMealItem('${item.instanceId}')" aria-label="הסר פריט">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>
                <div class="plate-item-body">
                    <div class="plate-item-amount">
                        <input type="number" class="amount-input" value="${item.amount}" min="0" step="${isMeal ? '0.5' : '10'}" onchange="updateItemAmount('${item.instanceId}', this.value)">
                        <span style="color: var(--text-muted); font-size: 0.9rem; margin-right: 0.25rem;">${unit}</span>
                    </div>
                    <div class="plate-item-macros">
                        <span>${fat}ג' ש'</span>
                        <span>${protein}ג' ח'</span>
                        <span>${netCarbs}ג' פח'</span>
                    </div>
                </div>
            `;

            plateItems.appendChild(li);
        });
    }
}

function updateMacros() {
    // Calculate totals
    const totals = mealItems.reduce((acc, item) => {
        const baseAmount = item.type === 'meals' ? 1 : 100;
        const ratio = item.amount / baseAmount;

        acc.netCarbs += item.netCarbs * ratio;
        acc.fat += item.fat * ratio;
        acc.protein += item.protein * ratio;
        acc.calories += item.calories * ratio;
        return acc;
    }, { netCarbs: 0, fat: 0, protein: 0, calories: 0 });

    // Round to 1 decimal place max
    const r = num => Math.round(num * 10) / 10;

    const totalCarbs = r(totals.netCarbs);
    const totalFat = r(totals.fat);
    const totalProtein = r(totals.protein);
    const totalCals = Math.round(totals.calories);

    statCarbs.textContent = totalCarbs + 'g';
    statFat.textContent = totalFat + 'g';
    statProtein.textContent = totalProtein + 'g';
    statCalories.textContent = totalCals;

    // Update individual progress bars (visual representation of typical absolute limits, e.g., Carbs < 30g, Protein < 100g, Fat < 150g)
    barCarbs.style.width = Math.min((totalCarbs / 30) * 100, 100) + '%';
    barFat.style.width = Math.min((totalFat / 150) * 100, 100) + '%';
    barProtein.style.width = Math.min((totalProtein / 100) * 100, 100) + '%';

    // Calculate Macros by Calories (Fat = 9kcal/g, Protein = 4kcal/g, Carbs = 4kcal/g)
    const fatCals = totalFat * 9;
    const proteinCals = totalProtein * 4;
    const carbCals = totalCarbs * 4;
    const macroCals = fatCals + proteinCals + carbCals;

    if (macroCals > 0) {
        const fatPct = Math.round((fatCals / macroCals) * 100);
        const proteinPct = Math.round((proteinCals / macroCals) * 100);
        const carbPct = Math.round((carbCals / macroCals) * 100);

        ratioFat.textContent = fatPct + '%';
        ratioProtein.textContent = proteinPct + '%';
        ratioCarbs.textContent = carbPct + '%';

        ratioBarFat.style.width = fatPct + '%';
        ratioBarProtein.style.width = proteinPct + '%';
        ratioBarCarbs.style.width = carbPct + '%';
    } else {
        ratioFat.textContent = '0%';
        ratioProtein.textContent = '0%';
        ratioCarbs.textContent = '0%';

        ratioBarFat.style.width = '0%';
        ratioBarProtein.style.width = '0%';
        ratioBarCarbs.style.width = '0%';
    }
}

// History Functions
function logMealToHistory() {
    const now = new Date();
    const hours = now.getHours();
    let mealType = "ארוחת ערב"; // Dinner default

    if (hours >= 5 && hours < 11) {
        mealType = "ארוחת בוקר"; // Breakfast
    } else if (hours >= 11 && hours < 16) {
        mealType = "ארוחת צהריים"; // Lunch
    }

    const timeString = now.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });

    // Grab current totals from the DOM safely
    const carbs = statCarbs.textContent;
    const fat = statFat.textContent;
    const protein = statProtein.textContent;
    const cals = statCalories.textContent;

    mealHistory.unshift({
        type: mealType,
        time: timeString,
        carbs, fat, protein, cals,
        itemsCount: mealItems.length
    });

    // Clear plate
    mealItems = [];
    renderMealPlate();
    updateMacros();

    renderHistory();
}

function renderHistory() {
    if (mealHistory.length === 0) {
        historyList.innerHTML = '<div style="color: var(--text-muted); text-align: center; padding: 2rem 0;">אין ארוחות שמורות היום</div>';
        return;
    }

    historyList.innerHTML = '';
    mealHistory.forEach(meal => {
        const li = document.createElement('li');
        li.className = 'history-item';
        li.innerHTML = `
            <div class="hist-top">
                <span>${meal.type} (${meal.itemsCount} פריטים)</span>
                <span class="hist-time">${meal.time}</span>
            </div>
            <div class="hist-macros">
                <span>🔥 ${meal.cals} קל'</span>
                <span>${meal.fat} ש'</span>
                <span>${meal.protein} ח'</span>
                <span>${meal.carbs} פח'</span>
            </div>
        `;
        historyList.appendChild(li);
    });
}

// Make globally available for inline onclick
window.removeMealItem = removeMealItem;
window.updateItemAmount = updateItemAmount;

// Start app
document.addEventListener('DOMContentLoaded', init);
