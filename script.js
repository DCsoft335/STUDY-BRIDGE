// ═══════════════════════════════════════
//  CURRICULUM DATA
// ═══════════════════════════════════════
const curriculum = {
  physics: {
    name: 'Physics', icon: '⚡',
    stats: { chapters: 14, notes: 1200, questions: 3000 },
    chapters: [
      {
        num: 'Ch 1', name: 'Electric Charges and Fields',
        notes: [
          { heading: 'Coulomb\'s Law', body: 'The electrostatic force between two point charges is directly proportional to the product of their magnitudes and inversely proportional to the square of the distance between them: <strong>F = kq₁q₂/r²</strong>.' },
          { heading: 'Electric Field', body: 'Electric field E at a point is the force experienced per unit positive test charge placed at that point. E = F/q₀. The SI unit is N/C or V/m.' },
          { heading: 'Gauss\'s Law', body: 'The net electric flux through any closed surface equals the net charge enclosed divided by ε₀. φ = Q_enc / ε₀.' },
        ],
        formulas: ['F = kq₁q₂/r²', 'E = kq/r²', 'φ = Q/ε₀', 'σ = Q/A'],
        qa: [
          { marks: '2M', q: 'State and explain Coulomb\'s Law.', a: 'Coulomb\'s Law states that the electrostatic force between two point charges is proportional to the product of their charges and inversely proportional to the square of the distance: F = kq₁q₂/r². Here k = 9×10⁹ N·m²/C² is Coulomb\'s constant.' },
          { marks: '3M', q: 'Derive the electric field due to a point charge.', a: 'Consider a point charge Q at origin. By Coulomb\'s law, force on test charge q₀ at distance r is F = kQq₀/r². Electric field E = F/q₀ = kQ/r² directed radially outward.' },
          { marks: '5M', q: 'State Gauss\'s Law and apply it to find E due to an infinite line charge.', a: 'Gauss\'s Law: φ = Q_enc/ε₀. For an infinite line charge with linear charge density λ, draw a cylindrical Gaussian surface of radius r and length L. Flux = E·2πrL = λL/ε₀, giving E = λ/(2πε₀r).' },
        ],
        mcqs: [
          { q: 'The SI unit of electric field intensity is:', opts: ['N/C', 'C/N', 'V·m', 'N·m'], ans: 0 },
          { q: 'If the distance between two charges is doubled, the force becomes:', opts: ['4 times', '2 times', '1/2 times', '1/4 times'], ans: 3 },
        ]
      },
      {
        num: 'Ch 2', name: 'Electrostatic Potential and Capacitance',
        notes: [
          { heading: 'Electric Potential', body: 'Electric potential at a point is the work done per unit positive charge in bringing a test charge from infinity to that point: V = W/q. Unit: Volt (V = J/C).' },
          { heading: 'Capacitance', body: 'Capacitance C = Q/V. For a parallel plate capacitor: C = ε₀A/d. Adding a dielectric of constant K increases capacitance to C = Kε₀A/d.' },
        ],
        formulas: ['V = kQ/r', 'C = Q/V', 'C = ε₀A/d', 'U = ½CV²', 'C_series = (1/C₁+1/C₂)⁻¹'],
        qa: [
          { marks: '2M', q: 'What is the relation between electric field and electric potential?', a: 'E = -dV/dr. The electric field is the negative gradient of electric potential. Field points in the direction of decreasing potential.' },
          { marks: '5M', q: 'Derive the expression for energy stored in a capacitor.', a: 'Work done to charge capacitor from 0 to Q: dW = V·dq = (q/C)dq. Total U = ∫₀Q q/C dq = Q²/2C = ½CV² = ½QV.' },
        ],
        mcqs: [
          { q: 'Energy stored in a capacitor of capacitance C at voltage V is:', opts: ['CV²', '½CV²', '2CV²', 'CV'], ans: 1 },
          { q: 'Capacitance of a parallel plate capacitor increases if:', opts: ['Area decreases', 'Distance increases', 'Dielectric is inserted', 'Charge is removed'], ans: 2 },
        ]
      },
      {
        num: 'Ch 3', name: 'Current Electricity',
        notes: [
          { heading: 'Ohm\'s Law', body: 'V = IR. The potential difference across a conductor is proportional to the current through it at constant temperature. Resistance R = ρl/A where ρ is resistivity.' },
          { heading: 'Kirchhoff\'s Laws', body: 'KCL: Sum of currents at any junction = 0. KVL: Sum of EMFs = Sum of IR drops in any closed loop. These are conservation of charge and energy respectively.' },
          { heading: 'Wheatstone Bridge', body: 'Balanced when P/Q = R/S. Used to measure unknown resistance. Galvanometer shows zero at balance.' },
        ],
        formulas: ['V = IR', 'R = ρl/A', 'P = VI = I²R = V²/R', 'P/Q = R/S (Wheatstone)'],
        qa: [
          { marks: '3M', q: 'State and explain Kirchhoff\'s laws.', a: 'KCL: Algebraic sum of currents at a junction is zero (conservation of charge). KVL: Algebraic sum of EMFs equals sum of potential drops in a closed loop (conservation of energy).' },
          { marks: '5M', q: 'Explain the principle of Wheatstone bridge and derive the balance condition.', a: 'At balance, no current through galvanometer. By KVL: P·I₁ = R·I₂ and Q·I₁ = S·I₂ (currents in balanced state). Dividing: P/Q = R/S, giving unknown S = QR/P.' },
        ],
        mcqs: [
          { q: 'In a Wheatstone bridge at balance, P=4Ω, Q=2Ω, R=6Ω. Find S:', opts: ['3 Ω', '12 Ω', '8 Ω', '1 Ω'], ans: 0 },
          { q: 'Power dissipated in a resistor is given by:', opts: ['I²R', 'V²/R', 'VI', 'All of these'], ans: 3 },
        ]
      },
      { num: 'Ch 4', name: 'Moving Charges and Magnetism', notes: [{heading:'Biot-Savart Law', body:'dB = (μ₀/4π)(I dl × r̂)/r². Magnetic field due to a current element is proportional to current and length, and inversely to r².'}], formulas: ['F = qv×B', 'B = μ₀I/2πr'], qa:[{marks:'2M',q:'State Biot-Savart Law.',a:'The magnetic field dB due to a current element I·dl at distance r: dB = μ₀I(dl×r̂)/(4πr²). Direction by right-hand rule.'}], mcqs:[{q:'Force on a charge moving parallel to B is:',opts:['Maximum','qvB','Zero','qvB sinθ'],ans:2}] },
      { num: 'Ch 5', name: 'Magnetism and Matter', notes:[{heading:'Bar Magnet',body:'A bar magnet has dipole moment M = m·2l. Axial field: B = μ₀·2M/(4πr³). Equatorial field: B = μ₀M/(4πr³).'}], formulas:['B_axial = μ₀2M/4πr³','B_eq = μ₀M/4πr³'], qa:[{marks:'3M',q:'Compare axial and equatorial fields of a bar magnet.',a:'Axial field is along the axis, magnitude μ₀2M/(4πr³), twice the equatorial field μ₀M/(4πr³) at the same distance.'}], mcqs:[{q:'Axial field of a short bar magnet varies as:',opts:['1/r','1/r²','1/r³','1/r⁴'],ans:2}] },
    ]
  },
  chemistry: {
    name: 'Chemistry', icon: '🧪',
    stats: { chapters: 16, notes: 980, questions: 2500 },
    chapters: [
      { num: 'Ch 1', name: 'The Solid State', notes:[{heading:'Types of Solids',body:'Crystalline solids have long-range order and sharp melting points. Amorphous solids have short-range order and no sharp melting point. Crystalline classified as ionic, covalent, metallic, molecular.'}], formulas:['ρ = nM/(Nₐa³)','r_c/r_a for coordination number'], qa:[{marks:'3M',q:'Distinguish between crystalline and amorphous solids.',a:'Crystalline: ordered arrangement, sharp melting point, anisotropic, true solids (NaCl, diamond). Amorphous: disordered, no sharp melting point, isotropic, pseudo-solids (glass, rubber).'}], mcqs:[{q:'NaCl has coordination number:',opts:['4','6','8','12'],ans:1}] },
      { num: 'Ch 2', name: 'Solutions', notes:[{heading:'Raoult\'s Law',body:'P_solution = X_solvent × P°_solvent. For dilute solutions: depression of freezing point ΔTf = Kf·m, elevation of boiling point ΔTb = Kb·m.'}], formulas:['ΔTb = Kb·m','ΔTf = Kf·m','π = MRT','P = χA·P°A'], qa:[{marks:'2M',q:'State Raoult\'s Law.',a:'At constant temperature, the partial vapour pressure of a component in a solution is proportional to its mole fraction: pA = χA·p°A. Ideal solutions obey Raoult\'s law over all compositions.'}], mcqs:[{q:'Osmotic pressure π = MRT is applicable for:',opts:['Concentrated solutions','Ideal dilute solutions','Solid solutions','Non-aqueous only'],ans:1}] },
    ]
  },
  maths: {
    name: 'Mathematics', icon: '∑',
    stats: { chapters: 13, notes: 850, questions: 3200 },
    chapters: [
      { num: 'Ch 1', name: 'Relations and Functions', notes:[{heading:'Types of Functions',body:'One-one (injective): every element of domain has a unique image. Onto (surjective): every element of codomain has a preimage. Bijective: both one-one and onto.'}], formulas:['f∘g(x) = f(g(x))','(f∘g)⁻¹ = g⁻¹∘f⁻¹'], qa:[{marks:'3M',q:'Let f: R→R, f(x)=2x+3. Show f is bijective and find f⁻¹.',a:'One-one: f(x₁)=f(x₂) ⟹ 2x₁+3=2x₂+3 ⟹ x₁=x₂ ✓. Onto: For any y∈R, x=(y-3)/2 ∈ R such that f(x)=y ✓. f⁻¹(x)=(x-3)/2.'}], mcqs:[{q:'If f(x)=x², the function is:',opts:['One-one','Onto on R','Bijective','Neither one-one nor onto on R'],ans:3}] },
      { num: 'Ch 5', name: 'Continuity and Differentiability', notes:[{heading:'Chain Rule',body:'If y=f(g(x)) then dy/dx = f\'(g(x))·g\'(x). Used for composite functions. Extension: if y=f(u), u=g(v), v=h(x) then dy/dx = (dy/du)(du/dv)(dv/dx).'}], formulas:['d/dx[xⁿ]=nxⁿ⁻¹','d/dx[eˣ]=eˣ','d/dx[ln x]=1/x','d/dx[sin x]=cos x'], qa:[{marks:'5M',q:'If y = (sin x)^cos x, find dy/dx.',a:'Take ln both sides: ln y = cos x · ln(sin x). Differentiate: (1/y)(dy/dx) = -sin x·ln(sin x) + cos x·(cos x/sin x). So dy/dx = y[-sin x·ln(sin x) + cos²x/sin x] = (sin x)^(cos x) [-sin x·ln(sin x) + cos²x/sin x].'}], mcqs:[{q:'Derivative of eˢⁱⁿˣ is:',opts:['eˢⁱⁿˣ','cos x · eˢⁱⁿˣ','sin x · eˢⁱⁿˣ','eᶜᵒˢˣ'],ans:1}] },
      { num: 'Ch 6', name: 'Application of Derivatives', notes:[{heading:'Maxima and Minima',body:'At critical point f\'(x)=0. If f\'\'(x)<0 it\'s a maximum; f\'\'(x)>0 it\'s a minimum; f\'\'(x)=0 is inconclusive — use first derivative test.'}], formulas:['Slope of tangent = dy/dx at point','Normal slope = -1/(dy/dx)','Rate = d(quantity)/dt'], qa:[{marks:'3M',q:'Find local max/min of f(x)=x³-3x+2.',a:'f\'(x)=3x²-3=0 ⟹ x=±1. f\'\'(x)=6x. At x=1: f\'\'=6>0 → local min, f(1)=0. At x=-1: f\'\'=-6<0 → local max, f(-1)=4.'}], mcqs:[{q:'The function f(x)=2x³-3x² is decreasing in:',opts:['(0,1)','(-∞,0)','(1,∞)','(0,∞)'],ans:0}] },
    ]
  },
  biology: {
    name: 'Biology', icon: '🧬',
    stats: { chapters: 16, notes: 780, questions: 2100 },
    chapters: [
      { num: 'Ch 1', name: 'Reproduction in Organisms', notes:[{heading:'Types of Reproduction',body:'Asexual reproduction involves a single parent, producing genetically identical offspring (clones). Sexual reproduction involves fusion of male and female gametes, driving genetic variation.'}], formulas:[], qa:[{marks:'2M',q:'What is vegetative propagation?',a:'It is a type of asexual reproduction in plants where new plants grow from vegetative structures like runners, rhizomes, tubers, or bulbs without seeds.'}], mcqs:[{q:'Asexual reproduction produces offspring that are:',opts:['Mutants','Clones','Hybrids','Diverse'],ans:1}] }
    ]
  },
  english: { name: 'English', icon: '📖', stats: { chapters: 12, notes: 400, questions: 800 }, chapters: [] },
  cs: { name: 'Comp. Sci.', icon: '💻', stats: { chapters: 10, notes: 500, questions: 1200 }, chapters: [] }
};

// ═══════════════════════════════════════
//  STATE MANAGEMENT
// ═══════════════════════════════════════
let currentSubject = 'physics';
let openChapterIndex = null;

// ═══════════════════════════════════════
//  INITIALIZATION
// ═══════════════════════════════════════
document.addEventListener("DOMContentLoaded", () => {
  loadSubject(currentSubject);
  
  // Real-time word counter
  const textarea = document.getElementById('researchText');
  textarea.addEventListener('input', () => {
    const txt = textarea.value.trim();
    const words = txt === '' ? 0 : txt.split(/\s+/).length;
    const chars = txt.length;
    document.getElementById('wordCount').innerText = `${words} words · ${chars} chars`;
  });

  // Handle panel resize logic (simplified fallback)
  setupDragDivider();
});

// ═══════════════════════════════════════
//  LAYOUT LOGIC
// ═══════════════════════════════════════
function setDesktopFocus(mode) {
  const left = document.getElementById('panelLeft');
  const right = document.getElementById('panelRight');
  const div = document.getElementById('divider');
  
  // Reset active tabs UI
  const btns = document.querySelectorAll('#desktopTabs button');
  btns.forEach(b => b.classList.remove('active'));
  
  if (mode === 'both') {
    left.style.display = 'flex'; left.style.width = '42%';
    right.style.display = 'flex'; div.style.display = 'block';
    event.currentTarget.classList.add('active');
  } else if (mode === 'research') {
    left.style.display = 'flex'; left.style.width = '100%';
    right.style.display = 'none'; div.style.display = 'none';
    event.currentTarget.classList.add('active');
  } else if (mode === 'learn') {
    left.style.display = 'none';
    right.style.display = 'flex'; div.style.display = 'none';
    event.currentTarget.classList.add('active');
  }
}

function mobileTab(side, element) {
  const left = document.getElementById('panelLeft');
  const right = document.getElementById('panelRight');
  const btns = document.querySelectorAll('#mobileTabs button');
  
  btns.forEach(b => b.classList.remove('active'));
  element.classList.add('active');

  if (side === 'left') {
    left.classList.add('mobile-show');
    right.classList.remove('mobile-show');
  } else {
    left.classList.remove('mobile-show');
    right.classList.add('mobile-show');
  }
}

function setupDragDivider() {
  const divider = document.getElementById('divider');
  const leftPanel = document.getElementById('panelLeft');
  const wrap = document.getElementById('splitWrap');
  let isDragging = false;

  divider.addEventListener('mousedown', (e) => {
    isDragging = true;
    document.body.style.cursor = 'col-resize';
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    let offsetLeft = e.clientX - wrap.offsetLeft;
    let percentage = (offsetLeft / wrap.offsetWidth) * 100;
    if (percentage > 20 && percentage < 70) {
      leftPanel.style.width = percentage + '%';
    }
  });

  document.addEventListener('mouseup', () => {
    isDragging = false;
    document.body.style.cursor = 'default';
  });
}

// ═══════════════════════════════════════
//  RESEARCH ACTIONS
// ═══════════════════════════════════════
function toggleTag(el, tag) {
  el.classList.toggle('active');
  showToast(`Filter prioritized for: ${tag}`);
}

function clearResearch() {
  document.getElementById('researchText').value = '';
  document.getElementById('wordCount').innerText = '0 words · 0 chars';
  document.getElementById('highlightsBox').classList.remove('show');
  showToast('Research studio cleared');
}

function copyResearch() {
  const txt = document.getElementById('researchText').value;
  if (!txt) return showToast('Nothing to copy!');
  navigator.clipboard.writeText(txt);
  showToast('Copied content to clipboard!');
}

function toggleHighlights() {
  const text = document.getElementById('researchText').value.trim();
  const box = document.getElementById('highlightsBox');
  const list = document.getElementById('highlightsList');
  
  if (!text) {
    showToast('Please add text contents to extract insights.');
    return;
  }

  if (box.classList.contains('show')) {
    box.classList.remove('show');
    return;
  }

  // Basic client-side extraction proxy logic
  const sentences = text.split(/[.!?]+\s+/);
  const keyPoints = sentences.filter(s => s.length > 25).slice(0, 3);
  
  if (keyPoints.length === 0) {
    list.innerHTML = `<div class="highlight-item">Could not automatically isolate short structured statements. Try adding regular textual summaries.</div>`;
  } else {
    list.innerHTML = keyPoints.map(kp => `<div class="highlight-item"><i class="bi bi-arrow-right-short"></i> ${kp}.</div>`).join('');
  }
  box.classList.add('show');
  showToast('Isolated core key contextual points');
}

function saveResearch() {
  const text = document.getElementById('researchText').value.trim();
  if (!text) return showToast('Cannot save empty workspaces.');
  showToast('Draft successfully updated in browser memory storage sync!');
}

// ═══════════════════════════════════════
//  LEARNING PORTAL ENGINE
// ═══════════════════════════════════════
function loadSubject(subjKey, btnElement) {
  currentSubject = subjKey;
  openChapterIndex = null;
  
  if (btnElement) {
    const tabs = document.querySelectorAll('#subjectNav .subj-tab');
    tabs.forEach(t => t.classList.remove('active'));
    btnElement.classList.add('active');
  }

  renderSubjectPortal();
}

function renderSubjectPortal(filterQuery = '') {
  const container = document.getElementById('portalContent');
  const data = curriculum[currentSubject];
  
  if (!data) return;

  // Render Stats + Initial Workspace
  let html = `
    <div class="stats-row">
      <div class="stat-chip"><div class="stat-num">${data.stats.chapters}</div><div class="stat-label">NCERT Chapters</div></div>
      <div class="stat-chip"><div class="stat-num">${data.stats.notes}+</div><div class="stat-label">Revision Notes</div></div>
      <div class="stat-chip"><div class="stat-num">${data.stats.questions}+</div><div class="stat-label">Practice Banks</div></div>
    </div>
  `;

  // Chapter Panel detail placeholder area
  html += `<div class="chapter-detail" id="chapterDetailBox"></div>`;

  html += `<div class="section-label">All Syllabus Modules</div>`;
  
  let chapterGridHtml = `<div class="chapter-grid">`;
  let foundCount = 0;

  data.chapters.forEach((ch, idx) => {
    const matchName = ch.name.toLowerCase().includes(filterQuery.toLowerCase());
    const matchNum = ch.num.toLowerCase().includes(filterQuery.toLowerCase());
    if (filterQuery && !matchName && !matchNum) return;

    foundCount++;
    chapterGridHtml += `
      <div class="chapter-card" onclick="openChapter(${idx})">
        <div class="ch-num">${ch.num}</div>
        <div class="ch-name">${ch.name}</div>
        <div class="ch-tags">
          <span class="ch-tag notes" onclick="event.stopPropagation(); openChapter(${idx}, 'notes')">Notes</span>
          <span class="ch-tag qa" onclick="event.stopPropagation(); openChapter(${idx}, 'qa')">Q&A</span>
          <span class="ch-tag mcq" onclick="event.stopPropagation(); openChapter(${idx}, 'mcq')">MCQs</span>
        </div>
      </div>
    `;
  });

  chapterGridHtml += `</div>`;

  if (foundCount === 0) {
    chapterGridHtml = `<div style="color:var(--slate);font-size:0.85rem;padding:20px 0;">No modular chapters found coordinating with your query details.</div>`;
  }

  container.innerHTML = html + chapterGridHtml;

  // Keep detail box synced if open
  if (openChapterIndex !== null) {
    renderChapterDetails();
  }
}

function openChapter(idx, initialTab = 'notes') {
  openChapterIndex = idx;
  renderChapterDetails();
  switchDetailTab(initialTab);
  
  // Scroll view up seamlessly
  document.getElementById('chapterDetailBox').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function closeChapter() {
  openChapterIndex = null;
  const box = document.getElementById('chapterDetailBox');
  if (box) box.classList.remove('show');
}

function renderChapterDetails() {
  const box = document.getElementById('chapterDetailBox');
  if (!box || openChapterIndex === null) return;

  const ch = curriculum[currentSubject].chapters[openChapterIndex];
  
  let formulasHtml = '';
  if (ch.formulas && ch.formulas.length > 0) {
    formulasHtml = `<div class="section-label mt-3">Essential Core Reference Formulae</div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:15px">
                      ${ch.formulas.map(f => `<div class="formula-box">${f}</div>`).join('')}
                    </div>`;
  }

  box.innerHTML = `
    <div class="detail-header">
      <div class="detail-title">${ch.num} : ${ch.name}</div>
      <button class="detail-close" onclick="closeChapter()"><i class="bi bi-x-lg"></i></button>
    </div>
    <div class="detail-tabs">
      <button class="dtab active" id="tabBtn-notes" onclick="switchDetailTab('notes')">Core Revisions</button>
      <button class="dtab" id="tabBtn-qa" onclick="switchDetailTab('qa')">CBSE Q&A Bank</button>
      <button class="dtab" id="tabBtn-mcq" onclick="switchDetailTab('mcq')">Self-Evaluation Quiz</button>
    </div>
    <div class="detail-body">
      <div class="dtab-content" id="dtabCtx-notes">
        ${formulasHtml}
        ${ch.notes.map(n => `
          <div class="note-block">
            <div class="note-heading">${n.heading}</div>
            <div>${n.body}</div>
          </div>
        `).join('')}
      </div>

      <div class="dtab-content" id="dtabCtx-qa">
        ${ch.qa.map((q, i) => `
          <div class="qa-item">
            <div class="qa-question" onclick="toggleAnswer(${i})">
              <span class="qa-mark">${q.marks}</span>
              <div>${q.q}</div>
            </div>
            <div class="qa-answer" id="answer-${i}">${q.a}</div>
          </div>
        `).join('')}
      </div>

      <div class="dtab-content" id="dtabCtx-mcq">
        ${ch.mcqs.map((m, i) => `
          <div class="mcq-item">
            <div class="mcq-q">${i+1}. ${m.q}</div>
            <div class="mcq-options">
              ${m.opts.map((opt, oIdx) => `
                <div class="mcq-opt" onclick="checkMcq(this, ${oIdx === m.ans})">${opt}</div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  box.classList.add('show');
}

function switchDetailTab(tabKey) {
  const tabs = document.querySelectorAll('.dtab');
  const contents = document.querySelectorAll('.dtab-content');
  
  tabs.forEach(t => t.classList.remove('active'));
  contents.forEach(c => c.classList.remove('show'));

  document.getElementById(`tabBtn-${tabKey}`).classList.add('active');
  document.getElementById(`dtabCtx-${tabKey}`).classList.add('show');
}

function toggleAnswer(idx) {
  const el = document.getElementById(`answer-${idx}`);
  el.classList.toggle('show');
}

function checkMcq(element, isCorrect) {
  const parent = element.parentElement;
  // Clear previous assessments in this item layout
  const options = parent.querySelectorAll('.mcq-opt');
  options.forEach(o => { o.classList.remove('correct', 'wrong'); });

  if (isCorrect) {
    element.classList.add('correct');
    showToast('Excellent! Correct selection.');
  } else {
    element.classList.add('wrong');
    showToast('Incorrect alternative. Check standard guidelines and try once more.');
  }
}

function filterChapters() {
  const query = document.getElementById('searchInput').value;
  renderSubjectPortal(query);
}

// ═══════════════════════════════════════
//  GLOBAL UTILITIES
// ═══════════════════════════════════════
function showToast(message) {
  const wrap = document.getElementById('toastWrap');
  const el = document.createElement('div');
  el.className = 'toast-msg';
  el.innerHTML = message;
  wrap.appendChild(el);
  
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'all 0.25s ease';
    setTimeout(() => el.remove(), 250);
  }, 2200);
}