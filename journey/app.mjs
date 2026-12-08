import {moons, phases, receiver, pillars, challenges} from "./content.mjs";
import {cycleAt, formatInstant, calendarFile} from "./phases.mjs";
import {readEnvelope, writeEnvelope, deleteEnvelope, seal, unseal} from "./vault.mjs";

const $ = id => document.getElementById(id);
let es = SSRLocale.initial === 'es' ? 1 : 0;
let moon = 4, phase = 0, challenge = 0, day = 0, cycle = null;
let practiceState = "active", followSky = true;
let zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
let entries = [], stored = null, unlocked = false, busy = false, storageOK = true;
try { stored = readEnvelope(localStorage); } catch { storageOK = false; }
const t = (en, spanish) => es ? spanish : en;
const lng = () => es ? "es" : "en";
const status = (id,en,spanish) => $(id).textContent = t(en,spanish);
const labels = {
 "follow-check":["Open my private check-in","Abrir mi registro privado"],"finish-home":["Leave the journey","Salir del recorrido"],
 "return-phase":["Return to today’s phase","Volver a la fase de hoy"],
 "private-space-copy":["The device vault above stays in this browser. Private Space is a separate option for keeping an encrypted copy across devices when the service is available.","La bóveda del dispositivo se queda en este navegador. El Espacio Privado es una opción aparte para conservar una copia cifrada entre dispositivos cuando el servicio esté disponible."],
 "private-space":["Explore Private Space","Explorar el Espacio Privado"],
 "view-cycle":["See this moon cycle","Ver este ciclo lunar"],"deeper-title":["The five invitations","Las cinco invitaciones"],
 "deeper-copy":["If trust has been hurt, choose a pace and distance that feel safe to you. You decide whom to involve. These five invitations can be revisited in any order.","Si tu confianza se ha visto dañada, elige un ritmo y una distancia que te den seguridad. Tú decides a quién involucrar. Puedes volver a estas cinco invitaciones en el orden que quieras."],
 "activations":["Movement rhythm: Global Sovereign Reset at new moon, a challenge at first quarter, Great Healing Gathering at full moon, Shedding the Armor at last quarter, and Sacred Pause as the moon wanes. These are invitations for practice. Confirm a hosted event before making plans.","Ritmo del movimiento: reinicio soberano global en luna nueva, un reto en cuarto creciente, encuentro de la Gran Sanación en luna llena, Soltar la Coraza en cuarto menguante y pausa sagrada mientras la luna mengua. Son invitaciones para la práctica. Confirma si existe un encuentro organizado antes de hacer planes."],
 "skip":["Skip to practice","Saltar a la práctica"],"collection":["The Great Healing","La Gran Sanación"],"title":["Six Moons of Sovereignty","Seis lunas de soberanía"],
 "intro":["Think of the last time someone offered to help. What would you have liked to say?","Piensa en la última vez que alguien te ofreció ayuda. ¿Qué te habría gustado responder?"],
 "begin":["Try the practice","Probar la práctica"],"start-link":["Sovereign Mirror","Espejo Soberano"],"home":["Return to Sacred Sovereign Rising","Volver a Sacred Sovereign Rising"],
 "moon-prompt":["What would you like to practice?","¿Qué te gustaría practicar?"],"rhythm-title":["This lunar cycle","Este ciclo lunar"],"hemisphere-label":["Moon illustration","Ilustración lunar"],
 "symbol":["The four principal phases are astronomical events. The four intermediate marks divide the cycle into eight practice windows. Choose any window, regardless of today’s sky.","Las cuatro fases principales son fenómenos astronómicos. Los cuatro puntos intermedios dividen el ciclo en ocho momentos de práctica. Elige cualquiera, sea cual sea la fase de hoy."],
 "zone-label":["Display times in","Mostrar horarios en"],"cal-title":["See all eight phases","Ver las ocho fases"],"ics":["Download this moon calendar","Descargar el calendario lunar"],"phase-label":["Explore a practice by phase","Explora una práctica según la fase"],
 "challenge-title":["Seven days of practice","Siete días de práctica"],"challenge-label":["Choose a challenge","Elige un reto"],"day-label":["Choose any day","Elige cualquier día"],
 "pillar-title":["Six ways to practice consent","Seis maneras de practicar el consentimiento"],"pillar-intro":["Pick a part of life you care about. Listening inward and asking others both matter.","Elige un aspecto de tu vida que te importe. Escucharte y preguntar a los demás son dos partes de la práctica."],
 "check-title":["Your private check-in","Tu registro privado"],"check-copy":["At the beginning or end of a moon, notice where you have capacity. These optional pilot prompts are separate from the original wellness questionnaire.","Al principio o al final de una luna, observa dónde tienes energía. Estas preguntas opcionales son una propuesta piloto independiente del cuestionario de bienestar original."],
 "open-check":["Open the Six Pillars check-in","Abrir el registro de los seis pilares"],"moment-label":["When are you checking in?","¿En qué momento haces tu registro?"],"record":["Add to this visit","Añadir a esta visita"],
 "history-title":["Your entries","Tus registros"],"device-title":["Keep, export or erase entries","Guardar, exportar o borrar registros"],
 "pass-copy":["Entries disappear when you leave unless you choose to save. Use a private device and a passphrase of at least 12 characters to encrypt your entries here. There is no recovery if you lose it. The file export is readable by whoever opens it.","Los registros desaparecen al salir, salvo que elijas guardarlos. Usa un dispositivo privado y una frase de al menos 12 caracteres para cifrarlos aquí. Si pierdes la frase, no se puede recuperar. Quien abra el archivo exportado podrá leer su contenido."],
 "pass-label":["Private passphrase","Frase de acceso privada"],"save":["Encrypt and save","Cifrar y guardar"],"unlock":["Open saved entries","Abrir registros guardados"],"export":["Export readable file","Exportar archivo legible"],
 "erase":["Erase all entries","Borrar todos los registros"],"erase-label":["Erase my entries from this visit and this browser.","Borrar mis registros de esta visita y de este navegador."],"erase-confirm":["Confirm erasure","Confirmar el borrado"],
 "invite-title":["One Moon. One Humanity.","Una luna. Una humanidad."],"invite-copy":["If someone comes to mind, you can send them a simple invitation. Your answers and chosen practices stay private.","Si piensas en alguien, puedes enviarle una invitación sencilla. Tus respuestas y las prácticas que elegiste quedan en privado."],"preview":["Preview invitation","Ver la invitación"],
 "share":["Copy this invitation","Copiar la invitación"],"share-text":["Would you like to try a free practice from Sacred Sovereign Rising? Come as you are.","¿Te gustaría probar una práctica gratuita de Sacred Sovereign Rising? Ven tal como eres."]
};
function options(el, items, value) {
  el.replaceChildren(...items.map(([label,v]) => new Option(label, String(v))));
  el.value = String(value);
}
const indexed = strings => strings.map((s,i) => [s,i]);
function buttonAvailability() {
  $("save").disabled = busy || !entries.length || !storageOK || !crypto.subtle || (Boolean(stored) && !unlocked);
  $("unlock").disabled = busy || !stored || unlocked || !crypto.subtle;
  $("export").disabled = busy || !entries.length;
  $("erase").disabled = busy || (!entries.length && !stored);
  $("record").disabled = busy || entries.length >= 24;
}
function renderHistory() {
  $("history").replaceChildren();
  for (const item of entries) {
    const row = document.createElement("li");
    row.textContent = formatInstant(new Date(item.at),lng(),zone) + " · " + moons[item.moon].name[es] + " · " + moments()[item.moment];
    const values = document.createElement("span");
    values.textContent = item.pillars.flatMap((value,i)=>value ? [pillars[i][0][es] + " — " + answers()[value]] : []).join(" / ");
    row.append(values); $("history").append(row);
  }
  if (!entries.length) { const li=document.createElement("li"); li.textContent=stored&&!unlocked?t("Saved entries are locked.","Los registros guardados están bloqueados."):t("No entries this visit.","Aún no hay registros en esta visita."); $("history").append(li); }
  buttonAvailability();
}
const moments=()=>[t("Beginning of a moon","Al comenzar una luna"),t("End of a moon","Al terminar una luna")];
const answers=()=>[t("Skip","Omitir"),t("I need space","Necesito espacio"),t("I have some room","Tengo algo de espacio"),t("I feel supported","Siento apoyo")];
function moonDisc() {
  const canvas=$("disc"), ctx=canvas.getContext("2d");
  if (!ctx) return;
  const angle = (cycle?.index ?? phase) * Math.PI / 4;
  const sign=$("hemisphere").value==="south"?-1:1;
  const image=ctx.createImageData(96,96);
  for(let y=0;y<96;y++)for(let x=0;x<96;x++){
    const nx=(x-47.5)/44, ny=(y-47.5)/44, r=nx*nx+ny*ny;
    if(r>1) continue;
    const z=Math.sqrt(1-r), lit=(nx*Math.sin(angle)*sign-z*Math.cos(angle))>0;
    const rim=r>.95, rgb=rim?[150,143,104]:lit?[238,203,137]:[48,75,70];
    const pos=(y*96+x)*4;
    image.data.set([...rgb,255],pos);
  }
  ctx.putImageData(image,0,0);
}
function drawWheel() {
  const ctx=$("wheel").getContext("2d");
  if(!ctx)return;
  const size=320,center=size/2,radius=121;
  const southern=$("hemisphere").value==="south";
  ctx.clearRect(0,0,size,size);
  function ring(x,y,r,color,width=1){
    ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
  }
  ring(center,center,radius,"#829d91");ring(center,center,radius-9,"#b9c8bd");
  ring(center,center,49,"#c7a864");ring(center,center,54,"#d9c68e");
  for(let i=0;i<8;i++){
    const theta=i*Math.PI/4, x=center+radius*Math.sin(theta), y=center-radius*Math.cos(theta);
    ctx.beginPath();ctx.arc(x,y,15,0,2*Math.PI);ctx.fillStyle="#faf6ef";ctx.fill();
    const bodyRadius=12;
    ctx.beginPath();ctx.arc(x,y,bodyRadius,0,2*Math.PI);ctx.fillStyle="#133d37";ctx.fill();
    // On each row the terminator is a projected meridian of the illuminated sphere.
    const waxing=i<=4, litOnRight=southern?!waxing:waxing;
    ctx.fillStyle="#e8c55f";
    for(let row=-bodyRadius;row<bodyRadius;row++){
      const half=Math.sqrt(bodyRadius*bodyRadius-(row+.5)**2);
      const width=half*(1-Math.cos(theta)),left=litOnRight?x+half-width:x-half;
      ctx.fillRect(left,y+row,width,1);
    }
    if(cycle?.index===i)ring(x,y,18,"#0f5b54",2);
  }
  $("sky-caption").textContent=cycle?t("Current lunar window","Momento lunar actual")+" · "+phases[cycle.index][0][es]:t("Eight phases in one lunar cycle","Ocho fases en un ciclo lunar");
}
function drawTime() {
  drawWheel();
  $("phase-list").replaceChildren();
  $("ics").disabled=!cycle;
  if (!cycle) {
    $("now").textContent=t("The sky calendar is unavailable. You can still choose any practice.","El calendario lunar no está disponible. Aún puedes elegir cualquier práctica.");
    $("time").textContent=""; $("cycle-dates").textContent=""; $("disc").hidden=true; return;
  }
  $("disc").hidden=false;
  $("now").textContent=t("Current practice window","Momento de práctica actual") + " · " + phases[cycle.index][0][es];
  const next=cycle.times[cycle.index+1];
  $("time").textContent=t("Next phase","Próxima fase")+" · "+phases[(cycle.index+1)%8][0][es]+" · "+formatInstant(next,lng(),zone)+" ("+zone+")";
  $("cycle-dates").textContent=t("New moon to new moon","De luna nueva a luna nueva")+" · "+formatInstant(cycle.start,lng(),zone)+" – "+formatInstant(cycle.end,lng(),zone);
  cycle.times.slice(0,8).forEach((instant,i)=>{
    const row=document.createElement("li"), time=document.createElement("time");
    row.textContent=phases[i][0][es]+" · "+phases[i][1][es]; time.dateTime=instant.toISOString();
    if (i === cycle.index) {
      row.setAttribute("aria-current","time");
      row.append(t(" (current phase)"," (fase actual)"));
    }
    time.textContent=formatInstant(instant,lng(),zone)+" ("+zone+")"+(zone==="UTC"?"":" · "+formatInstant(instant,lng(),"UTC")+" UTC");
    row.append(time); $("phase-list").append(row);
  }); moonDisc();
}
function drawPractice() {
  const paused = practiceState === "paused";
  const finished = practiceState === "finished";
  $("moon-label").textContent=t("Moon","Luna")+" "+(moon+1)+" · "+moons[moon].name[es];
  $("practice-title").textContent=moons[moon].title[es];
  $("start-why").textContent=moon===4?t("Receiving is a small place to begin. You can start with any moon.","Recibir ayuda es una forma sencilla de empezar. Puedes elegir cualquier luna."):t("You can explore the six moons in any order.","Puedes explorar las seis lunas en el orden que quieras.");
  $("practice-text").textContent=moons[moon].practice[es]; $("practice-text").hidden=paused || finished;
  $("finish").textContent=finished?t("Try it again","Volver a intentarlo"):t("Finish this practice","Terminar esta práctica");
  $("finish").hidden=paused;
  $("pause").hidden=finished;
  $("after-practice").hidden=!finished;
  $("pause").textContent=paused?t("Resume practice","Retomar la práctica"):t("Pause practice","Pausar la práctica");
  if (finished) $("pause-note").textContent=t("You can finish here. If you’d like to notice how you feel now, open a private check-in.","Puedes terminar aquí. Si quieres observar cómo te sientes ahora, abre tu registro privado.");
  else if (paused) $("pause-note").textContent=t("Paused. You can come back to this or choose another moon.","En pausa. Puedes retomar esta práctica o elegir otra luna.");
  else $("pause-note").textContent=moon===3?t("In the Origin Map, this mirror is called the Suppressed Muse.","En el Mapa de Origen, este espejo se llama la Musa Silenciada."):"";
  $("return-phase").hidden=!cycle || phase===cycle.index;
  $("phase-prompt").textContent=(moon===4?receiver[phase]:phases[phase][2])[es]; $("phase-prompt").hidden=paused;
  $("day-text").textContent=challenges[challenge][day][es];
  $("next").textContent=day===6?t("Return to day one","Volver al primer día"):t("Explore the next day","Explorar el siguiente día");
}
function localize() {
  document.documentElement.lang=lng();
  Object.entries(labels).forEach(([id,pair])=>$(id).textContent=pair[es]);
  const invite=SSRLocale.publicInvitation("home",lng());
  $("share-text").textContent=[labels["share-text"][es],invite.notice,invite.url].filter(Boolean).join(" ");
  const steps=[
    ["Remember what you need.","Recuerda lo que necesitas."],["Recognize the pattern when it shows up.","Reconoce el patrón cuando aparezca."],
    ["Reclaim one choice that belongs to you.","Recupera una decisión que te corresponde."],["Reunite parts of yourself that you want to bring together.","Reúne las partes de ti que quieras integrar."],
    ["Regenerate by resting and revisiting what serves you.","Date tiempo para descansar y volver a lo que te hace bien."]
  ];
  $("journey-stages").replaceChildren(...steps.map(pair=>{const li=document.createElement("li");li.textContent=pair[es];return li;}));
  $("lang").textContent=es?"English":"Español"; $("lang").lang=es?"en":"es";
  SSRLocale.activate(lng(), $("lang"));
  $("start-link").href=SSRLocale.localized("/start/",lng());
  $("home").href=$("finish-home").href=document.querySelector(".jr-brand").href=SSRLocale.localized("/",lng());
  $("private-space").href=SSRLocale.localized("/privacy/",lng());
  options($("moon"),indexed(moons.map(m=>m.title[es])),moon);
  options($("phase"),indexed(phases.map(p=>p[0][es]+" · "+p[1][es])),phase);
  options($("challenge"),indexed([t("Receiving","Recibir"),t("Consent","Consentimiento")]),challenge);
  options($("day"),indexed(Array.from({length:7},(_,i)=>t("Day ","Día ")+(i+1))),day);
  const orientation=$("hemisphere").value||"north";
  options($("hemisphere"),[[t("Northern view","Vista del hemisferio norte"),"north"],[t("Southern view","Vista del hemisferio sur"),"south"]],orientation);
  options($("zone"),[...new Set([zone,Intl.DateTimeFormat().resolvedOptions().timeZone,"UTC",...(Intl.supportedValuesOf?.("timeZone")??["America/Costa_Rica","America/New_York","Europe/Madrid","Australia/Sydney"])].filter(Boolean))].map(z=>[z,z]),zone);
  const values=Array.from($("fields").querySelectorAll("select"),s=>s.value);
  options($("moment"),indexed(moments()),$("moment").value||0);
  const openPillars=Array.from($("pillar-details").children,el=>el.open);
  $("fields").replaceChildren(); $("pillar-details").replaceChildren();
  pillars.forEach((p,i)=>{
    const details=document.createElement("details"),summary=document.createElement("summary"),copy=document.createElement("p");
    summary.textContent=p[0][es]; copy.textContent=p[1][es]; details.append(summary,copy);details.open=Boolean(openPillars[i]);$("pillar-details").append(details);
    const label=document.createElement("label"),select=document.createElement("select");
    select.id="pillar-"+i;label.htmlFor=select.id;label.textContent=p[0][es];options(select,indexed(answers()),values[i]||0);$("fields").append(label,select);
  });
  if (!storageOK || !crypto.subtle) status("storage-note","Device saving is unavailable. This visit and the file export still work.","No se puede guardar en este dispositivo. Puedes continuar la visita y exportar un archivo.");
  drawPractice(); drawTime(); renderHistory();
}
function download(file, mime, data) {
  const url=URL.createObjectURL(new Blob([data],{type:mime})),a=document.createElement("a");
  a.href=url;a.download=file; document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
$("lang").onclick=event=>{
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  event.preventDefault(); es=1-es;["storage-note","draft-note","share-status"].forEach(id=>$(id).textContent="");localize();};
$("moon").onchange=e=>{
  moon=Number(e.target.value); practiceState="active"; drawPractice();
};
$("phase").onchange=e=>{phase=Number(e.target.value);followSky=false;drawPractice();};
$("return-phase").onclick=()=>{
  if(!cycle)return;
  followSky=true;phase=cycle.index;$("phase").value=String(phase);drawPractice();$("phase").focus();
};
$("challenge").onchange=e=>{challenge=Number(e.target.value);day=0;$("day").value="0";drawPractice();};
$("day").onchange=e=>{day=Number(e.target.value);drawPractice();};
$("next").onclick=()=>{day=(day+1)%7;$("day").value=String(day);drawPractice();$("day").focus();};
$("pause").onclick=()=>{practiceState=practiceState==="paused"?"active":"paused";drawPractice();};
$("finish").onclick=()=>{practiceState=practiceState==="finished"?"active":"finished";drawPractice();};
$("follow-check").onclick=()=>{
  $("check").open=true;
  $("moment").focus({preventScroll:true});
  $("check-in").scrollIntoView({block:"start"});
};
$("zone").onchange=e=>{zone=e.target.value;drawTime();renderHistory();};
$("hemisphere").onchange=()=>{moonDisc();drawWheel();};
$("ics").onclick=()=>{if(cycle) download("ssr-moon.ics","text/calendar;charset=utf-8",calendarFile(cycle.times,phases.map(p=>p[0][es]),new Date(),SSRLocale.publicInvitation("journey",lng())));};
$("share").onclick=async()=>{try{await navigator.clipboard.writeText($("share-text").textContent);status("share-status","Copied. You choose where to send it.","Copiada. Tú eliges dónde enviarla.");}catch{status("share-status","Select and copy the invitation above.","Selecciona y copia la invitación de arriba.");}};
$("record").onclick=()=>{
  const values=Array.from($("fields").querySelectorAll("select"),s=>Number(s.value));
  if(!values.some(Boolean)){status("draft-note","All six were skipped. Nothing was recorded.","Omitiste los seis pilares. No se registró nada.");return;}
  if(entries.length>=24)return;
  entries.push({at:Date.now(),moon,moment:Number($("moment").value),pillars:values});
  $("fields").querySelectorAll("select").forEach(s=>s.value="0");
  status("draft-note","Added to this visit only. Device saving is optional.","Añadido solo a esta visita. Guardarlo en el dispositivo es opcional.");renderHistory();
};
async function useVault(action) {
  if(busy) return;
  const pass=$("pass").value;
  if(pass.length<12){status("storage-note","Use a passphrase with at least 12 characters.","Usa una frase de acceso de al menos 12 caracteres.");$("pass").focus();return;}
  busy=true;buttonAvailability();
  try {
    if(action==="unlock"){
      const current=readEnvelope(localStorage);
      const saved=await unseal(current,pass);
      if(saved.length+entries.length>24)throw new Error("capacity");
      entries=[...saved,...entries];stored=current;unlocked=true;status("storage-note","Saved entries are open for this visit.","Los registros guardados están abiertos durante esta visita.");
    } else {
      if(stored&&!unlocked)throw new Error("locked");
      if(stored)await unseal(stored,pass);
      const next=await seal(entries,pass);writeEnvelope(localStorage,stored,next);stored=next;unlocked=true;
      status("storage-note","Encrypted entries saved in this browser.","Registros cifrados guardados en este navegador.");
    }
  } catch(err){
    if(err.message==="capacity")status("storage-note","Export this visit first. Saved and new entries together exceed the 24-entry limit.","Exporta primero esta visita. Los registros nuevos y guardados superan el límite de 24.");
    else if(err.message==="stale")status("storage-note","Another tab changed your saved entries. Export this visit before reloading.","Otra pestaña cambió tus registros. Exporta esta visita antes de recargar.");
    else status("storage-note","Could not open or save. Check the passphrase and browser storage settings.","No se pudo abrir o guardar. Revisa la frase de acceso y los ajustes del navegador.");
  } finally {busy=false;$("pass").value="";renderHistory();}
}
$("save").onclick=()=>useVault("save");$("unlock").onclick=()=>useVault("unlock");
$("export").onclick=()=>download("ssr-check-in.json","application/json",JSON.stringify({format:"ssr-private-check-in-1",entries:entries.map(e=>({time:new Date(e.at).toISOString(),moon:moons[e.moon].name[es],moment:moments()[e.moment],pillars:Object.fromEntries(e.pillars.flatMap((n,i)=>n?[[pillars[i][0][es],answers()[n]]]:[]))}))},null,2));
$("erase").onclick=()=>{$("erase-agree").checked=false;$("erase-box").hidden=false;$("erase-confirm").hidden=false;$("erase-agree").focus();};
$("erase-confirm").onclick=()=>{
 if(!$("erase-agree").checked){status("storage-note","Confirm what you want to erase first.","Primero confirma lo que quieres borrar.");return;}
 try{if(storageOK)deleteEnvelope(localStorage);}catch{status("storage-note","Browser storage could not be erased. Check your browser’s site data settings.","No se pudo borrar el almacenamiento. Revisa los datos del sitio en tu navegador.");return;}
 entries=[];stored=null;unlocked=false;$("pass").value="";$("erase-box").hidden=true;$("erase-confirm").hidden=true;
 $("fields").querySelectorAll("select").forEach(s=>s.value="0");$("draft-note").textContent="";status("storage-note","All entries erased here. Files you exported remain under your control.","Todos los registros de aquí fueron borrados. Los archivos que exportaste siguen bajo tu control.");renderHistory();
};
window.addEventListener("pageshow",event=>{
  if(event.persisted)location.reload();
});
window.addEventListener("pagehide",()=>{
  entries=[];unlocked=false;$("pass").value="";
  $("fields").querySelectorAll("select").forEach(select=>select.value="0");
  renderHistory();
});
localize();$("interactive").hidden=false;
try {
  const res=await fetch(new URL("./ephemeris.json", import.meta.url),{credentials:"same-origin",redirect:"error",referrerPolicy:"no-referrer"});
  if(res.ok){
    const data=await res.json();
    let timer;
    const setCurrent=()=>{
      clearTimeout(timer);
      cycle=cycleAt(data);
      if(cycle){
        if(followSky){phase=cycle.index;$("phase").value=String(phase);}
        const nextMark=cycle.times[cycle.index+1].getTime();
        timer=setTimeout(setCurrent,Math.max(1000,nextMark-Date.now()+100));
      }
      drawTime();drawPractice();
    };
    setCurrent();
    document.addEventListener("visibilitychange",()=>{if(!document.hidden)setCurrent();});
    window.addEventListener("pagehide",()=>clearTimeout(timer));
  }
} catch { drawTime(); }

