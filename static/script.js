// Tab functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.style.animation = 'none';
            });
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to current button and content
            button.classList.add('active');
            document.getElementById(tabId).classList.add('active');
            
            // Add click animation
            button.style.animation = 'tabClick 0.4s ease';
            setTimeout(() => {
                button.style.animation = 'none';
            }, 400);
            
            // Stop camera when switching tabs
            if (tabId !== 'camera') {
                stopCamera();
            }
        });
    });

    // Initialize drag and drop
    initializeDragAndDrop();
}

function initializeDragAndDrop() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('singleFile');

    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        uploadArea.addEventListener(eventName, highlight, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, unhighlight, false);
    });

    function highlight() {
        uploadArea.classList.add('dragover');
    }

    function unhighlight() {
        uploadArea.classList.remove('dragover');
    }

    uploadArea.addEventListener('drop', handleDrop, false);

    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        fileInput.files = files;
        
        // Update upload area text
        const uploadIcon = uploadArea.querySelector('.upload-icon');
        const uploadText = uploadArea.querySelector('h4');
        const uploadSubtext = uploadArea.querySelector('p');
        
        uploadIcon.className = 'fas fa-check-circle upload-icon';
        uploadText.textContent = `${files.length} file(s) selected`;
        uploadSubtext.textContent = 'Click "Klasifikasi Gambar" to proceed';
        
        // Add success animation
        uploadArea.style.borderColor = '#10b981';
        setTimeout(() => {
            uploadArea.style.borderColor = '';
        }, 2000);
    }

    // Also handle click selection
    fileInput.addEventListener('change', function() {
        if (this.files.length > 0) {
            const uploadIcon = uploadArea.querySelector('.upload-icon');
            const uploadText = uploadArea.querySelector('h4');
            const uploadSubtext = uploadArea.querySelector('p');
            
            uploadIcon.className = 'fas fa-check-circle upload-icon';
            uploadText.textContent = `${this.files.length} file(s) selected`;
            uploadSubtext.textContent = 'Click "Klasifikasi Gambar" to proceed';
        }
    });
}

// Loading functions
function showLoading() {
    document.getElementById('loading').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loading').style.display = 'none';
}

// Upload single file
async function uploadSingleFile() {
    const fileInput = document.getElementById('singleFile');
    const file = fileInput.files[0];
    
    if (!file) {
        showNotification('Pilih file gambar terlebih dahulu!', 'error');
        return;
    }
    
    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
        showNotification('File terlalu besar! Maksimal 5MB.', 'error');
        return;
    }
    
    const formData = new FormData();
    formData.append('file', file);
    
    showLoading();
    
    try {
        const response = await fetch('/upload', {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        displayUploadResult(result);
        
    } catch (error) {
        showNotification('Terjadi kesalahan: ' + error.message, 'error');
    } finally {
        hideLoading();
        resetUploadArea();
    }
}

function resetUploadArea() {
    const uploadArea = document.getElementById('uploadArea');
    const uploadIcon = uploadArea.querySelector('.upload-icon');
    const uploadText = uploadArea.querySelector('h4');
    const uploadSubtext = uploadArea.querySelector('p');
    const fileInput = document.getElementById('singleFile');
    
    uploadIcon.className = 'fas fa-cloud-upload-alt upload-icon';
    uploadText.textContent = 'Drop file here or click to upload';
    uploadSubtext.textContent = 'Supports: JPG, PNG, JPEG, BMP';
    fileInput.value = '';
}

// Display single upload result
function displayUploadResult(result) {
    const container = document.getElementById('uploadResults');
    
    if (result.success) {
        container.innerHTML = `
            <div class="result-item result-success">
                <h3><i class="fas fa-check-circle"></i> Hasil Klasifikasi Berhasil</h3>
                <div class="file-info">
                    <p><strong><i class="fas fa-image"></i> Gambar berhasil dianalisis</strong></p>
                </div>
                <img src="${result.image_data}" alt="Uploaded image" class="result-image">
                <div class="result-info">
                    <p><strong><i class="fas fa-flower"></i> Nama Bunga:</strong> ${result.predicted_name}</p>
                    <p><strong><i class="fas fa-folder"></i> Folder:</strong> ${result.folder_name}</p>
                    <p><strong><i class="fas fa-chart-line"></i> Confidence:</strong> ${result.confidence_percent}</p>
                </div>
                <div class="confidence-bar">
                    <div class="confidence-fill" style="width: ${result.confidence * 100}%"></div>
                </div>
                <p style="margin-top: 15px; color: var(--gray);">
                    <i class="fas fa-info-circle"></i> Model AI telah menganalisis gambar dengan akurasi ${result.confidence_percent}
                </p>
            </div>
        `;
        
        showNotification('Klasifikasi berhasil!', 'success');
        
        // Scroll to results
        container.scrollIntoView({ behavior: 'smooth' });
    } else {
        showNotification(result.error || 'Terjadi kesalahan saat klasifikasi', 'error');
    }
}

// Camera functionality
let stream = null;

async function startCamera() {
    try {
        stream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
                width: { ideal: 1280 },
                height: { ideal: 720 },
                facingMode: 'environment'
            } 
        });
        
        const video = document.getElementById('video');
        const placeholder = document.getElementById('cameraPlaceholder');
        const videoWrapper = document.querySelector('.video-wrapper');
        
        video.srcObject = stream;
        videoWrapper.style.display = 'block';
        placeholder.style.display = 'none';
        
        document.getElementById('startCamera').disabled = true;
        document.getElementById('captureBtn').disabled = false;
        document.getElementById('stopCamera').disabled = false;
        
        showNotification('Kamera berhasil diaktifkan', 'success');
        
    } catch (error) {
        showNotification('Tidak dapat mengakses kamera: ' + error.message, 'error');
    }
}

function stopCamera() {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
        stream = null;
    }
    
    const video = document.getElementById('video');
    const placeholder = document.getElementById('cameraPlaceholder');
    const videoWrapper = document.querySelector('.video-wrapper');
    
    video.srcObject = null;
    videoWrapper.style.display = 'none';
    placeholder.style.display = 'flex';
    
    document.getElementById('startCamera').disabled = false;
    document.getElementById('captureBtn').disabled = true;
    document.getElementById('stopCamera').disabled = true;
    
    showNotification('Kamera dinonaktifkan', 'info');
}

async function captureImage() {
    if (!stream) return;
    
    const video = document.getElementById('video');
    const canvas = document.getElementById('canvas');
    const context = canvas.getContext('2d');
    
    // Set canvas size to video size
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    // Draw current video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Convert to base64
    const imageData = canvas.toDataURL('image/jpeg');
    
    showLoading();
    
    try {
        const response = await fetch('/capture', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ image: imageData })
        });
        
        const result = await response.json();
        displayCameraResult(result, imageData);
        
    } catch (error) {
        showNotification('Terjadi kesalahan: ' + error.message, 'error');
    } finally {
        hideLoading();
    }
}

function displayCameraResult(result, imageData) {
    const container = document.getElementById('cameraResults');
    
    if (result.success) {
        container.innerHTML = `
            <div class="result-item result-success">
                <h3><i class="fas fa-camera"></i> Hasil Capture Kamera</h3>
                <img src="${imageData}" alt="Captured image" class="result-image">
                <div class="result-info">
                    <p><strong><i class="fas fa-flower"></i> Nama Bunga:</strong> ${result.predicted_name}</p>
                    <p><strong><i class="fas fa-folder"></i> Folder:</strong> ${result.folder_name}</p>
                    <p><strong><i class="fas fa-chart-line"></i> Confidence:</strong> ${result.confidence_percent}</p>
                </div>
                <div class="confidence-bar">
                    <div class="confidence-fill" style="width: ${result.confidence * 100}%"></div>
                </div>
            </div>
        `;
        
        showNotification('Capture berhasil dianalisis!', 'success');
        
        // Scroll to results
        container.scrollIntoView({ behavior: 'smooth' });
    } else {
        showNotification(result.error || 'Terjadi kesalahan saat klasifikasi', 'error');
    }
}

// Search functionality
function setSearchSuggestion(term) {
    document.getElementById('searchInput').value = term;
    searchFlowers();
}

async function searchFlowers() {
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.trim();
    
    if (!searchTerm) {
        showNotification('Masukkan nama bunga terlebih dahulu!', 'warning');
        return;
    }
    
    showLoading();
    
    try {
        const response = await fetch('/search', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ search_term: searchTerm })
        });
        
        const result = await response.json();
        displaySearchResults(result);
        
    } catch (error) {
        showNotification('Terjadi kesalahan: ' + error.message, 'error');
    } finally {
        hideLoading();
    }
}

function displaySearchResults(result) {
    const container = document.getElementById('searchResults');
    
    if (result.success) {
        if (result.results.length === 0) {
            container.innerHTML = `
                <div class="result-item result-error">
                    <div class="no-results">
                        <i class="fas fa-search no-results-icon"></i>
                        <h3>Tidak Ditemukan</h3>
                        <p>Tidak ada bunga dengan nama "<strong>${result.search_term}</strong>" dalam database kami.</p>
                        <p class="help-text">Coba dengan nama bunga lain seperti: rose, tulip, sunflower, dandelion, dll.</p>
                    </div>
                </div>
            `;
            return;
        }
        
        let html = `
            <div class="result-item">
                <h3><i class="fas fa-search"></i> Hasil Pencarian untuk "${result.search_term}"</h3>
                <p>Ditemukan ${result.results.length} hasil dalam database:</p>
                <div class="flower-grid">
        `;
        
        result.results.forEach(flower => {
            let sampleImagesHtml = '';
            if (flower.sample_images && flower.sample_images.length > 0) {
                sampleImagesHtml = `
                    <div class="sample-images">
                        ${flower.sample_images.map(img => 
                            `<img src="${img}" alt="Sample" class="sample-image" onclick="openImageModal('${img}')">`
                        ).join('')}
                    </div>
                `;
            } else {
                sampleImagesHtml = '<p class="help-text"><i class="fas fa-image"></i> Tidak ada contoh gambar</p>';
            }
            
            html += `
                <div class="flower-card">
                    <div class="flower-name">${flower.display_name}</div>
                    <div class="flower-folder">Folder: ${flower.folder_name}</div>
                    ${sampleImagesHtml}
                </div>
            `;
        });
        
        html += `</div></div>`;
        container.innerHTML = html;
        
        showNotification(`Ditemukan ${result.results.length} hasil pencarian`, 'success');
        
        // Scroll to results
        container.scrollIntoView({ behavior: 'smooth' });
        
    } else {
        showNotification(result.error || 'Terjadi kesalahan saat pencarian', 'error');
    }
}

// Enhanced Modal for Images
function openImageModal(imageSrc) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <img src="${imageSrc}" class="modal-image" alt="Preview">
            <button class="modal-close" onclick="closeImageModal()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeImageModal();
        }
    });
    
    document.body.appendChild(modal);
    
    // Add escape key listener
    document.addEventListener('keydown', handleEscapeKey);
}

function closeImageModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
    document.removeEventListener('keydown', handleEscapeKey);
}

function handleEscapeKey(e) {
    if (e.key === 'Escape') {
        closeImageModal();
    }
}

// Utility functions
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 18px 24px;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 1001;
        animation: slideInRight 0.4s ease;
        max-width: 400px;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255,255,255,0.1);
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.4s ease';
            setTimeout(() => notification.remove(), 400);
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    return colors[type] || '#3b82f6';
}

// Add CSS for notifications and animations
const additionalStyles = `
@keyframes slideInRight {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}

@keyframes slideOutRight {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
}

@keyframes fadeOut {
    from { opacity: 1; }
    to { opacity: 0; }
}

@keyframes tabClick {
    0% { transform: scale(1); }
    50% { transform: scale(0.95); }
    100% { transform: scale(1); }
}

.notification-content {
    display: flex;
    align-items: center;
    gap: 12px;
    font-weight: 500;
}

.notification-content i {
    font-size: 1.3em;
}
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Stop camera when leaving page
window.addEventListener('beforeunload', stopCamera);