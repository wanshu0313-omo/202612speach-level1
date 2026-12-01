(()=>{
const marks=document.getElementById('focus-marks'),opacity=document.getElementById('focus-opacity'),tip=document.getElementById('focus-tip'),panel=document.getElementById('practice-panel');
marks.addEventListener('change',()=>document.body.classList.toggle('marks-hidden',!marks.checked));
opacity.addEventListener('input',()=>document.body.style.setProperty('--mark-opacity',String(Number(opacity.value)/100)));
document.addEventListener('click',e=>{const button=e.target.closest('.focus-chunk');if(!button||window.speechPractice?.busy)return;const notes=[...new Set(Array.from(button.querySelectorAll('[data-hint]')).map(el=>el.dataset.hint))];const label=button.getAttribute('aria-label').replace('読み上げ：','');tip.textContent='「'+label+'」\n'+(notes.length?notes.join('\n'):'短い語句のお手本を聞いて、音のつながりとリズムをまねしましょう。')});
function headerHeight(){const header=document.querySelector('.toolbar');panel.style.top=header.getBoundingClientRect().height+'px'}
window.addEventListener('resize',headerHeight);headerHeight();document.title='初級 · 発音集中レッスン';
})();
