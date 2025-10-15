// PcMcqueen Admin Panel JavaScript
class AdminPanel {
    constructor() {
        this.tickets = JSON.parse(localStorage.getItem('pcmcqueen-tickets') || '[]');
        this.currentUser = null;
        this.filteredTickets = [...this.tickets];
        this.init();
    }

    init() {
        this.bindLoginEvents();
        this.loadSampleData();
    }

    loadSampleData() {
        if (this.tickets.length === 0) {
            const sampleTickets = [
                {
                    id: 'PCQ-2024-001',
                    name: 'Juan Pérez',
                    email: 'juan@email.com',
                    phone: '+56 9 1234 5678',
                    serviceType: 'pantallas',
                    priority: 'alta',
                    description: 'Pantalla de laptop completamente negra, no muestra imagen. El equipo enciende pero no hay visualización.',
                    status: 'en proceso',
                    createdAt: new Date(Date.now() - 86400000).toISOString(),
                    updatedAt: new Date(Date.now() - 3600000).toISOString(),
                    notes: 'Diagnóstico: Pantalla LCD dañada. Requiere cambio de panel completo.'
                },
                {
                    id: 'PCQ-2024-002',
                    name: 'María González',
                    email: 'maria@email.com',
                    phone: '+56 9 8765 4321',
                    serviceType: 'hardware',
                    priority: 'media',
                    description: 'Quiero actualizar mi computadora con más RAM y un SSD para mejorar el rendimiento.',
                    status: 'recibido',
                    createdAt: new Date(Date.now() - 172800000).toISOString(),
                    updatedAt: new Date(Date.now() - 7200000).toISOString(),
                    notes: 'Cliente quiere 16GB RAM DDR4 y SSD 1TB. Cotización pendiente.'
                },
                {
                    id: 'PCQ-2024-003',
                    name: 'Carlos Rodríguez',
                    email: 'carlos@email.com',
                    phone: '+56 9 5555 6666',
                    serviceType: 'software',
                    priority: 'critica',
                    description: 'Sistema operativo corrupto, no arranca Windows. Necesito recuperación urgente de archivos.',
                    status: 'completado',
                    createdAt: new Date(Date.now() - 259200000).toISOString(),
                    updatedAt: new Date(Date.now() - 14400000).toISOString(),
                    notes: 'Recuperación exitosa. Sistema reinstalado, archivos respaldados.'
                },
                {
                    id: 'PCQ-2024-004',
                    name: 'Ana Martínez',
                    email: 'ana@email.com',
                    phone: '+56 9 7777 8888',
                    serviceType: 'mantencion',
                    priority: 'baja',
                    description: 'Mantenimiento preventivo de mi computadora de escritorio, hace mucho ruido el ventilador.',
                    status: 'esperando repuestos',
                    createdAt: new Date(Date.now() - 345600000).toISOString(),
                    updatedAt: new Date(Date.now() - 21600000).toISOString(),
                    notes: 'Ventilador CPU necesita reemplazo. Repuesto en camino.'
                },
                {
                    id: 'PCQ-2024-005',
                    name: 'Pedro Sánchez',
                    email: 'pedro@email.com',
                    phone: '+56 9 9999 0000',
                    serviceType: 'reparacion',
                    priority: 'alta',
                    description: 'La computadora se apaga sola cada 30 minutos, parece problema de temperatura.',
                    status: 'nuevo',
                    createdAt: new Date(Date.now() - 432000000).toISOString(),
                    updatedAt: new Date(Date.now() - 432000000).toISOString(),
                    notes: ''
                }
            ];
            
            this.tickets = sampleTickets;
            localStorage.setItem('pcmcqueen-tickets', JSON.stringify(this.tickets));
            this.filteredTickets = [...this.tickets];
        }
    }

    bindLoginEvents() {
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }
    }

    handleLogin() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // Simple authentication (in real app, this would be server-side)
        if (username === 'admin' && password === 'pcmcqueen2024') {
            this.currentUser = username;
            document.getElementById('login-modal').classList.add('hidden');
            document.getElementById('admin-interface').classList.remove('hidden');
            this.initializeAdmin();
        } else {
            const errorDiv = document.getElementById('login-error');
            errorDiv.classList.remove('hidden');
            
            // Shake animation for error
            anime({
                targets: '#login-form',
                translateX: [-10, 10, -10, 10, 0],
                duration: 500,
                easing: 'easeInOutQuart'
            });
        }
    }

    initializeAdmin() {
        this.updateDashboardStats();
        this.renderTicketsTable();
        this.initializeCharts();
        this.showSection('dashboard');
    }

    showSection(sectionName) {
        // Hide all sections
        document.querySelectorAll('.section-content').forEach(section => {
            section.classList.add('hidden');
        });
        
        // Show selected section
        const targetSection = document.getElementById(sectionName + '-section');
        if (targetSection) {
            targetSection.classList.remove('hidden');
            
            // Animate section entrance
            anime({
                targets: targetSection,
                opacity: [0, 1],
                translateY: [20, 0],
                duration: 500,
                easing: 'easeOutQuart'
            });
        }
    }

    updateDashboardStats() {
        const totalTickets = this.tickets.length;
        const pendingTickets = this.tickets.filter(t => t.status === 'nuevo').length;
        const inProgressTickets = this.tickets.filter(t => t.status === 'en proceso').length;
        const completedTickets = this.tickets.filter(t => t.status === 'completado' || t.status === 'entregado').length;

        // Animate counters
        this.animateCounter('total-tickets', totalTickets);
        this.animateCounter('pending-tickets', pendingTickets);
        this.animateCounter('in-progress-tickets', inProgressTickets);
        this.animateCounter('completed-tickets', completedTickets);
    }

    animateCounter(elementId, targetValue) {
        anime({
            targets: { count: 0 },
            count: targetValue,
            duration: 1500,
            delay: 300,
            easing: 'easeOutQuart',
            update: function(anim) {
                document.getElementById(elementId).textContent = Math.floor(anim.animatables[0].target.count);
            }
        });
    }

    renderTicketsTable() {
        const tbody = document.getElementById('tickets-table-body');
        if (!tbody) return;

        tbody.innerHTML = '';

        this.filteredTickets.forEach(ticket => {
            const row = document.createElement('tr');
            row.className = 'ticket-row border-b border-gray-700/50';
            
            const statusColors = {
                'nuevo': 'bg-blue-500',
                'recibido': 'bg-yellow-500',
                'en proceso': 'bg-orange-500',
                'esperando repuestos': 'bg-purple-500',
                'completado': 'bg-green-500',
                'entregado': 'bg-gray-500',
                'cancelado': 'bg-red-500'
            };

            row.innerHTML = `
                <td class="px-6 py-4 font-mono text-yellow-400">${ticket.id}</td>
                <td class="px-6 py-4">
                    <div class="font-medium">${ticket.name}</div>
                    <div class="text-sm text-gray-400">${ticket.email}</div>
                </td>
                <td class="px-6 py-4 text-sm">${this.getServiceName(ticket.serviceType)}</td>
                <td class="px-6 py-4">
                    <span class="px-2 py-1 rounded-full text-xs font-semibold ${this.getPriorityColor(ticket.priority)} text-white">
                        ${ticket.priority.toUpperCase()}
                    </span>
                </td>
                <td class="px-6 py-4">
                    <span class="status-badge px-3 py-1 rounded-full text-xs font-semibold ${statusColors[ticket.status]} text-white">
                        ${ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                    </span>
                </td>
                <td class="px-6 py-4 text-sm text-gray-400">
                    ${new Date(ticket.createdAt).toLocaleDateString('es-CL')}
                </td>
                <td class="px-6 py-4">
                    <button onclick="adminPanel.viewTicketDetail('${ticket.id}')" 
                            class="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm transition-all mr-2">
                        <i class="fas fa-eye mr-1"></i>Ver
                    </button>
                    <button onclick="adminPanel.updateTicketStatus('${ticket.id}')" 
                            class="bg-yellow-600 hover:bg-yellow-700 px-3 py-1 rounded text-sm transition-all">
                        <i class="fas fa-edit mr-1"></i>Editar
                    </button>
                </td>
            `;
            
            tbody.appendChild(row);
        });

        if (this.filteredTickets.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="7" class="px-6 py-8 text-center text-gray-400">
                        <i class="fas fa-inbox text-4xl mb-4"></i>
                        <p>No se encontraron tickets</p>
                    </td>
                </tr>
            `;
        }
    }

    getServiceName(serviceType) {
        const services = {
            'pantallas': 'Cambio de Pantallas',
            'hardware': 'Hardware',
            'software': 'Software',
            'formateo': 'Formateo',
            'mantencion': 'Mantención',
            'reparacion': 'Reparación'
        };
        return services[serviceType] || serviceType;
    }

    getPriorityColor(priority) {
        const colors = {
            'baja': 'bg-green-500',
            'media': 'bg-yellow-500',
            'alta': 'bg-orange-500',
            'critica': 'bg-red-500'
        };
        return colors[priority] || 'bg-gray-500';
    }

    viewTicketDetail(ticketId) {
        const ticket = this.tickets.find(t => t.id === ticketId);
        if (!ticket) return;

        const modal = document.getElementById('ticket-detail-modal');
        const content = document.getElementById('ticket-detail-content');
        
        const statusColors = {
            'nuevo': 'bg-blue-500',
            'recibido': 'bg-yellow-500',
            'en proceso': 'bg-orange-500',
            'esperando repuestos': 'bg-purple-500',
            'completado': 'bg-green-500',
            'entregado': 'bg-gray-500',
            'cancelado': 'bg-red-500'
        };

        content.innerHTML = `
            <div class="space-y-6">
                <div class="grid md:grid-cols-2 gap-6">
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-400 mb-1">Ticket ID</label>
                            <p class="font-mono text-xl text-yellow-400">${ticket.id}</p>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-400 mb-1">Cliente</label>
                            <p class="font-medium">${ticket.name}</p>
                            <p class="text-sm text-gray-400">${ticket.email}</p>
                            <p class="text-sm text-gray-400">${ticket.phone}</p>
                        </div>
                    </div>
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-400 mb-1">Servicio</label>
                            <p>${this.getServiceName(ticket.serviceType)}</p>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-400 mb-1">Prioridad</label>
                            <span class="px-3 py-1 rounded-full text-sm font-semibold ${this.getPriorityColor(ticket.priority)} text-white">
                                ${ticket.priority.toUpperCase()}
                            </span>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-400 mb-1">Estado</label>
                            <span class="status-badge px-3 py-1 rounded-full text-sm font-semibold ${statusColors[ticket.status]} text-white">
                                ${ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                            </span>
                        </div>
                    </div>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-400 mb-2">Descripción del Problema</label>
                    <div class="bg-gray-700/50 rounded-lg p-4">
                        <p class="text-gray-300">${ticket.description}</p>
                    </div>
                </div>

                <div class="grid md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-sm font-medium text-gray-400 mb-1">Fecha de Creación</label>
                        <p class="text-sm">${new Date(ticket.createdAt).toLocaleString('es-CL')}</p>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-400 mb-1">Última Actualización</label>
                        <p class="text-sm">${new Date(ticket.updatedAt).toLocaleString('es-CL')}</p>
                    </div>
                </div>

                ${ticket.notes ? `
                <div>
                    <label class="block text-sm font-medium text-gray-400 mb-2">Notas Internas</label>
                    <div class="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                        <p class="text-yellow-200">${ticket.notes}</p>
                    </div>
                </div>
                ` : ''}

                <div class="border-t border-gray-700 pt-6">
                    <h4 class="font-bold mb-4">Actualizar Estado</h4>
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-2">
                        <button onclick="adminPanel.updateTicketStatusValue('${ticket.id}', 'recibido')" 
                                class="bg-yellow-600 hover:bg-yellow-700 px-3 py-2 rounded text-sm transition-all">
                            Recibido
                        </button>
                        <button onclick="adminPanel.updateTicketStatusValue('${ticket.id}', 'en proceso')" 
                                class="bg-orange-600 hover:bg-orange-700 px-3 py-2 rounded text-sm transition-all">
                            En Proceso
                        </button>
                        <button onclick="adminPanel.updateTicketStatusValue('${ticket.id}', 'completado')" 
                                class="bg-green-600 hover:bg-green-700 px-3 py-2 rounded text-sm transition-all">
                            Completado
                        </button>
                        <button onclick="adminPanel.updateTicketStatusValue('${ticket.id}', 'entregado')" 
                                class="bg-gray-600 hover:bg-gray-700 px-3 py-2 rounded text-sm transition-all">
                            Entregado
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        modal.classList.remove('hidden');
    }

    updateTicketStatusValue(ticketId, newStatus) {
        const ticketIndex = this.tickets.findIndex(t => t.id === ticketId);
        if (ticketIndex !== -1) {
            this.tickets[ticketIndex].status = newStatus;
            this.tickets[ticketIndex].updatedAt = new Date().toISOString();
            localStorage.setItem('pcmcqueen-tickets', JSON.stringify(this.tickets));
            this.filteredTickets = [...this.tickets];
            
            this.renderTicketsTable();
            this.updateDashboardStats();
            this.initializeCharts();
            
            // Show success message
            this.showToast('Estado actualizado correctamente', 'success');
            
            // Close modal if open
            this.closeTicketDetailModal();
        }
    }

    closeTicketDetailModal() {
        document.getElementById('ticket-detail-modal').classList.add('hidden');
    }

    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `fixed top-20 right-4 z-50 px-6 py-3 rounded-lg text-white transition-all duration-300 transform translate-x-full`;
        
        const bgColor = type === 'success' ? 'bg-green-600' : 
                       type === 'error' ? 'bg-red-600' : 'bg-blue-600';
        
        toast.className += ` ${bgColor}`;
        toast.innerHTML = `
            <div class="flex items-center space-x-2">
                <i class="fas ${type === 'success' ? 'fa-check' : type === 'error' ? 'fa-exclamation' : 'fa-info'} mr-2"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(toast);
        
        // Animate in
        setTimeout(() => {
            toast.classList.remove('translate-x-full');
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            toast.classList.add('translate-x-full');
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }

    initializeCharts() {
        this.createStatusChart();
        this.createServicesChart();
        this.createTrendChart();
        this.createPriorityChart();
    }

    createStatusChart() {
        const statusCounts = this.tickets.reduce((acc, ticket) => {
            acc[ticket.status] = (acc[ticket.status] || 0) + 1;
            return acc;
        }, {});

        const data = [{
            values: Object.values(statusCounts),
            labels: Object.keys(statusCounts).map(s => s.charAt(0).toUpperCase() + s.slice(1)),
            type: 'pie',
            hole: 0.4,
            marker: {
                colors: ['#3B82F6', '#F59E0B', '#F97316', '#8B5CF6', '#10B981', '#6B7280', '#EF4444']
            },
            textinfo: 'label+percent',
            textposition: 'outside'
        }];

        const layout = {
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor: 'rgba(0,0,0,0)',
            font: { color: '#D1D5DB' },
            showlegend: false,
            margin: { t: 20, b: 20, l: 20, r: 20 }
        };

        Plotly.newPlot('status-chart', data, layout, {displayModeBar: false, responsive: true});
    }

    createServicesChart() {
        const serviceCounts = this.tickets.reduce((acc, ticket) => {
            const serviceName = this.getServiceName(ticket.serviceType);
            acc[serviceName] = (acc[serviceName] || 0) + 1;
            return acc;
        }, {});

        const data = [{
            x: Object.keys(serviceCounts),
            y: Object.values(statusCounts),
            type: 'bar',
            marker: {
                color: ['#EF4444', '#3B82F6', '#10B981', '#8B5CF6', '#F59E0B', '#F97316']
            }
        }];

        const layout = {
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor: 'rgba(0,0,0,0)',
            font: { color: '#D1D5DB' },
            xaxis: { 
                color: '#9CA3AF',
                gridcolor: '#374151'
            },
            yaxis: { 
                color: '#9CA3AF',
                gridcolor: '#374151'
            },
            margin: { t: 20, b: 60, l: 40, r: 20 }
        };

        Plotly.newPlot('services-chart', data, layout, {displayModeBar: false, responsive: true});
    }

    createTrendChart() {
        // Generate sample trend data for the last 7 days
        const days = [];
        const ticketCounts = [];
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            days.push(date.toLocaleDateString('es-CL', { weekday: 'short' }));
            
            // Sample data - in real app this would be calculated from actual tickets
            ticketCounts.push(Math.floor(Math.random() * 10) + 5);
        }

        const data = [{
            x: days,
            y: ticketCounts,
            type: 'scatter',
            mode: 'lines+markers',
            line: { color: '#EF4444', width: 3 },
            marker: { color: '#FBBF24', size: 8 }
        }];

        const layout = {
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor: 'rgba(0,0,0,0)',
            font: { color: '#D1D5DB' },
            xaxis: { 
                color: '#9CA3AF',
                gridcolor: '#374151'
            },
            yaxis: { 
                color: '#9CA3AF',
                gridcolor: '#374151',
                title: 'Tickets'
            },
            margin: { t: 20, b: 40, l: 50, r: 20 }
        };

        Plotly.newPlot('trend-chart', data, layout, {displayModeBar: false, responsive: true});
    }

    createPriorityChart() {
        const priorityCounts = this.tickets.reduce((acc, ticket) => {
            acc[ticket.priority] = (acc[ticket.priority] || 0) + 1;
            return acc;
        }, {});

        const data = [{
            values: Object.values(priorityCounts),
            labels: Object.keys(priorityCounts).map(p => p.charAt(0).toUpperCase() + p.slice(1)),
            type: 'pie',
            hole: 0.5,
            marker: {
                colors: ['#10B981', '#F59E0B', '#F97316', '#EF4444']
            },
            textinfo: 'label+value',
            textposition: 'outside'
        }];

        const layout = {
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor: 'rgba(0,0,0,0)',
            font: { color: '#D1D5DB' },
            showlegend: false,
            margin: { t: 20, b: 20, l: 20, r: 20 }
        };

        Plotly.newPlot('priority-chart', data, layout, {displayModeBar: false, responsive: true});
    }

    filterTickets() {
        const statusFilter = document.getElementById('status-filter').value;
        const priorityFilter = document.getElementById('priority-filter').value;
        const searchInput = document.getElementById('search-input').value.toLowerCase();

        this.filteredTickets = this.tickets.filter(ticket => {
            const matchesStatus = !statusFilter || ticket.status === statusFilter;
            const matchesPriority = !priorityFilter || ticket.priority === priorityFilter;
            const matchesSearch = !searchInput || 
                ticket.id.toLowerCase().includes(searchInput) ||
                ticket.name.toLowerCase().includes(searchInput) ||
                ticket.email.toLowerCase().includes(searchInput);

            return matchesStatus && matchesPriority && matchesSearch;
        });

        this.renderTicketsTable();
    }

    resetFilters() {
        document.getElementById('status-filter').value = '';
        document.getElementById('priority-filter').value = '';
        document.getElementById('search-input').value = '';
        this.filteredTickets = [...this.tickets];
        this.renderTicketsTable();
    }
}

// Global functions
function showSection(sectionName) {
    if (adminPanel) {
        adminPanel.showSection(sectionName);
    }
}

function filterTickets() {
    if (adminPanel) {
        adminPanel.filterTickets();
    }
}

function resetFilters() {
    if (adminPanel) {
        adminPanel.resetFilters();
    }
}

function logout() {
    document.getElementById('admin-interface').classList.add('hidden');
    document.getElementById('login-modal').classList.remove('hidden');
    document.getElementById('login-form').reset();
    document.getElementById('login-error').classList.add('hidden');
    adminPanel.currentUser = null;
}

function closeTicketDetailModal() {
    if (adminPanel) {
        adminPanel.closeTicketDetailModal();
    }
}

// Initialize admin panel
let adminPanel;

document.addEventListener('DOMContentLoaded', function() {
    adminPanel = new AdminPanel();
});