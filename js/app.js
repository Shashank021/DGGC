// Dynamic vCard download functionality
function downloadVCard() {
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Gupta;Deepak;;;',
    'FN:Deepak Gupta',
    'ORG:DGGC PVT. LTD.',
    'TITLE:Managing Director',
    'TEL;TYPE=CELL,VOICE;VALUE=uri:tel:+919891759997',
    'TEL;TYPE=WORK,MSG;VALUE=uri:tel:+919891759997',
    'EMAIL;TYPE=PREF,INTERNET:dggc1978@gmail.com',
    'URL:https://dggcgroup.com',
    'ADR;TYPE=WORK,POSTAL:;;Shop No. C-215, First Floor, RMS Plaza, C-01, Sec. A, 5/6, Tronica City;Loni;Ghaziabad;201103;India',
    'NOTE:DGGC Real Estate, Construction & Interior Design',
    'REV:' + new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z',
    'END:VCARD'
  ].join('\r\n');

  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'Deepak_Gupta_DGGC.vcf');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  showToast("Contact card downloaded!");
}

// Web Share API with clipboard copy fallback
async function shareCard() {
  const shareData = {
    title: 'DGGC GROUP - Deepak Gupta',
    text: 'DGGC PVT. LTD. | Luxury Real Estate, Construction & Interior Design',
    url: window.location.href
  };


  if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
    try {
      await navigator.share(shareData);
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Error sharing:', err);
        copyToClipboard();
      }
    }
  } else {
    copyToClipboard();
  }
}

// Fallback copy functionality
function copyToClipboard() {
  const text = window.location.href;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => showToast("Card link copied to clipboard!"))
      .catch(err => {
        console.error('Failed to copy text: ', err);
        fallbackCopyTextHelper(text);
      });
  } else {
    fallbackCopyTextHelper(text);
  }
}

function fallbackCopyTextHelper(text) {
  const dummy = document.createElement('input');
  document.body.appendChild(dummy);
  dummy.value = text;
  dummy.select();
  try {
    document.execCommand('copy');
    showToast("Card link copied to clipboard!");
  } catch (err) {
    showToast("Failed to copy link. Please copy URL from browser bar.");
  }
  document.body.removeChild(dummy);
}

// Display luxury custom toast notification
function showToast(message) {
  let toast = document.querySelector('.toast-msg');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-msg';
    document.body.appendChild(toast);
  }
  
  toast.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
    <span>${message}</span>
  `;
  
  // Force a reflow to restart transition if quickly clicked
  toast.classList.remove('show');
  void toast.offsetWidth;
  
  toast.classList.add('show');
  
  // Clear any existing timeout on the toast
  if (window.toastTimeout) {
    clearTimeout(window.toastTimeout);
  }
  
  window.toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// Add simple active state ripple/scale for touch devices and generate real QR code
document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.action-btn, .contact-item');
  
  buttons.forEach(btn => {
    btn.addEventListener('touchstart', () => {
      btn.style.transform = 'scale(0.97)';
    }, { passive: true });
    
    btn.addEventListener('touchend', () => {
      btn.style.transform = '';
    }, { passive: true });
  });

  // Generate real QR code linking to current card URL
  const qrImg = document.getElementById('qr-code-img');
  if (qrImg) {
    const currentUrl = window.location.href;
    // We use a high contrast dark color (#0c0d12) for perfect readability on white backgrounds
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&color=0c0d12&data=${encodeURIComponent(currentUrl)}`;
  }
});
