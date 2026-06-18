// ===== MOBILE NAV TOGGLE =====
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-primary ul');

    if (navToggle) {
        navToggle.addEventListener('click', function() {
            const isOpen = navMenu.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', isOpen);
        });
    }

    // Close nav on link click (mobile)
    document.querySelectorAll('.nav-primary a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // ===== ANIMATED STAT COUNTERS =====
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateCounters = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const current = parseInt(stat.innerText.replace(/,/g, ''), 10) || 0;
            
            if (current < target) {
                let step = Math.ceil(target / 60); // animate over ~60 frames
                if (step < 1) step = 1;
                const next = Math.min(current + step, target);
                stat.innerText = next.toLocaleString();
            } else {
                stat.innerText = target.toLocaleString();
            }
        });
    };

    // Intersection Observer for stats
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Reset counters to 0 before starting
                    statNumbers.forEach(stat => {
                        stat.innerText = '0';
                    });
                    const interval = setInterval(() => {
                        let allDone = true;
                        statNumbers.forEach(stat => {
                            const target = parseInt(stat.getAttribute('data-target'), 10);
                            const current = parseInt(stat.innerText.replace(/,/g, ''), 10) || 0;
                            if (current < target) allDone = false;
                        });
                        if (allDone) {
                            clearInterval(interval);
                        }
                        animateCounters();
                    }, 20);
                    observer.unobserve(statsSection);
                }
            });
        }, { threshold: 0.4 });
        observer.observe(statsSection);
    }

    // ===== BENCHMARK CHART (Chart.js) =====
    const ctx = document.getElementById('benchmarkChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['GPT-4', 'Claude 3', 'Llama 3', 'Gemini Pro', 'Mistral', 'Qwen', 'DeepSeek', 'Local-Base'],
                datasets: [
                    {
                        label: 'HealthBench (OpenAI)',
                        data: [92, 88, 79, 84, 76, 72, 68, 55],
                        backgroundColor: 'rgba(45, 143, 78, 0.75)',
                        borderColor: '#2d8f4e',
                        borderWidth: 1,
                        borderRadius: 4,
                    },
                    {
                        label: 'Local Health Questions',
                        data: [73, 69, 62, 65, 58, 54, 49, 41],
                        backgroundColor: 'rgba(61, 123, 140, 0.75)',
                        borderColor: '#3d7b8c',
                        borderWidth: 1,
                        borderRadius: 4,
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false, // we use custom legend
                    },
                    tooltip: {
                        backgroundColor: 'rgba(44, 62, 59, 0.9)',
                        titleFont: { weight: '600' },
                        bodyFont: { size: 13 },
                        cornerRadius: 8,
                        padding: 12,
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) { return value + '%'; },
                            font: { size: 11, family: 'Inter' },
                            color: '#4a5f5b',
                        },
                        grid: {
                            color: 'rgba(0,0,0,0.04)',
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            font: { size: 11, family: 'Inter', weight: '500' },
                            color: '#4a5f5b',
                            maxRotation: 0,
                        }
                    }
                },
                animation: {
                    duration: 1000,
                    easing: 'easeOutQuart'
                }
            }
        });
    }
});
