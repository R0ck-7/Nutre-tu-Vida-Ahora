document.addEventListener('DOMContentLoaded', function() {
    // Configuración global de Chart.js
    Chart.defaults.font.family = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
    Chart.defaults.color = '#333';

    // Gráfico de resumen
    const resumenCtx = document.getElementById('resumenChart').getContext('2d');
    const resumenChart = new Chart(resumenCtx, {
        type: 'bar',
        data: {
            labels: ['Ventas', 'Suscripciones', 'NPS'],
            datasets: [
                {
                    label: 'Primera Fase',
                    data: [100, 100, 100],
                    backgroundColor: 'rgba(108, 117, 125, 0.7)',
                    borderColor: 'rgb(108, 117, 125)',
                    borderWidth: 1
                },
                {
                    label: 'Última Fase',
                    data: [167, 292, 145],
                    backgroundColor: 'rgba(46, 139, 87, 0.7)',
                    borderColor: 'rgb(46, 139, 87)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Comparativa General de Resultados',
                    font: {
                        size: 16
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            if (context.parsed.y !== null) {
                                label += context.parsed.y + '% del valor inicial';
                            }
                            return label;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: '% del valor inicial'
                    }
                }
            }
        }
    });

    // Gráfico de ventas
    const ventasCtx = document.getElementById('ventasChart').getContext('2d');
    const ventasChart = new Chart(ventasCtx, {
        type: 'line',
        data: {
            labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'],
            datasets: [
                {
                    label: 'Ventas Mensuales (€)',
                    data: [8500, 9200, 10500, 11800, 13200, 14200],
                    borderColor: 'rgb(46, 139, 87)',
                    backgroundColor: 'rgba(46, 139, 87, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Evolución de Ventas Mensuales',
                    font: {
                        size: 16
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Ventas (€)'
                    }
                }
            }
        }
    });

    // Gráfico de suscripciones
    const suscripcionesCtx = document.getElementById('suscripcionesChart').getContext('2d');
    const suscripcionesChart = new Chart(suscripcionesCtx, {
        type: 'radar',
        data: {
            labels: ['Newsletter', 'Instagram', 'Facebook'],
            datasets: [
                {
                    label: 'Primera Fase',
                    data: [1200, 4500, 800],
                    backgroundColor: 'rgba(108, 117, 125, 0.2)',
                    borderColor: 'rgb(108, 117, 125)',
                    borderWidth: 2
                },
                {
                    label: 'Última Fase',
                    data: [3500, 11200, 2100],
                    backgroundColor: 'rgba(46, 139, 87, 0.2)',
                    borderColor: 'rgb(46, 139, 87)',
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Comparativa de Crecimiento por Canal',
                    font: {
                        size: 16
                    }
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    ticks: {
                        display: false
                    }
                }
            }
        }
    });

    // Gráfico de NPS
    const npsCtx = document.getElementById('npsChart').getContext('2d');
    const npsChart = new Chart(npsCtx, {
        type: 'doughnut',
        data: {
            labels: ['NPS Mejorado', 'Base Inicial'],
            datasets: [{
                data: [17, 28],
                backgroundColor: [
                    'rgb(46, 139, 87)',
                    'rgb(240, 240, 240)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Mejora del Net Promoter Score',
                    font: {
                        size: 16
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `NPS: ${context.parsed}`;
                        }
                    }
                }
            }
        }
    });

    // Scroll suave para navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Actualizar año actual en footer
    const currentYear = new Date().getFullYear();
    const footerYear = document.querySelector('.footer p:last-child');
    if (footerYear) {
        footerYear.textContent = footerYear.textContent.replace('2025', currentYear);
    }
});