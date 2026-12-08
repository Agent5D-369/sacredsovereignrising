'use strict';
const results = {
      empty: {
        title: "Likely pattern: The Empty Nurturer",
        copy: "Your system may be confusing usefulness with worth. The first repair is not more service. It is learning to be fed without earning it.",
        practice: "Starter practice: place one hand on your chest, breathe into your own hand, and say: I am enough without the doing."
      },
      severed: {
        title: "Likely pattern: The Severed Creator",
        copy: "Your system may be creating from pressure, duty, or control while your body-knowing waits underneath. The first repair is returning to intuition before action.",
        practice: "Starter practice: place one hand on your belly and ask: What does my body know that my logic has not admitted yet?"
      },
      closed: {
        title: "Likely pattern: The Closed Receiver",
        copy: "Your system may be safer giving than receiving. The first repair is letting support become ordinary before collapse makes it urgent.",
        practice: "Starter practice: once this week, say to someone safe: I could use some support. Then pause and let the care land."
      },
      mirror: {
        title: "Likely pattern: A Feminine Mirror Wound",
        copy: "Your system may be protecting connection by sacrificing safety, voice, or boundaries. The first repair is rooting before opening.",
        practice: "Starter practice: before saying yes, ask: Is this openness chosen, or am I using it to survive?"
      }
    };
const spanish = {
  "Skip to content": "Saltar al contenido",
  "Sacred Sovereign Rising": "Sacred Sovereign Rising",
  "Origin Map": "Mapa de Origen",
  "Español": "Español",
  "Origin Map Assessment": "Evaluación del Mapa de Origen",
  "Choose the statement that feels most true today. This is not a diagnosis. It is a mirror for naming the pattern before it runs the next conversation.": "Elige la frase que mejor describa cómo te sientes hoy. Esta reflexión te ayuda a reconocer un patrón antes de tu próxima conversación.",
  "Your answers stay on this page. You may stop or go straight to the": "Tus respuestas quedan en esta página. Puedes salir o ir directamente a la",
  "Consent Compass": "Brújula del consentimiento",
  ".": ".",
  "You can ask yourself what kind of support you would welcome today. The interactive assessment needs JavaScript.": "Pregúntate qué apoyo te vendría bien hoy. La evaluación interactiva necesita JavaScript.",
  "Read the Origin Map": "Leer el Mapa de Origen",
  "When I am under pressure...": "Cuando siento presión…",
  "I become useful, productive, or caretaking even when I am depleted.": "Sigo ayudando, produciendo o cuidando incluso cuando estoy sin fuerzas.",
  "I disconnect from desire and default to logic, duty, or control.": "Me desconecto de lo que deseo y me refugio en la lógica, el deber o el control.",
  "I pull back from support and try to handle it alone.": "Rechazo el apoyo e intento resolverlo a solas.",
  "I over-open, over-explain, or lose my boundary to keep connection alive.": "Me abro demasiado, doy demasiadas explicaciones o cedo mis límites para mantener el vínculo.",
  "The pattern I most want to stop repeating is...": "El patrón que más deseo dejar de repetir es…",
  "Giving more than I actually have.": "Dar más de lo que tengo para ofrecer.",
  "Creating from pressure instead of inner knowing.": "Crear desde la presión en lugar de escuchar lo que siento.",
  "Needing support but resisting it when it arrives.": "Necesitar apoyo y resistirme cuando llega.",
  "Abandoning my safety, voice, or clarity for closeness.": "Renunciar a mi seguridad, mi voz o mi claridad para mantener la cercanía.",
  "In relationship, I often...": "En mis relaciones suelo…",
  "Try to earn love by being needed.": "Intentar ganarme el amor siendo indispensable.",
  "Lose access to play, creativity, or embodied truth.": "Perder la conexión con el juego, la creatividad o lo que me dice mi cuerpo.",
  "Feel suspicious of care, praise, generosity, or tenderness.": "Desconfiar del cuidado, los elogios, la generosidad o la ternura.",
  "Merge too fast, silence myself, or over-function emotionally.": "Acercarme demasiado rápido, callarme o asumir toda la carga emocional.",
  "The repair I need first is...": "Lo primero que me vendría bien es…",
  "Rest and self-nourishment without guilt.": "Descansar y cuidarme sin culpa.",
  "Body-led intuition, desire, and creative expression.": "Escuchar a mi cuerpo, mis deseos y mi creatividad.",
  "Practicing receiving support before crisis.": "Practicar recibir apoyo antes de una crisis.",
  "Safety, voice, and boundaries before deeper surrender.": "Sentir seguridad, recuperar mi voz y definir mis límites antes de abrirme más.",
  "See my reflection": "Ver mi reflexión",
  "Use Exploring Needs first": "Usar Exploring Needs primero",
  "Explore the unmet need": "Explorar la necesidad que hay detrás",
  "Try the Consent Compass": "Probar la brújula del consentimiento",
  "Join the 7-Day Shedding the Armor Challenge": "Participar en los siete días de Shedding the Armor",
  "Share an invitation": "Compartir una invitación",
  "Invite someone to explore the public Origin Map. The draft contains only the map link and a general invitation.": "Invita a alguien a explorar el Mapa de Origen público. El borrador solo incluye el enlace al mapa y una invitación general.",
  "Open email draft": "Abrir borrador de correo",
  "Download my reflection privately": "Descargar mi reflexión en privado",
  "Only the text file includes your selected reflection. Anyone with access to that file can read it.": "Solo el archivo de texto contiene tu reflexión. Cualquier persona con acceso a ese archivo podrá leerla.",
  "Clear answers and start again": "Borrar respuestas y volver a empezar",
  "If this assessment brings up intense distress, pause and seek qualified support. This page is for reflection and conversation; it does not replace therapy, medical care, or crisis services.": "Si sientes mucho malestar, haz una pausa y busca apoyo profesional. Esta página ofrece una reflexión educativa. Si necesitas atención médica, terapia o apoyo en una crisis, acude a un servicio adecuado.",
  "Awareness is the doorway. Repair happens through practice.": "La conciencia abre la puerta. La práctica ayuda a reparar.",
  "Home": "Inicio",
  "Your Origin Map is unlocked.": "Ya tienes acceso al Mapa de Origen.",
  "Do this in order: read the map, name the active pattern, then explore the unmet need underneath it. The goal is not to diagnose yourself. The goal is to walk into the next conversation with cleaner language and less armor.": "Empieza por leer el mapa. Luego nombra lo que te resulta familiar y explora la necesidad que hay detrás. La intención es llegar a tu próxima conversación con palabras más claras y con menos armadura.",
  "Step 01": "Paso 01",
  "Learn the three masculine wounds, the feminine mirrors, and why receiving comes before deeper repair.": "Conoce las tres heridas masculinas, sus espejos femeninos y el papel de recibir en el proceso de reparación.",
  "Open the Origin Map": "Abrir el Mapa de Origen",
  "Step 02": "Paso 02",
  "Take the Assessment": "Hacer la evaluación",
  "Name what is active now: over-giving, severed creation, closed receiving, or the mirror pattern asking for safety.": "Identifica lo que reconoces hoy: dar de más, crear desde la presión, cerrarte a recibir o buscar seguridad en un vínculo.",
  "Take the 7-minute assessment": "Hacer la evaluación de siete minutos",
  "Step 03": "Paso 03",
  "Explore the Need": "Explorar la necesidad",
  "Translate emotion into unmet need before you perform, withdraw, collapse, control, or try to fix the room.": "Busca qué necesidad hay detrás de la emoción antes de retirarte, tomar el control o intentar resolverlo todo.",
  "Open Exploring Needs": "Abrir Exploring Needs",
  "This work is educational and experiential. It is not medical care, therapy, crisis support, or a substitute for a licensed professional.": "Este contenido es educativo y vivencial. Para atención médica, terapia o apoyo en una crisis, busca ayuda profesional.",
  "All genders welcome. Every polarity belongs in the healing.": "Todos los géneros son bienvenidos. Todas las polaridades tienen cabida.",
  "Assessment": "Evaluación",
  "The Origin Map": "El Mapa de Origen",
  "A clear first map for the person who keeps over-giving, shutting down, controlling, collapsing, or wondering why healing still feels lonely after years of inner work.": "Un primer mapa para quien da demasiado, se cierra, intenta controlarlo todo o sigue sintiendo soledad tras años de trabajo personal.",
  "The three core masculine wounds": "Las tres heridas centrales de la energía masculina",
  "Use these as mirrors, not labels. The goal is to recognize the survival pattern early enough to choose a cleaner response.": "Puedes verte en estas imágenes y decidir qué te sirve. Reconocer un patrón a tiempo te permite elegir cómo responder.",
  "Wound 01": "Herida 01",
  "Empty Nurturer": "Quien nutre y se queda sin sustento",
  "My worth is measured by my usefulness. Giving replaces nourishment. Rest feels threatening.": "Mido mi valor por lo útil que soy. Me ocupo de dar y dejo de cuidarme. Descansar me inquieta.",
  "Wound 02": "Herida 02",
  "Severed Creator": "Quien ha perdido el vínculo con su creatividad",
  "Creation comes from pressure instead of body-knowing. Duty overrules desire and intuition.": "Creo desde la presión. El deber pesa más que mi deseo o mi intuición.",
  "Wound 03": "Herida 03",
  "Closed Receiver": "Quien se cierra al recibir",
  "Support feels unsafe. Praise cannot land. Receiving feels like losing power or control.": "Recibir apoyo me inquieta. Me cuesta aceptar un elogio. Recibir se siente como perder el control.",
  "The three feminine mirrors": "Los tres espejos femeninos",
  "When masculine closure becomes relational reality, the feminine often compensates by overextending, silencing, or collapsing boundaries.": "Cuando el cierre se instala en una relación, otras personas pueden empezar a dar de más, callarse o ceder sus límites para sostener el vínculo.",
  "Mirror 01": "Espejo 01",
  "Over-Extended Caregiver": "Quien cuida por encima de sus fuerzas",
  "I abandon myself to keep the connection alive. Care becomes self-erasure.": "Me abandono para sostener la conexión. Al cuidar a otras personas dejo de cuidarme.",
  "Mirror 02": "Espejo 02",
  "Suppressed Muse": "La musa silenciada",
  "I feel the truth, but I cannot trust my knowing. Voice and creativity go underground.": "Siento lo que es verdad para mí, pero dudo de mi intuición. Mi voz y mi creatividad quedan ocultas.",
  "Mirror 03": "Espejo 03",
  "Boundaryless Lover": "Quien ama sin límites propios",
  "I stay open to survive, not because I feel safe. Intimacy becomes fusion.": "Permanezco disponible por miedo a lo que pasaría si pusiera un límite. Pierdo mi propio espacio.",
  "The repair sequence": "La secuencia de reparación",
  "This page gives the map, not the full repair protocol. The deeper work belongs in practice, community, and live integration where the body can learn a different response.": "Este mapa sirve como orientación. Puedes profundizar en la práctica, en comunidad y en encuentros acompañados.",
  "Re-nourish:": "Volver a nutrirse:",
  "restore the capacity to be fed without performance.": "recibir cuidados sin sentir que hay que ganárselos.",
  "Re-create:": "Volver a crear:",
  "reconnect intuition, desire, discipline, and expression.": "reconectar intuición, deseo, disciplina y expresión.",
  "Re-ceive:": "Volver a recibir:",
  "normalize support before crisis, not only after collapse.": "abrirse al apoyo antes de llegar a una crisis.",
  "Re-mirror:": "Volver a reflejar:",
  "let the feminine repair safety, voice, and boundaries.": "recuperar seguridad, voz y límites.",
  "Invite someone to explore the map.": "Invita a alguien a explorar el mapa.",
  "Choose someone you trust and ask whether they would like to look at the map together. You can also keep your reflection private.": "Elige a alguien de confianza y pregunta si le gustaría mirar el mapa contigo. También puedes guardarte tu reflexión.",
  "\"Would you like to look at this map with me? It’s fine to pass.\"": "«¿Te gustaría mirar este mapa conmigo? Puedes decir que no».",
  "Take the assessment": "Hacer la evaluación",
  "Forward the map": "Compartir el mapa",
  "Educational framework only. Use it for reflection and conversation; seek qualified support for therapy, medical care, or crisis needs.": "Este marco educativo sirve para reflexionar y conversar. Para terapia, atención médica o apoyo en una crisis, busca ayuda profesional."
};
const spanishResults = {
  empty: ['Quien nutre y se queda sin sustento', 'Quizá te cueste separar tu valor de lo que haces por otras personas. Puedes recibir cuidados sin tener que ganártelos.', 'Si te apetece, pon una mano en el pecho, respira y prueba decir: Tengo valor incluso cuando descanso.'],
  severed: ['Quien ha perdido el vínculo con su creatividad', 'Quizá estés creando desde la presión o el deber. Tomarte un momento para escuchar tu intuición puede abrir otra posibilidad.', 'Si te resulta cómodo, pon una mano sobre tu vientre y pregúntate: ¿Qué noto en el cuerpo que todavía no he puesto en palabras?'],
  closed: ['Quien se cierra al recibir', 'Quizá te resulte más fácil dar que recibir. Puedes explorar qué apoyo te gustaría recibir antes de necesitarlo con urgencia.', 'Si quieres, dile a alguien de confianza: Me vendría bien un poco de apoyo. Puedes decidir qué ayuda aceptar.'],
  mirror: ['Un espejo de la energía femenina', 'Quizá a veces sostengas un vínculo a costa de tu seguridad, tu voz o tus límites. Puedes darte espacio antes de responder.', 'Antes de decir que sí, pregúntate: ¿Elijo esto o siento que tengo que aceptarlo?']
};
const languageButton=document.getElementById('legacy-language');
let es=SSRLocale.initial==='es';
const label=(en,translated)=>es?translated:en;
const form=document.getElementById('assessment');
const result=document.getElementById('result');
const selectedTitle=document.getElementById('result-title');
const englishBySpanish = Object.fromEntries(Object.entries(spanish).map(([en, translated]) => [translated, en]));
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
const translatable=[];
while(walker.nextNode()){
  const node=walker.currentNode;
  if(node.parentElement===languageButton)continue;
  const original=node.nodeValue;
  const spanishSource = SSRLocale.sourceLang === 'es';
  const key = original.trim();
  const english = spanishSource ? englishBySpanish[key] : key;
  if (english && spanish[english]) translatable.push({node,original:original.replace(key,english),translated:original.replace(key,spanish[english])});
}
const links=Array.from(document.querySelectorAll('a[href]')).map(node=>({node,source:node.getAttribute('href')}));
let selected=null;
let tied=[];
function resultsFor(key){
  if (es) {
    const [title,copy,practice]=spanishResults[key];
    return {title,copy,practice};
  }
  return results[key];
}
function language(){
  document.documentElement.lang=es?'es':'en';
  SSRLocale.activate(es ? 'es' : 'en', languageButton);
  for(const item of translatable)item.node.nodeValue=es?item.translated:item.original;
  for(const {node,source} of links){
    if(node === languageButton || source.startsWith('#')) continue;
    if(source.startsWith('mailto:')){
      const target=SSRLocale.publicInvitation('map',es?'es':'en');
      const invitation=[es?'¿Te gustaría explorar este mapa conmigo?':'Would you like to explore this map with me?',target.notice,target.url].filter(Boolean).join(' ');
      const notice=document.getElementById('map-invitation-language');
      if(notice) notice.textContent=target.notice;
      node.href='mailto:?subject='+encodeURIComponent(es?'Mapa de Origen':'Origin Map')+'&body='+encodeURIComponent(invitation);
    } else if(source.startsWith('/')) node.href=SSRLocale.localized(source,es?'es':'en');
  }
  languageButton.textContent=es?'English':'Español';
  languageButton.lang=es?'en':'es';
  if(result&&!result.hidden)showResult(false);
}
languageButton.hidden=false;
languageButton.addEventListener('click',event=>{
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  es=!es;
  language();
});
function clearResult(){
  selected=null;tied=[];
  if(!result)return;
  result.hidden=true;
  result.querySelector('details').open=false;
  selectedTitle.textContent='';
  document.getElementById('result-copy').textContent='';
  document.getElementById('result-practice').textContent='';
  document.getElementById('tie-options').replaceChildren();
}
function showResult(moveFocus=true){
  const copy=document.getElementById('result-copy');
  const practice=document.getElementById('result-practice');
  const choices=document.getElementById('tie-options');
  choices.replaceChildren();
  result.hidden=false;
  result.querySelector('.legacy-share').hidden=!selected;
  if(selected){
    const info=resultsFor(selected);
    selectedTitle.textContent=info.title;copy.textContent=info.copy;practice.textContent=info.practice;
  } else {
    selectedTitle.textContent=label('More than one pattern came up.','Apareció más de un patrón.');
    copy.textContent=label('Choose a reflection you want to explore, or leave your answers here.','Elige la reflexión que te gustaría explorar o deja aquí tus respuestas.');
    practice.textContent='';
    tied.forEach(key=>{
      const btn=document.createElement('button');
      btn.type='button';btn.className='btn btn-secondary';
      btn.textContent=resultsFor(key).title.replace('Likely pattern: ','');
      btn.addEventListener('click',()=>{selected=key;showResult()});
      choices.append(btn);
    });
  }
  if(moveFocus)selectedTitle.focus();
}
if(form){
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    const scores={empty:0,severed:0,closed:0,mirror:0};
    for(const answer of new FormData(form).values())if(Object.hasOwn(scores,answer))scores[answer]++;
    const highest=Math.max(...Object.values(scores));
    tied=Object.keys(scores).filter(key=>scores[key]===highest);
    selected=tied.length===1?tied[0]:null;
    showResult();
  });
  form.addEventListener('change',clearResult);
  document.getElementById('reset-assessment').addEventListener('click',()=>{
    form.reset();clearResult();form.querySelector('input').focus();
  });
  document.getElementById('save-result').addEventListener('click',()=>{
    if(!selected)return;
    const info=resultsFor(selected);
    const file=new Blob([info.title+'\n\n'+info.copy+'\n\n'+info.practice],{type:'text/plain;charset=utf-8'});
    const url=URL.createObjectURL(file);
    const link=document.createElement('a');link.download='my-reflection.txt';link.href=url;
    document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  });
  function resetPrivate(){form.reset();clearResult()}
  window.addEventListener('pagehide',resetPrivate);
  window.addEventListener('pageshow',resetPrivate);
  form.hidden=false;
}
language();