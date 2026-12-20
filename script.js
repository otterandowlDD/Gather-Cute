const requestedLanguage = new URLSearchParams(location.search).get('lang');
let currentLanguage = ['th','en'].includes(requestedLanguage) ? requestedLanguage : (localStorage.getItem('gatherCuteLanguage') || 'th');

function setLanguage(lang){
  currentLanguage = lang === 'en' ? 'en' : 'th';
  localStorage.setItem('gatherCuteLanguage', currentLanguage);
  document.documentElement.lang = currentLanguage;

  document.querySelectorAll('[data-th][data-en]').forEach(el => {
    el.textContent = el.dataset[currentLanguage];
  });

  document.querySelectorAll('[data-th-html][data-en-html]').forEach(el => {
    el.innerHTML = currentLanguage === 'th' ? el.dataset.thHtml : el.dataset.enHtml;
  });

  document.querySelectorAll('[data-th-label][data-en-label]').forEach(el => {
    el.label = currentLanguage === 'th' ? el.dataset.thLabel : el.dataset.enLabel;
  });

  document.querySelectorAll('[data-th-placeholder][data-en-placeholder]').forEach(el => {
    el.placeholder = currentLanguage === 'th' ? el.dataset.thPlaceholder : el.dataset.enPlaceholder;
  });

  document.querySelectorAll('[data-href-th][data-href-en]').forEach(el => {
    el.href = currentLanguage === 'th' ? el.dataset.hrefTh : el.dataset.hrefEn;
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLanguage);
  });

  updateContactField(false);
  showInquiryStatus();
}

document.addEventListener('DOMContentLoaded', () => setLanguage(currentLanguage));

function updateContactField(reset){
  const form = document.querySelector('.contact-form');
  if (!form) return;
  const field = form.querySelector('#contact-value');
  const method = form.querySelector('input[name="contact_method"]:checked')?.value || 'Email';
  if (reset) field.value = '';
  const labels = {
    Email: ['อีเมล','Email address','email','you@example.com','email'],
    LINE: ['LINE ID','LINE ID','text','LINE ID','off'],
    Phone: ['หมายเลขโทรศัพท์','Phone number','tel','+66 ...','tel'],
    WhatsApp: ['หมายเลข WhatsApp','WhatsApp number','tel','+66 ...','tel'],
    WeChat: ['WeChat ID','WeChat ID','text','WeChat ID','off']
  };
  const config = labels[method] || labels.Email;
  form.querySelector('#contact-value-label').textContent = config[currentLanguage === 'en' ? 1 : 0];
  field.type = config[2];
  field.placeholder = config[3];
  field.autocomplete = config[4];
  field.name = method === 'Email' ? 'email' : 'contact';
}

function showInquiryStatus(){
  const message = document.getElementById('form-message');
  if (!message || new URLSearchParams(location.search).get('inquiry') !== 'sent') return;
  message.textContent = currentLanguage === 'th'
    ? 'ขอบคุณค่ะ ระบบได้รับคำขอของคุณแล้ว'
    : 'Thank you! Your inquiry has been submitted.';
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.contact-form');
  if (!form) return;
  form.querySelectorAll('input[name="contact_method"]').forEach(radio => {
    radio.addEventListener('change', () => updateContactField(true));
  });
  form.addEventListener('submit', () => {
    form.querySelector('input[name="_next"]').value = 'https://gather-cute.vercel.app/?lang=' + currentLanguage + '&inquiry=sent#contact';
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
  });
  window.addEventListener('pageshow', () => { form.querySelector('button[type="submit"]').disabled = false; });
});

document.addEventListener('DOMContentLoaded', () => {
  const dropdown = document.getElementById('service-dropdown');
  if (!dropdown) return;
  const trigger = dropdown.querySelector('summary');
  document.addEventListener('click', event => {
    if (dropdown.open && !dropdown.contains(event.target)) dropdown.open = false;
  });
  dropdown.addEventListener('keydown', event => {
    if (event.key === 'Escape' && dropdown.open) {
      dropdown.open = false;
      trigger.focus();
      event.preventDefault();
    }
  });
  dropdown.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { dropdown.open = false; }));
});
