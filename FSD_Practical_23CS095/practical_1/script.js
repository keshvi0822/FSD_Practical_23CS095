// Votes object to keep track of current vote counts for each language
const votes = {
    javascript: 0,
    python: 0,
    java: 0,
    csharp: 0,
    cpp: 0
};

// Array of language names for easier iteration
const languages = ['javascript', 'python', 'java', 'csharp', 'cpp'];

// Vote function called when a button is clicked
function vote(language) {
    // Increment the vote count for the selected language
    votes[language]++;
    
    // Add animation to the vote count
    const countElement = document.getElementById(`${language}-count`);
    countElement.classList.add('animate');
    
    // Remove animation class after animation completes
    setTimeout(() => {
        countElement.classList.remove('animate');
    }, 500);
    
    // Update the displayed vote counts
    updateVotes();
    
    // Show feedback to user
    showVoteFeedback(language);
}

// Function to update the displayed vote counts and progress bars
function updateVotes() {
    // Calculate total votes for percentage calculations
    const totalVotes = Object.values(votes).reduce((sum, count) => sum + count, 0);
    
    // Update each language's display
    languages.forEach(language => {
        const count = votes[language];
        const percentage = totalVotes > 0 ? (count / totalVotes) * 100 : 0;
        
        // Update vote count display
        const countElement = document.getElementById(`${language}-count`);
        countElement.textContent = count;
        
        // Update progress bar
        const barElement = document.getElementById(`${language}-bar`);
        barElement.style.width = `${percentage}%`;
        
        // Add percentage tooltip
        barElement.title = `${percentage.toFixed(1)}%`;
    });
    
    // Update status text with total votes
    updateStatusText(totalVotes);
}

// Function to show feedback when user votes
function showVoteFeedback(language) {
    // Create temporary feedback element
    const feedback = document.createElement('div');
    feedback.textContent = `Voted for ${getLanguageDisplayName(language)}!`;
    feedback.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        font-weight: 600;
        z-index: 1000;
        opacity: 0;
        transform: translateX(100px);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(feedback);
    
    // Animate in
    setTimeout(() => {
        feedback.style.opacity = '1';
        feedback.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        feedback.style.opacity = '0';
        feedback.style.transform = 'translateX(100px)';
        setTimeout(() => {
            document.body.removeChild(feedback);
        }, 300);
    }, 3000);
}

// Function to get display name for languages
function getLanguageDisplayName(language) {
    const displayNames = {
        javascript: 'JavaScript',
        python: 'Python',
        java: 'Java',
        csharp: 'C#',
        cpp: 'C++'
    };
    return displayNames[language] || language;
}

// Function to update status text
function updateStatusText(totalVotes) {
    const statusElement = document.querySelector('.status-text');
    if (totalVotes === 0) {
        statusElement.textContent = 'Live voting in progress...';
    } else {
        statusElement.textContent = `Live voting in progress... (${totalVotes} total votes)`;
    }
}

// Function to simulate real-time voting from other users
function simulateRealTimeVoting() {
    // Randomly select a language to vote for
    const randomLanguage = languages[Math.floor(Math.random() * languages.length)];
    
    // Random chance (30%) that a vote comes in
    if (Math.random() < 0.3) {
        votes[randomLanguage]++;
        updateVotes();
        
        // Show subtle notification for simulated votes
        showSimulatedVoteNotification(randomLanguage);
    }
}

// Function to show notification for simulated votes
function showSimulatedVoteNotification(language) {
    const notification = document.createElement('div');
    notification.textContent = `Someone voted for ${getLanguageDisplayName(language)}!`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 20px;
        background: rgba(76, 175, 80, 0.9);
        color: white;
        padding: 10px 16px;
        border-radius: 6px;
        font-size: 0.9rem;
        z-index: 1000;
        opacity: 0;
        transform: translateX(-100px);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 2 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(-100px)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 2000);
}

// Initialize the voting system when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Initial update to set up the display
    updateVotes();
    
    // Start the real-time simulation - votes come in every 2 seconds
    setInterval(simulateRealTimeVoting, 2000);
    
    // Add keyboard shortcuts for quick voting
    document.addEventListener('keydown', function(event) {
        const keyMap = {
            '1': 'javascript',
            '2': 'python',
            '3': 'java',
            '4': 'csharp',
            '5': 'cpp'
        };
        
        if (keyMap[event.key]) {
            vote(keyMap[event.key]);
        }
    });
    
    // Show keyboard shortcuts hint
    setTimeout(() => {
        const hint = document.createElement('div');
        hint.innerHTML = 'Tip: Use keys 1-5 for quick voting!';
        hint.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 10px 15px;
            border-radius: 6px;
            font-size: 0.9rem;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        document.body.appendChild(hint);
        
        setTimeout(() => {
            hint.style.opacity = '1';
        }, 100);
        
        // Hide after 5 seconds
        setTimeout(() => {
            hint.style.opacity = '0';
            setTimeout(() => {
                if (document.body.contains(hint)) {
                    document.body.removeChild(hint);
                }
            }, 300);
        }, 5000);
    }, 2000);
});