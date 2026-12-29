import { firebaseConfig } from "./firebase-config.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getDatabase, ref, get } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";

const $ = id => document.getElementById(id);
const configured = !firebaseConfig.apiKey.startsWith("PASTE_") && !firebaseConfig.appId.startsWith("PASTE_") && !firebaseConfig.databaseURL.startsWith("PASTE_");
let auth, db;
if (configured) {
  const app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getDatabase(app);
}

function showError(message){ $("authError").textContent = message; }
function showPage(name){
  const pages = ["dashboard","team","gifts","profile","admin"];
  pages.forEach(p => { const el=$(p==="dashboard"?"appView":p+"View"); if(el) el.hidden = name!==p; });
  $("pageTitle").textContent = ({dashboard:"Dashboard",team:"My Network",gifts:"Gift Activity",profile:"My Profile",admin:"Admin Panel"})[name] || "Dashboard";
  document.querySelectorAll("[data-page]").forEach(a=>a.classList.toggle("active",a.dataset.page===name));
}
document.querySelectorAll("[data-page]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();showPage(a.dataset.page);$("sidebar").classList.remove("open");}));
$("menuBtn").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
$("avatarBtn").addEventListener("click",()=>showPage("profile"));

async function profileFor(user){
  let profile = null;
  try { const snap = await get(ref(db,`users/${user.uid}`)); if(snap.exists()) profile=snap.val(); } catch(e) {}
  const name = profile?.name || user.displayName || user.email?.split("@")[0] || "Member";
  $("userName").textContent=name; $("profileName").textContent=name;
  $("profileEmail").textContent=user.email || "—";
  $("memberId").textContent=profile?.userId || "Pending profile setup";
  $("profileId").textContent=profile?.userId || "Pending";
  $("sponsorId").textContent=profile?.sponsorId || "Not assigned";
  $("accountStatus").textContent=profile?.verified ? "Verified" : "Registered";
  $("verifiedChip").textContent=profile?.verified ? "✓ Verified" : "● Unverified";
  $("verifiedChip").style.color=profile?.verified ? "#6de0b3" : "#ffc96b";
  $("verifiedChip").style.borderColor=profile?.verified ? "#235d4b" : "#815f32";
  $("verifiedChip").style.background=profile?.verified ? "#163b35" : "#342918";
  $("adminNav").hidden=true; // Admin privileges must be granted by a trusted backend, never by client data.
}
function enterApp(user){ document.body.classList.add("authenticated"); $("loginView").style.setProperty("display","none","important"); $("loginView").hidden=true; $("appView").hidden=false; $("appView").style.removeProperty("display"); showPage("dashboard"); profileFor(user); }

if (!configured) {
  showError("Firebase config अभी जोड़ा नहीं गया है। firebase-config.js में Console का Web App config डालें।");
  ["emailLogin","emailSignup","googleLogin"].forEach(id=>$(id).addEventListener("click",()=>showError("पहले firebase-config.js में Firebase Web App config जोड़ें।")));
} else {
  onAuthStateChanged(auth,user=>{ if(user) enterApp(user); else { document.body.classList.remove("authenticated"); $("loginView").hidden=false; $("loginView").style.removeProperty("display"); $("appView").hidden=true; $("appView").style.setProperty("display","none","important"); }});
  $("emailLogin").addEventListener("click",async()=>{try{showError("");await signInWithEmailAndPassword(auth,$("email").value.trim(),$("password").value);}catch(e){showError(e.message);}});
  $("emailSignup").addEventListener("click",async()=>{try{showError("");await createUserWithEmailAndPassword(auth,$("email").value.trim(),$("password").value);}catch(e){showError(e.message);}});
  $("googleLogin").addEventListener("click",async()=>{try{showError("");await signInWithPopup(auth,new GoogleAuthProvider());}catch(e){showError(e.message);}});
  $("logoutBtn").addEventListener("click",()=>signOut(auth));
}
$("copyReferral").addEventListener("click",async()=>{const value=`User ID: ${$("memberId").textContent}\nSponsor ID: ${$("sponsorId").textContent}`;try{await navigator.clipboard.writeText(value);$("copyReferral").textContent="Copied";}catch(e){$("copyReferral").textContent="Copy not available";}});
