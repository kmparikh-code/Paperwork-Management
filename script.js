// Document Data
const documentData = {
    advisor: [
        {
            title: 'Annual Review Summary',
            keep: 'Keep current year, plus previous year for comparison',
            duration: '2 years',
            storage: 'digital',
            note: 'Helpful for tracking progress toward your goals'
        },
        {
            title: 'Investment Policy Statement (IPS)',
            keep: 'Keep the most current version',
            duration: 'Permanently (current version)',
            storage: 'both',
            note: 'This is your financial roadmap—keep it accessible'
        },
        {
            title: 'Form ADV Part 2 (Firm Brochure)',
            keep: 'Keep the most recent version',
            duration: 'Current year only',
            storage: 'digital',
            note: 'Updated annually; you only need the latest'
        },
        {
            title: 'Fee Invoices',
            keep: 'Keep with that year\'s tax documents',
            duration: '7 years',
            storage: 'digital',
            note: 'May be tax-deductible in certain accounts'
        },
        {
            title: 'Beneficiary Designation Confirmations',
            keep: 'Keep current versions permanently',
            duration: 'Permanently (current version)',
            storage: 'both',
            note: 'Review every 3-5 years or after major life events (marriage, divorce, birth, death). These supersede your will for retirement accounts and life insurance'
        },
        {
            title: 'RMD/QCD Letters (if applicable)',
            keep: 'Keep with that year\'s tax documents',
            duration: '7 years',
            storage: 'both',
            note: 'For QCDs: Also keep charity acknowledgment letters with tax documents'
        }
    ],
    custodian: [
        {
            title: 'Monthly/Quarterly Statements',
            keep: 'Until year-end statement arrives',
            duration: 'Until year-end (then shred)',
            storage: 'digital',
            note: 'Year-end statement is the comprehensive record'
        },
        {
            title: 'Year-end Statements',
            keep: 'Keep with that year\'s tax documents',
            duration: '7 years',
            storage: 'both',
            note: 'Critical for tax purposes and account history'
        },
        {
            title: 'Trade Confirmations',
            keep: 'Until you receive your next statement and verify the trade',
            duration: 'Until reconciled',
            storage: 'digital',
            note: 'Once confirmed on your statement, you can discard (or keep 7 years after sale for cost basis)'
        },
        {
            title: 'Prospectuses and Fund Reports',
            keep: 'Toss after you\'ve reviewed',
            duration: 'After review',
            storage: 'digital',
            note: 'Available online anytime at the fund company\'s website'
        }
    ],
    tax: [
        {
            title: '1099 Composite (from your custodian)',
            keep: 'Keep with that year\'s tax return',
            duration: '7 years',
            storage: 'both',
            note: 'The IRS can audit up to 6 years back in certain cases. Roth conversion 1099-Rs should be kept permanently to prove taxes were paid'
        },
        {
            title: 'Form 1040 (your tax return)',
            keep: 'Keep permanently',
            duration: 'Permanently',
            storage: 'both',
            note: 'Proof of income, deductions, and tax payments'
        },
        {
            title: 'Schedule K-1 (partnership/trust income)',
            keep: 'Keep with that year\'s tax return',
            duration: '7 years',
            storage: 'both',
            note: 'Required for partnership or trust investments'
        },
        {
            title: 'W-2s, 1098s (mortgage interest), etc.',
            keep: 'Keep with that year\'s tax return',
            duration: '7 years',
            storage: 'both',
            note: 'Supporting documents for your tax return'
        },
        {
            title: 'Form 5498 (IRA contributions)',
            keep: 'Keep permanently if you made non-deductible contributions',
            duration: 'Permanently (if non-deductible)',
            storage: 'both',
            note: 'Proves you already paid taxes on non-deductible IRA contributions. Critical for avoiding double taxation when you withdraw'
        }
    ],
    other: [
        {
            title: 'Insurance/Annuity Statements',
            keep: 'Keep current policy documents permanently',
            duration: 'Permanently (current version)',
            storage: 'both',
            note: 'Keep annual statements for 7 years'
        },
        {
            title: 'Cost Basis Documentation',
            keep: 'Keep purchase confirmations, reinvested dividend records, and inherited asset documentation while you own the investment, then 7 years after sale',
            duration: 'Until 7 years after sale',
            storage: 'both',
            note: 'Critical for calculating capital gains/losses'
        },
        {
            title: 'Estate Planning Documents (Will, Trust, Power of Attorney)',
            keep: 'Keep current versions permanently',
            duration: 'Permanently (current version)',
            storage: 'both',
            note: 'Store originals in a safe place. Give copies to your attorney and executor. Review every 3-5 years or after major life changes'
        }
    ]
};

// State
let activeCategory = null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    populateCategories();
});

// Populate all categories with documents
function populateCategories() {
    Object.keys(documentData).forEach(category => {
        const content = document.getElementById(`content-${category}`);
        const documents = documentData[category];
        
        documents.forEach(doc => {
            const docElement = createDocumentElement(doc);
            content.appendChild(docElement);
        });
    });
}

// Create document element
function createDocumentElement(doc) {
    const div = document.createElement('div');
    div.className = 'document-item';
    
    let storageBadge = '';
    if (doc.storage === 'digital') {
        storageBadge = '<span class="badge badge-digital">💾 Digital</span>';
    } else if (doc.storage === 'physical') {
        storageBadge = '<span class="badge badge-physical">📄 Physical</span>';
    } else if (doc.storage === 'both') {
        storageBadge = '<span class="badge badge-both">💾📄 Both</span>';
    }
    
    div.innerHTML = `
        <div class="document-header">
            <div class="document-title">${doc.title}</div>
            <div class="document-storage">${storageBadge}</div>
        </div>
        <div class="document-details">
            <p><strong>Keep:</strong> ${doc.keep}</p>
            <p><strong>Duration:</strong> ${doc.duration}</p>
            ${doc.note ? `<p><strong>Note:</strong> ${doc.note}</p>` : ''}
        </div>
    `;
    
    return div;
}

// Toggle category expansion
function toggleCategory(categoryId) {
    const content = document.getElementById(`content-${categoryId}`);
    const icon = document.getElementById(`icon-${categoryId}`);
    
    if (activeCategory === categoryId) {
        // Close
        content.classList.remove('expanded');
        icon.classList.remove('expanded');
        activeCategory = null;
    } else {
        // Close any open category
        if (activeCategory) {
            const prevContent = document.getElementById(`content-${activeCategory}`);
            const prevIcon = document.getElementById(`icon-${activeCategory}`);
            prevContent.classList.remove('expanded');
            prevIcon.classList.remove('expanded');
        }
        
        // Open new category
        content.classList.add('expanded');
        icon.classList.add('expanded');
        activeCategory = categoryId;
    }
}

// Scroll to section
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Handle share
function handleShare() {
    const url = window.location.href;
    
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url)
            .then(function() {
                showToast('Link copied! Paste it in an email, text, or message.', 'success');
            })
            .catch(function() {
                showToast('Could not copy link. Please copy the URL manually.', 'error');
            });
    } else {
        // Fallback for browsers that don't support clipboard API
        showToast('Copy this URL: ' + url, 'success');
    }
}

// Show toast notification
function showToast(message, type) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast' + (type === 'error' ? ' error' : '');
    toast.textContent = message;
    
    container.appendChild(toast);
    
    setTimeout(function() {
        toast.style.opacity = '0';
        setTimeout(function() {
            container.removeChild(toast);
        }, 300);
    }, 3000);
}
