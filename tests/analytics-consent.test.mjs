import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";
import test from "node:test";

const script = readFileSync(new URL("../ui/wwpo-analytics.js", import.meta.url), "utf8");
function simulate({saved=null, gpc=false, dnt=null, lang="en"}={}) {
  const click = {};
  const accept={addEventListener: (_,fn)=>{click.accept=fn;}};
  const decline={addEventListener: (_,fn)=>{click.decline=fn;}};
  const status={dataset:{on:"on",off:"off"}};
  const panel={querySelector:(s)=>({"[data-analytics-accept]":accept,"[data-analytics-decline]":decline,"[data-analytics-status]":status}[s])};
  const loads=[], removed=[];
  const document={documentElement:{lang},querySelector:s=>s==="[data-analytics]"?panel:null,createElement:()=>({}),head:{append:s=>loads.push(s.src)},addEventListener:()=>{},getElementById:()=>null};
  Object.defineProperty(document,"cookie",{get:()=>"_ga=old; _ga_OTHER=old; necessary=1",set: v=>removed.push(v)});
  const location=new URL("https://sacredsovereignrising.com/");
  location.reload=()=>{};
  const window={};
  const localStorage={getItem:()=>saved,setItem:(_,v)=>{saved=v;}};
  vm.runInNewContext(script,{document,location,window,localStorage,navigator:{globalPrivacyControl:gpc,doNotTrack:dnt},URL,URLSearchParams,history:{state:null,replaceState:()=>{}}});
  return {loads,removed,click,accept,decline,status,window,saved:()=>saved};
}
test("no tag without affirmative consent",()=>{const x=simulate();assert.equal(x.loads.length,0);x.click.accept();assert.equal(x.loads.length,1);assert.equal(x.saved(),"on");});
test("GPC overrides previously accepted analytics",()=>{const x=simulate({saved:"on",gpc:true});assert.equal(x.loads.length,0);assert.equal(x.saved(),"off");assert.ok(x.accept.disabled);assert.equal(x.window["ga-disable-G-V94KRR3SY9"],true);assert.ok(x.removed.some(s=>s.startsWith("_ga_OTHER=")));assert.ok(x.removed.every(s=>!s.startsWith("necessary=")));x.click.accept();assert.equal(x.loads.length,0);});
test("DNT and Spanish visitor status",()=>{const x=simulate({saved:"on",dnt:"1",lang:"es"});assert.equal(x.loads.length,0);assert.match(x.status.textContent,/privacidad/);});
test("prior opt-in remains honored without a privacy signal",()=>assert.equal(simulate({saved:"on"}).loads.length,1));
test("withdrawal stops tag and clears analytics cookies only",()=>{const x=simulate({saved:"on"});x.click.decline();assert.equal(x.saved(),"off");assert.ok(x.window["ga-disable-G-V94KRR3SY9"]);assert.ok(x.removed.every(s=>!s.startsWith("necessary=")));});
