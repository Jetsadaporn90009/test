// Shared navigation and notification helper for Songkhla Tuk-Tuk Driver App
const ROUTES = {
  'todays-queue': 'index.html',
  'available-jobs': 'jobs.html',
  'active-navigation': 'navigation.html',
  'incident-and-support': 'incident.html',
  'profile-and-earnings': 'earnings.html'
};

function goToRoute(routeKey) {
  const target = ROUTES[routeKey];
  if (target) {
    window.location.href = target;
  }
}

function appNotify(message) {
  let toast = document.getElementById('globalActionToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalActionToast';
    toast.className = 'fixed bottom-24 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-primary text-on-primary p-4 rounded-xl shadow-xl transition-all z-50 flex items-center justify-between gap-2';
    toast.innerHTML = `
      <div class="flex items-center gap-2 min-w-0">
        <span class="material-symbols-outlined text-secondary-container shrink-0">info</span>
        <span class="text-[13px] font-semibold leading-snug" id="globalToastText"></span>
      </div>
      <button type="button" class="text-on-primary/70 hover:text-on-primary shrink-0" onclick="document.getElementById('globalActionToast').classList.add('hidden')">
        <span class="material-symbols-outlined text-[18px]">close</span>
      </button>
    `;
    document.body.appendChild(toast);
  }
  const textEl = document.getElementById('globalToastText');
  if (textEl) textEl.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3500);
}

function speakThai(text, fallbackMessage) {
  appNotify(fallbackMessage || text);
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'th-TH';
      utter.rate = 0.95;
      window.speechSynthesis.speak(utter);
    } catch (e) {}
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-path]').forEach((el) => {
    const key = el.getAttribute('data-path');
    if (ROUTES[key]) {
      el.setAttribute('href', ROUTES[key]);
      el.addEventListener('click', (e) => {
        e.preventDefault();
        goToRoute(key);
      });
    }
  });
});
