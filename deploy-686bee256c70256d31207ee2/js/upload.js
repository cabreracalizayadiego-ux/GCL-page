document.addEventListener('DOMContentLoaded', function() {
  // Upload functionality
  const uploadButton = document.getElementById('uploadButton');
  const uploadModal = document.getElementById('uploadModal');
  const closeModal = document.querySelector('.close-modal');
  const documentUploadForm = document.getElementById('documentUploadForm');
  const publicationsGrid = document.getElementById('publicationsGrid');
  
  // Open modal when upload button is clicked
  if (uploadButton) {
    uploadButton.addEventListener('click', function() {
      uploadModal.style.display = 'block';
    });
  }
  
  // Close modal when the x is clicked
  if (closeModal) {
    closeModal.addEventListener('click', function() {
      uploadModal.style.display = 'none';
    });
  }
  
  // Close modal when clicking outside of it
  window.addEventListener('click', function(event) {
    if (event.target === uploadModal) {
      uploadModal.style.display = 'none';
    }
  });
  
  // Handle document upload form submission
  if (documentUploadForm) {
    documentUploadForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form values
      const title = document.getElementById('docTitle').value;
      const subtitle = document.getElementById('docSubtitle').value;
      const description = document.getElementById('docDescription').value;
      const fileInput = document.getElementById('docFile');
      
      // Validate form
      if (!title || !description || !fileInput.files.length) {
        alert('Por favor complete todos los campos requeridos y seleccione un archivo.');
        return;
      }
      
      // Get file details
      const file = fileInput.files[0];
      const fileName = file.name;
      
      // Create a unique filename for the download
      const safeFileName = title.toLowerCase()
        .replace(/[^\w\s]/gi, '')
        .replace(/\s+/g, '-') + '.' + fileName.split('.').pop();
      
      // Create new publication card
      const newCard = document.createElement('div');
      newCard.className = 'publication-card';
      newCard.innerHTML = `
        <div class="publication-header">
          <h3>${title}</h3>
          <p class="publication-subtitle">${subtitle || ''}</p>
        </div>
        <div class="publication-content">
          <p>${description}</p>
        </div>
        <div class="publication-footer">
          <a href="#" class="download-btn" data-filename="${safeFileName}">
            <i class="fas fa-download"></i> Descargar
          </a>
        </div>
      `;
      
      // Add the new card to the publications grid
      publicationsGrid.insertBefore(newCard, publicationsGrid.firstChild);
      
      // Add event listener to the new download button
      const newDownloadBtn = newCard.querySelector('.download-btn');
      newDownloadBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const filename = this.getAttribute('data-filename');
        alert(`En una aplicación real, aquí se descargaría el archivo: ${filename}`);
      });
      
      // Show success message
      alert('¡Documento subido correctamente!');
      
      // Reset form and close modal
      documentUploadForm.reset();
      uploadModal.style.display = 'none';
    });
  }
  
  // File input custom styling
  const docFileInput = document.getElementById('docFile');
  
  if (docFileInput) {
    docFileInput.addEventListener('change', function() {
      // Display file name if a file is selected
      if (this.files.length > 0) {
        const fileName = this.files[0].name;
        const fileLabel = this.nextElementSibling || this.parentElement.querySelector('label');
        if (fileLabel) {
          fileLabel.textContent = fileName;
        }
      }
    });
  }
  
  // Local storage for documents
  // In a real application, these would be stored in a database
  function saveDocumentsToLocalStorage(documents) {
    localStorage.setItem('documents', JSON.stringify(documents));
  }
  
  function getDocumentsFromLocalStorage() {
    const documents = localStorage.getItem('documents');
    return documents ? JSON.parse(documents) : [];
  }
});