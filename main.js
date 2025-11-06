// Datos de la melodía actual
const currentMelody = {
    id: 1,
    name: "Guren no Yumiya",
    anime: "Attack on Titan",
    type: "Opening",
    artist: "Linked Horizon",
    duration: "1:30 min",
    size: "3.5 MB",
    quality: "320 kbps • HD",
    rating: 4.9,
    votes: "2.4K",
    fileName: "Guren no Yumiya.mp3"
};

// Elementos del DOM
const confirmationPanel = document.getElementById('confirmationPanel');
const progressPanel = document.getElementById('progressPanel');
const completePanel = document.getElementById('completePanel');

// Botones principales
const downloadBtn = document.getElementById('downloadBtn');
const backBtn = document.getElementById('backBtn');
const cancelBtn = document.getElementById('cancelBtn');
const finishBtn = document.getElementById('finishBtn');

// Botones de acciones posteriores
const playNowBtn = document.getElementById('playNowBtn');
const downloadAnotherBtn = document.getElementById('downloadAnotherBtn');
const viewPlaylistBtn = document.getElementById('viewPlaylistBtn');

// Elementos de progreso
const progressBar = document.getElementById('progressBar');
const progressPercent = document.getElementById('progressPercent');
const progressText = document.getElementById('progressText');
const progressSpeed = document.getElementById('progressSpeed');
const speedValue = document.getElementById('speedValue');
const timeRemaining = document.getElementById('timeRemaining');
const downloadedSize = document.getElementById('downloadedSize');

// Elementos de información
const melodyTitle = document.getElementById('melodyTitle');
const melodySubtitle = document.getElementById('melodySubtitle');
const detailName = document.getElementById('detailName');
const detailAnime = document.getElementById('detailAnime');
const detailArtist = document.getElementById('detailArtist');
const detailDuration = document.getElementById('detailDuration');
const detailSize = document.getElementById('detailSize');
const detailQuality = document.getElementById('detailQuality');
const successDetails = document.getElementById('successDetails');
const fileName = document.getElementById('fileName');
const fileSize = document.getElementById('fileSize');

// Botones de recomendaciones
const recDownloadBtns = document.querySelectorAll('.rec-download-btn');

// Variables de estado
let downloadInProgress = false;
let downloadProgress = 0;
let downloadInterval;

// Función para inicializar la interfaz
function initializeInterface() {
    // Rellenar datos de la melodía actual
    melodyTitle.textContent = currentMelody.name;
    melodySubtitle.textContent = `${currentMelody.anime} • ${currentMelody.type}`;
    detailName.textContent = currentMelody.name;
    detailAnime.textContent = currentMelody.anime;
    detailArtist.textContent = currentMelody.artist;
    detailDuration.textContent = currentMelody.duration;
    detailSize.textContent = currentMelody.size;
    detailQuality.textContent = currentMelody.quality;
    
    // Configurar mensaje de éxito
    successDetails.textContent = `"${currentMelody.name}" se ha guardado en tu dispositivo en la mejor calidad disponible.`;
    fileName.textContent = currentMelody.fileName;
    fileSize.textContent = `${currentMelody.size} • ${currentMelody.quality.split(' • ')[0]}`;
}

// Función para simular descarga
function simulateDownload() {
    if (downloadInProgress) return;
    
    downloadInProgress = true;
    downloadProgress = 0;
    
    // Cambiar al panel de progreso
    confirmationPanel.style.display = 'none';
    progressPanel.style.display = 'block';
    
    // Iniciar animación de progreso
    downloadInterval = setInterval(() => {
        downloadProgress += Math.random() * 8 + 2; // Incremento variable entre 2-10%
        
        if (downloadProgress >= 100) {
            downloadProgress = 100;
            completeDownload();
        }
        
        updateProgressUI();
    }, 200);
}

// Función para actualizar la UI de progreso
function updateProgressUI() {
    const progress = Math.min(downloadProgress, 100);
    
    // Actualizar barra de progreso
    progressBar.style.width = `${progress}%`;
    progressPercent.textContent = `${Math.round(progress)}%`;
    
    // Actualizar texto descriptivo
    if (progress < 20) {
        progressText.textContent = 'Preparando descarga...';
    } else if (progress < 50) {
        progressText.textContent = 'Descargando archivo de audio...';
    } else if (progress < 80) {
        progressText.textContent = 'Procesando metadatos...';
    } else if (progress < 95) {
        progressText.textContent = 'Aplicando configuración de calidad...';
    } else {
        progressText.textContent = 'Finalizando descarga...';
    }
    
    // Simular velocidad de descarga
    const speed = (2 + Math.random() * 3).toFixed(1);
    progressSpeed.textContent = `${speed} MB/s`;
    speedValue.textContent = `${speed} MB/s`;
    
    // Calcular tiempo restante
    const remaining = ((100 - progress) / 10).toFixed(1);
    timeRemaining.textContent = remaining > 0 ? `${remaining}s` : 'Completando...';
    
    // Actualizar tamaño descargado
    const downloaded = (currentMelody.size.replace(' MB', '') * (progress / 100)).toFixed(1);
    downloadedSize.textContent = `${downloaded} MB`;
}

// Función para completar la descarga
function completeDownload() {
    clearInterval(downloadInterval);
    downloadInProgress = false;
    
    // Cambiar al panel de completado
    progressPanel.style.display = 'none';
    completePanel.style.display = 'block';
    
    // Animación de confeti
    setTimeout(() => {
        document.querySelector('.checkmark').style.animation = 'scaleIn 0.5s ease-out';
    }, 100);
}

// Función para cancelar descarga
function cancelDownload() {
    if (downloadInProgress) {
        clearInterval(downloadInterval);
        downloadInProgress = false;
        
        // Mostrar confirmación
        if (confirm('¿Estás seguro de que quieres cancelar la descarga?')) {
            // Regresar al panel de confirmación
            progressPanel.style.display = 'none';
            confirmationPanel.style.display = 'block';
            resetProgress();
        } else {
            // Reanudar descarga
            simulateDownload();
        }
    }
}

// Función para resetear progreso
function resetProgress() {
    downloadProgress = 0;
    progressBar.style.width = '0%';
    progressPercent.textContent = '0%';
    progressText.textContent = 'Preparando descarga...';
}

// Función para volver al catálogo
function goBackToCatalog() {
    if (downloadInProgress) {
        if (!confirm('Tienes una descarga en progreso. ¿Estás seguro de que quieres volver al catálogo?')) {
            return;
        }
        cancelDownload();
    }
    
    // Simular navegación (en un caso real, redirigiría)
    alert('Redirigiendo al catálogo de melodías...');
    resetInterface();
}

// Función para resetear interfaz
function resetInterface() {
    confirmationPanel.style.display = 'block';
    progressPanel.style.display = 'none';
    completePanel.style.display = 'none';
    resetProgress();
    
    // Resetear checkboxes
    document.getElementById('includeLyrics').checked = true;
    document.getElementById('highQuality').checked = true;
    document.getElementById('createPlaylist').checked = false;
}

// Función para reproducir melodía
function playMelody() {
    alert(`🎵 Reproduciendo: ${currentMelody.name}\n\nEsta funcionalidad simula la reproducción de la melodía descargada.`);
}

// Función para descargar otra melodía
function downloadAnother() {
    resetInterface();
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Función para ver playlist
function viewPlaylist() {
    alert('🎧 Abriendo tu lista de reproducción...\n\nEsta funcionalidad mostraría todas tus melodías descargadas.');
}

// Función para manejar descargas de recomendaciones
function handleRecommendationDownload(melodyType) {
    const melodies = {
        unravel: {
            name: "Unravel",
            anime: "Tokyo Ghoul",
            type: "Opening",
            artist: "TK from Ling Tosite Sigure",
            duration: "1:35 min",
            size: "3.8 MB"
        },
        silhouette: {
            name: "Silhouette",
            anime: "Naruto Shippuden",
            type: "Opening",
            artist: "KANA-BOON",
            duration: "1:33 min",
            size: "3.6 MB"
        },
        thehero: {
            name: "The Hero",
            anime: "One Punch Man",
            type: "Opening",
            artist: "JAM Project",
            duration: "1:29 min",
            size: "3.4 MB"
        }
    };
    
    const selectedMelody = melodies[melodyType];
    if (selectedMelody) {
        // Actualizar datos actuales
        Object.assign(currentMelody, selectedMelody);
        currentMelody.fileName = `${selectedMelody.name}.mp3`;
        currentMelody.quality = "320 kbps • HD";
        
        // Reinicializar interfaz con nuevos datos
        initializeInterface();
        resetInterface();
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Mostrar notificación
        showNotification(`🎵 Ahora descargando: ${selectedMelody.name}`);
    }
}

// Función para mostrar notificación
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--gradient-primary);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: var(--shadow-hover);
        z-index: 1000;
        font-weight: 600;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animación de entrada
    setTimeout(() => notification.style.transform = 'translateX(0)', 100);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Función para inicializar la aplicación
function init() {
    // Inicializar interfaz
    initializeInterface();
    
    // Event listeners para botones principales
    downloadBtn.addEventListener('click', simulateDownload);
    backBtn.addEventListener('click', goBackToCatalog);
    cancelBtn.addEventListener('click', cancelDownload);
    finishBtn.addEventListener('click', resetInterface);
    
    // Event listeners para acciones posteriores
    playNowBtn.addEventListener('click', playMelody);
    downloadAnotherBtn.addEventListener('click', downloadAnother);
    viewPlaylistBtn.addEventListener('click', viewPlaylist);
    
    // Event listeners para recomendaciones
    recDownloadBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            handleRecommendationDownload(btn.dataset.melody);
        });
    });
    
    // Efectos visuales adicionales
    addVisualEffects();
}

// Función para efectos visuales adicionales
function addVisualEffects() {
    // Efecto de hover en botones de recomendación
    const recCards = document.querySelectorAll('.recommendation-card');
    recCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Efecto de pulso en botón de descarga principal
    downloadBtn.addEventListener('mouseenter', () => {
        downloadBtn.style.animation = 'pulse 1s infinite';
    });
    
    downloadBtn.addEventListener('mouseleave', () => {
        downloadBtn.style.animation = 'none';
    });
}

// Agregar animación de pulso al CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', init);