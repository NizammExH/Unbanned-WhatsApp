// Background animation
function createBubbles() {
  const bgAnimation = document.getElementById('bgAnimation');
  const bubbleCount = 15;
  
  for (let i = 0; i < bubbleCount; i++) {
    const bubble = document.createElement('div');
    bubble.classList.add('bubble');
    
    const size = Math.random() * 120 + 30;
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    const delay = Math.random() * 15;
    const duration = Math.random() * 10 + 15;
    
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${posX}%`;
    bubble.style.top = `${posY}%`;
    bubble.style.animationDelay = `${delay}s`;
    bubble.style.animationDuration = `${duration}s`;
    
    bgAnimation.appendChild(bubble);
  }
}

createBubbles();

/* ================= Existing form logic (Kirim banding) ================= */
const sendBtn = document.getElementById('sendBtn');
const statusEl = document.getElementById('statusArea');
const nomorInput = document.getElementById('nomor');
const alasanSelect = document.getElementById('alasan');
const bgMusic = document.getElementById('bg-music');

// Play music when option is selected
alasanSelect.addEventListener('change', function() {
  if (this.value !== "") {
    // Play the music when an option is selected
    bgMusic.play().catch(e => {
      console.log('Autoplay prevented:', e);
    });
  }
});

function enc(v){ return encodeURIComponent(v || ''); }
function isAndroid(){ return /Android/i.test(navigator.userAgent); }
function setStatus(t){ statusEl.textContent = t; }
function normalizeNumber(n){ 
  if(!n) return n; 
  const s=n.trim().replace(/\s+/g,''); 
  if(/^[0][0-9]+$/.test(s)) return '62'+s.slice(1); 
  if(/^\+/.test(s)) return s; 
  return s; 
}

function buildTemplate(nomor, alasan){
  const tampilNomor = (nomor.startsWith('+')||nomor.startsWith('62'))? nomor:('+'+nomor);
  
  if(alasan === "Opsi Permanen Batu"){
    return {
      to: 'support@support.whatsapp.com,meta@support.support.com,dukungan@support.whatsapp.com',
      subject: 'Re: Hello, my WhatsApp account suddenly logged out of the WhatsApp application and was suddenly blocked.',
      body: `Hello meta@support.com WhatsApp developer operations I am experiencing problems with my WhatsApp account which was blocked when I logged into the WhatsApp meta application and Suddenly my account was blocked, please help me to recover my official WhatsApp number (https://faq.whatsapp.com/723378546580115/?helpref=hc_fnav) please Please help support@support.whatsapp.com to recover my WhatsApp account. I have read the WhatsApp privacy article guide on the website >>  https://www.whatsapp.com/legal/privacy-policy Please help me as soon as possible to recover my blocked WhatsApp number >>[https://wa.me/+ ${tampilNomor}] thank you`
    };
  }
  
  if(alasan === "Opsi Permanen"){
    return {
      to: 'support@support.whatsapp.com,meta@support.support.com,dukungan@support.whatsapp.com',
      subject: 'Re: Hello, my WhatsApp account suddenly logged out of the WhatsApp application and was suddenly blocked.',
      body: `Gentile Supporto e Amministrazione WhatsApp, Meta Operating System. Permettetemi di presentarmi. Mi chiamo Laura Pausini (cantante pop internazionale).
Sto riscontrando un grave problema con il mio account WhatsApp, che è stato bloccato unilateralmente e permanentemente. Vorrei il vostro aiuto per risolvere il problema attuale, ovvero il blocco unilaterale e permanente dell'account. Vi prego di aiutarmi con questo account WhatsApp: https://www.whatsapp.com/legal/terms-of-service?lang=id#terms-of-service-privacy-policy-and-user-data/[${tampilNomor}]
senza alcuna spiegazione chiara. Questo sta seriamente ostacolando le mie attività quotidiane e le mie comunicazioni.
Vi prego di sbloccare WhatsApp immediatamente. Sono un utente WhatsApp immediatamente!! Il mio account WhatsApp è sangat penting per me per il mio lavoro e per i messaggi personali con i miei familiari più stretti. Vi prego di aiutarmi immediatamente. Grazie. Il mio numero è di nuovo [${tampilNomor}]`
    };
  }
  
  if(alasan === "Opsi Reset Otp"){
    return {
      to: 'support@support.whatsapp.com,meta@support.support.com,dukungan@support.whatsapp.com',
      subject: 'Re: Hello, my WhatsApp account suddenly logged out of the WhatsApp application and was suddenly blocked.',
      body: `Администратор WhatsApp, я новый пользователь WhatsApp, я хочу подать жалобу относительно моего кода WhatsApp OTP, который не был предоставлен, код не пришел на мой мобильный телефон, и на самом деле, когда я снова прошу код, он приходит дольше, dan запрашивается следующий код. 7 часов, я установил приложение WhatsApp для своей работы, пожалуйста, помогите WhatsApp, хотя моя SIM-карта все еще активна, я очень сожалею об услуге WhatsApp как новый пользователь, и когда я только что установил приложение WhatsApp в Playstore, я думал, что это хорошее приложение и актуальное, но не так, как я себе представлял, пожалуйста, найдите мой код WhatsApp OTP как можно скорее, спасибо WhatsApp, пожалуйста, помогите немедленно, возможно, мне действительно нужен этот номер как можно скорее сейчас [${tampilNomor}].`
    };
  }
  
  // Default template for Opsi Spam
  return {
    to: 'support@support.whatsapp.com,meta@support.support.com,dukungan@support.whatsapp.com',
    subject: 'Re: Hello, my WhatsApp account suddenly logged out of the WhatsApp application and was suddenly blocked.',
    body: `Hello WhatsApp Support Team,

My name is Dewaa, and my WhatsApp number is [${tampilNomor}]. I was surprised to find that my account was blocked for spam while I was simply calling my family. I believe this was a misunderstanding, and I kindly ask the team to review and unblock my number.

This number is very important for contacting my sick family and managing my work. I sincerely apologize for any unintentional mistake and promise to follow WhatsApp's Terms of Service and community guidelines. I have also read the related help articles:

 [https://faq.whatsapp.com/2257017191175152?locale=id_ID](https://faq.whatsapp.com/2257017191175152?locale=id_ID)
 [https://faq.whatsapp.com/361005896189245?locale=id_ID](https://faq.whatsapp.com/361005896189245?locale=id_ID)
 [https://faq.whatsapp.com/1848531392146538?locale=id_ID](https://faq.whatsapp.com/1848531392146538?locale=id_ID)
 [https://www.whatsapp.com/legal/terms-of-service](https://www.whatsapp.com/legal/terms-of-service)

Please help me regain access to my number as soon as possible. Thank you very much for your understanding and support.`
  };
}

function buildIntentUrl(t){
  return `intent://compose?to=${enc(t.to)}&subject=${enc(t.subject)}&body=${enc(t.body)}#Intent;scheme=mailto;package=com.google.android.gm;end`;
}

function buildMailtoUrl(t){
  return `mailto:${enc(t.to)}?subject=${enc(t.subject)}&body=${enc(t.body)}`;
}

function buildGmailWebUrl(t){
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(t.to)}&su=${enc(t.subject)}&body=${enc(t.body)}`;
}

sendBtn.addEventListener('click',()=>{
  let nomor=(nomorInput.value||'').trim();
  const alasan=(alasanSelect.value||'').trim();
  
  if(!nomor||!alasan){
    setStatus('Mohon isi nomor & pilih alasan.');
    return;
  }
  
  nomor=normalizeNumber(nomor);
  const tpl=buildTemplate(nomor,alasan);
  const intentUrl=buildIntentUrl(tpl), mailtoUrl=buildMailtoUrl(tpl), gmailWebUrl=buildGmailWebUrl(tpl);
  
  sendBtn.disabled=true; 
  sendBtn.setAttribute('aria-busy','true');
  
  if(isAndroid()){
    setStatus('Mencoba membuka Gmail app...');
    try { 
      window.location.href = intentUrl; 
    } catch(e){}
    
    let handled=false;
    const fallback = ()=>{
      if(handled) return;
      handled=true;
      setStatus('Gagal buka Gmail app. Membuka email default...');
      try { 
        window.location.href = mailtoUrl; 
      } catch(e){ 
        setStatus('Gagal buka app email. Membuka Gmail web...');
        try{ 
          window.open(gmailWebUrl,'_blank'); 
        } catch(err){ 
          setStatus('Gagal membuka opsi email.'); 
        }
      }
      sendBtn.disabled=false; 
      sendBtn.removeAttribute('aria-busy');
    };
    
    const onVisChange = ()=>{
      if(document.hidden){
        handled=true;
        setStatus('Compose terbuka di aplikasi Gmail.');
        sendBtn.disabled=false; 
        sendBtn.removeAttribute('aria-busy');
      }
    };
    
    document.addEventListener('visibilitychange', onVisChange, {once:true});
    setTimeout(()=>{ 
      if(!handled) fallback(); 
    },1200);
  } else {
    setStatus('Membuka aplikasi email...');
    try{
      window.location.href = mailtoUrl;
      setTimeout(()=>{
        if(!document.hidden){
          setStatus('Jika tidak terbuka, membuka Gmail web...');
          try{ 
            const w = window.open(gmailWebUrl,'_blank'); 
            if(!w) setStatus('Popup diblok. Periksa aplikasi email.'); 
          } catch(e){ 
            setStatus('Gagal membuka Gmail web.'); 
          }
        }
        sendBtn.disabled=false; 
        sendBtn.removeAttribute('aria-busy');
      },900);
    } catch(err){
      setStatus('Gagal membuka aplikasi email. Membuka Gmail web...');
      try{ 
        window.open(gmailWebUrl,'_blank'); 
      } catch(e){ 
        setStatus('Gagal membuka Gmail web.'); 
      }
      sendBtn.disabled=false; 
      sendBtn.removeAttribute('aria-busy');
    }
  }
});

/* ================= Sidebar handlers ================= */
document.getElementById('menuToggle').addEventListener('click', ()=>{
  document.getElementById('sidebarMenu').classList.toggle('active');
  document.getElementById('overlay').classList.toggle('active');
});

document.getElementById('overlay').addEventListener('click', ()=>{
  document.getElementById('sidebarMenu').classList.remove('active');
  document.getElementById('overlay').classList.remove('active');
});

document.getElementById('contactToggle').addEventListener('click', ()=>{
  document.getElementById('contactSubmenu').classList.toggle('show');
});

document.getElementById('infoToggle').addEventListener('click', ()=>{
  document.getElementById('infoSubmenu').classList.toggle('show');
});

document.getElementById('jasaToggle').addEventListener('click', ()=>{
  document.getElementById('jasaSubmenu').classList.toggle('show');
});