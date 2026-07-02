// Initialization of Tailwind custom colors theme settings
tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            "colors": {
                "primary": "#a04100",
                "primary-container": "#ff6b00",
                "background": "#f9f9f9",
                "on-surface": "#1a1c1c",
                "on-surface-variant": "#5a4136",
                "outline-variant": "#e2bfb0",
                "surface-container": "#eeeeee"
            },
            "borderRadius": { "DEFAULT": "0.25rem", "lg": "1rem", "xl": "1.5rem", "2xl": "2rem", "full": "9999px" },
            "spacing": { "margin-desktop": "40px", "md": "24px", "margin-mobile": "16px", "xs": "4px", "xl": "80px", "base": "8px", "lg": "48px", "gutter": "20px", "sm": "12px" },
            "fontFamily": { "headline-xl": ["Plus Jakarta Sans"], "headline-lg": ["Plus Jakarta Sans"], "headline-md": ["Plus Jakarta Sans"], "body-md": ["Be Vietnam Pro"] },
            "fontSize": {
                "headline-xl": ["48px", {"lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "800"}],
                "headline-lg": ["32px", {"lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700"}],
                "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "700"}],
                "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}]
            }
        },
    },
};

const foodInput = document.getElementById('food-input');
const chipsContainer = document.getElementById('chips-container');
const wheel = document.getElementById('wheel');
const spinButton = document.getElementById('spin-button');
const mainInterface = document.getElementById('main-interface');
const popupContainer = document.getElementById('popup-container');

// Cinematic Nodes
const cinematicModal = document.getElementById('cinematic-modal');
const promptScreen = document.getElementById('prompt-screen');
const recipeScreen = document.getElementById('recipe-screen');
const chosenFoodTitle = document.getElementById('chosen-food-title');
const dishIcon = document.getElementById('dish-icon');
const ingredientsList = document.getElementById('ingredients-list');
const stepsList = document.getElementById('steps-list');

let foods = ['Sushi', 'Burgers', 'Thai Food'];
let isSpinning = false;
let targetedFood = "";

const recipes = {
    'Sushi': { icon: 'lunch_dining', ingredients: ['2 cups Sushi rice', '4 Nori sheets', '200g Fresh salmon', '1 Avocado', '4 tbsp Rice vinegar'], steps: ['Prepare seasoned rice.', 'Place nori on bamboo mat.', 'Spread rice thinly.', 'Add fillings and roll.', 'Slice cleanly with a wet knife.'] },
    'Burgers': { icon: 'skillet', ingredients: ['500g Ground beef', '4 Brioche buns', 'Cheddar cheese', 'Lettuce & Tomato', 'Secret sauce'], steps: ['Form 4 beef patties.', 'Season with salt and pepper.', 'Grill 3 mins per side.', 'Melt cheese on top.', 'Assemble on toasted buns.'] },
    'Thai Food': { icon: 'ramen_dining', ingredients: ['200g Rice noodles', '100g Tofu or Shrimp', '2 Eggs', 'Pad Thai sauce', 'Peanuts'], steps: ['Soak noodles until soft.', 'Stir-fry protein in wok.', 'Add eggs and scramble.', 'Toss in noodles and sauce.', 'Garnish with peanuts and serve.'] }
};

function getRecipeForFood(foodName) {
    if (recipes[foodName]) return recipes[foodName];
    return {
        icon: 'restaurant',
        ingredients: [`Fresh components for custom ${foodName}`, 'Chef selection premium seasoning', 'Base proteins or organic alternates', 'Selected aromatics & greens'],
        steps: [`Prep and clean your raw core elements for the ${foodName}.`, 'Bring cooking workspace pans to medium active heat.', `Incorporate customized selection variables until flavors lock down structural boundaries.`, 'Serve immediately on a beautiful tray!']
    };
}

function updateWheel() {
    wheel.innerHTML = '';
    const count = foods.length;
    if (count === 0) {
        wheel.innerHTML = `<div class="absolute inset-0 flex items-center justify-center opacity-30 text-xs font-bold">Add your cravings</div>`;
        return;
    }
    const angleStep = 360 / count;
    foods.forEach((food, index) => {
        const rotation = angleStep * index;
        const slice = document.createElement('div');
        slice.className = 'absolute inset-0 flex items-center justify-center origin-center';
        slice.style.transform = `rotate(${rotation}deg)`;
        
        const colorClass = index % 2 === 0 ? 'fill-white/30' : 'fill-white/10';
        slice.innerHTML = `
            <svg viewBox="0 0 100 100" class="absolute w-full h-full">
                <path d="M 50 50 L ${50 + 50 * Math.cos((angleStep*index - 90)*Math.PI/180)} ${50 + 50 * Math.sin((angleStep*index - 90)*Math.PI/180)} A 50 50 0 0 1 ${50 + 50 * Math.cos((angleStep*(index+1) - 90)*Math.PI/180)} ${50 + 50 * Math.sin((angleStep*(index+1) - 90)*Math.PI/180)} Z" class="${colorClass} stroke-white/40 stroke-[0.5]"/>
            </svg>
            <div class="absolute left-[52%] origin-left font-bold text-on-surface text-[10px] md:text-sm truncate max-w-[100px]" style="transform: rotate(${angleStep / 2}deg)">${food}</div>`;
        wheel.appendChild(slice);
    });
}

function renderChips() {
    chipsContainer.innerHTML = '';
    foods.forEach(food => {
        const chip = document.createElement('div');
        chip.className = 'liquid-glass-button px-4 py-2 rounded-xl flex items-center gap-2 font-bold text-sm pointer-events-auto';
        chip.innerHTML = `<span>${food}</span><button onclick="removeFood('${food}')" class="material-symbols-outlined text-sm hover:text-primary">close</button>`;
        chipsContainer.appendChild(chip);
    });
}

function addFood() {
    const val = foodInput.value.trim();
    if (val && !foods.includes(val)) {
        foods.push(val);
        renderChips();
        updateWheel();
        resetSpin();
    }
    foodInput.value = '';
}

function removeFood(text) {
    foods = foods.filter(f => f !== text);
    renderChips();
    updateWheel();
    resetSpin();
}

function showPopupNotification(foodName) {
    const toast = document.createElement('div');
    toast.className = 'toast-popup pointer-events-auto shadow-2xl rounded-2xl border border-white/60 p-md flex items-center gap-md min-w-[280px]';
    toast.style.background = 'rgba(255, 255, 255, 0.85)';
    toast.style.backdropFilter = 'blur(16px) saturate(180%)';
    toast.innerHTML = `
        <div class="w-10 h-10 rounded-xl bg-primary-container/20 flex items-center justify-center text-primary-container"><span class="material-symbols-outlined font-bold">local_dining</span></div>
        <div class="text-left flex-grow">
            <h5 class="font-bold text-sm text-on-surface">Winner Decided!</h5>
            <p class="text-xs text-on-surface-variant">Time to devour some <strong>${foodName}</strong>!</p>
        </div>`;
    popupContainer.appendChild(toast);
    setTimeout(() => { toast.remove(); }, 5000);
}

function spinWheel() {
    if (isSpinning || foods.length < 1) return;
    
    isSpinning = true;
    spinButton.disabled = true;

    const wheelEnergy = document.getElementById('wheel-energy');
    const wheelFlash = document.getElementById('wheel-flash');
    const inputCol = document.getElementById('input-controls-column');
    const appHeader = document.getElementById('app-header');
    const heroText = document.getElementById('hero-text-block');

    // Activate structural charging-shakes and dim background components
    wheelEnergy.style.opacity = '0.7';
    wheel.parentElement.classList.add('wheel-charging');
    inputCol.classList.add('cinema-dim-world');
    appHeader.classList.add('cinema-dim-world');
    heroText.classList.add('cinema-dim-world');

    const spins = 7 + Math.random() * 4; 
    const totalRotation = spins * 360 + Math.floor(Math.random() * 360);
    wheel.style.transform = `rotate(${totalRotation}deg)`;
    
    setTimeout(() => {
        const count = foods.length;
        const sliceSize = 360 / count;
        const pointerAngle = (360 - (totalRotation % 360)) % 360;
        const winnerIndex = Math.floor(pointerAngle / sliceSize);
        
        targetedFood = foods[winnerIndex];

        // Explode flash lens overlay internally
        wheelFlash.style.opacity = '1';
        setTimeout(() => { wheelFlash.style.opacity = '0'; }, 150);

        wheel.parentElement.classList.remove('wheel-charging');
        wheelEnergy.style.opacity = '0';
        
        showPopupNotification(targetedFood);

        // Transition over smoothly to flying star asset sequence launcher
        setTimeout(() => {
            openCinematicWishModal(targetedFood);
        }, 150);

        isSpinning = false;
        spinButton.disabled = false;
    }, 4500);
}

function openCinematicWishModal(foodName) {
    chosenFoodTitle.textContent = foodName;
    const recipeData = getRecipeForFood(foodName);
    dishIcon.textContent = recipeData.icon;
    
    recipeScreen.classList.add('hidden');
    promptScreen.classList.remove('hidden');
    
    document.getElementById('modal-card').classList.add('hidden');
    document.getElementById('glow-burst').classList.add('hidden');
    
    cinematicModal.classList.remove('hidden');

    // Ignite shoot sequence path
    const star = document.getElementById('flying-star');
    star.classList.remove('animate-meteor-fly');
    void star.offsetWidth; 
    star.classList.add('animate-meteor-fly');

    // Star hits center cross section (1.2 Seconds Later)
    setTimeout(() => {
        const flash = document.getElementById('impact-flash');
        flash.classList.remove('animate-impact-flash');
        void flash.offsetWidth;
        flash.classList.add('animate-impact-flash');

        document.getElementById('glow-burst').classList.remove('hidden');
        document.getElementById('modal-card').classList.remove('hidden');
    }, 1200);
}

function revealRecipeSteps() {
    const recipeData = getRecipeForFood(targetedFood);
    
    ingredientsList.innerHTML = recipeData.ingredients.map(ing => `
        <li class="flex items-center gap-2">
            <span class="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
            <span>${ing}</span>
        </li>`).join('');

    stepsList.innerHTML = recipeData.steps.map((step, i) => `
        <li class="flex gap-2 items-start">
            <span class="flex-shrink-0 w-5 h-5 rounded bg-amber-400/10 border border-amber-400/30 flex items-center justify-center font-bold text-xs text-amber-400">${i+1}</span>
            <p class="text-gray-300">${step}</p>
        </li>`).join('');

    promptScreen.classList.add('hidden');
    recipeScreen.classList.remove('hidden');
}

function closeCinematicModal() {
    cinematicModal.classList.add('hidden');
    resetSpin();
}

function resetSpin() {
    const inputCol = document.getElementById('input-controls-column');
    const appHeader = document.getElementById('app-header');
    const heroText = document.getElementById('hero-text-block');

    inputCol.classList.remove('cinema-dim-world');
    appHeader.classList.remove('cinema-dim-world');
    heroText.classList.remove('cinema-dim-world');

    wheel.style.transition = 'none';
    wheel.style.transform = 'rotate(0deg)';
    setTimeout(() => { wheel.style.transition = 'transform 4.5s cubic-bezier(0.2, 0.8, 0.1, 1)'; }, 50);
}

foodInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') addFood(); });
renderChips();
updateWheel();