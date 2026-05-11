document.addEventListener('DOMContentLoaded', () => {
    const selectionView = document.getElementById('selection-view');
    const quoteView = document.getElementById('quote-view');
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');
    const backBtn = document.getElementById('back-btn');
    const moodButtons = document.querySelectorAll('.mood-btn');
    
    let quotesData = null;

    // Load Database
    async function loadQuotes() {
        try {
            const response = await fetch('quotes_db.json');
            if (!response.ok) throw new Error('Network response was not ok');
            quotesData = await response.json();
            console.log('Database loaded');
        } catch (error) {
            console.error('Failed to load quotes:', error);
            alert('データの読み込みに失敗しました。');
        }
    }

    function switchView(fromView, toView) {
        fromView.classList.remove('active');
        setTimeout(() => {
            fromView.style.display = 'none';
            toView.style.display = 'flex';
            setTimeout(() => {
                toView.classList.add('active');
            }, 50);
        }, 500);
    }

    function showQuote(mood) {
        if (!quotesData) return;

        let categoryQuotes;
        if (mood === 'general') {
            const allCats = Object.keys(quotesData);
            const randomCat = allCats[Math.floor(Math.random() * allCats.length)];
            categoryQuotes = quotesData[randomCat];
        } else {
            categoryQuotes = quotesData[mood];
        }

        if (!categoryQuotes || categoryQuotes.length === 0) {
            categoryQuotes = quotesData['general'];
        }

        const randomQuote = categoryQuotes[Math.floor(Math.random() * categoryQuotes.length)];
        
        // Update content
        quoteText.textContent = `「${randomQuote.quote}」`;
        quoteAuthor.textContent = `— ${randomQuote.author}`;

        // Switch to Quote View
        switchView(selectionView, quoteView);
    }

    // Event Listeners
    moodButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const mood = btn.getAttribute('data-mood');
            showQuote(mood);
        });

        // Touch feedback for mobile
        btn.addEventListener('touchstart', () => {
            btn.style.transform = 'scale(0.95)';
        }, { passive: true });
        
        btn.addEventListener('touchend', () => {
            btn.style.transform = '';
        }, { passive: true });
    });

    backBtn.addEventListener('click', () => {
        switchView(quoteView, selectionView);
    });

    loadQuotes();
});
