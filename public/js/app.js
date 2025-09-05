// Task Management Frontend Application
class TaskManager {
    constructor() {
        this.apiBase = '/api';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupHelpers();
    }

    setupEventListeners() {
        // Form submissions
        document.addEventListener('DOMContentLoaded', () => {
            const createForm = document.getElementById('createTaskForm');
            const editForm = document.getElementById('editTaskForm');
            
            if (createForm) {
                createForm.addEventListener('submit', (e) => this.handleCreateTask(e));
            }
            
            if (editForm) {
                editForm.addEventListener('submit', (e) => this.handleEditTask(e));
            }

            // Modal close events
            document.addEventListener('click', (e) => {
                if (e.target.classList.contains('modal')) {
                    this.closeAllModals();
                }
            });

            // Escape key to close modals
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    this.closeAllModals();
                }
            });
        });
    }

    setupHelpers() {
        // Register Handlebars helpers for date formatting
        if (typeof Handlebars !== 'undefined') {
            Handlebars.registerHelper('formatDate', function(date) {
                if (!date) return '';
                return new Date(date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                });
            });

            Handlebars.registerHelper('eq', function(a, b) {
                return a === b;
            });

            Handlebars.registerHelper('gt', function(a, b) {
                return a > b;
            });
        }
    }

    // API Methods
    async apiRequest(endpoint, options = {}) {
        const url = `${this.apiBase}${endpoint}`;
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const config = { ...defaultOptions, ...options };

        try {
            const response = await fetch(url, config);
            
            if (!response.ok) {
                const error = await response.json().catch(() => ({ message: 'Network error' }));
                throw new Error(error.message || `HTTP ${response.status}`);
            }

            // Handle empty responses (like DELETE)
            if (response.status === 204) {
                return null;
            }

            return await response.json();
        } catch (error) {
            console.error('API Request failed:', error);
            this.showToast(error.message, 'error');
            throw error;
        }
    }

    async createTask(taskData) {
        return await this.apiRequest('/tasks', {
            method: 'POST',
            body: JSON.stringify(taskData),
        });
    }

    async updateTask(id, taskData) {
        return await this.apiRequest(`/tasks/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(taskData),
        });
    }

    async deleteTask(id) {
        return await this.apiRequest(`/tasks/${id}`, {
            method: 'DELETE',
        });
    }

    async toggleTaskStatus(id, isDone) {
        const endpoint = isDone ? `/tasks/${id}/complete` : `/tasks/${id}/pending`;
        return await this.apiRequest(endpoint, {
            method: 'PATCH',
        });
    }

    // Modal Management
    openCreateModal() {
        const modal = document.getElementById('createModal');
        const form = document.getElementById('createTaskForm');
        
        if (modal && form) {
            form.reset();
            this.showModal(modal);
            
            // Focus on the title input
            setTimeout(() => {
                const titleInput = document.getElementById('taskTitle');
                if (titleInput) titleInput.focus();
            }, 100);
        }
    }

    closeCreateModal() {
        const modal = document.getElementById('createModal');
        if (modal) {
            this.hideModal(modal);
        }
    }

    openEditModal(id, title, isDone = false) {
        const modal = document.getElementById('editModal');
        const form = document.getElementById('editTaskForm');
        
        if (modal && form) {
            document.getElementById('editTaskId').value = id;
            document.getElementById('editTaskTitle').value = title;
            document.getElementById('editTaskStatus').checked = isDone;
            
            this.showModal(modal);
            
            // Focus on the title input
            setTimeout(() => {
                const titleInput = document.getElementById('editTaskTitle');
                if (titleInput) {
                    titleInput.focus();
                    titleInput.select();
                }
            }, 100);
        }
    }

    closeEditModal() {
        const modal = document.getElementById('editModal');
        if (modal) {
            this.hideModal(modal);
        }
    }

    showModal(modal) {
        modal.style.display = 'flex';
        setTimeout(() => modal.classList.add('show'), 10);
        document.body.style.overflow = 'hidden';
    }

    hideModal(modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }, 300);
    }

    closeAllModals() {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => this.hideModal(modal));
    }

    // Event Handlers
    async handleCreateTask(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const taskData = {
            title: formData.get('title').trim(),
            isDone: formData.get('isDone') === 'on'
        };

        if (!taskData.title) {
            this.showToast('Please enter a task title', 'warning');
            return;
        }

        try {
            await this.createTask(taskData);
            this.showToast('Task created successfully!', 'success');
            this.closeCreateModal();
            
            // Refresh the page to show the new task
            setTimeout(() => window.location.reload(), 1000);
        } catch (error) {
            // Error already handled in apiRequest
        }
    }

    async handleEditTask(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const id = document.getElementById('editTaskId').value;
        const taskData = {
            title: formData.get('title').trim(),
            isDone: formData.get('isDone') === 'on'
        };

        if (!taskData.title) {
            this.showToast('Please enter a task title', 'warning');
            return;
        }

        try {
            await this.updateTask(id, taskData);
            this.showToast('Task updated successfully!', 'success');
            this.closeEditModal();
            
            // Refresh the page to show the updated task
            setTimeout(() => window.location.reload(), 1000);
        } catch (error) {
            // Error already handled in apiRequest
        }
    }

    async handleToggleTask(id, isDone) {
        try {
            await this.toggleTaskStatus(id, isDone);
            const action = isDone ? 'completed' : 'marked as pending';
            this.showToast(`Task ${action}!`, 'success');
            
            // Update UI immediately
            this.updateTaskUI(id, isDone);
        } catch (error) {
            // Revert checkbox state
            const checkbox = document.getElementById(`task-${id}`) || 
                           document.getElementById(`task-card-${id}`);
            if (checkbox) {
                checkbox.checked = !isDone;
            }
        }
    }

    async handleDeleteTask(id) {
        if (!confirm('Are you sure you want to delete this task?')) {
            return;
        }

        try {
            await this.deleteTask(id);
            this.showToast('Task deleted successfully!', 'success');
            
            // Remove task from UI
            this.removeTaskFromUI(id);
        } catch (error) {
            // Error already handled in apiRequest
        }
    }

    // UI Updates
    updateTaskUI(id, isDone) {
        // Update checkbox
        const checkbox = document.getElementById(`task-${id}`) || 
                         document.getElementById(`task-card-${id}`);
        if (checkbox) {
            checkbox.checked = isDone;
        }

        // Update task item/card classes
        const taskItem = checkbox?.closest('.task-item') || 
                        checkbox?.closest('.task-card');
        
        if (taskItem) {
            if (isDone) {
                taskItem.classList.add('completed');
            } else {
                taskItem.classList.remove('completed');
            }
        }

        // Update status badge
        const statusBadge = taskItem?.querySelector('.task-status') || 
                           taskItem?.querySelector('.task-status-badge');
        if (statusBadge) {
            statusBadge.textContent = isDone ? 'Completed' : 'Pending';
            statusBadge.className = isDone ? 
                'task-status completed' : 'task-status pending';
        }
    }

    removeTaskFromUI(id) {
        const taskItem = document.getElementById(`task-${id}`)?.closest('.task-item') ||
                        document.getElementById(`task-card-${id}`)?.closest('.task-card');
        
        if (taskItem) {
            taskItem.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            taskItem.style.opacity = '0';
            taskItem.style.transform = 'translateX(-100%)';
            
            setTimeout(() => {
                taskItem.remove();
                this.checkEmptyState();
            }, 300);
        }
    }

    checkEmptyState() {
        const taskList = document.querySelector('.task-list');
        const taskGrid = document.querySelector('.task-grid');
        
        if (taskList && taskList.children.length === 0) {
            this.showEmptyState(taskList.parentElement);
        }
        
        if (taskGrid && taskGrid.children.length === 0) {
            this.showEmptyState(taskGrid.parentElement);
        }
    }

    showEmptyState(container) {
        const emptyState = document.createElement('div');
        emptyState.className = 'empty-state';
        emptyState.innerHTML = `
            <div class="empty-icon">
                <i class="fas fa-clipboard-list"></i>
            </div>
            <h3>No Tasks Found</h3>
            <p>All tasks have been completed or deleted.</p>
            <button class="btn btn-primary" onclick="openCreateModal()">
                <i class="fas fa-plus"></i> Create New Task
            </button>
        `;
        
        container.innerHTML = '';
        container.appendChild(emptyState);
    }

    // Toast Notifications
    showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toast-container');
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icon = this.getToastIcon(type);
        
        toast.innerHTML = `
            <div class="toast-icon">${icon}</div>
            <div class="toast-message">${message}</div>
            <button class="toast-close" onclick="this.parentElement.remove()">×</button>
        `;

        toastContainer.appendChild(toast);

        // Show toast
        setTimeout(() => toast.classList.add('show'), 100);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (toast.parentElement) {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 300);
            }
        }, 5000);
    }

    getToastIcon(type) {
        const icons = {
            success: '<i class="fas fa-check-circle"></i>',
            error: '<i class="fas fa-exclamation-circle"></i>',
            warning: '<i class="fas fa-exclamation-triangle"></i>',
            info: '<i class="fas fa-info-circle"></i>'
        };
        return icons[type] || icons.info;
    }

    // Utility Methods
    formatDate(date) {
        if (!date) return '';
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }
}

// Initialize the application
const taskManager = new TaskManager();

// Global functions for HTML onclick handlers
function openCreateModal() {
    taskManager.openCreateModal();
}

function closeCreateModal() {
    taskManager.closeCreateModal();
}

function openEditModal() {
    taskManager.openEditModal();
}

function closeEditModal() {
    taskManager.closeEditModal();
}

function editTask(id, title, isDone = false) {
    taskManager.openEditModal(id, title, isDone);
}

function toggleTask(id, isDone) {
    taskManager.handleToggleTask(id, isDone);
}

function deleteTask(id) {
    taskManager.handleDeleteTask(id);
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + N to create new task
    if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        openCreateModal();
    }
});

// Service Worker for offline functionality (optional enhancement)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Auto-refresh functionality (optional)
let autoRefreshInterval;

function startAutoRefresh(interval = 30000) { // 30 seconds
    if (autoRefreshInterval) {
        clearInterval(autoRefreshInterval);
    }
    
    autoRefreshInterval = setInterval(() => {
        // Only refresh if no modals are open
        const modals = document.querySelectorAll('.modal.show');
        if (modals.length === 0) {
            fetch('/api/tasks/stats')
                .then(response => response.json())
                .then(data => {
                    // Update stats if they've changed
                    const currentStats = {
                        total: document.querySelector('.stat-card .stat-number')?.textContent || '0',
                        completed: document.querySelectorAll('.stat-card .stat-number')[2]?.textContent || '0',
                        pending: document.querySelectorAll('.stat-card .stat-number')[1]?.textContent || '0'
                    };
                    
                    if (data.total != currentStats.total || 
                        data.completed != currentStats.completed || 
                        data.pending != currentStats.pending) {
                        window.location.reload();
                    }
                })
                .catch(error => console.log('Auto-refresh failed:', error));
        }
    }, interval);
}

// Start auto-refresh on pages with stats
document.addEventListener('DOMContentLoaded', () => {
    const hasStats = document.querySelector('.stats-container');
    if (hasStats) {
        startAutoRefresh();
    }
});

// Clean up on page unload
window.addEventListener('beforeunload', () => {
    if (autoRefreshInterval) {
        clearInterval(autoRefreshInterval);
    }
});
