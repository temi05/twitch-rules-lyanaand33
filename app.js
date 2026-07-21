document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const body = document.body;
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const ruleCards = document.querySelectorAll('.rule-card');
    const toast = document.getElementById('toast');
    const liveTag = document.querySelector('.live-tag');

    /* ==========================================================================
       1. Theme Management (Dark / Light)
       ========================================================================== */
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'light') {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
    } else if (savedTheme === 'dark') {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
    } else if (!prefersDark) {
        // Default to dark theme unless user explicitly prefers light in OS
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
    }

    // Toggle theme handler
    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        } else {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        }
        
        // Add smooth scale rotation animation to button icon
        themeToggleBtn.style.transform = 'scale(0.8) rotate(180deg)';
        setTimeout(() => {
            themeToggleBtn.style.transform = '';
        }, 300);
    });

    /* ==========================================================================
       2. Hash Highlighting & Scrolling
       ========================================================================== */
    const highlightRuleFromHash = () => {
        const hash = window.location.hash;
        if (!hash) return;

        const ruleId = hash.substring(1); // remove '#'
        const targetCard = document.querySelector(`[data-rule="${ruleId}"]`);

        if (targetCard) {
            // Remove highlighting from all cards
            ruleCards.forEach(card => card.classList.remove('highlighted'));
            
            // Add highlighted class to target card
            targetCard.classList.add('highlighted');
            
            // Smooth scroll to card
            setTimeout(() => {
                targetCard.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }, 100);
        }
    };

    // Listen to hash change in URL
    window.addEventListener('hashchange', highlightRuleFromHash);
    
    // Initial check on load
    highlightRuleFromHash();

    /* ==========================================================================
       3. Toast Notification helper
       ========================================================================== */
    let toastTimeout;
    const showToast = (message) => {
        toast.textContent = message;
        toast.classList.add('show');
        
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    };

    /* ==========================================================================
       4. Copy Rule Links Handler
       ========================================================================== */
    ruleCards.forEach(card => {
        // Copy functionality on clicking anchor button or card (except nested links)
        card.addEventListener('click', (e) => {
            // Do not copy if user clicked an external link inside description
            if (e.target.tagName === 'A' || e.target.closest('a')) {
                return;
            }

            const ruleId = card.getAttribute('data-rule');
            const baseUrl = window.location.href.split('#')[0];
            const ruleUrl = `${baseUrl}#${ruleId}`;

            // Try to copy to clipboard
            navigator.clipboard.writeText(ruleUrl)
                .then(() => {
                    // Update hash in URL silently
                    history.pushState(null, null, `#${ruleId}`);
                    
                    // Highlight the card
                    ruleCards.forEach(c => c.classList.remove('highlighted'));
                    card.classList.add('highlighted');
                    
                    showToast(`Ссылка на правило «${card.querySelector('.rule-title').textContent}» скопирована!`);
                })
                .catch(err => {
                    console.error('Не удалось скопировать ссылку: ', err);
                    showToast('Ошибка копирования ссылки :(');
                });
        });
    });

    /* ==========================================================================
       5. Dynamic Stream Status Simulation
       ========================================================================== */
    // Simulate Twitch stream status check to look dynamic and alive
    setTimeout(() => {
        liveTag.textContent = 'CHECKING...';
        liveTag.style.backgroundColor = '#9147ff';
        
        setTimeout(() => {
            // Randomly set to ONLINE or OFFLINE for demo, or keep offline
            // Typically stream is offline, but we can set 70% offline, 30% online for liveliness
            const isLive = Math.random() < 0.3;
            
            if (isLive) {
                liveTag.textContent = 'LIVE';
                liveTag.classList.add('live');
                liveTag.style.backgroundColor = '#eb0400';
            } else {
                liveTag.textContent = 'OFFLINE';
                liveTag.classList.remove('live');
                liveTag.style.backgroundColor = '#3b3a42';
            }
        }, 1200);
    }, 800);
});
