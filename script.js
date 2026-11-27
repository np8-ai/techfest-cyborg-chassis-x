// Initialize Lucide Icons
lucide.createIcons();

// 1. SYNTHESIZED WEB AUDIO (Pure Web Audio API - Zero External Assets)
let audioOn = true;
let audioContext = null;

function playCyberSFX(freq = 520, type = 'sine', duration = 0.08) {
  if (!audioOn) return;
  try {
    if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === 'suspended') audioContext.resume();
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioContext.currentTime);
    gain.gain.setValueAtTime(0.04, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.start();
    osc.stop(audioContext.currentTime + duration);
  } catch (err) {}
}

const audioToggle = document.getElementById('audioToggle');
const audioIcon = document.getElementById('audioIcon');
const audioLabel = document.getElementById('audioLabel');

if (audioToggle) {
  audioToggle.addEventListener('click', () => {
    audioOn = !audioOn;
    if (audioOn) {
      audioIcon.setAttribute('data-lucide', 'volume-2');
      audioLabel.textContent = 'AUDIO: ON';
      playCyberSFX(880, 'sine', 0.12);
    } else {
      audioIcon.setAttribute('data-lucide', 'volume-x');
      audioLabel.textContent = 'AUDIO: OFF';
    }
    lucide.createIcons();
  });
}

document.querySelectorAll('button, a').forEach(el => {
  el.addEventListener('click', () => playCyberSFX(620, 'triangle', 0.05));
});


// 2. CYBORG ANATOMY MODULE INSPECTION DATA
const modules = {
  neural: {
    category: "MODULE // NEURAL PROCESSOR",
    title: "CORTICAL QUANTUM OCULUS",
    desc: "Direct bio-digital bridge synchronizing optical telemetry with high-frequency synaptic processing. Features 360° electromagnetic spectrum sight and tactical predictive combat modeling.",
    m1Label: "PROCESSING THRUPUT", m1Val: "128 PFLOPS", m1Bar: "96%",
    m2Label: "POWER DRAIN RATIO", m2Val: "4.2 KW (OPTIMAL)", m2Bar: "72%",
    m3Label: "IMPACT TOLERANCE", m3Val: "GRADE 5 TITANIUM", m3Bar: "90%"
  },
  reactor: {
    category: "MODULE // INTERNAL CORE",
    title: "SUB-DERMAL ARC FUSION HEART",
    desc: "Miniaturized deuterium-tritium fusion cell housed inside a magnetically suspended containment vessel. Delivers 240 gigajoules of continuous kinetic energy to synthetic musculature.",
    m1Label: "THERMAL CORE STABILITY", m1Val: "99.4% (COOLED)", m1Bar: "99%",
    m2Label: "ENERGY OUTPUT", m2Val: "240 GIGAJOULES", m2Bar: "92%",
    m3Label: "CORE DURATION", m3Val: "720 CONTINUOUS HRS", m3Bar: "88%"
  },
  hydraulics: {
    category: "MODULE // UPPER CHASSIS",
    title: "TITANIUM PNEUMATIC FLIPPER ARM",
    desc: "Forged Hardox-500 skeletal arm powered by high-pressure micro-pneumatics capable of exerting 14.2 tons of shearing torque with integrated carbon-nanotube tendons.",
    m1Label: "SHEARING TORQUE", m1Val: "14.2 METRIC TONS", m1Bar: "95%",
    m2Label: "ACCELERATION SPEED", m2Val: "0.012 SEC TO PEAK", m2Bar: "91%",
    m3Label: "RECOIL ABSORPTION", m3Val: "98.2% MITIGATED", m3Bar: "98%"
  },
  locomotion: {
    category: "MODULE // LOWER MOBILITY",
    title: "NANOTUBE KINETIC STRIDERS",
    desc: "Bionic limbs constructed with carbon-nanotube artificial muscle fiber bundles. Enables 85 km/h sprint velocity and shock-absorption from 40-meter vertical descents.",
    m1Label: "TOP SPRINT SPEED", m1Val: "85 KM/H", m1Bar: "85%",
    m2Label: "VERTICAL LEAP", m2Val: "12 METERS PEAK", m2Bar: "88%",
    m3Label: "GROUND TRACTION", m3Val: "MAGNETIC LOCK", m3Bar: "94%"
  }
};

window.inspectModule = function(modKey) {
  playCyberSFX(740, 'sawtooth', 0.08);
  const m = modules[modKey];
  document.getElementById('modCategory').textContent = m.category;
  document.getElementById('modTitle').textContent = m.title;
  document.getElementById('modDesc').textContent = m.desc;
  
  document.getElementById('modMetric1').textContent = m.m1Val;
  document.getElementById('modBar1').style.width = m.m1Bar;

  document.getElementById('modMetric2').textContent = m.m2Val;
  document.getElementById('modBar2').style.width = m.m2Bar;

  document.getElementById('modMetric3').textContent = m.m3Val;
  document.getElementById('modBar3').style.width = m.m3Bar;
};

window.overclockModule = function() {
  playCyberSFX(940, 'sawtooth', 0.15);
  const title = document.getElementById('modTitle');
  title.classList.add('text-cyborg-blood');
  setTimeout(() => title.classList.remove('text-cyborg-blood'), 600);
  document.getElementById('modMetric1').textContent = "OVERCLOCKED 140%";
  document.getElementById('modBar1').style.width = "100%";
};

// 3. CONFIGURATOR FORM SUBMIT HANDLER
window.deployChassis = function() {
  playCyberSFX(880, 'sine', 0.2);
  const callsign = document.getElementById('cfgCallsign').value;
  const doctrine = document.getElementById('cfgDoctrine').value;

  const receipt = document.getElementById('cfgReceipt');
  const summary = document.getElementById('cfgSummary');
  summary.textContent = `Operative: ${callsign} | Primary Doctrine: ${doctrine}`;
  receipt.classList.remove('hidden');
  receipt.scrollIntoView({ behavior: 'smooth', block: 'center' });
};
