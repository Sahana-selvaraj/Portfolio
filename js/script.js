const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');
const navLinks = [...document.querySelectorAll('.nav a')];
const topButton = document.querySelector('.to-top');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  navigation.classList.remove('open');
  document.body.classList.remove('nav-open');
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('open', !isOpen);
  document.body.classList.toggle('nav-open', !isOpen);
});

navLinks.forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

const revealItems = document.querySelectorAll('.intro-grid, .about-stats, .project-card, .cap-grid, .timeline article, .contact-grid');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item, index) => {
    item.setAttribute('data-reveal', '');
    item.style.transitionDelay = `${Math.min(index % 3, 2) * 90}ms`;
    revealObserver.observe(item);
  });
}

const projectArtwork = document.querySelectorAll('.project-art');
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  projectArtwork.forEach((artwork) => {
    artwork.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      const bounds = artwork.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      artwork.style.setProperty('--spot-x', `${x * 100}%`);
      artwork.style.setProperty('--spot-y', `${y * 100}%`);
      artwork.style.setProperty('--tilt-x', `${(x - 0.5) * 4}deg`);
      artwork.style.setProperty('--tilt-y', `${(0.5 - y) * 3}deg`);
    });
    artwork.addEventListener('pointerleave', () => {
      artwork.style.removeProperty('--spot-x');
      artwork.style.removeProperty('--spot-y');
      artwork.style.removeProperty('--tilt-x');
      artwork.style.removeProperty('--tilt-y');
    });
  });
}

const sections = [...document.querySelectorAll('main section[id]')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach((section) => sectionObserver.observe(section));

window.addEventListener('scroll', () => {
  topButton.classList.toggle('visible', window.scrollY > 500);
}, { passive: true });
topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

document.querySelector('#year').textContent = new Date().getFullYear();

const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) {
    status.textContent = 'Please check the fields above and try again.';
    return;
  }
  const data = new FormData(form);
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: 'sahanawk23@gmail.com',
    su: `Portfolio hello from ${data.get('name')}`,
    body: `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`
  });
  window.open(`https://mail.google.com/mail/?${params.toString()}`, '_blank', 'noopener,noreferrer');
  status.textContent = 'Gmail opened with your message ready to send.';
});

const chatPanel = document.querySelector('#portfolio-chat-panel');
const chatToggle = document.querySelector('.portfolio-chat-toggle');
const chatClose = document.querySelector('.chat-close');
const chatForm = document.querySelector('#portfolio-chat-form');
const chatInput = document.querySelector('#portfolio-chat-input');
const chatMessages = document.querySelector('#portfolio-chat-messages');

function setChatOpen(open) {
  chatPanel.hidden = !open;
  chatToggle.setAttribute('aria-expanded', String(open));
  if (open) chatInput.focus();
  else chatToggle.focus();
}

function answerPortfolioQuestion(question) {
  const q = question.toLowerCase();
  if (/hello|hi\b|hey\b|good morning|good afternoon/.test(q)) {
    return 'Hello! Ask me about Sahana’s background, skills, projects, or contact details.';
  }
  if (/contact|email|reach|hire|phone/.test(q)) {
    return 'You can reach Sahana at sahanawk23@gmail.com or call +91 97915 52568. She is based in Kallakurichi, Tamil Nadu, and is open to opportunities.';
  }
  if (/skill|technology|tech stack|tools|language/.test(q)) {
    return 'Sahana works with HTML, CSS, JavaScript, TypeScript, Svelte, and SvelteKit. Her toolkit also includes Python, FastAPI, PHP, MySQL, PostgreSQL, Firebase, Scikit-learn, XGBoost, SHAP, AWS, and Vercel.';
  }
  if (/\bmca\b|master(?:'s)?|postgraduate|computer applications?/.test(q)) {
    return 'Sahana’s master’s qualification is a Master of Computer Applications (MCA) at Sona College of Technology. She began in 2025 and is currently pursuing the degree. Her GPA is 7.2/10.';
  }
  if (/bachelor|b\.?sc\.?|undergraduate/.test(q)) {
    return 'Sahana’s bachelor’s qualification is a Bachelor of Science (B.Sc.) in Computer Science from Cauvery College for Women. She completed it in 2025 (2022–2025) with a GPA of 7.9/10.';
  }
  if (/education|educational|degree|college|study|gpa|academic|qualification/.test(q)) {
    return 'Sahana is pursuing a Master of Computer Applications at Sona College of Technology (2025–present), with a GPA of 7.2/10. She completed a Bachelor of Science in Computer Science at Cauvery College for Women (2022–2025), with a GPA of 7.9/10.';
  }
  if (/intern|experience|e-soft|trichy/.test(q)) {
    return 'Sahana completed a 15-day Web Development internship at E-Soft IT Solution in Trichy, working with HTML, CSS, JavaScript, Dreamweaver, and XAMPP.';
  }
  if (/calcpro|calculator|math/.test(q)) {
    return 'CalcPro is a responsive scientific calculator with a safe expression parser, keyboard support, calculation history, saved preferences, and daily math challenges with hints and streak tracking.';
  }
  if (/imageverse|gallery|photography|photos/.test(q)) {
    return 'ImageVerse is a responsive photography gallery with search, category filters, sorting, saved images, and a lightbox with keyboard and swipe navigation, zoom, fullscreen, sharing, and downloads.';
  }
  if (/vibeflow|music|player|audio|song/.test(q)) {
    return 'VibeFlow is a responsive browser music player with mood mixes, playlists, search, playback controls, keyboard shortcuts, saved preferences, and support for audio files loaded from a device during the current session.';
  }
  if (/learnify|learning|course/.test(q)) {
    return 'Learnify is a cloud-based learning platform in development, with course enrollment, learning resources, quizzes, progress tracking, and automated certificates. Its stack includes PHP, MySQL, and AWS.';
  }
  if (/admission|xgboost|analytics|ai|decision/.test(q)) {
    return 'The Admission Marketing Intelligence project combines role-based lead management with analytics. Its XGBoost conversion model reached 93.18% accuracy on a stratified holdout set, with SHAP explanations and dashboards for segments, budgets, and channels.';
  }
  if (/project|portfolio|built|work/.test(q)) {
    return 'Sahana’s selected work includes Learnify, Admission Marketing Intelligence, CalcPro, ImageVerse, and VibeFlow. Ask about any project by name and I’ll share more.';
  }
  if (/about|sahana|who are you|who is/.test(q)) {
    return 'Sahana is an MCA candidate and frontend developer from Kallakurichi, Tamil Nadu. She builds responsive digital experiences and is interested in frontend engineering, full-stack applications, and AI-powered products.';
  }
  return 'I can help with Sahana’s background, education, skills, internship, projects, and contact details. Try asking about CalcPro, ImageVerse, VibeFlow, or her tech stack.';
}

function sendChatMessage(question) {
  const cleanQuestion = question.trim();
  if (!cleanQuestion) return;
  const userMessage = document.createElement('p');
  userMessage.className = 'chat-message chat-message-user';
  userMessage.textContent = cleanQuestion;
  chatMessages.append(userMessage);
  const botRow = document.createElement('div');
  botRow.className = 'chat-message-row';
  const botMessage = document.createElement('p');
  botMessage.className = 'chat-message chat-message-bot';
  botMessage.textContent = answerPortfolioQuestion(cleanQuestion);
  const speakButton = document.createElement('button');
  speakButton.className = 'chat-speak';
  speakButton.type = 'button';
  speakButton.disabled = !canSpeak;
  speakButton.setAttribute('aria-label', 'Read this answer aloud');
  speakButton.title = 'Read aloud';
  speakButton.textContent = '🔊';
  botRow.append(botMessage, speakButton);
  chatMessages.append(botRow);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

let activeSpeechButton = null;
const canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
chatMessages.querySelectorAll('.chat-speak').forEach((button) => { button.disabled = !canSpeak; });
chatMessages.addEventListener('click', (event) => {
  const button = event.target.closest('.chat-speak');
  if (!button || !canSpeak) return;
  if (activeSpeechButton === button) {
    window.speechSynthesis.cancel();
    button.textContent = '🔊';
    button.setAttribute('aria-label', 'Read this answer aloud');
    button.setAttribute('aria-pressed', 'false');
    activeSpeechButton = null;
    return;
  }
  if (activeSpeechButton) {
    activeSpeechButton.textContent = '🔊';
    activeSpeechButton.setAttribute('aria-label', 'Read this answer aloud');
    activeSpeechButton.setAttribute('aria-pressed', 'false');
  }
  window.speechSynthesis.cancel();
  activeSpeechButton = button;
  button.textContent = '■';
  button.setAttribute('aria-label', 'Stop reading this answer');
  button.setAttribute('aria-pressed', 'true');
  const utterance = new SpeechSynthesisUtterance(button.previousElementSibling.textContent);
  utterance.lang = 'en-IN';
  const resetButton = () => {
    if (activeSpeechButton !== button) return;
    button.textContent = '🔊';
    button.setAttribute('aria-label', 'Read this answer aloud');
    button.setAttribute('aria-pressed', 'false');
    activeSpeechButton = null;
  };
  utterance.onend = resetButton;
  utterance.onerror = resetButton;
  window.speechSynthesis.speak(utterance);
});

chatToggle.addEventListener('click', () => setChatOpen(chatPanel.hidden));
chatClose.addEventListener('click', () => setChatOpen(false));
chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  sendChatMessage(chatInput.value);
  chatInput.value = '';
  chatInput.focus();
});
chatMessages.querySelectorAll('.chat-suggestions button').forEach((button) => {
  button.addEventListener('click', () => sendChatMessage(button.textContent));
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !chatPanel.hidden) setChatOpen(false);
});
