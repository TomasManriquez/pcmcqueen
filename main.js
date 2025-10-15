// PcMcqueen Ticket System - Main JavaScript
class TicketSystem {
    constructor() {
        this.tickets = JSON.parse(localStorage.getItem('pcmcqueen-tickets') || '[]');
        this.currentTicketNumber = parseInt(localStorage.getItem('pcmcqueen-ticket-counter') || '0');
        this.init();
    }

    init() {
        this.initializeAnimations();
        this.initializeParticles();
        this.initializeCounters();
        this.bindEvents();
    }

    initializeAnimations() {
        // Typed.js for hero text
        new Typed('#typed-text', {
            strings: ['Speed Service', 'Fast Repair', 'Quick Fix', 'Rapid Tech'],
            typeSpeed: 100,
            backSpeed: 50,
            backDelay: 2000,
            loop: true
        });

        // Animate elements on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    anime({
                        targets: entry.target,
                        opacity: [0, 1],
                        translateY: [30, 0],
                        duration: 800,
                        easing: 'easeOutQuart'
                    });
                }
            });
        }, observerOptions);

        // Observe all service cards
        document.querySelectorAll('.card-hover').forEach(card => {
            observer.observe(card);
        });
    }

    initializeParticles() {
        const particlesContainer = document.getElementById('particles');
        
        setInterval(() => {
            if (particlesContainer.children.length < 20) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 2 + 's';
                particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
                particlesContainer.appendChild(particle);

                // Remove particle after animation
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 6000);
            }
        }, 300);
    }

    initializeCounters() {
        const counters = [
            { id: 'repaired-count', target: 1247, suffix: '' },
            { id: 'satisfaction-rate', target: 98, suffix: '' },
            { id: 'speed-rate', target: 45, suffix: '' },
            { id: 'active-tickets', target: 23, suffix: '' }
        ];

        counters.forEach(counter => {
            anime({
                targets: { count: 0 },
                count: counter.target,
                duration: 2000,
                delay: 1000,
                easing: 'easeOutQuart',
                update: function(anim) {
                    document.getElementById(counter.id).textContent = 
                        Math.floor(anim.animatables[0].target.count) + counter.suffix;
                }
            });
        });
    }

    bindEvents() {
        // Form submission
        const ticketForm = document.getElementById('ticket-form');
        if (ticketForm) {
            ticketForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.createTicket();
            });
        }

        // Smooth scrolling for navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    generateTicketNumber() {
        this.currentTicketNumber++;
        const year = new Date().getFullYear();
        const ticketNumber = `PCQ-${year}-${String(this.currentTicketNumber).padStart(3, '0')}`;
        
        localStorage.setItem('pcmcqueen-ticket-counter', this.currentTicketNumber.toString());
        return ticketNumber;
    }

    createTicket() {
        const formData = {
            id: this.generateTicketNumber(),
            name: document.getElementById('client-name').value,
            email: document.getElementById('client-email').value,
            phone: document.getElementById('client-phone').value,
            serviceType: document.getElementById('service-type').value,
            priority: document.getElementById('priority').value,
            description: document.getElementById('problem-description').value,
            status: 'nuevo',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        this.tickets.push(formData);
        localStorage.setItem('pcmcqueen-tickets', JSON.stringify(this.tickets));

        this.showSuccessMessage(formData.id);
        this.resetForm();
    }

    showSuccessMessage(ticketId) {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4';
        modal.innerHTML = `
            <div class="bg-gray-800 rounded-2xl p-8 max-w-md w-full border border-gray-700 text-center">
                <div class="text-6xl mb-4">🎉</div>
                <h3 class="orbitron text-2xl font-bold mb-4 gradient-text">¡Ticket Creado!</h3>
                <p class="text-gray-300 mb-4">Tu ticket ha sido creado exitosamente.</p>
                <div class="bg-gray-700/50 rounded-lg p-4 mb-6">
                    <p class="text-sm text-gray-400 mb-2">Número de Ticket:</p>
                    <p class="orbitron text-xl font-bold text-yellow-400">${ticketId}</p>
                </div>
                <p class="text-sm text-gray-400 mb-6">
                    Te contactaremos pronto con la velocidad de PcMcqueen
                </p>
                <button onclick="this.parentElement.parentElement.remove()" 
                        class="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold transition-all">
                    <i class="fas fa-check mr-2"></i>Entendido
                </button>
            </div>
        `;
        document.body.appendChild(modal);
    }

    resetForm() {
        document.getElementById('ticket-form').reset();
    }

    searchTicket() {
        const ticketNumber = document.getElementById('ticket-number-input').value.trim();
        const resultDiv = document.getElementById('ticket-result');
        
        if (!ticketNumber) {
            this.showTicketError('Por favor ingresa un número de ticket');
            return;
        }

        const ticket = this.tickets.find(t => t.id === ticketNumber);
        
        if (ticket) {
            this.displayTicketInfo(ticket);
        } else {
            this.showTicketError('Ticket no encontrado. Verifica el número e intenta nuevamente.');
        }
    }

    displayTicketInfo(ticket) {
        const resultDiv = document.getElementById('ticket-result');
        const statusColors = {
            'nuevo': 'bg-blue-500',
            'recibido': 'bg-yellow-500',
            'en proceso': 'bg-orange-500',
            'esperando repuestos': 'bg-purple-500',
            'completado': 'bg-green-500',
            'entregado': 'bg-gray-500',
            'cancelado': 'bg-red-500'
        };

        resultDiv.innerHTML = `
            <div class="bg-gray-700/50 rounded-lg p-6">
                <h4 class="orbitron text-lg font-bold mb-4">Información del Ticket</h4>
                <div class="space-y-3">
                    <div class="flex justify-between">
                        <span class="text-gray-400">Número:</span>
                        <span class="font-mono text-yellow-400">${ticket.id}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-400">Cliente:</span>
                        <span>${ticket.name}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-400">Servicio:</span>
                        <span>${this.getServiceName(ticket.serviceType)}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-400">Prioridad:</span>
                        <span class="capitalize">${ticket.priority}</span>
                    </div>
                    <div class="flex justify-between items-center">
                        <span class="text-gray-400">Estado:</span>
                        <span class="status-badge px-3 py-1 rounded-full text-sm font-semibold ${statusColors[ticket.status]} text-white">
                            ${ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                        </span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-400">Creado:</span>
                        <span>${new Date(ticket.createdAt).toLocaleDateString('es-CL')}</span>
                    </div>
                </div>
                <div class="mt-4 pt-4 border-t border-gray-600">
                    <p class="text-sm text-gray-400 mb-2">Descripción:</p>
                    <p class="text-sm text-gray-300">${ticket.description}</p>
                </div>
            </div>
        `;
        resultDiv.classList.remove('hidden');
    }

    showTicketError(message) {
        const resultDiv = document.getElementById('ticket-result');
        resultDiv.innerHTML = `
            <div class="bg-red-500/20 border border-red-500/50 rounded-lg p-4 text-red-400">
                <i class="fas fa-exclamation-triangle mr-2"></i>
                ${message}
            </div>
        `;
        resultDiv.classList.remove('hidden');
    }

    getServiceName(serviceType) {
        const services = {
            'pantallas': 'Cambio de Pantallas y Piezas',
            'hardware': 'Instalación de Hardware',
            'software': 'Software y Sistemas',
            'formateo': 'Formateo y Limpieza',
            'mantencion': 'Mantención Preventiva',
            'reparacion': 'Reparación de Problemas'
        };
        return services[serviceType] || serviceType;
    }

    getAllTickets() {
        return this.tickets;
    }

    updateTicketStatus(ticketId, newStatus, notes = '') {
        const ticketIndex = this.tickets.findIndex(t => t.id === ticketId);
        if (ticketIndex !== -1) {
            this.tickets[ticketIndex].status = newStatus;
            this.tickets[ticketIndex].updatedAt = new Date().toISOString();
            if (notes) {
                this.tickets[ticketIndex].notes = notes;
            }
            localStorage.setItem('pcmcqueen-tickets', JSON.stringify(this.tickets));
            return true;
        }
        return false;
    }
}

// Global functions
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

function checkTicketStatus() {
    document.getElementById('ticket-modal').classList.remove('hidden');
}

function closeTicketModal() {
    document.getElementById('ticket-modal').classList.add('hidden');
    document.getElementById('ticket-result').classList.add('hidden');
    document.getElementById('ticket-number-input').value = '';
}

function searchTicket() {
    ticketSystem.searchTicket();
}

// Initialize the ticket system
let ticketSystem;

document.addEventListener('DOMContentLoaded', function() {
    ticketSystem = new TicketSystem();
    
    // Add scroll effect to navigation
    window.addEventListener('scroll', function() {
        const nav = document.querySelector('nav');
        if (window.scrollY > 100) {
            nav.classList.add('bg-gray-900/98');
        } else {
            nav.classList.remove('bg-gray-900/98');
        }
    });
});