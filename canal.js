const form = document.querySelector('#busca');
const search = form.querySelector('input');
const order = form.querySelector('select');
const buttons = [...form.querySelectorAll('.temas button')];
const list = document.querySelector('.lista');
const headings = [...list.querySelectorAll('h2')];
const videos = [...list.querySelectorAll('article')];
const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const index = new Map(videos.map(v => [v, normalize(v.textContent + ' ' +
  headings.filter(h => v.dataset.temas.includes(h.dataset.tema)).map(h => h.textContent).join(' '))]));
let topic = '';
function showVideos() {
  const words = normalize(search.value.trim()).split(/\s+/);
  const matches = videos.filter(v => v.dataset.temas.includes(topic) &&
    words.every(w => index.get(v).includes(w)));
  const result = [];
  if (order.value === 'tema' && !topic) {
    for (const h of headings) {
      const group = matches.filter(v => v.dataset.temas.startsWith(h.dataset.tema));
      if (group.length) result.push(h, ...group);
    }
  } else {
    result.push(...matches.sort((a,b) => {
      if (order.value === 'curto') return a.dataset.seconds - b.dataset.seconds;
      return (a.dataset.index - b.dataset.index) * (order.value === 'antigo' ? -1 : 1);
    }));
  }
  list.replaceChildren(...result);
  buttons.forEach(b => b.setAttribute('aria-pressed', b.value === topic));
  form.querySelector('output').textContent = matches.length === 0 ? 'Nenhum vídeo encontrado.' :
    matches.length === 1 ? '1 vídeo' : matches.length + ' vídeos';
}
form.onsubmit = e => e.preventDefault();
form.onreset = () => { topic = ''; requestAnimationFrame(showVideos); };
buttons.forEach(b => b.onclick = () => { topic = b.value; showVideos(); });
form.oninput = showVideos;
form.hidden = false;
showVideos();
