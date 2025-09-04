// Notification system
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  
  const icon = document.createElement('i');
  icon.className = type === 'success' ? 'ri-checkbox-circle-line' : 'ri-information-line';
  
  const text = document.createElement('span');
  text.textContent = message;
  
  notification.appendChild(icon);
  notification.appendChild(text);
  document.body.appendChild(notification);
  
  // Trigger reflow
  void notification.offsetWidth;
  
  // Show notification
  notification.classList.add('show');
  
  // Remove notification after 3 seconds
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Download resume function
let resumeButton = document.querySelector(".btn-resume");
function downloadResume(e) {
  e.preventDefault();
  try {
    const link = document.createElement("a");
    link.href = "assets/resume.pdf";
    link.download = "Debatra_Das_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotification('Resume download started!', 'success');
  } catch (error) {
    showNotification('Failed to download resume', 'error');
    console.error('Download error:', error);
  }
}

// Copy email to clipboard
let mailButton = document.querySelector(".mail-link");
async function copyMail(e) {
  e.preventDefault();
  try {
    await navigator.clipboard.writeText("itsdebatra@gmail.com");
    showNotification('Email copied to clipboard!', 'success');
  } catch (error) {
    showNotification('Failed to copy email', 'error');
    console.error('Copy error:', error);
  }
}

// Add event listeners
if (resumeButton) {
  resumeButton.addEventListener("click", downloadResume);
} else {
  console.error("Resume button not found!");
}

if (mailButton) {
  mailButton.addEventListener("click", copyMail);
} else {
  console.error("Mail button not found!");
}
