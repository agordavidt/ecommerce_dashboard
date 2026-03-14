// Initialize Revenue and Expenses Chart
document.addEventListener('DOMContentLoaded', function() {
    initializeChart();
    setupEventListeners();
});

function initializeChart() {
    const ctx = document.getElementById('revenueChart');
    if (!ctx) return;

    const chartContext = ctx.getContext('2d');
    
    new Chart(chartContext, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [
                {
                    label: 'Revenue',
                    data: [1800, 1200, 2400, 1800, 2200, 1900, 2100, 2500, 1700, 2800, 2100, 1900],
                    backgroundColor: '#f3e8ff',
                    borderColor: '#ec4899',
                    borderWidth: 1,
                    borderRadius: 4,
                    barThickness: 12,
                },
                {
                    label: 'Expenses',
                    data: [1400, 1000, 1800, 1400, 1600, 1400, 1600, 1900, 1300, 2100, 1600, 1400],
                    backgroundColor: '#cffafe',
                    borderColor: '#0ea5e9',
                    borderWidth: 1,
                    borderRadius: 4,
                    barThickness: 12,
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    borderRadius: 6,
                    titleFont: {
                        size: 13,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 12
                    },
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': $' + context.parsed.y + 'k';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 4000,
                    ticks: {
                        stepSize: 1000,
                        callback: function(value) {
                            return '$' + (value / 1000).toFixed(0) + 'K';
                        },
                        font: {
                            size: 12,
                        },
                        color: '#9ca3af'
                    },
                    grid: {
                        color: '#e5e7eb',
                        drawBorder: false
                    }
                },
                x: {
                    ticks: {
                        font: {
                            size: 12,
                        },
                        color: '#9ca3af'
                    },
                    grid: {
                        display: false,
                        drawBorder: false
                    }
                }
            }
        }
    });
}

function setupEventListeners() {
    // Search functionality
    const searchBoxes = document.querySelectorAll('.search-box input');
    searchBoxes.forEach(searchBox => {
        searchBox.addEventListener('input', function(e) {
            console.log('Search:', e.target.value);
        });
    });

    // Filter button
    const filterBtn = document.querySelector('.filter-btn');
    if (filterBtn) {
        filterBtn.addEventListener('click', function() {
            console.log('Filter clicked');
        });
    }

    // Menu buttons
    const menuBtns = document.querySelectorAll('.btn-menu');
    menuBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Menu clicked');
        });
    });

    // Dropdown menus
    const dropdownBtns = document.querySelectorAll('[data-bs-toggle="dropdown"]');
    dropdownBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
        });
    });

    // Control buttons
    const controlBtn = document.querySelector('.control-btn');
    if (controlBtn) {
        controlBtn.addEventListener('click', function() {
            console.log('Customize Widget clicked');
        });
    }

    // Share button
    const shareBtn = document.querySelector('.share-btn');
    if (shareBtn) {
        shareBtn.addEventListener('click', function() {
            console.log('Share clicked');
        });
    }

    // Navigation items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Notification button
    const notificationBtn = document.querySelector('.notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', function() {
            console.log('Notification clicked');
        });
    }

    // Checkboxes in table
    const checkboxes = document.querySelectorAll('.deals-table input[type="checkbox"]');
    const headerCheckbox = document.querySelector('.deals-table thead input[type="checkbox"]');

    if (headerCheckbox) {
        headerCheckbox.addEventListener('change', function() {
            checkboxes.forEach(checkbox => {
                if (checkbox !== headerCheckbox) {
                    checkbox.checked = headerCheckbox.checked;
                }
            });
        });
    }

    // Individual row checkboxes
    checkboxes.forEach(checkbox => {
        if (checkbox !== headerCheckbox) {
            checkbox.addEventListener('change', function() {
                const allChecked = Array.from(checkboxes).every(cb => cb.checked || cb === headerCheckbox);
                const someChecked = Array.from(checkboxes).some(cb => cb.checked && cb !== headerCheckbox);
                
                if (headerCheckbox) {
                    headerCheckbox.checked = allChecked || someChecked;
                }
            });
        }
    });

    // Stat card interactions
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.borderColor = '#d1d5db';
        });
        card.addEventListener('mouseleave', function() {
            this.style.borderColor = '#e5e7eb';
        });
    });
}

// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
