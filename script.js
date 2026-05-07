// ============================================================
// EXPLORER HUB — script.js
// DOM Manipulation & Interactivity
// ============================================================

// ===== 1. NAVIGATION INTERACTION =====
// Highlight active navigation link when clicked
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    // Remove active class from all links
    navLinks.forEach(l => l.classList.remove('active'));
    // Add active class to clicked link
    this.classList.add('active');
  });
});

// ===== 2. NESTED NAVIGATION (DROPDOWN) =====
// Show/hide dropdown menu
const dropdownToggle = document.getElementById('dropdownToggle');
const dropdownMenu = document.getElementById('dropdownMenu');

dropdownToggle.addEventListener('click', function(e) {
  e.preventDefault();
  dropdownMenu.classList.toggle('open');
});

// Close dropdown when clicking outside
document.addEventListener('click', function(e) {
  if (!dropdownToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
    dropdownMenu.classList.remove('open');
  }
});

// ===== 3. HAMBURGER MENU (RESPONSIVE) =====
// Toggle navigation menu on small screens
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navLinksContainer = document.getElementById('navLinks');

hamburgerBtn.addEventListener('click', function() {
  navLinksContainer.classList.toggle('open');
  hamburgerBtn.classList.toggle('open');
});

// ===== 4. TEXT MANIPULATION =====
// Change paragraph text when button is clicked
const heroText = document.getElementById('heroText');
const changeTextBtn = document.getElementById('changeTextBtn');
const resetTextBtn = document.getElementById('resetTextBtn');

const originalText = heroText.textContent;
const inspirationalTexts = [
  "Life is either a daring adventure or nothing at all. Start exploring today!",
  "The world is a book, and those who do not travel read only one page.",
  "Adventure awaits around every corner. Are you ready to discover it?",
  "Collect moments, not things. Your next unforgettable experience is just a click away.",
  "Don't just exist — live, explore, and create memories that last forever."
];

let currentTextIndex = 0;

changeTextBtn.addEventListener('click', function() {
  heroText.textContent = inspirationalTexts[currentTextIndex];
  currentTextIndex = (currentTextIndex + 1) % inspirationalTexts.length;
});

resetTextBtn.addEventListener('click', function() {
  heroText.textContent = originalText;
  currentTextIndex = 0;
});

// ===== 5. LIGHT/DARK MODE =====
// Toggle between light and dark mode
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

themeToggle.addEventListener('click', function() {
  body.classList.toggle('dark-mode');
  
  // Update button text
  if (body.classList.contains('dark-mode')) {
    themeToggle.textContent = 'Light Mode';
  } else {
    themeToggle.textContent = 'Dark Mode';
  }
});

// ===== 6. INPUT AND DISPLAY =====
// Capture user input and display it on the page
const userInput = document.getElementById('userInput');
const displayInputBtn = document.getElementById('displayInputBtn');
const inputDisplay = document.getElementById('inputDisplay');
const inputText = document.getElementById('inputText');

displayInputBtn.addEventListener('click', function() {
  const value = userInput.value.trim();
  
  if (value) {
    inputText.textContent = value;
    inputDisplay.classList.remove('hidden');
    userInput.value = ''; // Clear input
  } else {
    alert('Please enter something first!');
  }
});

// Allow Enter key to submit
userInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    displayInputBtn.click();
  }
});

// ===== 7. DYNAMIC LIST =====
// Add items to list dynamically
const listInput = document.getElementById('listInput');
const addItemBtn = document.getElementById('addItemBtn');
const activityList = document.getElementById('activityList');
const emptyMsg = document.getElementById('emptyMsg');

function addActivityToList(activityName) {
  // Hide empty message
  emptyMsg.classList.add('hidden');
  
  // Create list item
  const li = document.createElement('li');
  li.textContent = activityName;
  
  // Add remove hint
  const removeHint = document.createElement('span');
  removeHint.className = 'remove-hint';
  removeHint.textContent = 'Click to remove';
  li.appendChild(removeHint);
  
  // Add to list
  activityList.appendChild(li);
  
  // Add click-to-remove functionality (requirement #8)
  li.addEventListener('click', function() {
    li.remove();
    
    // Show empty message if no items left
    if (activityList.children.length === 0) {
      emptyMsg.classList.remove('hidden');
    }
  });
}

addItemBtn.addEventListener('click', function() {
  const value = listInput.value.trim();
  
  if (value) {
    addActivityToList(value);
    listInput.value = ''; // Clear input
  } else {
    alert('Please enter an activity name!');
  }
});

// Allow Enter key to add item
listInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    addItemBtn.click();
  }
});

// ===== 8. ELEMENT REMOVAL =====
// (Already implemented above in the addActivityToList function)
// Users can click on list items to remove them

// ===== 9. SEARCH FUNCTIONALITY =====
// Filter list items as user types
const searchInput = document.getElementById('searchInput');
const noResultsMsg = document.getElementById('noResultsMsg');

searchInput.addEventListener('input', function() {
  const searchTerm = this.value.toLowerCase().trim();
  const listItems = activityList.querySelectorAll('li');
  let visibleCount = 0;
  
  listItems.forEach(item => {
    const text = item.textContent.toLowerCase();
    
    if (text.includes(searchTerm)) {
      item.style.display = 'flex';
      visibleCount++;
    } else {
      item.style.display = 'none';
    }
  });
  
  // Show/hide no results message
  if (listItems.length > 0 && visibleCount === 0) {
    noResultsMsg.classList.remove('hidden');
    emptyMsg.classList.add('hidden');
  } else {
    noResultsMsg.classList.add('hidden');
    
    // Show empty message only if list is truly empty
    if (listItems.length === 0) {
      emptyMsg.classList.remove('hidden');
    }
  }
});

// ===== 10. ACTIVITY CARDS INTERACTION =====
// Add activity to list when card button is clicked
const cardButtons = document.querySelectorAll('.btn-card');

cardButtons.forEach(button => {
  button.addEventListener('click', function() {
    const activityName = this.getAttribute('data-activity');
    
    // Check if already added
    const existingItems = Array.from(activityList.querySelectorAll('li'));
    const alreadyAdded = existingItems.some(item => 
      item.textContent.includes(activityName)
    );
    
    if (!alreadyAdded) {
      addActivityToList(activityName);
      
      // Visual feedback
      this.textContent = 'Added to List';
      this.classList.add('added');
      
      // Reset button after 2 seconds
      setTimeout(() => {
        this.textContent = '+ Add to My List';
        this.classList.remove('added');
      }, 2000);
      
      // Scroll to My List section
      document.getElementById('mylist').scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    } else {
      alert('This activity is already in your list!');
    }
  });
});

// ===== ADDITIONAL ENHANCEMENTS =====

// ===== CATEGORY FILTER (filter bar buttons + dropdown links) =====
const filterButtons = document.querySelectorAll('.btn-filter');
const dropdownFilterLinks = document.querySelectorAll('.dropdown-filter');
const allCards = document.querySelectorAll('.card');
const noCardsMsg = document.getElementById('noCardsMsg');

function filterCards(category) {
  let visibleCount = 0;

  allCards.forEach(card => {
    if (category === 'all' || card.getAttribute('data-category') === category) {
      card.style.display = 'flex';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  // Show/hide empty state message
  noCardsMsg.classList.toggle('hidden', visibleCount > 0);

  // Sync the active state on the filter bar buttons
  filterButtons.forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-filter') === category);
  });

  // Update subtitle to reflect active filter
  const subtitle = document.getElementById('activitiesSubtitle');
  if (category === 'all') {
    subtitle.textContent = 'Click a card button to add the activity to your personal list.';
  } else {
    const label = category.charAt(0).toUpperCase() + category.slice(1);
    subtitle.textContent = 'Showing ' + visibleCount + ' ' + label + ' activit' + (visibleCount === 1 ? 'y' : 'ies') + '. Click a card to add it to your list.';
  }
}

// Filter bar buttons
filterButtons.forEach(btn => {
  btn.addEventListener('click', function() {
    filterCards(this.getAttribute('data-filter'));
  });
});

// Dropdown links — filter cards and scroll to the section
dropdownFilterLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const category = this.getAttribute('data-filter');
    filterCards(category);
    dropdownMenu.classList.remove('open');
    document.getElementById('activities').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', function() {
    if (window.innerWidth <= 768) {
      navLinksContainer.classList.remove('open');
      hamburgerBtn.classList.remove('open');
    }
  });
});

// Console message
console.log('Explorer Hub loaded successfully!');
console.log('DOM manipulation features:');
console.log('- Navigation highlighting');
console.log('- Dropdown menu');
console.log('- Hamburger menu (responsive)');
console.log('- Text manipulation');
console.log('- Light/Dark mode toggle');
console.log('- Input capture & display');
console.log('- Dynamic list management');
console.log('- Element removal');
console.log('- Search/filter functionality');
console.log('- Activity cards interaction');
