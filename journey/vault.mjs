const keyName = "ssr.journey.encrypted.v1";
const encoder = new TextEncoder();
const bytesToText = bytes => btoa(String.fromCharCode(...bytes));
const textToBytes = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));
export function readEnvelope(storage) { return storage.getItem(keyName); }
export function deleteEnvelope(storage) { storage.removeItem(keyName); }
export function writeEnvelope(storage, before, data) {
  if (readEnvelope(storage) !== before) throw new Error("stale");
  storage.setItem(keyName, data);
}
async function derive(passphrase, salt) {
  const raw = await crypto.subtle.importKey("raw", encoder.encode(passphrase), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:600000,hash:"SHA-256"},raw,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
}
export async function seal(entries, passphrase) {
  if (passphrase.length < 12 || !Array.isArray(entries) || entries.length > 24) throw new Error("invalid");
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await derive(passphrase,salt);
  const ciphertext = await crypto.subtle.encrypt({name:"AES-GCM",iv},key,encoder.encode(JSON.stringify(entries)));
  return JSON.stringify({v:1,salt:bytesToText(salt),iv:bytesToText(iv),ciphertext:bytesToText(new Uint8Array(ciphertext))});
}
export async function unseal(envelope, passphrase) {
  if (envelope.length > 32000) throw new Error("invalid");
  const data = JSON.parse(envelope);
  if (data.v !== 1) throw new Error("version");
  const salt = textToBytes(data.salt), iv = textToBytes(data.iv);
  const key = await derive(passphrase,salt);
  const decoded = await crypto.subtle.decrypt({name:"AES-GCM",iv},key,textToBytes(data.ciphertext));
  const result = JSON.parse(new TextDecoder().decode(decoded));
  if (!Array.isArray(result) || result.length > 24 || result.some(e =>
    !e || !Number.isFinite(e.at) || ![0,1].includes(e.moment) ||
    !Number.isInteger(e.moon) || e.moon < 0 || e.moon > 5 ||
    !Array.isArray(e.pillars) || e.pillars.length !== 6 ||
    e.pillars.some(p=>!Number.isInteger(p) || p<0 || p>3))) throw new Error("invalid");
  return result;
}
