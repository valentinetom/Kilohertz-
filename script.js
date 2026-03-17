const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => nav.classList.toggle('open'));
}

document.querySelectorAll('.faq-item').forEach((item, index) => {
  const button = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');
  if (!button || !answer) return;

  const openItem = () => {
    item.classList.add('active');
    answer.style.maxHeight = `${answer.scrollHeight}px`;
  };

  const closeItem = () => {
    item.classList.remove('active');
    answer.style.maxHeight = null;
  };

  if (index === 0 && item.classList.contains('active')) {
    openItem();
  }

  button.addEventListener('click', () => {
    const isActive = item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach((other) => {
      other.classList.remove('active');
      const otherAnswer = other.querySelector('.faq-answer');
      if (otherAnswer) otherAnswer.style.maxHeight = null;
    });
    if (!isActive) openItem();
  });
});

const galleryItems = document.querySelectorAll('.gallery-item img');
if (galleryItems.length) {
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Close image">✕</button>
    <div class="lightbox-content">
      <img src="" alt="Expanded gallery image" />
    </div>
  `;
  document.body.appendChild(lightbox);

  const lightboxImg = lightbox.querySelector('img');
  const closeBtn = lightbox.querySelector('.lightbox-close');

  galleryItems.forEach((img) => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('open');
    });
  });

  const closeLightbox = () => lightbox.classList.remove('open');
  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
}

const yearNode = document.querySelector('[data-year]');
if (yearNode) yearNode.textContent = new Date().getFullYear();

const form = document.getElementById('contactForm');
if (form) {
  const statusBox = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    statusBox.className = 'status-box';
    statusBox.innerHTML = '';
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Something went wrong.');

      statusBox.className = 'status-box status-success show';
      statusBox.innerHTML = `${result.message || 'Your message has been sent successfully.'}${result.whatsappUrl ? ` <a href="${result.whatsappUrl}" target="_blank" rel="noopener">Continue on WhatsApp</a>` : ''}`;
      form.reset();
    } catch (error) {
      const fallbackEmail = 'mailto:Kilohertzaudiopro@gmail.com?subject=' + encodeURIComponent(payload.subject || 'Website enquiry') + '&body=' + encodeURIComponent(payload.message || '');
      const fallbackWhatsApp = 'https://wa.me/2348102976121?text=' + encodeURIComponent(`Hello Kilohertz Audio, my name is ${payload.name || ''}. I need help with ${payload.service || 'a project'}.`);
      statusBox.className = 'status-box status-error show';
      statusBox.innerHTML = `${error.message || 'Unable to send your message right now.'} <a href="${fallbackWhatsApp}" target="_blank" rel="noopener">Chat on WhatsApp</a> or <a href="${fallbackEmail}">send email directly</a>.`;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send message';
    }
  });
}
