/* =========================================================
   GovtAssist AI Lite — script.js
   Handles: mobile nav, dark/light mode, scheme search & filter,
   eligibility checker, AI-style chatbot, contact form, animations
   ========================================================= */

/* ---------------------------------------------------------
   1. MOBILE NAVIGATION TOGGLE
   --------------------------------------------------------- */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

/* ---------------------------------------------------------
   2. DARK / LIGHT MODE TOGGLE
   Persists user preference using localStorage
   --------------------------------------------------------- */
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Apply saved theme on page load
const savedTheme = localStorage.getItem('govtassist-theme');
if (savedTheme === 'dark') {
  body.classList.add('dark-mode');
  if (themeToggle) themeToggle.textContent = '☀️';
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('govtassist-theme', isDark ? 'dark' : 'light');
  });
}

/* ---------------------------------------------------------
   3. GOVERNMENT SCHEME DATA (sample/demo data only)
   --------------------------------------------------------- */
const schemes = [
  {
    name: 'PM Kisan Samman Nidhi',
    category: 'agriculture',
    description: 'Income support of ₹6,000 per year for small and marginal farmer families.',
    meta: 'For: Farmers'
  },
  {
    name: 'National Scholarship Portal',
    category: 'education',
    description: 'Centralized platform offering scholarships to students from various backgrounds.',
    meta: 'For: Students'
  },
  {
    name: 'Ayushman Bharat (PM-JAY)',
    category: 'health',
    description: 'Health insurance cover of up to ₹5 lakh per family per year for secondary and tertiary care.',
    meta: 'For: Economically weaker families'
  },
  {
    name: 'Pradhan Mantri Awas Yojana',
    category: 'housing',
    description: 'Affordable housing scheme providing financial assistance to build or buy a home.',
    meta: 'For: Urban & rural households'
  },
  {
    name: 'PM Kaushal Vikas Yojana',
    category: 'employment',
    description: 'Skill development training program to improve employability of youth.',
    meta: 'For: Unemployed youth'
  },
  {
    name: 'Beti Bachao Beti Padhao',
    category: 'education',
    description: 'Initiative to improve welfare and educational opportunities for the girl child.',
    meta: 'For: Girl children & families'
  },
  {
    name: 'Kisan Credit Card',
    category: 'agriculture',
    description: 'Provides farmers with affordable credit for cultivation and other needs.',
    meta: 'For: Farmers'
  },
  {
    name: 'National Pension Scheme (Senior Citizens)',
    category: 'employment',
    description: 'Retirement savings scheme offering regular pension after retirement.',
    meta: 'For: Senior citizens & workers'
  },
  {
    name: 'Janani Suraksha Yojana',
    category: 'health',
    description: 'Cash assistance for institutional delivery to reduce maternal and infant mortality.',
    meta: 'For: Pregnant women'
  }
];

/* ---------------------------------------------------------
   4. SCHEME SEARCH & FILTER LOGIC
   --------------------------------------------------------- */
const schemeResults = document.getElementById('schemeResults');
const schemeSearchInput = document.getElementById('schemeSearchInput');
const schemeSearchBtn = document.getElementById('schemeSearchBtn');
const filterChips = document.getElementById('filterChips');

let activeCategory = 'all';

// Render scheme cards into the DOM based on current search term + category
function renderSchemes() {
  if (!schemeResults) return; // Only run on index.html

  const query = schemeSearchInput.value.trim().toLowerCase();

  const filtered = schemes.filter((scheme) => {
    const matchesCategory = activeCategory === 'all' || scheme.category === activeCategory;
    const matchesQuery =
      query === '' ||
      scheme.name.toLowerCase().includes(query) ||
      scheme.description.toLowerCase().includes(query) ||
      scheme.category.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  schemeResults.innerHTML = ''; // Clear previous results

  if (filtered.length === 0) {
    schemeResults.innerHTML = `<p class="no-results">No schemes found. Try a different keyword or category.</p>`;
    return;
  }

  filtered.forEach((scheme) => {
    const card = document.createElement('div');
    card.className = 'scheme-card reveal';
    card.innerHTML = `
      <span class="tag">${scheme.category}</span>
      <h3>${scheme.name}</h3>
      <p>${scheme.description}</p>
      <div class="meta">${scheme.meta}</div>
    `;
    schemeResults.appendChild(card);
  });

  // Trigger reveal animation for newly added cards
  requestAnimationFrame(() => {
    document.querySelectorAll('.scheme-card.reveal').forEach((el) => el.classList.add('visible'));
  });
}

if (schemeSearchBtn) {
  schemeSearchBtn.addEventListener('click', renderSchemes);
}

if (schemeSearchInput) {
  // Allow searching by pressing Enter
  schemeSearchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') renderSchemes();
  });
}

if (filterChips) {
  filterChips.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      filterChips.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      activeCategory = chip.dataset.category;
      renderSchemes();
    });
  });
}

// Initial render on page load (index.html only)
renderSchemes();

/* ---------------------------------------------------------
   5. ELIGIBILITY CHECKER LOGIC
   Simple rule-based logic (no backend, purely client-side)
   --------------------------------------------------------- */
const eligibilityForm = document.getElementById('eligibilityForm');
const eligibilityResult = document.getElementById('eligibilityResult');

if (eligibilityForm) {
  eligibilityForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const age = parseInt(document.getElementById('ageInput').value, 10);
    const income = parseInt(document.getElementById('incomeInput').value, 10);
    const occupation = document.getElementById('occupationInput').value;

    const matches = [];

    // Basic rule-based matching (demo logic only)
    if (occupation === 'farmer') {
      matches.push('PM Kisan Samman Nidhi', 'Kisan Credit Card');
    }
    if (occupation === 'student') {
      matches.push('National Scholarship Portal');
    }
    if (occupation === 'unemployed' && age >= 18 && age <= 35) {
      matches.push('PM Kaushal Vikas Yojana');
    }
    if (occupation === 'senior-citizen' || age >= 60) {
      matches.push('National Pension Scheme (Senior Citizens)');
    }
    if (income > 0 && income <= 250000) {
      matches.push('Ayushman Bharat (PM-JAY)', 'Pradhan Mantri Awas Yojana');
    }

    // Remove duplicate matches
    const uniqueMatches = [...new Set(matches)];

    if (uniqueMatches.length === 0) {
      eligibilityResult.innerHTML = `
        <div class="result-box">
          <h4>No direct matches found</h4>
          <p>Based on the details provided, we couldn't find a specific match in our demo dataset.
          Try adjusting your details or explore the full scheme list above.</p>
        </div>
      `;
    } else {
      const listItems = uniqueMatches.map((m) => `<li>${m}</li>`).join('');
      eligibilityResult.innerHTML = `
        <div class="result-box">
          <h4>You may be eligible for:</h4>
          <ul>${listItems}</ul>
          <p style="margin-top:0.8rem; font-size:0.82rem;">
            Note: This is a simplified demo check, not an official eligibility decision.
          </p>
        </div>
      `;
    }
  });
}

/* ---------------------------------------------------------
   6. AI-STYLE CHATBOT (predefined responses, no backend)
   --------------------------------------------------------- */
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotWindow = document.getElementById('chatbotWindow');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSend = document.getElementById('chatbotSend');

// Open/close chat window
if (chatbotToggle && chatbotWindow) {
  chatbotToggle.addEventListener('click', () => {
    chatbotWindow.classList.toggle('hidden');
  });
}

if (chatbotClose && chatbotWindow) {
  chatbotClose.addEventListener('click', () => {
    chatbotWindow.classList.add('hidden');
  });
}

// Predefined keyword-based responses (simple rule-based "AI")
const botResponses = [
  { keywords: ['hello', 'hi', 'hey'], response: "Hello! 👋 How can I help you with government schemes today?" },
  { keywords: ['scheme', 'schemes'], response: "You can search for schemes using the 'Government Scheme Search' section above, or filter by category like agriculture, education, or health." },
  { keywords: ['eligibility', 'eligible', 'qualify'], response: "Head to the 'Eligibility Checker' section, enter your age, income, and occupation, and I'll help estimate which schemes might suit you." },
  { keywords: ['farmer', 'agriculture'], response: "For farmers, popular schemes include PM Kisan Samman Nidhi and Kisan Credit Card. Check the Agriculture filter in Scheme Search!" },
  { keywords: ['student', 'education', 'scholarship'], response: "For students, the National Scholarship Portal and Beti Bachao Beti Padhao are great starting points." },
  { keywords: ['health', 'insurance', 'medical'], response: "Ayushman Bharat (PM-JAY) provides health insurance coverage for eligible families. Try the Health filter above." },
  { keywords: ['house', 'housing', 'home'], response: "Pradhan Mantri Awas Yojana offers housing assistance. Check the Housing category in our scheme search." },
  { keywords: ['job', 'employment', 'unemployed'], response: "PM Kaushal Vikas Yojana offers skill training to boost employability. Look under the Employment filter." },
  { keywords: ['contact', 'support', 'help desk'], response: "You can reach our team via the Contact page — just click 'Contact' in the navigation bar." },
  { keywords: ['dark mode', 'theme', 'light mode'], response: "You can toggle dark/light mode using the 🌙/☀️ icon in the top navigation bar!" },
  { keywords: ['thank', 'thanks'], response: "You're welcome! 😊 Let me know if you have any other questions." },
  { keywords: ['bye', 'goodbye'], response: "Goodbye! Feel free to come back anytime you need help finding a scheme." }
];

const fallbackResponse = "I'm a simple demo assistant, so I might not have an answer for that. Try asking about 'schemes', 'eligibility', 'farmer', 'student', 'health', or 'housing'.";

// Find a matching response based on keywords in the user's message
function getBotResponse(message) {
  const lowerMsg = message.toLowerCase();
  const match = botResponses.find((entry) =>
    entry.keywords.some((keyword) => lowerMsg.includes(keyword))
  );
  return match ? match.response : fallbackResponse;
}

// Append a message bubble to the chat window
function appendMessage(text, sender) {
  const msgDiv = document.createElement('div');
  msgDiv.className = sender === 'user' ? 'user-msg' : 'bot-msg';
  msgDiv.textContent = text;
  chatbotMessages.appendChild(msgDiv);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight; // Auto-scroll to latest message
}

// Handle sending a message
function handleSendMessage() {
  const message = chatbotInput.value.trim();
  if (message === '') return;

  appendMessage(message, 'user');
  chatbotInput.value = '';

  // Simulate a short "typing" delay before bot responds
  setTimeout(() => {
    const reply = getBotResponse(message);
    appendMessage(reply, 'bot');
  }, 500);
}

if (chatbotSend) {
  chatbotSend.addEventListener('click', handleSendMessage);
}

if (chatbotInput) {
  chatbotInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') handleSendMessage();
  });
}

/* ---------------------------------------------------------
   7. CONTACT FORM (front-end only — no backend/server)
   --------------------------------------------------------- */
const contactForm = document.getElementById('contactForm');
const contactStatus = document.getElementById('contactStatus');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent actual submission since there's no backend

    const name = document.getElementById('nameInput').value.trim();

    contactStatus.textContent = `Thanks, ${name}! Your message has been noted (demo only — no data is actually sent).`;
    contactForm.reset();

    // Clear the status message after a few seconds
    setTimeout(() => {
      contactStatus.textContent = '';
    }, 6000);
  });
}

/* ---------------------------------------------------------
   8. SCROLL REVEAL ANIMATION
   Adds 'visible' class to elements as they enter the viewport
   --------------------------------------------------------- */
const revealElements = document.querySelectorAll('.feature-card, .scheme-card, .contact-info, .contact-form');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal', 'visible');
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => revealObserver.observe(el));
