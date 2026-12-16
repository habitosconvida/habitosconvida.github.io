/* ---------- Consejos según la edad: edita los textos aquí ----------
   Cada etapa va "hasta" la edad indicada. El orden de los textos es:
   movimiento, sueño, comida, ánimo y gente, qué evitar. */
const ETAPAS = [
  { hasta: 17, intro: 'Estás formando los hábitos que más fácil se quedan contigo.', tips: [
    'Suma en promedio 60 minutos de actividad al día. Un deporte, bailar o ir en bicicleta cuentan.',
    'Apunta a dormir de 8 a 10 horas. Carga el celular fuera del cuarto para que no te quite sueño.',
    'Desayuna algo que te guste y lleva una fruta. Comer variado te da energía; no necesitas dietas.',
    'Habla con un adulto de confianza si algo te preocupa o te sientes triste muchos días.',
    'No empieces con cigarrillos, vapeadores ni alcohol. Es más fácil que dejarlos después.' ] },
  { hasta: 29, intro: 'Estudio, trabajo y cambios: protege lo básico para que el ritmo no te pase factura.', tips: [
    'Reúne al menos 150 minutos de actividad a la semana y haz fuerza 2 días.',
    'Duerme 7 horas o más. Mantén una hora fija para levantarte, también el fin de semana.',
    'Aprende tres comidas sencillas con frijoles o lentejas y verduras. Te sacan de apuros.',
    'Reserva tiempo para ver a tus amigos en persona, no solo por chat.',
    'Si fumas, dejarlo hacia los 30 devuelve casi 10 años de esperanza de vida.' ] },
  { hasta: 39, intro: 'Con trabajo y familia es fácil dejarte para después. Empieza con poco, pero constante.', tips: [
    'Divide tus 150 minutos semanales en caminatas de 30. Agrega fuerza 2 días.',
    'Duerme 7 horas o más y evita la cafeína desde la tarde.',
    'Cocina verduras de más y guarda una porción para mañana. Busca 5 porciones al día, contando frutas.',
    'Pide ayuda cuando la carga sea mucha y deja un rato a la semana solo para ti.',
    'Si fumas, busca apoyo para dejarlo. Y con el alcohol, menos siempre es mejor.' ] },
  { hasta: 49, intro: 'Buen momento para conocer tus números y cuidar los músculos.', tips: [
    'Llega a 150 minutos o más a la semana y no te saltes la fuerza: 2 días con los músculos principales.',
    'Duerme 7 horas o más. Si roncas fuerte o amaneces cansado casi siempre, consúltalo.',
    'Baja la sal a menos de 5 gramos al día, como una cucharadita. Revisa los productos empacados.',
    'Cuida tus amistades como una cita: ponles día y hora.',
    'Si fumas, dejarlo hacia los 40 devuelve cerca de 9 años de esperanza de vida.' ] },
  { hasta: 64, intro: 'Lo que hagas ahora influye en la autonomía con la que llegas a los 70 y 80.', tips: [
    'Camina, nada o baila 150 minutos o más a la semana, y haz fuerza 2 días para conservar músculo.',
    'Cuida un horario fijo de sueño y un cuarto fresco y tranquilo.',
    'Llena medio plato de verduras y frutas, y elige granos integrales, frijoles y lentejas.',
    'Únete a un grupo: caminar, cantar o hacer voluntariado suma compañía y movimiento.',
    'Nunca es tarde para dejar de fumar: hacia los 50 se ganan unos 6 años de esperanza de vida.' ] },
  { hasta: 100, intro: 'La meta es seguir haciendo lo que te gusta, con fuerza, equilibrio y compañía.', tips: [
    'Muévete a tu ritmo hasta sumar 150 minutos a la semana. Haz equilibrio y fuerza 3 días para prevenir caídas.',
    'Busca dormir de 7 a 8 horas. Si una medicina te quita el sueño, coméntalo en tu consulta.',
    'Come variado, con frijoles, huevo, pescado o lácteos en las comidas, y toma agua aunque no sientas sed.',
    'Habla o reúnete con alguien todos los días que puedas. La compañía también cuida la salud.',
    'Evita el tabaco y el alcohol, y pregunta si el alcohol se cruza con tus medicinas.' ] }
];
const TEMAS = [
  ['Muévete', '#cdeaf6', '<path d="M28 36h16M24 25v22M48 25v22M17 30v12M55 30v12"/>'],
  ['Descansa', '#d5dbf7', '<path d="M53 43A17 17 0 1 1 39 20a14 14 0 0 0 14 23z"/>'],
  ['Come bien', '#ffd58a', '<path d="M36 28c-9-6-18 1-17 12 1 9 8 16 13 15l4-1 4 1c5 1 12-6 13-15 1-11-8-18-17-12z"/><path d="M36 27c0-6 3-10 8-11"/>'],
  ['Cuida tu ánimo', '#ffc9cb', '<path d="M36 54S17 43 17 30a10 10 0 0 1 19-5 10 10 0 0 1 19 5c0 13-19 24-19 24z"/>'],
  ['Evita', '#f9c9a6', '<circle cx="36" cy="36" r="18"/><path d="M24 48l24-24"/>'],
  ['Revisa tu salud', '#bfe8d3', '<rect x="20" y="18" width="32" height="38" rx="5"/><path d="M28 38l6 6 11-13M30 18v-3h12v3"/>']
];

/* Controles médicos: cambian con la edad */
function controles(a) {
  if (a < 18) return 'Pregunta en tu centro de salud si tienes las vacunas al día y visita al odontólogo.';
  const t = [a < 40
    ? 'Mide tu presión arterial cada 3 a 5 años si ha salido normal, o cada año si tienes factores de riesgo.'
    : 'Mide tu presión arterial al menos una vez al año.'];
  if (a >= 50 && a <= 69) t.push('Pregunta por la prueba de colon y, si eres mujer, por la mamografía cada 2 años y la de cuello uterino.');
  else if (a >= 25 && a < 50) t.push('Si eres mujer, pregunta por la prueba de cuello uterino.');
  if (a >= 65) t.push('Revisa también vista, oído y vacunas.');
  return t.join(' ');
}

function mostrarConsejos(a) {
  const etapa = ETAPAS.find(e => a <= e.hasta);
  poner('consejos-titulo', 'Cómo cuidarte a los ' + a + ' años');
  poner('consejos-intro', etapa.intro);
  const textos = etapa.tips.concat(controles(a));
  document.getElementById('consejos-lista').innerHTML = TEMAS.map(([titulo, color, icono], i) =>
    '<li><svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="36" fill="' + color + '"/>' +
    '<g fill="none" stroke="#0f4c43" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">' + icono + '</g></svg>' +
    '<h3>' + titulo + '</h3><p>' + textos[i] + '</p></li>').join('');
  document.getElementById('consejos').hidden = false;
}

/* ---------- Edad: casilla, sol y paisaje ---------- */
const edad = document.getElementById('edad');
const portada = document.querySelector('.portada');
const poner = (id, texto) => { const e = document.getElementById(id); if (e.textContent !== String(texto)) e.textContent = texto; };

/* Cielo: amanecer, mediodía y atardecer (color de arriba y color de abajo) */
const CIELOS = [
  [0,    [255, 214, 212], [255, 241, 218]],
  [0.1,  [226, 224, 247], [255, 243, 230]],
  [0.22, [184, 226, 247], [234, 249, 246]],
  [0.55, [176, 222, 246], [240, 250, 240]],
  [0.64, [222, 220, 247], [255, 240, 222]],
  [0.75, [255, 217, 204], [255, 236, 200]],
  [1,    [255, 205, 178], [255, 226, 160]]
];
function pintarPaisaje(p) {
  const i = Math.max(0, CIELOS.findIndex(c => p <= c[0]) - 1);
  const t = (p - CIELOS[i][0]) / (CIELOS[i + 1][0] - CIELOS[i][0]);
  const mezcla = c => 'rgb(' + CIELOS[i][c].map((v, k) => Math.round(v + (CIELOS[i + 1][c][k] - v) * t)).join(' ') + ')';
  document.documentElement.style.setProperty('--cielo-a', mezcla(1));
  document.documentElement.style.setProperty('--cielo-b', mezcla(2));
  portada.style.setProperty('--p', p);
  portada.style.setProperty('--arco', Math.sin(Math.PI * p));
  document.querySelector('.frutos').style.opacity = Math.min(1, Math.max(0, (p - 0.15) * 5));
}

function actualizarEdad() {
  const a = Number(edad.value);
  edad.setAttribute('aria-valuetext', a + ' años');
  pintarPaisaje((a - 13) / 87);

  if (a < 18) {
    poner('etapa', 'Para una persona joven');
    poner('r-dormir', 'De 8 a 10 horas cada noche');
    poner('r-mover', 'En promedio, 60 minutos de actividad al día');
    poner('r-fuerza', '3 o más días a la semana, con juegos, saltos o ejercicios');
  } else if (a < 65) {
    poner('etapa', 'Para una persona adulta');
    poner('r-dormir', a <= 60 ? '7 horas o más cada noche' : 'De 7 a 9 horas cada noche');
    poner('r-mover', 'De 150 a 300 minutos de actividad moderada a la semana');
    poner('r-fuerza', '2 o más días a la semana, con los músculos principales');
  } else {
    poner('etapa', 'Para una persona mayor');
    poner('r-dormir', 'De 7 a 8 horas cada noche');
    poner('r-mover', 'De 150 a 300 minutos de actividad moderada a la semana');
    poner('r-fuerza', '2 o más días de fuerza, y equilibrio 3 o más días');
  }
}
let creciendo = 0;
const miEdad = document.getElementById('mi-edad');

/* Mover el sol también llena la casilla */
edad.addEventListener('input', () => {
  cancelAnimationFrame(creciendo);
  miEdad.value = edad.value;
  poner('edad-error', '');
  actualizarEdad();
  mostrarConsejos(Number(edad.value));
});

/* Escribir la edad mueve el sol; el botón lleva a los consejos */
function leerEdad() {
  const texto = miEdad.value.trim();
  const a = Number(texto);
  return /^\d{1,3}$/.test(texto) && a >= 13 && a <= 100 ? a : null;
}
function aplicarEdad(a) {
  cancelAnimationFrame(creciendo);
  edad.value = a;
  actualizarEdad();
  mostrarConsejos(a);
}
miEdad.addEventListener('focus', () => miEdad.select());
miEdad.addEventListener('input', () => {
  poner('edad-error', '');
  miEdad.removeAttribute('aria-invalid');
  const a = leerEdad();
  if (a) aplicarEdad(a);
});
document.getElementById('form-edad').addEventListener('submit', e => {
  e.preventDefault();
  const a = leerEdad();
  if (!a) {
    const n = Number(miEdad.value);
    poner('edad-error', miEdad.value.trim() && n >= 0 && n < 13
      ? 'Estos consejos son desde los 13 años. Para niñas y niños, consulta en pediatría.'
      : 'Escribe tu edad en números, entre 13 y 100.');
    miEdad.setAttribute('aria-invalid', 'true');
    miEdad.focus();
    return;
  }
  aplicarEdad(a);
  document.getElementById('consejos').scrollIntoView();
  document.getElementById('consejos-titulo').focus({ preventScroll: true });
});
document.getElementById('cambiar-edad').addEventListener('click', () => {
  document.getElementById('inicio').scrollIntoView();
  miEdad.focus({ preventScroll: true });
});
actualizarEdad();

/* Al abrir la página, el árbol crece una sola vez hasta la edad de ejemplo */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const inicio = performance.now();
  const meta = Number(edad.value);
  const paso = ahora => {
    const t = Math.min(1, (ahora - inicio) / 1600);
    edad.value = 13 + (meta - 13) * (1 - Math.pow(1 - t, 3));
    actualizarEdad();
    if (t < 1) creciendo = requestAnimationFrame(paso);
  };
  creciendo = requestAnimationFrame(paso);
}

/* ---------- Registro semanal: cambia los hábitos aquí ---------- */
const HABITOS = ['Me moví', 'Dormí bien', 'Comí frutas y verduras', 'Sin tabaco ni alcohol', 'Compartí con alguien'];
const COLORES = ['#8fd0ea', '#b9c2f0', '#ffc145', '#ffa3a6', '#8fd3b4'];
const DIAS = [['Lun', 'lunes'], ['Mar', 'martes'], ['Mié', 'miércoles'], ['Jue', 'jueves'], ['Vie', 'viernes'], ['Sáb', 'sábado'], ['Dom', 'domingo']];
const CLAVE = 'anos-con-vida-semana';

let marcas = {};
try { marcas = JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (e) { marcas = {}; }
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(marcas)); } catch (e) { /* sin almacenamiento */ } };

DIAS.forEach(([corto, largo]) => {
  const th = document.createElement('th');
  th.scope = 'col';
  th.textContent = corto;
  th.setAttribute('aria-label', largo);
  document.getElementById('dias').append(th);
});

HABITOS.forEach((habito, h) => {
  const tr = document.createElement('tr');
  const th = document.createElement('th');
  th.scope = 'row';
  th.textContent = habito;
  tr.append(th);
  DIAS.forEach(([, largo], d) => {
    const id = h + '-' + d;
    const td = document.createElement('td');
    const label = document.createElement('label');
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.style.setProperty('--color', COLORES[h % COLORES.length]);
    check.checked = Boolean(marcas[id]);
    check.setAttribute('aria-label', habito + ', ' + largo);
    check.addEventListener('change', () => {
      if (check.checked) marcas[id] = true; else delete marcas[id];
      guardar();
      resumir();
    });
    label.append(check);
    td.append(label);
    tr.append(td);
  });
  document.getElementById('tabla').append(tr);
});

function resumir() {
  const total = Object.keys(marcas).length;
  let texto = 'Aún no hay marcas. Empieza por lo que ya hiciste hoy.';
  if (total) {
    const porHabito = HABITOS.map((_, h) => DIAS.filter((_, d) => marcas[h + '-' + d]).length);
    const mejor = porHabito.indexOf(Math.max(...porHabito));
    const veces = porHabito[mejor];
    texto = 'Llevas ' + total + (total === 1 ? ' marca' : ' marcas') + ' esta semana. Tu hábito más constante: “' +
      HABITOS[mejor] + '”, ' + veces + (veces === 1 ? ' día.' : ' días.');
  }
  poner('resumen', texto);
}

document.getElementById('borrar').addEventListener('click', () => {
  marcas = {};
  guardar();
  document.querySelectorAll('#tabla input').forEach(c => { c.checked = false; });
  resumir();
});
resumir();
