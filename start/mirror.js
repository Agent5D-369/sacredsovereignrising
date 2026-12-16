'use strict';

// Fixed bilingual prompts only. Render with textContent, and keep answers in page memory.
const words = (en, es) => [en, es];
const patterns = [
  [words('I give until I have little left.', 'Doy hasta quedarme sin energía.'), words('Make room for your own care.', 'Haz espacio para cuidarte.'), words('Think of one thing you offer others without hesitation. Would you like a little of that for yourself today?', 'Piensa en algo que ofreces a otras personas sin dudar. ¿Te gustaría darte un poco de eso hoy?'), words('Empty Nurturer', 'Quien nutre y se queda sin sustento')],
  [words('Everything I make feels like work.', 'Todo lo que creo se siente como trabajo.'), words('Give an idea a little room.', 'Dale espacio a una idea.'), words('Take one minute to sketch, hum, or move for your own enjoyment. Nobody needs to see what you make.', 'Dedica un minuto a dibujar, tararear o moverte por gusto. Puedes guardarte lo que crees.'), words('Severed Creator', 'Quien ha perdido el vínculo con su creatividad')],
  [words('I carry things on my own.', 'Suelo cargar con todo por mi cuenta.'), words('Choose what support looks like.', 'Elige qué ayuda te vendría bien.'), words('Think of one small offer you would welcome. Try saying “I could use a hand with this.” You get to decline any offer, even after asking.', 'Piensa en una ayuda pequeña que te gustaría recibir. Prueba decir «Me vendría bien una mano con esto». Puedes rechazar cualquier oferta, incluso después de pedir ayuda.'), words('Closed Receiver', 'Quien se cierra al recibir')],
  [words('I say yes to keep the peace.', 'Digo que sí para evitar conflictos.'), words('Give yourself time to answer.', 'Date tiempo para responder.'), words('Try the words “I’d like to think about it.” Notice whether you want to say yes, say no, or leave the question open.', 'Prueba decir «Me gustaría pensarlo». Observa si quieres decir que sí, decir que no o dejar la pregunta abierta.'), words('The feminine mirrors', 'Los espejos femeninos')]
];
const capacities = [
  [words('Awareness', 'Conciencia'), words('Notice what you feel.', 'Observa lo que sientes.')],
  [words('Ownership', 'Responsabilidad'), words('Name your feeling in your own words.', 'Nombra lo que sientes con tus propias palabras.')],
  [words('Expression', 'Expresión'), words('Decide what you want to say.', 'Decide qué quieres decir.')],
  [words('Receptivity', 'Receptividad'), words('Ask if the other person has room to listen.', 'Pregunta si la otra persona tiene espacio para escuchar.')],
  [words('Reciprocity', 'Reciprocidad'), words('Make room for both people’s limits.', 'Da espacio a los límites de ambas personas.')],
  [words('Integration', 'Integración'), words('Check in afterward and adjust.', 'Revisa cómo te sientes después y haz los ajustes que necesites.')]
];
const pillars = [
  [words('Physical', 'Físico'), words('Ask before a hug. A step back is enough reason to stop.', 'Pregunta antes de abrazar. Si alguien se aparta, detente.')],
  [words('Emotional', 'Emocional'), words('Check whether a friend can listen before sharing something heavy.', 'Pregunta si tu amistad puede escucharte antes de compartir algo difícil.')],
  [words('Social', 'Social'), words('Offer an invitation with an easy way to decline.', 'Al invitar a alguien, deja espacio para rechazar la invitación.')],
  [words('Sexual', 'Sexual'), words('In adult intimacy, ask about the specific touch. Either person can stop at any time.', 'En la intimidad entre personas adultas, pregunta por la caricia concreta. Cualquiera puede parar cuando quiera.')],
  [words('Creative', 'Creativo'), words('Get permission before sharing someone else’s work.', 'Pide permiso antes de compartir una creación ajena.')],
  [words('Spiritual', 'Espiritual'), words('Ask before offering a prayer or spiritual practice.', 'Pregunta antes de ofrecer una oración o práctica espiritual.')]
];
const patternChoices = [
  [words('Empty Nurturer','Quien nutre y se queda sin sustento'), words('Before helping someone, ask whether you have the time and energy.','Antes de ayudar a alguien, pregúntate si tienes tiempo y energía.')],
  [words('Over-Extended Caregiver','Quien cuida por encima de sus fuerzas'), words('You can renegotiate a commitment when your capacity changes.','Puedes renegociar un compromiso si cambia tu disponibilidad.')],
  [words('Severed Creator','Quien ha perdido el vínculo con su creatividad'), words('Ask a collaborator whether they want feedback or just company.','Pregunta a quien crea contigo si quiere sugerencias o solo compañía.')],
  [words('Suppressed Muse','La musa silenciada'), words('Choose whether your words or art stay private. Ask others before recording theirs.','Decide si quieres guardar tus palabras o tu arte en privado. Pregunta antes de grabar a otra persona.')],
  [words('Closed Receiver','Quien se cierra al recibir'), words('Choose the kind of support you welcome. Declining help is a valid choice.','Elige el apoyo que te viene bien. Rechazar ayuda es una opción válida.')],
  [words('Boundaryless Lover','Quien ama sin límites propios'), words('Name a limit in your own words. The other person can have a different limit.','Expresa un límite con tus propias palabras. La otra persona puede tener un límite distinto.')]
];
const replies = [
  [words('Yes, I have a few minutes.', 'Sí, tengo unos minutos.'), words('Stay within the invitation.', 'Respeta el alcance de la invitación.'), words('“Thank you. I’d like you to listen for a couple of minutes.” Check again before asking for advice or more time.', '«Gracias. Me gustaría que me escucharas un par de minutos». Vuelve a preguntar antes de pedir consejo o más tiempo.')],
  [words('No, I can’t right now.', 'Ahora no puedo.'), words('Let their no stand.', 'Acepta su respuesta.'), words('“Thanks for telling me.” Give them space. You can choose a different listener or take a quiet moment for yourself.', '«Gracias por decírmelo». Dale espacio. Puedes acudir a otra persona o tomarte un momento de calma.')],
  [words('I’m not sure, or there’s silence.', 'Hay dudas o silencio.'), words('Give the question space.', 'Deja la pregunta abierta.'), words('Pause the conversation. Silence or uncertainty gives you no agreement to continue. They can return to it if they choose.', 'Haz una pausa. El silencio o la duda no expresan acuerdo para continuar. La otra persona puede retomar la conversación si lo desea.')],
  [words('I said yes, but I’d like to stop.', 'Dije que sí, pero quiero parar.'), words('Stop when someone changes their mind.', 'Detente si alguien cambia de opinión.'), words('“Of course. We can stop here.” End the exchange now. The earlier yes was for as long as it felt welcome.', '«Por supuesto. Podemos dejarlo aquí». Termina el intercambio en ese momento. El sí anterior duraba mientras seguía siendo bienvenido.')]
];
const compassSteps = [
  [words('Feel', 'Siente'), words('What am I feeling? Do I want to talk, or do I need a pause?', '¿Qué siento? ¿Quiero hablar o necesito una pausa?')],
  [words('Ask', 'Pregunta'), words('“Do you have a few minutes to listen?” Make space for any answer.', '«¿Tienes unos minutos para escucharme?» Deja espacio para cualquier respuesta.')],
  [words('Choose', 'Elige'), words('Both people can say yes, no, or later.', 'Ambas personas pueden decir sí, no o más tarde.')],
  [words('Honor', 'Respeta'), words('Respect the answer. Check again if the conversation changes.', 'Respeta la respuesta. Vuelve a preguntar si cambia la conversación.')]
];

const params = new URLSearchParams(location.search);
let lang = SSRLocale.initial === 'es' ? 1 : 0;
const t = pair => pair[lang];
const B = (en, es) => t([en,es]);
const byId = id => document.getElementById(id);
const stage = byId('interact');
let screen = 'mirror';
let picked = null;
let answer = null;
let returnToPractice = false;

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value !== undefined && value !== null) node.textContent = value;
  if (className) node.className = className;
  return node;
}
function button(label, handler, css = 'mirror-link') {
  const node = element('button', label, css);
  node.type = 'button';
  node.addEventListener('click',handler);
  return node;
}
function href(text, path, css = 'mirror-link') {
  const link = element('a',text,css);
  link.href = path;
  return link;
}
function actions(...items) {
  const row = element('div',null,'mirror-actions');
  row.append(...items);
  return row;
}
function local(path) {
  return SSRLocale.localized(new URL(path, location.origin + '/start/'), lang ? 'es' : 'en');
}
const angerQuestions = [
  {
    "title": [
      "What stung the most?",
      "¿Qué fue lo que más te dolió?"
    ],
    "options": [
      [
        [
          "I felt dismissed or talked down to.",
          "Sentí que me trataron con desprecio o con superioridad."
        ],
        [
          "Respect may be what mattered most in that moment.",
          "Tal vez lo que más te importaba en ese momento era el respeto."
        ]
      ],
      [
        [
          "Someone pulled away when I wanted closeness.",
          "Alguien se alejó cuando yo quería cercanía."
        ],
        [
          "You may have wanted closeness or reassurance.",
          "Tal vez querías cercanía o sentir que el vínculo seguía ahí."
        ]
      ],
      [
        [
          "Nobody seemed to notice what I’d given.",
          "Sentí que nadie se dio cuenta de todo lo que di."
        ],
        [
          "You may have wanted your effort to be seen or shared.",
          "Tal vez querías que alguien reconociera tu esfuerzo o te ayudara con la carga."
        ]
      ],
      [
        [
          "I couldn’t change what was happening.",
          "Sentí que no podía cambiar lo que estaba pasando."
        ],
        [
          "You may have wanted more say in a situation that affected you.",
          "Tal vez querías tener más voz en una situación que te afectaba."
        ]
      ]
    ]
  },
  {
    "title": [
      "What did you feel like doing next?",
      "¿Qué te dieron ganas de hacer después?"
    ],
    "options": [
      [
        [
          "Prove my point or fire back.",
          "Demostrar que tenía razón o responder con rabia."
        ],
        [
          "Firing back may have felt like a way to be heard.",
          "Responder con rabia pudo parecer una forma de lograr que te escucharan."
        ]
      ],
      [
        [
          "Go quiet or pull away.",
          "Quedarme en silencio o alejarme."
        ],
        [
          "Pulling away may have felt like a way to protect yourself.",
          "Alejarte pudo parecer una forma de protegerte."
        ]
      ],
      [
        [
          "Take over and fix it myself.",
          "Hacerme cargo y resolverlo por mi cuenta."
        ],
        [
          "Taking over may have felt like the only way to get some relief.",
          "Hacerte cargo pudo parecer la única forma de sentir algo de alivio."
        ]
      ],
      [
        [
          "Act like I didn’t care.",
          "Hacer como si no me importara."
        ],
        [
          "Acting indifferent may have made it easier to hide how much it mattered.",
          "Fingir indiferencia pudo ayudarte a esconder cuánto te importaba."
        ]
      ]
    ]
  },
  {
    "title": [
      "What would actually help now?",
      "¿Qué te ayudaría de verdad ahora?"
    ],
    "options": [
      [
        [
          "Set a boundary I can keep.",
          "Poner un límite que pueda sostener."
        ],
        [
          "Try saying, “I want to talk about this. If we start insulting each other, I’ll take a break.” Choose a limit you can keep yourself.",
          "Prueba decir «Quiero hablar de esto. Si empezamos a insultarnos, voy a tomarme una pausa». Elige un límite que puedas sostener tú."
        ]
      ],
      [
        [
          "Ask to be heard before we solve anything.",
          "Pedir que me escuchen antes de intentar resolverlo."
        ],
        [
          "Try asking, “Do you have a few minutes to hear what landed hard for me?” Give them room to say yes, no, or later.",
          "Prueba preguntar «¿Tienes unos minutos para escuchar qué fue lo que me dolió?». Deja espacio para que te digan que sí, que no o que prefieren hablar después."
        ]
      ],
      [
        [
          "Take space before I respond.",
          "Tomarme un espacio antes de responder."
        ],
        [
          "Put down the message and step away for a minute. If you want to return to the conversation, agree on a time that works for both of you.",
          "Deja el mensaje a un lado y tómate un minuto. Si quieres retomar la conversación, acuerden una hora que les sirva a ambos."
        ]
      ],
      [
        [
          "Own something I did and try to repair it.",
          "Hacerme responsable de algo que hice e intentar repararlo."
        ],
        [
          "Name one thing you did that you want to own. Try “I raised my voice. I’m sorry. Are you open to talking when we’re both ready?”",
          "Nombra algo que hiciste y de lo que quieres hacerte responsable. Prueba «Levanté la voz. Lo siento. ¿Te gustaría hablar cuando ambos estemos listos?»."
        ]
      ]
    ]
  }
];
const angerAnswers = new Array(angerQuestions.length).fill(null);
let angerStep = 0;

function resetAnger() {
  angerStep = 0;
  angerAnswers.fill(null);
}

function setAngerStep(step) {
  angerStep = step;
  render(true);
}

function showAngerQuestion() {
  const kind = B('What might your anger be protecting?', '¿Qué podría estar protegiendo tu rabia?');
  const leave = button(B('Return to the Mirror', 'Volver al Espejo'), () => show('mirror'));

  if (angerStep < angerQuestions.length) {
    const question = angerQuestions[angerStep];
    const progress = B('Question', 'Pregunta') + ' ' + (angerStep + 1) + '/' + angerQuestions.length;
    heading(kind, t(question.title), progress + ' · ' + B(
      'Think of one recent moment. Choose what fits, or skip.',
      'Piensa en un momento reciente. Elige lo que se parezca a tu experiencia o salta la pregunta.'
    ));
    const select = index => {
      angerAnswers[angerStep] = index;
      setAngerStep(angerStep + 1);
    };
    const choices = options(question.options, select);
    const chosen = angerAnswers[angerStep];
    if (chosen !== null) choices.children[chosen].setAttribute('aria-current', 'true');
    stage.append(choices, actions(
      button(B('Skip this question', 'Saltar esta pregunta'), () => select(null)),
      angerStep > 0 ? button(B('Previous question', 'Pregunta anterior'), () => setAngerStep(angerStep - 1)) : leave
    ));
    return;
  }

  heading(kind, B('What mattered underneath?', '¿Qué te importaba en el fondo?'), B(
    'See what fits. You decide how to read your answers.',
    'Fíjate en qué te sirve. Tú decides cómo interpretar tus respuestas.'
  ));
  const reflection = angerAnswers.slice(0, 2).flatMap((choice, index) =>
    choice === null ? [] : [t(angerQuestions[index].options[choice][1])]
  );
  if (reflection.length) stage.append(element('p', reflection.join(' ')));
  const nextChoice = angerAnswers[2];
  const practice = nextChoice === null
    ? B('Before replying, ask yourself “What do I need right now, and what can I ask for without deciding for the other person?”',
        'Antes de responder, pregúntate «¿Qué necesito ahora y qué puedo pedir sin decidir por la otra persona?».')
    : t(angerQuestions[2].options[nextChoice][1]);
  stage.append(
    element('h2', B('One thing to try', 'Algo que puedes probar')),
    element('blockquote', practice),
    actions(
      button(B('Practice asking and hearing a no', 'Practica pedir algo y escuchar un no'), () => show('compass'), 'mirror-primary'),
      button(B('Change my answers', 'Cambiar mis respuestas'), () => setAngerStep(0)),
      leave
    )
  );
}

function heading(kind,title,intro) {
  byId('kind').textContent = kind;
  byId('title').textContent = title;
  byId('intro').textContent = intro;
}
function options(rows, onSelect) {
  const list = element('div',null,'mirror-options');
  rows.forEach((row,i)=>list.append(button(t(row[0]),()=>onSelect(i),'mirror-choice')));
  return list;
}
function show(next) {
  if (next === 'compass' && screen === 'practice') returnToPractice = true;
  if (next === 'mirror') {
    picked = null;
    answer = null;
    returnToPractice = false;
    resetAnger();
  }
  screen=next;
  render(true);
}
function journeyLink(style = 'mirror-link') {
  return href(B('Explore the six moons','Explorar las seis lunas'),local('../journey/'),style);
}
function backFromCompass() {
  const label = returnToPractice
    ? B('Return to my practice','Volver a mi práctica')
    : B('Return to the Mirror','Volver al Espejo');
  return button(label, () => show(returnToPractice ? 'practice' : 'mirror'));
}
function disclosure(label, rows, note) {
  const details=element('details');
  details.append(element('summary',label));
  if(note) details.append(element('p',note));
  if(rows) {
    const list=element('dl');
    for(const [term,desc] of rows) list.append(element('dt',t(term)),element('dd',t(desc)));
    details.append(list);
  }
  return details;
}
function invitation() {
  const details=element('details');
  const message=B('Would you like to explore the Origin Map with me? It’s free, and you can pass.','¿Te gustaría explorar el Mapa de Origen conmigo? Es gratis y puedes decir que no.');
  const target=SSRLocale.publicInvitation('map', lang?'es':'en');
  details.append(element('summary',B('Invite someone, if you like','Invita a alguien, si quieres')),element('p',B('Your invitation contains this text and the public map link. Your answers stay private.','La invitación incluye este texto y el enlace al mapa público. Tus respuestas quedan en privado.')),element('blockquote',message));
  if(target.notice) details.append(element('p',target.notice));
  const mail='mailto:?subject='+encodeURIComponent(B('An invitation to the Origin Map','Una invitación al Mapa de Origen'))+'&body='+encodeURIComponent([message,target.notice,target.url].filter(Boolean).join(' '));
  const status=element('p');status.setAttribute('role','status');
  details.append(actions(href(B('Open an email draft','Abrir un borrador de correo'),mail),button(B('Download invitation card','Descargar tarjeta de invitación'),()=>downloadCard(status, target))), status);
  return details;
}
async function downloadCard(status, target) {
  try {
    const image=new Image();
    image.src='/ui/horizon.webp';
    await image.decode();
    const canvas=document.createElement('canvas');
    canvas.width=1080; canvas.height=1080;
    const ctx=canvas.getContext('2d');
    if (!ctx) throw new Error('unavailable');
    const scale=Math.max(1080/image.width,1080/image.height);
    const w=image.width*scale,h=image.height*scale;
    ctx.drawImage(image,(1080-w)/2,(1080-h)/2,w,h);
    ctx.fillStyle='rgba(7,22,20,.80)';ctx.fillRect(0,0,1080,1080);
    ctx.fillStyle='#f0b15c';ctx.font='34px Georgia';ctx.fillText('Sacred Sovereign Rising',76,124);
    ctx.fillStyle='#fffdf7';ctx.font='68px Georgia';
    const lines=lang?['¿Te gustaría explorar','el Mapa de Origen','conmigo?']:['Would you like to','explore the Origin','Map with me?'];
    lines.forEach((line,i)=>ctx.fillText(line,76,460+i*85));
    ctx.font='32px sans-serif';ctx.fillText(B('You can always pass.','Siempre puedes decir que no.'),76,820);
    ctx.font='25px sans-serif';if(target.notice) ctx.fillText(target.notice,76,930,925);
    ctx.fillText(target.url.replace('https://',''),76,980,925);
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
    if(!blob) throw new Error('unavailable');
    const url=URL.createObjectURL(blob);
    const link=document.createElement('a'); link.href=url; link.download='sacred-sovereign-rising-invitation.png';
    document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
    status.textContent=B('Your invitation card is ready to save.','Tu tarjeta está lista para guardar.');
  } catch {
    status.textContent=B('The card could not be created. You can still use the email invitation.','No se pudo crear la tarjeta. Aún puedes usar la invitación por correo.');
  }
}
function render(focus=false) {
  SSRLocale.activate(lang ? 'es' : 'en', byId('language'));
  document.documentElement.lang=lang?'es':'en';
  byId('language').textContent=B('Español','English');
  byId('language').lang=lang?'en':'es';
  byId('leave').textContent=B('Leave reflection','Salir');byId('leave').href=local('../');
  document.querySelector('.mirror-brand').href=local('../');
  byId('privacy').textContent=B('Your choices stay on this page. Leaving clears them.','Tus elecciones quedan en esta página y se borran al salir.');
  byId('map').textContent=B('Read the Origin Map','Leer el Mapa de Origen');byId('map').href=local('../origin-map.html');
  document.querySelector('.skip-content').textContent=B('Skip to reflection','Saltar a la reflexión');
  const mirror=B('Sovereign Mirror','Espejo Soberano');
  const compass=B('Consent Compass','Brújula del consentimiento');
  const meaning = byId('sovereign-meaning');
  if (meaning) {
    meaning.hidden = screen !== 'mirror';
    meaning.textContent = B('Here, being sovereign means you get to notice what you need, ask for support, and choose what feels right for you. Other people get that same choice.', 'Aquí, la soberanía empieza cuando puedes reconocer lo que necesitas, pedir apoyo y decidir por ti. Las demás personas también pueden decidir por sí mismas.');
  }
  stage.replaceChildren();
  if (screen === 'under-anger') {
    showAngerQuestion();
  } else if(screen==='mirror'){
    heading(mirror,B('What feels familiar today?','¿Con qué te identificas hoy?'),B('Choose one thought that sounds like you. You’ll find a small practice to try in private.','Elige una frase que se parezca a lo que vives. Encontrarás una práctica breve para probar en privado.'));
    stage.append(options(patterns,i=>{picked=i;show('practice')}),actions(button(B('None of these fit','Ninguna me representa'),()=>{picked=null;show('practice')})),disclosure(B('More ways to begin','Otras formas de empezar')));
    stage.lastChild.append(actions(button(compass,()=>show('compass')),href(B('Take the full public assessment','Hacer la evaluación pública completa'),local('../assessment.html'))));
  } else if(screen==='practice'){
    if(picked===null){
      heading(mirror,B('Take a quiet moment.','Tómate un momento.'),B('You can leave the patterns unnamed.','Puedes dejar los patrones sin nombre.'));
      stage.append(element('blockquote',B('Ask yourself: What would feel welcome right now? Rest, a conversation, and doing nothing are all options.','Pregúntate: ¿Qué me vendría bien ahora? Descansar, conversar o dejarlo aquí son opciones válidas.')));
    }else{
      const row=patterns[picked];
      heading(mirror,t(row[1]),B('A private practice for right now. Try it, change it, or leave it.','Una práctica privada para este momento. Puedes probarla, adaptarla o dejarla.'));
      stage.append(element('blockquote',t(row[2])),disclosure(B('See the connection to the Origin Map','Ver la conexión con el Mapa de Origen'),null,B('This invitation draws on ','Esta invitación se inspira en ')+t(row[3])+B('. You decide whether that language fits.','. Tú decides si esas palabras te sirven.')));
    }
    stage.append(actions(
      href(B('Understand the pattern in the Origin Map','Entiende el patrón en el Mapa de Origen'),local('../origin-map.html'),'mirror-primary'),
      button(B('Try the Consent Compass','Probar la brújula del consentimiento'),()=>show('compass')),
      journeyLink(),
      button(B('Choose again','Volver a elegir'),()=>show('mirror'))
    ),invitation());
  } else if(screen==='compass'){
    heading(compass,B('Is now a good time?','¿Es un buen momento?'),B('Imagine you have something on your mind. Before you tell a friend, check your own capacity, then ask about theirs.','Imagina que algo te preocupa. Antes de contárselo a una amistad, observa cómo te sientes y pregunta si tiene espacio para escucharte.'));
    stage.append(element('blockquote',B('“Do you have a few minutes to listen?”','«¿Tienes unos minutos para escucharme?»')),element('h2',B('Try one possible reply.','Prueba una respuesta posible.')),options(replies,i=>{answer=i;show('reply')}),disclosure(B('Feel, Ask, Choose, Honor','Siente, pregunta, elige, respeta'),compassSteps),disclosure(B('Consent across the six pillars','Consentimiento en los seis pilares'),pillars),disclosure(B('Consent in the six wound patterns','El consentimiento en las seis heridas'),patternChoices),disclosure(B('Emotional intelligence in practice','La inteligencia emocional en la práctica'),capacities,B('“Energetic splashing” is a metaphor for emotions spilling onto others. You can name a boundary or raise a concern at any time.','«Salpicar energía» es una metáfora para lo que pasa cuando nuestras emociones se desbordan sobre otras personas. Siempre puedes expresar un límite o una inquietud.')),actions(backFromCompass()));
  } else {
    const row=replies[answer];
    heading(compass,t(row[1]),B('One way to honor that answer','Una forma de respetar esa respuesta'));
    stage.append(element('blockquote',t(row[2])),element('p',B('In a real conversation, ask the person directly. You can also set a boundary, raise a concern, or leave whenever you need to.','En una conversación real, pregunta directamente. También puedes expresar un límite, plantear una inquietud o irte cuando lo necesites.')),actions(journeyLink('mirror-primary'),button(B('Try another reply','Probar otra respuesta'),()=>show('compass')),backFromCompass()),invitation());
  }
  if(focus) byId('title').focus();
}
function reset() {
  picked=null;answer=null;returnToPractice=false;
  resetAnger();
  screen=location.hash==='#under-anger'?'under-anger':(location.hash==='#compass'||params.get('view')==='compass'||params.get('door')==='connect')?'compass':'mirror';
  render();
}
byId('language').addEventListener('click',event=>{
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const openPanels = Array.from(stage.querySelectorAll('details'), panel => panel.open);
  lang=1-lang;
  render();
  stage.querySelectorAll('details').forEach((panel, index) => { panel.open = openPanels[index]; });
});
window.addEventListener('pagehide',()=>{picked=null;answer=null;returnToPractice=false;resetAnger();stage.replaceChildren()});
window.addEventListener('pageshow',event=>{if(event.persisted)reset()});
window.addEventListener('hashchange',()=>{if(location.hash==='#compass'){answer=null;show('compass')}else if(!location.hash||location.hash==='#under-anger'){reset()}});
reset();
