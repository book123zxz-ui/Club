// ข้อมูลตัวอย่างแก้ไขได้ง่ายที่นี่:
const DATA = {
  objectives: [
    "ส่งเสริมให้นักเรียนและนักศึกษามีทักษะด้านดนตรี",
    "เปิดโอกาสให้สมาชิกได้แสดงความสามารถ",
    "ส่งเสริมการทำงานเป็นทีม",
    "ใช้เวลาว่างให้เกิดประโยชน์",
    "สร้างผลงานและกิจกรรมด้านดนตรีภายในสถานศึกษา"
  ],
  goals: [
    {title:"พัฒนาทักษะ",emoji:"🎯",desc:"พัฒนาความสามารถด้านการร้องเพลงและการเล่นดนตรี"},
    {title:"สร้างทีม",emoji:"🤝",desc:"สร้างความสามัคคีและการทำงานร่วมกัน"},
    {title:"สร้างผลงาน",emoji:"🎤",desc:"สร้างผลงานและการแสดงที่มีคุณภาพ"},
    {title:"เปิดโอกาส",emoji:"🌟",desc:"เปิดโอกาสให้สมาชิกได้แสดงความสามารถ"}
  ],
  activities:[
    {title:"ซ้อมดนตรี",icon:"🎸",desc:"ฝึกซ้อมเพลงและพัฒนาทักษะของสมาชิก"},
    {title:"การแสดง",icon:"🎤",desc:"ร่วมแสดงในกิจกรรมต่าง ๆ ของวิทยาลัย"},
    {title:"การแข่งขัน",icon:"🏆",desc:"เข้าร่วมการแข่งขันดนตรี"},
    {title:"Workshop",icon:"🎧",desc:"เรียนรู้เทคนิคและความรู้เกี่ยวกับดนตรี"},
    {title:"กิจกรรมสมาชิก",icon:"🤝",desc:"กิจกรรมสร้างความสัมพันธ์ระหว่างสมาชิก"}
  ],
  members:[
    {name:"สมาชิก 01",role:"🎤 นักร้อง"},
    {name:"สมาชิก 02",role:"🎸 กีตาร์"},
    {name:"สมาชิก 03",role:"🎸 เบส"},
    {name:"สมาชิก 04",role:"🎹 คีย์บอร์ด"},
    {name:"สมาชิก 05",role:"🥁 กลอง"}
  ],
  schedule:[
    {day:"จันทร์",time:"16:00",activity:"ซ้อมวง",place:"ห้องดนตรี"},
    {day:"พุธ",time:"16:00",activity:"ฝึกเครื่องดนตรี",place:"ห้องดนตรี"},
    {day:"ศุกร์",time:"16:00",activity:"ซ้อมการแสดง",place:"ห้องดนตรี"}
  ],
  news:[
    {title:"เปิดรับสมัครสมาชิกใหม่",date:"18 สิงหาคม 2569",desc:"เปิดรับนักเรียนและนักศึกษาที่สนใจเข้าร่วมชมรมดนตรี"},
    {title:"ประกาศตารางซ้อม",date:"20 สิงหาคม 2569",desc:"สมาชิกสามารถตรวจสอบตารางซ้อมประจำสัปดาห์ได้ที่เว็บไซต์"}
  ],
  contact:{
    phone:"0XX-XXX-XXXX",
    email:"musicclub@example.com",
    facebook:"Music Club",
    instagram:"@musicclub",
    line:"@musicclub",
    address:"ห้องดนตรี วิทยาลัย/โรงเรียน"
  }
};

// --- rendering helpers ---
function el(tag, attrs = {}, children = []) {
  const e = document.createElement(tag);
  for (const k in attrs) {
    if (k === 'class') e.className = attrs[k];
    else if (k.startsWith('data-')) e.setAttribute(k, attrs[k]);
    else if (k === 'html') e.innerHTML = attrs[k];
    else e[k] = attrs[k];
  }
  (Array.isArray(children) ? children : [children]).forEach(c => {
    if (typeof c === 'string') e.appendChild(document.createTextNode(c));
    else if (c instanceof Node) e.appendChild(c);
  });
  return e;
}

function init() {
  renderObjectives();
  renderGoals();
  renderActivities();
  renderMembers();
  renderSchedule();
  renderNews();
  setupNav();
  setupForm();
  setupScrollEffects();
}

function renderObjectives(){
  const container = document.getElementById('objectives-list');
  DATA.objectives.forEach(o=>{
    const card = el('article',{class:'card'},[
      el('div',{class:'card-emoji'},'📌'),
      el('div',{html:`<h3>${o}</h3>`})
    ]);
    container.appendChild(card);
  });
}

function renderGoals(){
  const container = document.getElementById('goals-list');
  DATA.goals.forEach(g=>{
    const card = el('article',{class:'card'},[
      el('div',{class:'card-emoji'},g.emoji),
      el('div',{html:`<h3>${g.title}</h3><p class="muted">${g.desc}</p>`})
    ]);
    container.appendChild(card);
  });
}

function renderActivities(){
  const container = document.getElementById('activities-list');
  DATA.activities.forEach(a=>{
    const card = el('article',{class:'card'},[
      el('div',{class:'card-emoji'},a.icon),
      el('div',{html:`<h3>${a.title}</h3><p class="muted">${a.desc}</p>`})
    ]);
    container.appendChild(card);
  });
}

function renderMembers(){
  const container = document.getElementById('members-list');
  DATA.members.forEach(m=>{
    const card = el('article',{class:'card'},[
      el('div',{class:'card-emoji'},'🎶'),
      el('div',{html:`<h3>${m.name}</h3><div class="member-role">${m.role}</div>`})
    ]);
    container.appendChild(card);
  });
}

function renderSchedule(){
  const tbody = document.querySelector('#schedule-table tbody');
  const cards = document.getElementById('schedule-cards');
  DATA.schedule.forEach(s=>{
    const tr = el('tr',{},[
      el('td',{},s.day),
      el('td',{},s.time),
      el('td',{},s.activity),
      el('td',{},s.place)
    ]);
    tbody.appendChild(tr);

    const card = el('div',{class:'card'},[
      el('div',{class:'card-emoji'},'📅'),
      el('div',{html:`<h3>${s.day} — ${s.time}</h3><p class="muted">${s.activity} • ${s.place}</p>`})
    ]);
    cards.appendChild(card);
  });
}

function renderNews(){
  const container = document.getElementById('news-list');
  DATA.news.forEach(n=>{
    const card = el('article',{class:'card'},[
      el('div',{class:'card-emoji'},'📰'),
      el('div',{html:`<h3>${n.title}</h3><div class="muted">${n.date}</div><p>${n.desc}</p>`})
    ]);
    container.appendChild(card);
  });
}

// --- NAV & UX ---
function setupNav(){
  const hamburger = document.getElementById('hamburger');
  const navlinks = document.getElementById('navlinks');
  hamburger.addEventListener('click', ()=>{
    const open = navlinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(open));
  });

  // smooth scroll for anchors
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const hash = a.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
        // close nav on mobile
        document.getElementById('navlinks').classList.remove('open');
        document.getElementById('hamburger').setAttribute('aria-expanded','false');
      }
    });
  });
}

function setupScrollEffects(){
  const nav = document.getElementById('navbar');
  const hero = document.getElementById('home');
  const heroHeight = hero.offsetHeight;
  window.addEventListener('scroll', ()=>{
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 20);
  });

  // simple fade-in on load
  document.querySelectorAll('.section').forEach((s,i)=>{
    s.style.opacity = 0;
    s.style.transform = 'translateY(8px)';
    setTimeout(()=>{s.style.transition='opacity .6s ease,transform .6s ease'; s.style.opacity=1; s.style.transform='none'}, 220 + i*80);
  });
}

// --- FORM handling ---
function setupForm(){
  const form = document.getElementById('join-form');
  const result = document.getElementById('form-result');

  form.addEventListener('submit', (ev)=>{
    ev.preventDefault();
    result.textContent = '';
    const formData = new FormData(form);
    const payload = {};
    for (const [k,v] of formData.entries()) payload[k]=v.trim();

    // simple validation
    const required = ['fullname','grade','instrument','phone'];
    for (const k of required){
      if (!payload[k]){
        result.style.color = '#ff7b7b';
        result.textContent = 'กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน';
        return;
      }
    }
    // phone basic check
    const phoneRe = /^[0-9\-\+\s()]{7,20}$/;
    if (!phoneRe.test(payload.phone)){
      result.style.color = '#ff7b7b';
      result.textContent = 'รูปแบบเบอร์โทรไม่ถูกต้อง';
      return;
    }

    // store to localStorage as example (simulate DB)
    const submissions = JSON.parse(localStorage.getItem('musicclub_submissions')||'[]');
    submissions.push({...payload,createdAt:new Date().toISOString()});
    localStorage.setItem('musicclub_submissions', JSON.stringify(submissions));

    // If you have a server endpoint, send data here:
    // fetch('/api/join', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)})
    //  .then(r=>r.json()).then(...)

    // success UI
    result.style.color = 'var(--accent2)';
    result.textContent = 'สมัครสำเร็จ! ขอบคุณที่สนใจเข้าร่วมชมรมดนตรี';
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', init);
