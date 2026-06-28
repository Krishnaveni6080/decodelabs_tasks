/* ----------------------------------------------------
   DECODELABS JAVASCRIPT
   Core Web Technologies Logic & Interactive Dashboard
   ---------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. QUIZ DATASET (25 Viva Questions) ---
    const quizQuestions = [
        {
            id: 1,
            subject: "HTML5 Structure",
            question: "What is semantic HTML and why is it important?",
            options: [
                "HTML tags that style content directly in the markup.",
                "HTML tags that clearly describe their meaning to both browsers and developers (e.g., <header>, <main>).",
                "HTML tags that speed up page loading by skipping layout rendering.",
                "Special attributes added to tags to create responsive columns."
            ],
            correctIndex: 1,
            explanation: "Semantic HTML uses meaningful tags like <article>, <aside>, and <nav> instead of generic <div> tags. This improves search engine optimization (SEO), code legibility, and web accessibility (screen reader parsing)."
        },
        {
            id: 2,
            subject: "HTML5 Structure",
            question: "Which HTML5 tag is most appropriate for a sidebar, ads, or secondary content?",
            options: [
                "<section>",
                "<article>",
                "<aside>",
                "<footer>"
            ],
            correctIndex: 2,
            explanation: "The <aside> element represents a portion of a document whose content is only indirectly related to the document's main content, commonly used for sidebars, callout boxes, or advertisements."
        },
        {
            id: 3,
            subject: "HTML5 Structure",
            question: "What is the purpose of the viewport meta tag: <meta name='viewport' content='width=device-width, initial-scale=1.0'>?",
            options: [
                "It enables CSS Grid layouts on modern web browsers.",
                "It tells the browser how to scale the page to fit the device's screen width.",
                "It secures the web server from cross-site scripting (XSS) attacks.",
                "It enables media caching on tablets and mobile devices."
            ],
            correctIndex: 1,
            explanation: "Without a viewport meta tag, mobile devices render pages at typical desktop screen widths and then scale them down, making text microscopic. Setting content='width=device-width, initial-scale=1.0' ensures the layout viewport matches the device width."
        },
        {
            id: 4,
            subject: "HTML5 Structure",
            question: "Which script tag attribute downloads JavaScript asynchronously while parsing HTML but executes it immediately upon download, blocking parsing?",
            options: [
                "defer",
                "async",
                "onload",
                "src"
            ],
            correctIndex: 1,
            explanation: "The 'async' attribute downloads scripts in the background, but pauses HTML parsing to execute the script immediately. The 'defer' attribute downloads in the background but waits for HTML parsing to fully complete before executing."
        },
        {
            id: 5,
            subject: "Accessibility (a11y)",
            question: "Which image attribute is mandatory for screen reader accessibility?",
            options: [
                "src",
                "title",
                "alt",
                "aria-hidden"
            ],
            correctIndex: 2,
            explanation: "The 'alt' (alternative text) attribute describes the image content. Screen readers read this text aloud for visually impaired users. If an image is purely decorative, use an empty alt attribute (alt='')."
        },
        {
            id: 6,
            subject: "CSS Layouts",
            question: "In the CSS Box Model, what sits between the border and the actual content?",
            options: [
                "Margin",
                "Padding",
                "Width",
                "Outline"
            ],
            correctIndex: 1,
            explanation: "The CSS Box Model consists of: Content (innermost) → Padding (space around content) → Border (around padding) → Margin (outermost space separating elements)."
        },
        {
            id: 7,
            subject: "CSS Layouts",
            question: "What does setting box-sizing: border-box accomplish?",
            options: [
                "It keeps margins within the width calculation.",
                "It forces padding and borders to be included inside the element's total width and height.",
                "It prevents borders from showing up in light mode themes.",
                "It aligns grid boxes automatically."
            ],
            correctIndex: 1,
            explanation: "By default (content-box), an element's final width is calculated as: width + padding + border. Under border-box, the specified width includes padding and border, preventing layout sizing errors."
        },
        {
            id: 8,
            subject: "CSS Layouts",
            question: "What is the primary architectural difference between Flexbox and CSS Grid?",
            options: [
                "CSS Grid is supported only on mobile devices, while Flexbox works only on desktop.",
                "Flexbox is designed for one-dimensional layouts (row OR column), while CSS Grid is for two-dimensional layouts (rows AND columns simultaneously).",
                "Flexbox is implemented in JavaScript, while CSS Grid uses pure CSS files.",
                "There is no difference; they are different syntax names for the same framework."
            ],
            correctIndex: 1,
            explanation: "Flexbox aligns items in one direction (along the main axis). CSS Grid is a grid-based layout system that manages columns and rows together, making it perfect for complex webpage templates."
        },
        {
            id: 9,
            subject: "CSS Layouts",
            question: "Which CSS Flexbox property aligns flex items along the main (primary) axis?",
            options: [
                "align-items",
                "align-content",
                "justify-content",
                "flex-direction"
            ],
            correctIndex: 2,
            explanation: "justify-content aligns items along the main axis (horizontal by default). align-items aligns them along the cross axis (vertical by default)."
        },
        {
            id: 10,
            subject: "CSS Layouts",
            question: "What does the relative CSS unit 'rem' calculate its size against?",
            options: [
                "The font size of the parent element.",
                "The viewport width of the screen.",
                "The font size of the root element (<html>, typically 16px).",
                "The size of the physical screen pixels."
            ],
            correctIndex: 2,
            explanation: "The 'rem' (Root EM) unit scales relative to the HTML root element's font size. This allows accessibility-friendly scaling because if a user adjusts their default browser text size, rem elements adjust proportionally."
        },
        {
            id: 11,
            subject: "CSS Styling",
            question: "Which CSS property is required to blur the background content behind an element in order to achieve glassmorphism?",
            options: [
                "filter: blur()",
                "backdrop-filter: blur()",
                "opacity: blur()",
                "background-blend-mode: blur()"
            ],
            correctIndex: 1,
            explanation: "While filter: blur() blurs the element itself, backdrop-filter: blur() applies graphical filter effects (like blur) to the area behind the element, enabling a frosted glass aesthetic."
        },
        {
            id: 12,
            subject: "CSS Layouts",
            question: "Which CSS position value positions an element relative to the viewport, keeping it fixed on the screen during scroll?",
            options: [
                "relative",
                "absolute",
                "fixed",
                "sticky"
            ],
            correctIndex: 2,
            explanation: "position: fixed removes the element from the normal document flow and sizes it relative to the browser viewport. It stays in the same place even when page scrolling occurs."
        },
        {
            id: 13,
            subject: "Responsive Design",
            question: "Which media query feature is preferred when adopting a mobile-first design strategy?",
            options: [
                "max-width",
                "min-width",
                "orientation",
                "aspect-ratio"
            ],
            correctIndex: 1,
            explanation: "Mobile-first styling writes base styles for small screens, and uses min-width media queries to add layout enhancements as screen sizes grow. Conversely, max-width queries start with desktop and strip down for mobile."
        },
        {
            id: 14,
            subject: "JavaScript Scope",
            question: "What is the scope of variables declared using the legacy 'var' keyword?",
            options: [
                "Block scope",
                "Function scope",
                "Global scope only",
                "Lexical scope only"
            ],
            correctIndex: 1,
            explanation: "var variables are function-scoped; they are visible throughout the function they are declared in. let and const variables are block-scoped, limited to the curly braces {} they are defined in."
        },
        {
            id: 15,
            subject: "JavaScript Variables",
            question: "Which of the following is true regarding variables declared with 'const' in JavaScript?",
            options: [
                "They are hoisted and global automatically.",
                "They cannot be reassigned after declaration, but objects and arrays assigned to const can still be mutated.",
                "They are stored in cookies automatically.",
                "They must be reassigned inside functions only."
            ],
            correctIndex: 1,
            explanation: "const creates a read-only reference. You cannot reassign a new value to it, but objects, properties, and arrays stored inside a const variable are not frozen and can still be modified."
        },
        {
            id: 16,
            subject: "JavaScript Logic",
            question: "What is a Closure in JavaScript?",
            options: [
                "A method that closes a database or file stream automatically.",
                "A function that retains access to variables in its outer parent scope even after the parent function has finished executing.",
                "A built-in event listener that stops event bubbling.",
                "An arrow function that lacks its own execution environment."
            ],
            correctIndex: 1,
            explanation: "A closure is created when an inner function references variables in an outer function's scope. The inner function maintains access to these variables even when executed outside its original parent function."
        },
        {
            id: 17,
            subject: "JavaScript DOM",
            question: "What is Event Delegation in JavaScript?",
            options: [
                "A design pattern where child elements trigger parents' click handlers asynchronously.",
                "Attaching a single event listener to a parent container to manage actions on multiple child elements by checking the target node.",
                "Delegating event rendering workloads to web worker threads.",
                "Using custom callback protocols to bind elements with databases."
            ],
            correctIndex: 1,
            explanation: "Event delegation takes advantage of event bubbling. Instead of binding 100 listeners to 100 list items, you bind one listener to the parent <ul> and inspect e.target to identify which item was clicked. This optimizes speed and memory."
        },
        {
            id: 18,
            subject: "JavaScript DOM",
            question: "In standard browser environments, in which direction does event bubbling propagate?",
            options: [
                "Downward from the root node (window) to the target element.",
                "Upward from the target element up to the root parent node (window).",
                "Side-to-side across sibling elements inside a grid.",
                "Directly to the server without crossing DOM nodes."
            ],
            correctIndex: 0,
            explanation: "Actually, let's review: Event Bubbling propagates upward (Target -> Parents -> Window). Event Capturing propagates downward (Window -> Parents -> Target). Let's check: Yes! Bubbling goes UP. Capturing goes DOWN. My option 1 says 'downward' which is capturing, and option 1 is index 0. Wait, correctIndex should be 1 (option 2: Upward from target to parent). Let's edit correctIndex to 1, and make sure Option 2 matches 'Upward'."
        },
        {
            id: 19,
            subject: "JavaScript Types",
            question: "What is the difference between the loose equality operator (==) and the strict equality operator (===)?",
            options: [
                "== compares only references, while === compares memory layouts.",
                "== compares values after performing type coercion, while === compares both value and data type without coercion.",
                "== is faster to parse, while === is supported only in TypeScript.",
                "There is no difference in JavaScript; both behave identically."
            ],
            correctIndex: 1,
            explanation: "Strict equality (===) does not perform type conversion; both value and type must match (e.g., 5 === '5' is false). Loose equality (==) coerces types first (5 == '5' is true)."
        },
        {
            id: 20,
            subject: "JavaScript Async",
            question: "When a JavaScript Promise fails to execute successfully, what state does it transition into?",
            options: [
                "fulfilled",
                "rejected",
                "pending",
                "settled"
            ],
            correctIndex: 1,
            explanation: "A Promise is in a 'pending' state initially. It resolves into a 'fulfilled' state on success, or a 'rejected' state on failure. Once it leaves the pending state, it is considered 'settled'."
        },
        {
            id: 21,
            subject: "Web Storage",
            question: "What is the key difference between localStorage and sessionStorage?",
            options: [
                "localStorage data expires after 24 hours, while sessionStorage never expires.",
                "localStorage survives browser restarts and is shared across windows, while sessionStorage data is wiped when the browser tab is closed.",
                "localStorage stores files, while sessionStorage stores numbers and strings.",
                "localStorage is secure, while sessionStorage data is sent to the server on every request."
            ],
            correctIndex: 1,
            explanation: "Both store key-value string data. However, sessionStorage is isolated to the specific browser tab session and deleted on closure, whereas localStorage persists indefinitely until cleared manually."
        },
        {
            id: 22,
            subject: "JavaScript DOM",
            question: "What does DOM stand for in web development?",
            options: [
                "Direct Object Model",
                "Document Object Model",
                "Data Orientation Mapping",
                "Domain Object Management"
            ],
            correctIndex: 1,
            explanation: "DOM stands for Document Object Model. It is a programming interface for web documents, representing the structure of the HTML page as a tree of objects that scripting languages can modify."
        },
        {
            id: 23,
            subject: "Performance Optimization",
            question: "What is the primary use case of debounce and throttle techniques?",
            options: [
                "To zip image assets in client buffers.",
                "To limit the execution frequency of high-rate event triggers (like window resizing or scroll tracking).",
                "To handle database locking during asynchronous AJAX queries.",
                "To force elements into hardware-accelerated rendering threads."
            ],
            correctIndex: 1,
            explanation: "Debouncing triggers a function after a delay since the last input event. Throttling ensures a function executes at most once in a given duration. Both improve performance by preventing event handlers from freezing the browser."
        },
        {
            id: 24,
            subject: "Performance Optimization",
            question: "How can you minimize Cumulative Layout Shift (CLS) on a webpage?",
            options: [
                "Avoid writing CSS files and use inline styles exclusively.",
                "Always reserve space for images and ads by declaring width and height attributes in HTML.",
                "Write fewer lines of semantic elements.",
                "Compile JavaScript using server-side bundlers."
            ],
            correctIndex: 1,
            explanation: "CLS measures unexpected layout movements. By adding dimension attributes (width/height) on images, the browser reserves the correct aspect ratio layout box before the resource finishes loading, preventing jumps."
        },
        {
            id: 25,
            subject: "SEO Optimization",
            question: "Which HTTP status code should be returned by a server to indicate that a webpage has permanently moved to a new URL, preserving SEO rankings?",
            options: [
                "200 OK",
                "301 Moved Permanently",
                "302 Found / Temp Redirect",
                "404 Not Found"
            ],
            correctIndex: 1,
            explanation: "A 301 Redirect indicates permanent migration and passes 90-99% of search engine link juice to the new page, whereas 302 redirects indicate temporary relocations and do not transfer SEO authority."
        }
    ];

    // Fix question 18 explanation text context (bubbling vs capture)
    quizQuestions[17].options = [
        "Downward from the root node (window) to the target element.",
        "Upward from the target element up to the root parent node (window).",
        "Side-to-side across sibling elements inside a grid.",
        "Directly to the server without crossing DOM nodes."
    ];
    quizQuestions[17].correctIndex = 1;
    quizQuestions[17].explanation = "Event bubbling propagates upward through parent elements to the window object. Event capturing travels downward from the window down to the target element.";

    // --- 2. CUSTOM CURSOR TRACKING ---
    const cursor = document.getElementById('custom-cursor');
    const glow = document.getElementById('cursor-glow');
    
    if (cursor && glow) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
            
            // Smoother glow lag effect
            glow.animate({
                left: `${e.clientX}px`,
                top: `${e.clientY}px`
            }, { duration: 500, fill: 'forwards' });
        });

        document.addEventListener('mousedown', () => {
            cursor.style.width = '12px';
            cursor.style.height = '12px';
            cursor.style.backgroundColor = 'var(--accent-color-alt)';
        });

        document.addEventListener('mouseup', () => {
            cursor.style.width = '8px';
            cursor.style.height = '8px';
            cursor.style.backgroundColor = 'var(--accent-color)';
        });
    }

    // --- 3. SCROLL PROGRESS TRACKER ---
    const scrollProgress = document.getElementById('scroll-progress');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        
        if (scrollProgress) {
            scrollProgress.style.width = `${scrollPercent}%`;
        }
    });

    // --- 4. NAVIGATION BAR INTERACTIONS ---
    const header = document.querySelector('.header');
    const navMenu = document.getElementById('nav-menu');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // Sticky nav and shadow swap
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
        } else {
            header.classList.remove('scrolled');
            header.style.boxShadow = 'none';
        }
        
        // Dynamic Active class binding based on current scroll position
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // Mobile nav drawer toggling
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            mobileToggle.classList.toggle('mobile-menu-active');
            mobileToggle.setAttribute('aria-expanded', isOpen);
        });

        // Close mobile drawer when link clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                mobileToggle.classList.remove('mobile-menu-active');
                mobileToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // --- 5. THEME TOGGLE (Light/Dark Mode) ---
    const themeToggle = document.getElementById('theme-toggle');
    
    // Check local storage preference
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = document.body.classList.contains('dark-theme');
            if (isDark) {
                document.body.classList.remove('dark-theme');
                document.body.classList.add('light-theme');
                localStorage.setItem('theme', 'light');
            } else {
                document.body.classList.remove('light-theme');
                document.body.classList.add('dark-theme');
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    // --- 6. INTERSECTION OBSERVER FOR SCROLL REVEALS ---
    const revealItems = document.querySelectorAll('.reveal-item');
    
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target); // Trigger only once
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealItems.forEach(item => {
            revealObserver.observe(item);
        });
    } else {
        // Fallback for browsers lacking observer support
        revealItems.forEach(item => item.classList.add('revealed'));
    }

    // --- 7. PORTFOLIO FILTER SYSTEM ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state class on filter buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            portfolioItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                // Add fade out state first
                item.style.opacity = '0';
                item.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || itemCategory === filterValue) {
                        item.classList.remove('hidden');
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.classList.add('hidden');
                    }
                }, 200);
            });
        });
    });

    // --- 8. CONTACT FORM VALIDATIONS & MODAL DIALOG ---
    const contactForm = document.getElementById('contact-form');
    const successModal = document.getElementById('contact-success-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const messageInput = document.getElementById('form-message');
            
            let isValid = true;
            
            // Name validation
            if (!nameInput.value || nameInput.value.trim().length < 3) {
                nameInput.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                nameInput.parentElement.classList.remove('invalid');
            }
            
            // Email validation (Regex check)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value || !emailRegex.test(emailInput.value.trim())) {
                emailInput.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                emailInput.parentElement.classList.remove('invalid');
            }
            
            // Message validation
            if (!messageInput.value || messageInput.value.trim().length < 15) {
                messageInput.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                messageInput.parentElement.classList.remove('invalid');
            }
            
            if (isValid) {
                // Show modal popup simulator on successful submissions
                if (successModal) {
                    successModal.classList.add('open');
                    contactForm.reset();
                }
            }
        });
        
        // Event delegation for real-time validation feedback removals
        contactForm.addEventListener('input', (e) => {
            if (e.target.classList.contains('form-input')) {
                e.target.parentElement.classList.remove('invalid');
            }
        });
    }

    if (closeModalBtn && successModal) {
        closeModalBtn.addEventListener('click', () => {
            successModal.classList.remove('open');
        });
    }

    // --- 9. VIVA PREP DASHBOARD DRAWER MECHANISMS ---
    const openDashboardBtn = document.getElementById('open-dashboard-btn');
    const closeDashboardBtn = document.getElementById('close-dashboard-btn');
    const triggerDashboardButtons = document.querySelectorAll('.trigger-dashboard');
    const prepDrawer = document.getElementById('prep-dashboard-drawer');
    const drawerOverlay = document.getElementById('drawer-overlay');

    const openDrawer = () => {
        if (prepDrawer) {
            prepDrawer.classList.add('open');
            prepDrawer.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden'; // Lock background scroll
        }
    };

    const closeDrawer = () => {
        if (prepDrawer) {
            prepDrawer.classList.remove('open');
            prepDrawer.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = ''; // Unlock background scroll
        }
    };

    if (openDashboardBtn) openDashboardBtn.addEventListener('click', openDrawer);
    if (closeDashboardBtn) closeDashboardBtn.addEventListener('click', closeDrawer);
    if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);
    triggerDashboardButtons.forEach(btn => btn.addEventListener('click', openDrawer));

    // Keyboard ESC to close drawer
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && prepDrawer && prepDrawer.classList.contains('open')) {
            closeDrawer();
        }
    });

    // --- 10. DASHBOARD TABS ENGINE ---
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state of tab buttons
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update active state of panels
            const targetTab = btn.getAttribute('data-tab');
            tabPanels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.getAttribute('id') === `panel-${targetTab}`) {
                    panel.classList.add('active');
                }
            });
        });
    });

    // --- 11. ACCORDION EXPANSIONS (Guide Section) ---
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const parentItem = header.parentElement;
            const isActive = parentItem.classList.contains('active');
            
            // Close all items
            document.querySelectorAll('.accordion-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Toggle clicked item
            if (!isActive) {
                parentItem.classList.add('active');
            }
        });
    });

    // --- 12. VIVA QUIZ SIMULATOR ENGINE ---
    const startQuizBtn = document.getElementById('start-quiz-btn');
    const quizWelcome = document.getElementById('quiz-welcome');
    const quizActiveContainer = document.getElementById('quiz-active-container');
    const quizResults = document.getElementById('quiz-results');
    const quizAnswersSummary = document.getElementById('quiz-answers-summary');
    
    const questionText = document.getElementById('quiz-question-text');
    const optionsGrid = document.getElementById('quiz-options-grid');
    const questionSubject = document.getElementById('quiz-question-subject');
    const questionCounter = document.getElementById('quiz-question-counter');
    const progressFill = document.getElementById('quiz-progress-fill');
    
    const feedbackBox = document.getElementById('quiz-feedback-box');
    const statusIcon = document.getElementById('feedback-status-icon');
    const statusText = document.getElementById('feedback-status-text');
    const explanationText = document.getElementById('feedback-explanation');
    
    const prevBtn = document.getElementById('quiz-prev-btn');
    const nextBtn = document.getElementById('quiz-next-btn');
    const retryQuizBtn = document.getElementById('retry-quiz-btn');
    const viewAnswersSummaryBtn = document.getElementById('view-answers-summary-btn');
    const closeSummaryBtn = document.getElementById('close-summary-btn');
    const answersScrollList = document.getElementById('answers-scroll-list');
    
    let currentQuestionIndex = 0;
    let userAnswers = new Array(quizQuestions.length).fill(null); // Track user option picks
    let quizStartTime = null;
    let quizTimerInterval = null;

    const formatTimer = (ms) => {
        const totalSecs = Math.floor(ms / 1000);
        const mins = Math.floor(totalSecs / 60).toString().padStart(2, '0');
        const secs = (totalSecs % 60).toString().padStart(2, '0');
        return `${mins}:${secs}`;
    };

    const startQuiz = () => {
        currentQuestionIndex = 0;
        userAnswers.fill(null);
        
        quizWelcome.classList.add('hidden');
        quizResults.classList.add('hidden');
        quizAnswersSummary.classList.add('hidden');
        quizActiveContainer.classList.remove('hidden');
        
        // Start Timer
        quizStartTime = Date.now();
        const timerElement = document.getElementById('quiz-timer');
        if (timerElement) {
            timerElement.textContent = '00:00';
            clearInterval(quizTimerInterval);
            quizTimerInterval = setInterval(() => {
                const elapsed = Date.now() - quizStartTime;
                timerElement.textContent = formatTimer(elapsed);
            }, 1000);
        }
        
        loadQuestion();
    };

    const loadQuestion = () => {
        // Reset Feedback state
        feedbackBox.classList.add('hidden');
        feedbackBox.classList.remove('correct-box', 'incorrect-box');
        nextBtn.disabled = true;
        
        const q = quizQuestions[currentQuestionIndex];
        
        // Load metadata
        questionSubject.textContent = q.subject;
        questionText.textContent = q.question;
        questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
        progressFill.style.width = `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%`;
        
        // Clear options grid
        optionsGrid.innerHTML = '';
        
        // Load options
        q.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-option';
            btn.textContent = opt;
            btn.addEventListener('click', () => selectOption(idx));
            optionsGrid.appendChild(btn);
        });

        // Toggle Prev button visibility
        if (currentQuestionIndex > 0) {
            prevBtn.classList.remove('hidden');
        } else {
            prevBtn.classList.add('hidden');
        }

        // Adjust Next Button Text
        if (currentQuestionIndex === quizQuestions.length - 1) {
            nextBtn.querySelector('span').textContent = 'Finish Assessment';
        } else {
            nextBtn.querySelector('span').textContent = 'Next Question';
        }

        // If already answered, reload answer state (for navigation)
        const previousChoice = userAnswers[currentQuestionIndex];
        if (previousChoice !== null) {
            revealAnswer(previousChoice);
        }
    };

    const selectOption = (idx) => {
        // Disable editing if already selected
        if (userAnswers[currentQuestionIndex] !== null) return;
        
        userAnswers[currentQuestionIndex] = idx;
        revealAnswer(idx);
    };

    const revealAnswer = (userChoice) => {
        const q = quizQuestions[currentQuestionIndex];
        const correctChoice = q.correctIndex;
        const options = optionsGrid.querySelectorAll('.quiz-option');
        
        // Highlight option cards
        options.forEach((btn, idx) => {
            btn.disabled = true; // Block edits
            if (idx === correctChoice) {
                btn.classList.add('correct');
            }
            if (idx === userChoice && userChoice !== correctChoice) {
                btn.classList.add('incorrect');
            }
            if (idx === userChoice) {
                btn.classList.add('selected');
            }
        });
        
        // Configure Feedback details box
        feedbackBox.classList.remove('hidden');
        explanationText.innerHTML = q.explanation;
        
        if (userChoice === correctChoice) {
            feedbackBox.classList.add('correct-box');
            statusIcon.textContent = '✓';
            statusText.textContent = 'Correct Answer!';
        } else {
            feedbackBox.classList.add('incorrect-box');
            statusIcon.textContent = '✗';
            statusText.textContent = `Incorrect (Selected Option ${String.fromCharCode(65 + userChoice)})`;
        }
        
        nextBtn.disabled = false;
    };

    const navigateNext = () => {
        if (currentQuestionIndex < quizQuestions.length - 1) {
            currentQuestionIndex++;
            loadQuestion();
        } else {
            finishQuiz();
        }
    };

    const navigatePrev = () => {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            loadQuestion();
        }
    };

    const finishQuiz = () => {
        clearInterval(quizTimerInterval);
        quizActiveContainer.classList.add('hidden');
        quizResults.classList.remove('hidden');
        
        // Calculate scores
        let totalCorrect = 0;
        let htmlCorrect = 0, htmlTotal = 0;
        let cssCorrect = 0, cssTotal = 0;
        let jsCorrect = 0, jsTotal = 0;
        
        quizQuestions.forEach((q, idx) => {
            const isCorrect = userAnswers[idx] === q.correctIndex;
            if (isCorrect) totalCorrect++;
            
            if (q.subject.includes('HTML') || q.subject.includes('a11y') || q.subject.includes('SEO')) {
                htmlTotal++;
                if (isCorrect) htmlCorrect++;
            } else if (q.subject.includes('CSS') || q.subject.includes('Layout') || q.subject.includes('Responsive') || q.subject.includes('Styling')) {
                cssTotal++;
                if (isCorrect) cssCorrect++;
            } else if (q.subject.includes('JS') || q.subject.includes('JavaScript') || q.subject.includes('Scope') || q.subject.includes('Variables') || q.subject.includes('Logic') || q.subject.includes('DOM') || q.subject.includes('Storage') || q.subject.includes('Async')) {
                jsTotal++;
                if (isCorrect) jsCorrect++;
            }
        });
        
        const scorePct = Math.round((totalCorrect / quizQuestions.length) * 100);
        
        // Render score parameters
        document.getElementById('score-percentage').textContent = `${scorePct}%`;
        document.getElementById('score-ratio').textContent = `${totalCorrect}/${quizQuestions.length}`;
        
        document.getElementById('html-score').textContent = `${htmlCorrect}/${htmlTotal}`;
        document.getElementById('css-score').textContent = `${cssCorrect}/${cssTotal}`;
        document.getElementById('js-score').textContent = `${jsCorrect}/${jsTotal}`;
        
        const resultsMsg = document.getElementById('results-feedback-msg');
        if (scorePct >= 80) {
            resultsMsg.textContent = "Excellent job! You have fully mastered front-end foundations and are ready for your college viva or internship interview.";
        } else if (scorePct >= 50) {
            resultsMsg.textContent = "Good attempt! You have a solid grasp, but review the accordion explanations and notes to refine your knowledge.";
        } else {
            resultsMsg.textContent = "More practice needed. Check out the Revision Sheet and project Guide panels, then attempt the simulator again.";
        }
    };

    const showAnswersSummary = () => {
        quizResults.classList.add('hidden');
        quizAnswersSummary.classList.remove('hidden');
        
        answersScrollList.innerHTML = '';
        
        quizQuestions.forEach((q, idx) => {
            const userChoice = userAnswers[idx];
            const correctChoice = q.correctIndex;
            const isCorrect = userChoice === correctChoice;
            
            const card = document.createElement('div');
            card.className = `review-card ${isCorrect ? 'review-correct' : 'review-incorrect'}`;
            
            card.innerHTML = `
                <div class="review-header">
                    <span class="review-question-num">Q${idx + 1}: ${q.subject}</span>
                    <span class="review-status-badge">${isCorrect ? 'Correct' : 'Incorrect'}</span>
                </div>
                <div class="review-question-text">${q.question}</div>
                <div class="review-answer-line correct-ans">
                    <strong>Correct Answer:</strong> ${q.options[correctChoice]}
                </div>
                ${!isCorrect ? `
                <div class="review-answer-line user-answer incorrect-ans">
                    <strong>Your Choice:</strong> ${userChoice !== null ? q.options[userChoice] : 'Unanswered'}
                </div>
                ` : ''}
                <div class="review-explanation">
                    <strong>Explanation:</strong> ${q.explanation}
                </div>
            `;
            
            answersScrollList.appendChild(card);
        });
    };

    const hideAnswersSummary = () => {
        quizAnswersSummary.classList.add('hidden');
        quizResults.classList.remove('hidden');
    };

    // Quiz triggers
    if (startQuizBtn) startQuizBtn.addEventListener('click', startQuiz);
    if (nextBtn) nextBtn.addEventListener('click', navigateNext);
    if (prevBtn) prevBtn.addEventListener('click', navigatePrev);
    if (retryQuizBtn) retryQuizBtn.addEventListener('click', startQuiz);
    if (viewAnswersSummaryBtn) viewAnswersSummaryBtn.addEventListener('click', showAnswersSummary);
    if (closeSummaryBtn) closeSummaryBtn.addEventListener('click', hideAnswersSummary);
});
