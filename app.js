// Simple navigation and simulated interactions for the prototype
document.addEventListener('DOMContentLoaded', () => {
  const qs = id => document.getElementById(id);
  const screens = {
    onboard: qs('screen-onboard'),
    home: qs('screen-home'),
    lesson: qs('screen-lesson'),
    vocab: qs('screen-vocab'),
    speak: qs('screen-speak'),
    progress: qs('screen-progress')
  };

  function show(s) {
    Object.values(screens).forEach(x => x.classList.add('hidden'));
    screens[s].classList.remove('hidden');
    window.scrollTo(0,0);
  }

  // Onboarding actions
  qs('start-test').addEventListener('click', () => {
    // simulate a quick test and result
    qs('start-test').textContent = 'Teste...';
    setTimeout(()=>{
      qs('start-test').textContent = 'Einstufungstest starten';
      alert('Einstufungstest abgeschlossen. Empfohlenes Level: A1');
      show('home');
    }, 1200);
  });
  qs('skip-onboard').addEventListener('click', ()=> show('home'));

  // Home actions
  qs('start-lesson').addEventListener('click', ()=> show('lesson'));
  qs('open-lesson').addEventListener('click', ()=> show('lesson'));
  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', (e)=>{
      const nav = e.currentTarget.dataset.nav;
      if(nav==='vocab') show('vocab');
      if(nav==='speak') show('speak');
      if(nav==='lessons') show('lesson');
      if(nav==='progress') show('progress');
    });
  });
  qs('quick-practice').addEventListener('click', ()=> show('speak'));

  // Lesson flow
  const toGrammar = qs('to-grammar');
  const toListen = qs('to-listen');
  const toSpeak = qs('to-speak');
  const backVocab = qs('back-vocab');
  const backGrammar = qs('back-grammar');
  const backListen = qs('back-listen');
  const backHome = qs('back-home');

  function setCard(step){
    document.querySelectorAll('.card').forEach(c=> c.classList.remove('active'));
    const el = document.querySelector('.card[data-step="'+step+'"]');
    if(el) el.classList.add('active');
  }
  setCard('vocab');
  toGrammar.addEventListener('click', ()=> setCard('grammar'));
  toListen.addEventListener('click', ()=> setCard('listen'));
  toSpeak.addEventListener('click', ()=> setCard('speak'));
  backVocab.addEventListener('click', ()=> setCard('vocab'));
  backGrammar.addEventListener('click', ()=> setCard('grammar'));
  backListen.addEventListener('click', ()=> setCard('listen'));
  backHome.addEventListener('click', ()=> show('home'));

  // Simulated recording in lesson speak
  const recordBtn = qs('record-btn');
  const simRes = qs('sim-result');
  recordBtn.addEventListener('click', ()=> {
    recordBtn.disabled = true;
    recordBtn.textContent = 'Aufnahme...';
    setTimeout(()=>{
      recordBtn.disabled = false;
      recordBtn.textContent = 'Aufnehmen';
      simRes.classList.remove('hidden');
    }, 1200);
  });
  qs('save-speak').addEventListener('click', ()=> {
    alert('Aufnahme gespeichert. +5 XP');
    simRes.classList.add('hidden');
    show('lesson');
    setCard('vocab');
  });

  // Vocab SRS toggle
  qs('know').addEventListener('click', ()=> {
    alert('Super! Diese Vokabel wird später wiederholt.');
    // reveal back/front toggle for demo:
    document.querySelector('.srs-card .back').classList.add('hidden');
  });
  qs('dont-know').addEventListener('click', ()=> alert('Kein Problem — wir wiederholen sie öfter.'));

  // Speak deep dive simulated
  qs('deep-record').addEventListener('click', ()=> {
    qs('deep-record').disabled = true;
    qs('deep-record').textContent = 'Aufnahme...';
    setTimeout(()=>{
      qs('deep-record').disabled = false;
      qs('deep-record').textContent = 'Aufnehmen (10s)';
      qs('deep-result').classList.remove('hidden');
    }, 1400);
  });
  qs('deep-repeat').addEventListener('click', ()=> {
    qs('deep-result').classList.add('hidden');
    alert('Übung wiederholt.');
  });
  qs('speak-back').addEventListener('click', ()=> show('home'));

  // Progress actions
  qs('progress-back').addEventListener('click', ()=> show('home'));
  qs('vocab-back').addEventListener('click', ()=> show('home'));

  // Export pdf (simulated)
  qs('export-pdf').addEventListener('click', ()=> alert('PDF-Report generiert (simuliert).'));

});
