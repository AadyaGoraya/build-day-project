// Get elements
const quoteInput = document.getElementById('quoteInput');
const quoteList = document.getElementById('quoteList');
// Load quotes when page loads
window.onload = function() {
    loadQuotes();
};
// Add new quote
function addQuote() {
    const quoteText = quoteInput.value.trim();
    
    if (quoteText === '') {
        alert('Please type a quote first!');
        return;
    }
    // Get existing quotes or create empty array
    let quotes = JSON.parse(localStorage.getItem('quotes')) || [];
    // Add new quote
    quotes.push(quoteText);
    // Save back to localStorage
    localStorage.setItem('quotes', JSON.stringify(quotes));
    // Clear input and show quotes
    quoteInput.value = '';
    showQuotes();
}
// Load and show quotes
function loadQuotes() {
    showQuotes();
}
function showQuotes() {
    const quotes = JSON.parse(localStorage.getItem('quotes')) || [];
    // Clear list first
    quoteList.innerHTML = '';
    // Add each quote
    quotes.forEach(function(quote, index) {
        const li = document.createElement('li');
        li.className = 'quote-item';
        li.innerHTML = `
            <span>"${quote}"</span>
            <button class="delete-btn" onclick="deleteQuote(${index})">Delete</button>
        `;
        quoteList.appendChild(li);
    });
}
// Delete quote
function deleteQuote(index) {
    let quotes = JSON.parse(localStorage.getItem('quotes')) || [];
    quotes.splice(index, 1);
    localStorage.setItem('quotes', JSON.stringify(quotes));
    showQuotes();
}
// Add quote with Enter key
quoteInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addQuote();
    }
});