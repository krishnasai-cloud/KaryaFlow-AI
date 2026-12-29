import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Mic,
  Paperclip, Eye, EyeOff, Target, CircleDot, ListTodo,
  ArrowUp,
  LayoutGrid,
  CalendarDays,
  Brain,
  Activity,
  PanelLeft,
  Play,
  Trash2,
  Pencil,
  Plus,
  Check,
  Volume2,
  LogOut,
  Square,
  Sparkles,
  Download,
  Timer,
  Columns3,
} from "lucide-react";
import { CartesianGrid,YAxis, BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import "./style.css";
import { ExecutionDesk, GuestExecution } from "./executionDesk";
const languages = {
  en: "English",
  te: "తెలుగు",
  hi: "हिन्दी",
  ta: "தமிழ்",
  kn: "ಕನ್ನಡ",
  ml: "മലയാളം",
  bn: "বাংলা",
  mr: "मराठी",
  gu: "ગુજરાતી",
  pa: "ਪੰਜਾਬੀ",
  od: "ଓଡ଼ିଆ",
};
const prompts = [
  "What do you want to get done?",
  "మీరు ఏం చేయాలనుకుంటున్నారు?",
  "आप क्या करना चाहते हैं?",
  "என்ன செய்ய வேண்டும்?",
  "ಏನು ಮಾಡಬೇಕು?",
  "എന്താണ് ചെയ്യേണ്ടത്?",
  "কী করতে চান?",
  "काय करायचे आहे?",
  "શું કરવું છે?",
  "ਕੀ ਕਰਨਾ ਹੈ?",
  "କଣ କରିବେ?",
];

const guides = ["Plan my day|Complete an assignment|Prepare for an interview|Manage deadlines|Draft an email|Organize my week|Overcome procrastination|Skip|Get started|Students, professionals, freelancers and job seekers can turn everyday responsibilities into small steps.|Text, voice and documents in English and 10 Indian languages","నా రోజుకు ప్రణాళిక వేయి|అసైన్‌మెంట్ పూర్తి చేయడంలో సహాయపడు|ఇంటర్వ్యూకు సిద్ధం చేయి|గడువులు నిర్వహించు|ఈమెయిల్ ముసాయిదా రాయి|నా వారాన్ని ప్లాన్ చేయి|వాయిదా వేయడం మానేందుకు సహాయపడు|దాటవేయి|ప్రారంభించు|విద్యార్థులు, ఉద్యోగులు, ఫ్రీలాన్సర్లు, ఉద్యోగార్థులు రోజువారీ బాధ్యతలను చిన్న పనులుగా విభజించవచ్చు.|ఇంగ్లీష్, 10 భారతీయ భాషల్లో వచనం, వాయిస్, పత్రాలతో సహాయం","मेरे दिन की योजना बनाओ|असाइनमेंट पूरा करने में मदद करो|इंटरव्यू की तैयारी कराओ|समय सीमाएँ संभालो|ईमेल का मसौदा लिखो|मेरे सप्ताह की योजना बनाओ|टालमटोल से बचने में मदद करो|छोड़ें|शुरू करें|विद्यार्थी, पेशेवर, फ्रीलांसर और नौकरी खोजने वाले रोज़ की ज़िम्मेदारियाँ छोटे कामों में बाँट सकते हैं।|अंग्रेज़ी और 10 भारतीय भाषाओं में लिखकर, बोलकर या दस्तावेज़ों से मदद लें।","என் நாளைத் திட்டமிடு|ஒப்படைப்பை முடிக்க உதவு|நேர்காணலுக்குத் தயாராக உதவு|காலக்கெடுகளை நிர்வகி|மின்னஞ்சல் வரைவு எழுது|என் வாரத்தைத் திட்டமிடு|தள்ளிப்போடுவதைத் தவிர்க்க உதவு|தவிர்|தொடங்கு|மாணவர்கள், பணியாளர்கள், தனிப்பணியாளர்கள், வேலை தேடுவோர் அன்றாடப் பொறுப்புகளைச் சிறு பணிகளாகப் பிரிக்கலாம்.|ஆங்கிலம் மற்றும் 10 இந்திய மொழிகளில் உரை, குரல், ஆவண உதவி","ನನ್ನ ದಿನವನ್ನು ಯೋಜಿಸು|ಅಸೈನ್‌ಮೆಂಟ್ ಮುಗಿಸಲು ಸಹಾಯ ಮಾಡು|ಸಂದರ್ಶನಕ್ಕೆ ಸಿದ್ಧಪಡಿಸು|ಗಡುವುಗಳನ್ನು ನಿರ್ವಹಿಸು|ಇಮೇಲ್ ಕರಡು ಬರೆಯು|ನನ್ನ ವಾರವನ್ನು ಯೋಜಿಸು|ಮುಂದೂಡುವುದನ್ನು ತಪ್ಪಿಸಲು ಸಹಾಯ ಮಾಡು|ಬಿಟ್ಟುಬಿಡಿ|ಪ್ರಾರಂಭಿಸಿ|ವಿದ್ಯಾರ್ಥಿಗಳು, ಉದ್ಯೋಗಿಗಳು, ಸ್ವತಂತ್ರ ವೃತ್ತಿಪರರು ಮತ್ತು ಉದ್ಯೋಗಾಕಾಂಕ್ಷಿಗಳು ದಿನದ ಜವಾಬ್ದಾರಿಗಳನ್ನು ಸಣ್ಣ ಕೆಲಸಗಳಾಗಿ ವಿಭಜಿಸಬಹುದು.|ಇಂಗ್ಲಿಷ್ ಮತ್ತು 10 ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲಿ ಪಠ್ಯ, ಧ್ವನಿ ಮತ್ತು ದಾಖಲೆಗಳ ಸಹಾಯ","എന്റെ ദിവസം ആസൂത്രണം ചെയ്യൂ|അസൈൻമെന്റ് തീർക്കാൻ സഹായിക്കൂ|അഭിമുഖത്തിന് തയ്യാറാക്കൂ|സമയപരിധികൾ ക്രമീകരിക്കൂ|ഇമെയിൽ കരട് എഴുതൂ|എന്റെ ആഴ്ച ആസൂത്രണം ചെയ്യൂ|നീട്ടിവയ്ക്കൽ ഒഴിവാക്കാൻ സഹായിക്കൂ|ഒഴിവാക്കുക|തുടങ്ങുക|വിദ്യാർഥികൾക്കും ജീവനക്കാർക്കും ഫ്രീലാൻസർമാർക്കും തൊഴിലന്വേഷകർക്കും ദൈനംദിന ചുമതലകൾ ചെറു ജോലികളാക്കാം.|ഇംഗ്ലീഷിലും 10 ഇന്ത്യൻ ഭാഷകളിലും എഴുത്ത്, ശബ്ദം, രേഖകൾ എന്നിവയിലൂടെ സഹായം","আমার দিনের পরিকল্পনা করো|অ্যাসাইনমেন্ট শেষ করতে সাহায্য করো|ইন্টারভিউয়ের প্রস্তুতি নাও|সময়সীমা সামলাও|ইমেল খসড়া লেখো|আমার সপ্তাহ সাজাও|গড়িমসি কাটাতে সাহায্য করো|এড়িয়ে যান|শুরু করুন|শিক্ষার্থী, পেশাজীবী, ফ্রিল্যান্সার ও চাকরিপ্রার্থীরা দৈনন্দিন দায়িত্ব ছোট কাজে ভাগ করতে পারেন।|ইংরেজি ও ১০টি ভারতীয় ভাষায় লেখা, কণ্ঠ ও নথির সহায়তা","माझ्या दिवसाचे नियोजन कर|असाइनमेंट पूर्ण करायला मदत कर|मुलाखतीची तयारी करून घे|मुदती सांभाळ|ईमेलचा मसुदा लिही|माझा आठवडा आख|टाळाटाळ थांबवायला मदत कर|वगळा|सुरू करा|विद्यार्थी, व्यावसायिक, स्वतंत्र कामगार आणि नोकरी शोधणारे रोजच्या जबाबदाऱ्या छोट्या कामांत विभागू शकतात.|इंग्रजी आणि १० भारतीय भाषांमध्ये मजकूर, आवाज आणि दस्तऐवजांसाठी मदत","મારા દિવસનું આયોજન કરો|અસાઇનમેન્ટ પૂરું કરવામાં મદદ કરો|ઇન્ટરવ્યૂની તૈયારી કરાવો|સમયમર્યાદા સંભાળો|ઈમેલનો મુસદ્દો લખો|મારું અઠવાડિયું ગોઠવો|ટાળટૂળ દૂર કરવામાં મદદ કરો|છોડો|શરૂ કરો|વિદ્યાર્થીઓ, વ્યાવસાયિકો, ફ્રીલાન્સરો અને નોકરી શોધનારાઓ રોજની જવાબદારીઓને નાનાં કામોમાં વહેંચી શકે છે.|અંગ્રેજી અને ૧૦ ભારતીય ભાષાઓમાં લખાણ, અવાજ અને દસ્તાવેજોની મદદ","ਮੇਰੇ ਦਿਨ ਦੀ ਯੋਜਨਾ ਬਣਾਓ|ਅਸਾਈਨਮੈਂਟ ਪੂਰੀ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕਰੋ|ਇੰਟਰਵਿਊ ਦੀ ਤਿਆਰੀ ਕਰਵਾਓ|ਸਮਾਂ ਸੀਮਾਵਾਂ ਸੰਭਾਲੋ|ਈਮੇਲ ਦਾ ਖਰੜਾ ਲਿਖੋ|ਮੇਰਾ ਹਫ਼ਤਾ ਵਿਉਂਤੋ|ਟਾਲਮਟੋਲ ਛੱਡਣ ਵਿੱਚ ਮਦਦ ਕਰੋ|ਛੱਡੋ|ਸ਼ੁਰੂ ਕਰੋ|ਵਿਦਿਆਰਥੀ, ਪੇਸ਼ੇਵਰ, ਫ੍ਰੀਲਾਂਸਰ ਅਤੇ ਨੌਕਰੀ ਲੱਭਣ ਵਾਲੇ ਰੋਜ਼ਾਨਾ ਜ਼ਿੰਮੇਵਾਰੀਆਂ ਨੂੰ ਛੋਟੇ ਕੰਮਾਂ ਵਿੱਚ ਵੰਡ ਸਕਦੇ ਹਨ।|ਅੰਗਰੇਜ਼ੀ ਅਤੇ ੧੦ ਭਾਰਤੀ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਲਿਖਤ, ਆਵਾਜ਼ ਅਤੇ ਦਸਤਾਵੇਜ਼ਾਂ ਲਈ ਮਦਦ","ମୋ ଦିନର ଯୋଜନା କର|ଆସାଇନମେଣ୍ଟ ସାରିବାରେ ସାହାଯ୍ୟ କର|ସାକ୍ଷାତକାର ପାଇଁ ପ୍ରସ୍ତୁତ କର|ସମୟସୀମା ପରିଚାଳନା କର|ଇମେଲ୍ ଚିଠା ଲେଖ|ମୋ ସପ୍ତାହର ଯୋଜନା କର|ଟାଳଟୁଳ ଛାଡ଼ିବାରେ ସାହାଯ୍ୟ କର|ଛାଡ଼ନ୍ତୁ|ଆରମ୍ଭ କରନ୍ତୁ|ଛାତ୍ରଛାତ୍ରୀ, କର୍ମଜୀବୀ, ଫ୍ରିଲାନ୍ସର ଓ ଚାକିରି ଖୋଜୁଥିବା ଲୋକେ ଦୈନିକ ଦାୟିତ୍ୱକୁ ଛୋଟ କାମରେ ବାଣ୍ଟିପାରିବେ।|ଇଂରାଜୀ ଓ ୧୦ଟି ଭାରତୀୟ ଭାଷାରେ ଲେଖା, ସ୍ୱର ଓ ଦସ୍ତାବିଜ ସହାୟତା"];
async function api(path: string, data?: any) {
  const form = data instanceof FormData;
  const r = await fetch("/api/" + path, {
    signal: AbortSignal.timeout(path === "state" ? 10000 : 180000),
    method: data ? "POST" : "GET",
    headers: form
      ? { "x-flow": "1", "x-request-id": crypto.randomUUID() }
      : { "Content-Type": "application/json", "x-flow": "1" },
    body: form ? data : JSON.stringify(data),
  });
  const a = await r.json().catch(() => null);
  if (r.status === 401 && path === "state") return null;
  if (!r.ok)
    throw Error(
      String(
        r.status === 429
          ? 80
          : a?.detail?.includes?.("occupied")
            ? 77
            : r.status === 503
              ? 79
              : r.status < 500
                ? 76
                : 75,
      ),
    );
  return a;
}
async function wav(blob: Blob) {
  const context = new AudioContext({ sampleRate: 16000 });
  let a: Float32Array;
  try {
    a = (await context.decodeAudioData(await blob.arrayBuffer())).getChannelData(0);
  } finally { await context.close() }
  const b = new DataView(new ArrayBuffer(44 + a.length * 2));
  const str = (i: number, s: string) =>
    [...s].forEach((c, j) => b.setUint8(i + j, c.charCodeAt(0)));
  str(0, "RIFF");
  str(8, "WAVEfmt ");
  str(36, "data");
  [
    [4, 36 + a.length * 2],
    [16, 16],
    [24, 16000],
    [28, 32000],
    [40, a.length * 2],
  ].forEach(([i, v]) => b.setUint32(i, v, true));
  [
    [20, 1],
    [22, 1],
    [32, 2],
    [34, 16],
  ].forEach(([i, v]) => b.setUint16(i, v, true));
  a.forEach((v, i) =>
    b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, v)) * 32767, true),
  );
  return new Blob([b], { type: "audio/wav" });
}

import { copy } from "./locale";
import {
  Sun,
  Moon,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  AudioLines,
  Orbit,
  Globe2,
  Mail,
  LockKeyhole,
  Clock3,
  CheckCircle2,
  Layers3,
  X,
  History,
  Search,
  FileText,
  RotateCw,
  Zap,
  ChartNoAxesCombined,
} from "lucide-react";
const day = (n: number) => new Date(n + 19800000).toISOString().slice(0, 10);
import "@fontsource-variable/inter";
import {
  Bot,
  Bell,
  Pause,
  Settings,
  Menu,
  ArrowUpDown,
  ListChecks,
  BookOpen,
  PanelRight,
  UserRound,
  MoreHorizontal,
  CornerDownRight,
  CheckCheck,
} from "lucide-react";
const titles = [90, 92, 2, 95, 97, 91, 93, 94, 96, 98, 99, 100, 98];
const routes = [0, 5, 1, 9, 2, 6, 7, 3, 8, 4, 10, 11];
const glyphs = [
  LayoutGrid,
  Columns3,
  CalendarDays,
  Brain,
  Activity,
  Bot,
  Timer,
  FileText,
  ChartNoAxesCombined,
  Layers3,
  Settings,
  Download,
  Activity,
];
const stages: Record<string, number> = {
  supervisor: 67,
  document: 68,
  detect: 69,
  planning: 70,
  schedule: 71,
  execute: 72,
  evaluate: 73,
  remember: 3,
};
const operations: Record<string, number> = {
  add: 29,
  edit: 50,
  complete: 51,
  agent: 91,
  translate: 24,
  progress: 107,
  delete: 49,
  approve: 148,
  cancel: 48,
  reschedule: 71,
  forget: 59,
  removeDoc: 26,
  editGoal: 50,
  removeGoal: 49,
  report: 37,
  language: 15,
  auto: 38,
  memory: 3,
  upload: 140,
  selectDoc: 68,
  focus: 30,
  stop: 31,
  pause: 116,
  resume: 117,
};
function Wave({ rec }: { rec: MediaRecorder }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = new AudioContext(),
      input = ctx.createMediaStreamSource(rec.stream),
      an = ctx.createAnalyser();
    input.connect(an);
    an.fftSize = 256;
    const a = new Uint8Array(128),
      pen = canvas.current!.getContext("2d")!;
    let id = 0;
    function draw() {
      an.getByteFrequencyData(a);
      pen.clearRect(0, 0, 100, 32);
      pen.fillStyle = "#159288";
      for (let i = 0; i < 25; i++) {
        const h = 2 + a[i] * 0.11;
        pen.fillRect(i * 4, 16 - h / 2, 2, h);
      }
      id = requestAnimationFrame(draw);
    }
    draw();
    return () => {
      cancelAnimationFrame(id);
      input.disconnect();
      ctx.close();
    };
  }, [rec]);
  return <canvas ref={canvas} width="100" height="32" />;
}
const localizedStatus = [
  "Manual setup|Verified|Failed|Not tested",
  "మాన్యువల్ సెటప్|ధృవీకరించాం|విఫలమైంది|పరీక్షించలేదు",
  "मैन्युअल सेटअप|सत्यापित|विफल|अपरिक्षित",
  "கைமுறை அமைப்பு|சரிபார்க்கப்பட்டது|தோல்வி|சோதிக்கவில்லை",
  "ಕೈಯಾರೆ ಹೊಂದಿಸಿ|ಪರಿಶೀಲಿಸಲಾಗಿದೆ|ವಿಫಲ|ಪರೀಕ್ಷಿಸಿಲ್ಲ",
  "സ്വയം സജ്ജമാക്കുക|പരിശോധിച്ചു|പരാജയം|പരിശോധിച്ചിട്ടില്ല",
  "নিজে সেট করুন|যাচাইকৃত|ব্যর্থ|পরীক্ষা হয়নি",
  "स्वतः सेट करा|सत्यापित|अयशस्वी|तपासले नाही",
  "જાતે ગોઠવો|ચકાસ્યું|નિષ્ફળ|ચકાસ્યું નથી",
  "ਆਪ ਸੈੱਟ ਕਰੋ|ਪ੍ਰਮਾਣਿਤ|ਅਸਫਲ|ਪਰਖਿਆ ਨਹੀਂ",
  "ନିଜେ ସେଟ୍ କରନ୍ତୁ|ଯାଞ୍ଚ ହୋଇଛି|ବିଫଳ|ପରୀକ୍ଷା ହୋଇନାହିଁ",
];
function TaskExport({tasks}:{tasks:any[]}){
  const [format,choose]=useState("csv");
  const csv=(v:string)=>{
    const safe=/^[\s]*[=+@-]/.test(v) ? "'"+v : v;
    return '"'+safe.replaceAll('"','""')+'"';
  };
  const body=format==="csv" ? ["Task,Start,Deadline,Completed",
    ...tasks.map(t=>[t.title,t.start,t.deadline||"",t.done||""].map(csv).join(","))].join("\r\n")
    : tasks.map(t=>"- ["+(t.done?"x":" ")+"] "+t.title.replace(/[<>]/g,(c:string)=>c==="<"?"&lt;":"&gt;").replace(/[\r\n]/g," ")+" · "+t.start+(t.deadline?" · "+t.deadline:"")).join("\n");
  return <details className="card task-export"><summary>CSV / Markdown</summary>
    <div className="line"><select aria-label="File format" value={format} onChange={e=>choose(e.target.value)}>
      <option value="csv">CSV</option><option value="md">Markdown</option></select>
      <button disabled={!tasks.length} onClick={()=>{
        const a=document.createElement("a");
        a.href=URL.createObjectURL(new Blob([body],{type:"text/plain;charset=utf-8"}));
        a.download="KaryaFlow."+format;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);
      }}><Download/> KaryaFlow.{format}</button></div>
    <pre style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere",maxHeight:240,overflow:"auto"}}>{body}</pre></details>
}

function Coach({data,time,focus,lang,tr}:any){
  const [until,hide]=useState(0);
  const a=data.analysis;
  if(!a.checkIn || until>time)return null;
  return <section className="card line recovery">
    <Bell/><div className="grow"><strong>{a.next.title}</strong>
    <p>{lang==="en" ? (a.next.delays>=2?"Moved "+a.next.delays+" times. Try a shorter first step.":"Ready for a small first step?") : tr[40]}</p></div>
    {focus}
    <button onClick={()=>hide(time+data.preferences.interval*60000)}><Clock3/>{data.preferences.interval} {tr[45]}</button>
  </section>
}
function AdminOverview(){
  const [filter,filterBy]=useState("");
  const [page,setPage]=useState(0);
  const [period,setPeriod]=useState("30");

  const [data,setData]=useState<any>(),[query,search]=useState(""),[revision,reload]=useState(0);
  useEffect(()=>{
    let active=true;
    setData(undefined);
    api("admin?days="+period).then(v=>{if(active)setData(v)}).catch(()=>{if(active)setData(null)});
    return ()=>{active=false};
  },[revision,period]);
  useEffect(()=>setPage(0),[filter,query,revision,period]);
  const refresh=<button className="soft" onClick={()=>reload(n=>n+1)}>Refresh</button>;
  if(data===undefined)return <section className="card"><progress/> Loading activity…</section>;
  if(!data)return <section role="alert">Administration unavailable {refresh}</section>;
  const accounts=data.rows.filter((r:any)=>r.account.includes(query.toLowerCase())&&(!filter||r.counts[filter]));
  const peak=Math.max(1,...Object.values(data.daily) as number[]);
  return <section className="admin">
    <div className="line"><h2 className="grow">Workspace activity</h2><select aria-label="Activity period" value={period} onChange={e=>setPeriod(e.target.value)}>{[7,14,30].map(n=><option key={n} value={n}>{n} days</option>)}</select>{refresh}</div>
    <p>Last {period} calendar days · IST · Collection starts at deployment. Recorded actions exclude sign-ins and do not indicate who is online.</p>
    <div className="measures">{[["Accounts",data.total],["Signed in · 24h",data.signed],["Active · 24h",data.active],["Active · 7 days",data.weekly]].map(([title,n])=><section key={title} className="card"><small>{title}</small><h1>{n}</h1></section>)}</div>
    <div className="insights"><div className="card"><h2><ChartNoAxesCombined/>Daily feature events</h2><div className="bars">{Object.entries(data.daily).map(([day,n]:any)=><span key={day} title={day+" · "+n} style={{height:Math.max(2,100*n/peak)+"%",opacity:n?1:.18}}/>)}</div>
    <div className="line"><small className="grow">{Object.keys(data.daily)[0]}</small><small>Today</small></div></div>
    <details className="card" open><summary>Feature usage · events / distinct accounts</summary><div className="examples">{Array.from(new Set(["agent","created","completed","documents","voice","sessions","translate","draft","calendar",...Object.keys(data.totals)])).map(k=><span key={k}>{k} · {data.totals[k]||0} / {data.adoption[k]||0}<progress value={data.adoption[k]||0} max={data.total||1}/></span>)}</div></details></div>
    <div className="card"><div className="line"><h2 className="grow">Recent accounts</h2><select aria-label="Feature filter" value={filter} onChange={e=>filterBy(e.target.value)}><option value="">All features</option>{Object.keys(data.totals).map(k=><option key={k}>{k}</option>)}</select></div><input placeholder="Search accounts" value={query} onChange={e=>search(e.target.value)}/>
    <div className="tablewrap"><table><thead><tr><th>Account</th><th>Role</th><th>Tasks · done / created</th><th>Last sign-in</th><th>Last action</th><th>Usage</th></tr></thead><tbody>
    {accounts.slice(page*10,page*10+10).map((r:any,i:number)=><tr key={i}><td>{r.account}</td><td>{r.role}</td><td>{r.counts.completed||0} / {r.counts.created||0}</td>{[r.login,r.last].map((v,j)=><td key={j}>{v?v.slice(0,16).replace("T"," "):"—"}</td>)}<td>{Object.entries(r.counts).map(([k,n])=>k+" × "+n).join(", ")||"—"}</td></tr>)}</tbody></table></div>
    {!accounts.length && <p>No matching accounts</p>}
    {accounts.length>10 && <div className="line"><button disabled={!page} onClick={()=>setPage(page-1)}>Previous</button>{page+1} / {Math.ceil(accounts.length/10)}<button disabled={(page+1)*10>=accounts.length} onClick={()=>setPage(page+1)}>Next</button></div>}</div>
    <details className="card system-events"><summary>System activity · {period} days</summary>
    <p>Registrations today · {data.newToday}　 Sign-ins · {data.signins}　 Agent runs · {data.totals.agent||0}　 Failed agent requests · {data.totals.agentError||0}</p>
    <p>Tasks created · {data.totals.created||0}　 Completed · {data.totals.completed||0}</p>
    <p>Schedule previews · {data.totals.planPreview||0}　 Finished agent requests · {data.totals.agentFinished||0}</p>
    <p>Approvals · {data.totals.approve||0}　 Cancellations · {data.totals.cancel||0}　 Undo · {data.totals.undo||0}</p>
    <p>Recorded language use</p>{Object.entries(data.languages).map(([lang,n]:any)=><span key={lang}>{lang} · {n}　</span>)}</details>
    <h2>Provider verification · your account</h2>
  </section>
}

// Capture once, before React mounts. Each native event is single-use.
const displayMode = matchMedia("(display-mode: standalone)");
let deferredInstall:any;
let installed = displayMode.matches || !!(navigator as any).standalone;
const installChange = () => window.dispatchEvent(new Event("karya-install"));
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  deferredInstall = e;
  installChange();
});
window.addEventListener("appinstalled", () => {
  installed = true;
  deferredInstall = undefined;
  installChange();
});
displayMode.addEventListener?.("change", installChange);

function Space({mode,index=-1,progress=0,states=[],pick,children}:any){
  const ref=useRef<HTMLDivElement>(null),action=useRef(pick);
  action.current=pick;
  useEffect(()=>{
    let active=true,dispose:(()=>void)|undefined;
    const host=ref.current!;
    if(!window.WebGL2RenderingContext)return;
    import("./universe").then(({mount})=>{
      if(active)dispose=mount(host,mode,i=>action.current?.(i));
    }).catch(()=>{host.dataset.ready="false"});
    return ()=>{active=false;dispose?.()};
  },[mode]);
  return <div className={"cosmos scene-"+mode} ref={ref} data-index={index} data-progress={progress}
    data-states={states.join(",")} aria-hidden="true">{children||<Sparkles/>}</div>
}

function App() {
  const [welcome,setWelcome]=useState(!localStorage.toured);
  const [guideStep,guideTo]=useState(0);

  const [inspect,inspectNode]=useState(0);
  const [installation, updateInstall] = useState("idle");
  const isInstalled = installed || displayMode.matches;
  const install = !isInstalled && deferredInstall;
  async function installNow(){
    const event = deferredInstall;
    if(!event || isInstalled) return;
    deferredInstall = undefined;
    updateInstall("waiting");
    try {
      await event.prompt();
      const choice = await event.userChoice;
      updateInstall(choice.outcome);
    } catch { updateInstall("unavailable") }
  }
  const [clip, setClip] = useState<any>(),
    [dubLang, setDubLang] = useState("hi"),
    [note, setNote] = useState(""),
    [speechIssue,speechFailed]=useState(""),
    [draft, confirmDraft] = useState(false);
  async function playVoice(data: string) {
    sound?.pause();
    const audio = new Audio("data:audio/wav;base64," + data);
    audio.onplaying = () => speak(audio);
    audio.onpause = audio.onended = () => speak(undefined);
    audio.onerror = () => {
      speak(undefined);
      error(79);
    };
    await audio.play();
  }
  const [refreshing, refresh] = useState(false);
  const [series,setSeries]=useState(32);
  const [showPass,reveal]=useState(false);
  const [showConfirm,revealConfirm]=useState(false);
  const [guest, setGuest] = useState(false);
  const [menu, show] = useState(""),
    [failed, fail] = useState(false),
    [stage, setStage] = useState(""),
    [taskQ, filter] = useState(""),
    [sort, order] = useState(131),
    [priority, limit] = useState(0),
    [cal, view] = useState(111),
    [duration, minutes] = useState(25),
    [target, select] = useState(""),
    [breakEnd, rest] = useState(Number(sessionStorage.breakEnd) || 0),
    [pausedBreak, hold] = useState(0),
    [answer, result] = useState<any>(),
    [stamp, started] = useState(0),
    [percent, upload] = useState(-1),
    [saved, notify] = useState(0);
  const discard = useRef(false);
  const numbers = (v: number) => new Intl.NumberFormat(locale).format(v);

  const [d, set] = useState<any>(),
    [busy, wait] = useState(false),
    [err, error] = useState(0),
    [sign, signup] = useState(false),
    [tour, stepTour] = useState(localStorage.toured ? -1 : 0),
    [replay, replayTour] = useState(false),
    [scenario, pickScenario] = useState(0),
    [node, pickNode] = useState(0),
    [tab, go] = useState(0),
    [thin, toggle] = useState(false),
    [q, type] = useState(""),
    [file, attach] = useState<File>(),
    [rec, record] = useState<MediaRecorder>(),
    [lang, choose] = useState(
      localStorage.lang in copy ? localStorage.lang : "en",
    ),
    [time, tick] = useState(Date.now()),

    [edit, editing] = useState<any>(),
    [selected, pick] = useState(day(Date.now())),
    [search, find] = useState(""),
    [light, theme] = useState(localStorage.theme !== "dark"),
    [sound, speak] = useState<HTMLAudioElement>(),
    [memo, remember] = useState<any>();
  const picker = useRef<HTMLInputElement>(null),
    tr = copy[lang],
    titleFor = (i:number) => i===12 ? "Administration" : i===9 ? ["Execution Desk","కార్యాచరణ కేంద్రం","कार्य केंद्र","செயல் மையம்","ಕಾರ್ಯ ಕೇಂದ್ರ","പ്രവർത്തന കേന്ദ്രം","কাজের কেন্দ্র","कार्य केंद्र","કાર્ય કેન્દ્ર","ਕੰਮ ਕੇਂਦਰ","କାର୍ଯ୍ୟ କେନ୍ଦ୍ର"][Object.keys(languages).indexOf(lang)] : tr[titles[i]],
    locale = (lang === "od" ? "or" : lang) + "-IN";
  const labels =
    localizedStatus[Object.keys(languages).indexOf(lang)].split("|");
  const fmt = (
    v: string,
    options: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
    },
  ) =>
    new Date(v).toLocaleString(locale, {
      ...options,
      timeZone: "Asia/Kolkata",
    });
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title =
      "KaryaFlow AI · " + (d ? titleFor(tab) : tr[5] + " " + tr[6]);
    localStorage.lang = lang;
    document.documentElement.dataset.theme = localStorage.theme = light
      ? "light"
      : "dark";
  }, [lang, light, tab, !!d]);
  function enterWorkspace(session:any) {
    set(session);
    go(session?.admin === true ? 12 : 0);
    show("");
    reveal(false);revealConfirm(false);
    if(session){
      setWelcome(false);
      localStorage.toured="1";
      stepTour(-1);
    }
  }
  useEffect(()=>{
    if(tab===12 && d && !d.admin) go(0);
  },[tab,d?.admin]);
  useEffect(() => {

    api("state")
      .then((a) => {
        enterWorkspace(a);
        if (a) choose(a.lang);
      })
      .catch(() => fail(true));
    const id = setInterval(() => tick(Date.now()), 1000);
    const syncInstall = () => updateInstall(deferredInstall ? "ready" : "idle");
    window.addEventListener("karya-install", syncInstall);
    syncInstall();
    return () => {window.removeEventListener("karya-install",syncInstall); clearInterval(id)};
  }, []);
  useEffect(() => {
    if (!d || busy) return;
    let active = true;
    const id = setInterval(
      () =>
        !document.hidden && navigator.onLine && api("state")
          .then((v) => {
            if (!active) return;
            if (!v) location.reload();
            else set(v);
          })
          .catch(() => {}),
      30000,
    );
    return () => { active = false; clearInterval(id); };
  }, [busy, d]);
  useEffect(() => {
    if (!busy) return;
    const id = setInterval(
      () =>
        !document.hidden && navigator.onLine && api("stage")
          .then((v) => setStage(v.stage))
          .catch(() => {}),
      1200,
    );
    return () => {
      clearInterval(id);
      setStage("");
    };
  }, [busy]);
  useEffect(() => {
    sessionStorage.breakEnd = String(breakEnd);
  }, [breakEnd]);
  async function work(fn: () => Promise<void>) {
    if (busy) return;
    wait(true);
    error(0);
    try {
      await fn();
    } catch (e: any) {
      error(navigator.onLine ? Number(e.message) || 75 : 130);
    } finally {
      wait(false);
    }
  }
  function run(op: string, extra: any = {}) {
    return work(async () => {
      if (
        op === "agent" &&
        draft &&
        !window.confirm(tr[148] + " · " + extra.text)
      )
        return;

      const f = new FormData();
      f.append("payload", JSON.stringify({ op, lang, review_plan:op==="agent"||op==="reschedule", ...extra }));
      if (file && (op === "agent" || op === "upload")) f.append("file", file);
      let a: any;
      if (f.has("file")) {
        try {
          a = await new Promise((resolve, reject) => {
            const x = new XMLHttpRequest();
            x.open("POST", "/api/run");
            x.timeout = 180000;
            x.setRequestHeader("x-flow", "1");
            x.setRequestHeader("x-request-id", crypto.randomUUID());
            x.responseType = "json";
            x.upload.onprogress = (e) => {
              if (e.lengthComputable)
                upload(Math.round((100 * e.loaded) / e.total));
            };
            x.onload = () =>
              x.status === 200
                ? resolve(x.response)
                : reject(Error(x.status === 422 ? "76" : "75"));
            x.onerror = x.ontimeout = () => reject(Error("75"));
            x.send(f);
          });
        } finally {
          upload(-1);
        }
      } else a = await api("run", f);
      set(a);
      choose(a.lang);
      if (op !== "speak" && op !== "translate") notify(Date.now());
      if (op === "upload") {
        attach(undefined);
        result(undefined);
      }
      if (op === "selectDoc" || op === "approve") result(op==="approve" && d.pending?.op==="schedule" ? a.last : undefined);
      if (
        ["translate", "report", "focus", "reschedule", "add", "edit"].includes(
          op,
        )
      )
        result(a.last);
      if (op === "focus") {
        rest(0);
        hold(0);
      }
      if (op === "agent") {
        confirmDraft(false);
        setNote("");
        type("");
        attach(undefined);
        result(a.last);
      }
      if (op === "add" || op === "edit") {
        editing(undefined);
        if (tab === 2) pick(a.tasks.at(-1).start.slice(0, 10));
      }
      if (op === "editGoal") remember(undefined);
      if (op === "speak") {
        if (!a.audio) throw Error("79");
        setClip({ audio: a.audio, lang: a.lang });
        setDubLang(a.lang === "hi" ? "te" : "hi");
        await playVoice(a.audio);
      }
    });
  }
  async function listen(dictation: any = false) {
    if (sound) {
      sound.pause();
      return;
    }
    if (rec) {
      if (rec.state === "recording") rec.stop();
      return;
    }
    speechFailed("");
    let stream: MediaStream | undefined;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const m = new MediaRecorder(stream);
      m.ondataavailable = (e) =>
        !discard.current &&
        work(async () => {
          const f = new FormData();
          f.append("file", await wav(e.data), "voice.wav");
          const a = await api(dictation === true ? "dictate" : "listen", f);
          set(await api("state"));
          if (!a.text){speechFailed(a.problem||"unavailable");throw Error("79")}
          confirmDraft(dictation === true);
          setNote(
            dictation === true
              ? (a.degraded ? tr[79] + " · " : "") +
                  (typeof a.notes === "string"
                    ? a.notes
                    : JSON.stringify(a.notes))
              : "",
          );
          type(a.text);

        });
      m.onstop = () => {
        stream?.getTracks().forEach((t) => t.stop());
        record(undefined);
      };
      discard.current = false;
      started(Date.now());
      m.start();
      record(m);
      error(0);
      setTimeout(() => {
        if (m.state === "recording") m.stop();
      }, 28000);
    } catch {
      stream?.getTracks().forEach((t) => t.stop());
      error(78);
    }
  }
  const mode = rec ? 19 : sound ? 20 : busy ? 18 : 21;
  const icon = (n: number, I: any, fn: () => any, disabled = false) => (
    <button
      type="button"
      title={tr[n]}
      aria-label={tr[n]}
      disabled={disabled}
      onClick={fn}
    >
      <I />
    </button>
  );
  const logo = (
    <div className="brand">
      <img src="/192.png" alt="" />
      <b>
        KaryaFlow <em>AI</em>
      </b>
    </div>
  );
  const tools = (
    <div className="line tools">
      {install &&
        icon(16, Download, installNow)}
      <label className="line">
        <Globe2 />
        <select
          disabled={busy}
          aria-label={tr[15]}
          value={lang}
          onChange={(e) => {
            if (d) run("language", { lang: e.target.value });
            else {
              sessionStorage.manual = "yes";
              choose(e.target.value);
            }
          }}
        >
          {Object.entries(languages).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      </label>
      {icon(14, light ? Moon : Sun, () => theme(!light))}
    </div>
  );
  const warning = err > 0 && (
    <div role="alert" className="warning">
      {err===76 && !d && !sign && lang==="en" ? "Incorrect username or password." : tr[err]}
      {d && err===79 && speechIssue && <button onClick={()=>{error(0);speechFailed("");document.querySelector<HTMLTextAreaElement>(".composer textarea")?.focus()}}>
        {lang==="en" ? (speechIssue==="timeout"?"Speech timed out":speechIssue==="rate"?"Speech request limit reached":speechIssue==="empty"?"No words detected":"Speech unavailable")+" · Type your goal" : tr[42]}
      </button>}
      {d && [75, 79, 130].includes(err) && (
        <button onClick={refreshState}>{tr[75]}</button>
      )}
      {icon(81, X, () => error(0))}
    </div>
  );
  const deskLabels=["Try example|Ready|Blocked|Prerequisites|Follow-up|Source deadline|Finish with evidence|Completion receipts","ఉదాహరణ చూడండి|సిద్ధం|నిలిచినవి|ముందుగా చేయాల్సినవి|తదుపరి సంప్రదింపు|పత్రంలోని గడువు|ఆధారంతో పూర్తి చేయండి|పూర్తి రసీదులు","उदाहरण आज़माएँ|तैयार|रुके हुए|पहले ज़रूरी काम|फ़ॉलो-अप|दस्तावेज़ की समय सीमा|प्रमाण के साथ पूरा करें|पूर्ति की रसीदें","உதாரணத்தை முயலுங்கள்|தயார்|தடை|முன்பணிகள்|தொடர்பு|ஆவண காலக்கெடு|சான்றுடன் முடி|நிறைவு ரசீதுகள்","ಉದಾಹರಣೆ ಪ್ರಯತ್ನಿಸಿ|ಸಿದ್ಧ|ತಡೆ|ಮೊದಲು ಮಾಡಬೇಕಾದವು|ಮರುಸಂಪರ್ಕ|ದಾಖಲೆಯ ಗಡುವು|ಪುರಾವೆಯೊಂದಿಗೆ ಮುಗಿಸಿ|ಪೂರ್ಣಗೊಂಡ ರಸೀದಿಗಳು","ഉദാഹരണം പരീക്ഷിക്കുക|തയ്യാർ|തടസ്സം|മുൻജോലികൾ|തുടർനടപടി|രേഖയിലെ സമയപരിധി|തെളിവോടെ പൂർത്തിയാക്കുക|രസീതുകൾ","উদাহরণ দেখুন|প্রস্তুত|আটকে আছে|আগের কাজ|ফলো-আপ|নথির সময়সীমা|প্রমাণসহ শেষ করুন|সমাপ্তির রসিদ","उदाहरण पाहा|तयार|अडलेली|आधीची कामे|पाठपुरावा|दस्तऐवजातील मुदत|पुराव्यासह पूर्ण करा|पूर्णत्व पावत्या","ઉદાહરણ જુઓ|તૈયાર|અટકેલ|અગાઉનાં કામ|અનુસરણ|દસ્તાવેજની મુદત|પુરાવા સાથે પૂર્ણ કરો|રસીદો","ਉਦਾਹਰਨ ਅਜ਼ਮਾਓ|ਤਿਆਰ|ਰੁਕੇ|ਪਹਿਲੇ ਕੰਮ|ਫਾਲੋ-ਅੱਪ|ਦਸਤਾਵੇਜ਼ ਦੀ ਮਿਆਦ|ਸਬੂਤ ਨਾਲ ਮੁਕਾਓ|ਰਸੀਦਾਂ","ଉଦାହରଣ ଦେଖନ୍ତୁ|ପ୍ରସ୍ତୁତ|ଅଟକିଛି|ପୂର୍ବ କାମ|ଅନୁସରଣ|ଦସ୍ତାବିଜ ସମୟସୀମା|ପ୍ରମାଣ ସହ ସାରନ୍ତୁ|ରସିଦ"][Object.keys(languages).indexOf(lang)].split("|");
  const guide = guides[Object.keys(languages).indexOf(lang)].split("|");
  function finishTour(){
    localStorage.toured="1";
    stepTour(-1);
    replayTour(false);
    signup(!d);
  }
  if (d === undefined)
    return (
      <div className="loading" role="status">
        {logo}
        <h2>
          {tr[5]} {tr[6]}
        </h2>
        {failed ? (
          <>
            <p>{tr[navigator.onLine ? 79 : 130]}</p>
            <button className="primary" onClick={() => location.reload()}>
              {tr[75]}
            </button>
          </>
        ) : (
          <>
            {d === undefined && <><progress /><p>{tr[101]}…</p></>}
          </>
        )}
        <small>{tr[102]} Sarvam AI</small>
      </div>
    );
  const how=lang==="en"?"How it works":tr[88]+" · "+tr[91];
  const english = lang==="en";
  const examples = english ? ["Map exam topics, schedule revision and check the submission date.","Prepare a meeting agenda, schedule unfinished work and review the day.","Track applications and rehearse interview questions in short sessions.","Break client work into milestones and check delivery dates."] : [guide[1],guide[0],guide[2],guide[3]];
  const tourStages = english ? ["Goal input","Understanding","Document intelligence","Delay detection","Planning","Scheduling","Approval","Execution","Verification","Memory","Accountability"] : [84,69,68,38,70,71,148,72,73,3,36].map(n=>tr[n]);
  const explanations = english ? ["Tell me what you need to finish, by voice or text.","Separate responsibilities and look for deadlines.","Find instructions in the original document.","Check missed blocks and repeated postponements.","Break the goal into manageable steps.","Find time around your existing commitments.","Check proposed dates and approve or cancel.","Use the available tools to save tasks and schedules.","Check the saved changes before reporting success.","Keep useful context when memory is enabled.","Review what is still open and choose a shorter next step."] : [42,87,68,33,28,2,148,1,4,3,40].map(n=>tr[n]);
  const HeroIcon = tour===3 ? Mic : tour===2 ? Layers3 : Bot;
  const fallback=<div className="orbitArt" aria-hidden="true">
    <div className="axis"><div className="dial"><HeroIcon key={tour}/></div>
      <div className="tile planner"><CalendarDays/><div>{Array.from({length:14},(_,i)=><i key={i}/>)}</div></div>
      <div className="tile checks"><ListChecks/>{[0,1,2].map(i=><div key={i}><CheckCircle2/><i/></div>)}</div>
      <div className="tile barsArt"><ChartNoAxesCombined/>{[32,62,48,87,100].map(h=><i key={h} style={{height:h+"%"}}/>)}</div>
      <div className="tile timeArt"><Timer/></div>
      <div className="tile notifyArt"><Bell/></div>
      <div className="tile fileArt"><FileText/></div>
    </div>
  </div>;
  const preview=<Space mode={tour===2?"graph":tour===3?"voice":tour===0&&!welcome?"problem":"hero"}
    index={tour===2?node:tour===1?scenario:tour===4?2:-1}
    pick={(i:number)=>{if(tour===2)pickNode(i);if(tour===1)pickScenario(i%4)}}>{fallback}</Space>;
  const loginDemo=()=>work(async()=>{
    await api("demo/login",{});
    const user=await api("state");
    if(!user?.temporaryDemo)throw Error("75");
    guideTo(0);
    enterWorkspace(user);
    sessionStorage.removeItem("manual");
    if(lang!==user.lang){
      const form=new FormData();
      form.append("payload",JSON.stringify({op:"language",lang}));
      set(await api("run",form));
    }
  });
  const judgeLabel=["Try Judge Demo","జడ్జి డెమో ప్రయత్నించండి","जज डेमो आज़माएँ","நடுவர் டெமோவை முயலுங்கள்","ತೀರ್ಪುಗಾರರ ಡೆಮೊ ಪ್ರಯತ್ನಿಸಿ","ജഡ്ജ് ഡെമോ പരീക്ഷിക്കുക","বিচারক ডেমো দেখুন","परीक्षक डेमो वापरा","જજ ડેમો અજમાવો","ਜੱਜ ਡੈਮੋ ਅਜ਼ਮਾਓ","ବିଚାରକ ଡେମୋ ଦେଖନ୍ତୁ"][Object.keys(languages).indexOf(lang)];
  if(!d && welcome)return <div className="landing galaxy">
    <header>{logo}{tools}<button className="soft publicSign" onClick={()=>{finishTour();signup(false);setWelcome(false)}}>{tr[8]}</button></header>
    <div className="showcase">
      <section className="heroCopy"><small><Sparkles/> KaryaFlow AI　 /　 {tr[91]}</small>
      <h1>{english?"From intention":tr[5]}<br/><em>{english?"to action.":tr[6]}</em></h1>
      <p>{english?"Your multilingual AI productivity partner that helps you stop procrastinating and get things done.":tr[87]+" "+tr[42]}</p>
      <div className="line"><button className="primary begin" onClick={()=>setWelcome(false)}>{english?"Get Started":guide[8]} <ArrowRight/></button>
      <button className="soft tryDemo" disabled={busy} onClick={loginDemo}><Play/>{judgeLabel}</button></div>
      {warning}
      <button className="learn" onClick={()=>{stepTour(2);setWelcome(false)}}><Layers3/>{how}<ArrowRight/></button></section>
      {preview}
    </div>
  </div>;
  if (!d && guest) return (
    <div className="landing"><header>{logo}{tools}</header><GuestExecution close={()=>setGuest(false)}/></div>
  );
  if (tour >= 0 && (!d || replay)) return (
    <div className="landing">
      <header>{logo}{tools}</header>
      <div className="showcase"><section className="tour" aria-live="polite">
        <div className="line"><small>KaryaFlow AI · {numbers(tour+1)} / {numbers(5)}</small>
          <button className="skipTour" onClick={finishTour}>{guide[7]}</button>{!d&&<button onClick={()=>setGuest(true)}>{deskLabels[0]}</button>}</div>

        <h1>{english ? [<>When everything feels <em>overdue.</em></>,"What’s on your plate?","How your agent works","Speak your language","Try a day with KaryaFlow"][tour] : [tr[5]+" "+tr[6],tr[91],tr[92],tr[15],deskLabels[0]][tour]}</h1>
        <p>{english ? ["When deadlines collide it’s hard to decide where to start. Pick one small step, protect time for it and recover when plans change.","Pick a scenario to see where to start.","Select a step to explore the workflow.","Speak a goal, translate a document or listen to your plan.","Illustrative example only. Nothing is saved to your account."][tour] : [tr[87],tr[42],guide[9],guide[10],deskLabels[0]][tour]}</p>
        {!d&&warning}
        <div className="steps" aria-label={numbers(tour+1)+"/5"}>{[0,1,2,3,4].map(n=><i key={n} className={n<=tour?"filled":""}/>)}</div>
        {tour===0 && <div className="benefits" key={tour}>{[guide[0],tr[87],tr[105]].map((v,i)=>{const I=[CalendarDays,Zap,ChartNoAxesCombined][i];return <div key={v}><I/><div><b>{v}</b><p>{[tr[28],tr[40],tr[83]][i]}</p></div></div>})}</div>}
        {tour===1 && <><div className="choices">{(english?["Student","Professional","Job seeker","Freelancer"]:[guide[1],guide[0],guide[2],guide[3]]).map((v,i)=>{const I=[BookOpen,Layers3,UserRound,CalendarDays][i];return <button key={i} aria-pressed={scenario===i} onClick={()=>pickScenario(i)}><I/>{v}</button>})}</div><p>{examples[scenario]}</p></>}
        {tour===2 && <><div className="choices nodes">{tourStages.map((v,i)=><button key={i} aria-pressed={node===i} onClick={()=>pickNode(i)}>{numbers(i+1)} · {v}</button>)}</div><p>{explanations[node]}</p></>}
        {tour===3 && <div className="choices">{Object.entries(languages).map(([code,v])=><button key={code} disabled={busy} aria-pressed={code===lang} onClick={()=>{if(d)run("language",{lang:code});else{sessionStorage.manual="yes";choose(code)}}}>{v}</button>)}</div>}
        {tour===4 && <div className="sample">{(english?["Tomorrow · Outline the assignment","Friday · Rehearse interview answers","Next week · Review project milestones"]:[guide[1],guide[2],guide[3]]).map(v=><p key={v}><CalendarDays/> {v}</p>)}<button onClick={()=>stepTour(0)}><RotateCw/>{how}</button>{!d&&<><button className="soft" disabled={busy} onClick={loginDemo}>{judgeLabel}</button><button onClick={()=>{finishTour();signup(false)}}>{tr[8]}</button></>}</div>}
        <div className="line">
          {tour>0 ? <button onClick={()=>stepTour(tour-1)}>{tr[55]}</button> : !d && <button onClick={()=>{finishTour();signup(false)}}>{tr[8]}</button>}
          <button className="primary" onClick={()=>tour===4?finishTour():stepTour(tour+1)}>{tour===4?(english&&!d?"Create Account":guide[8]):tr[56]} <ArrowRight/></button>
        </div>
      </section>{preview}</div>
    </div>
  );
  if (!d)
    return (
      <div className="landing">
        <header>
          {logo}
          {tools}
        </header>
        <div className="intro">
          <section>
            <small>
              <CheckCheck /> KaryaFlow AI
            </small>
            <h1>
              {tr[5]}
              {" "}
              <em>{tr[6]}</em>
            </h1>
            <p>{lang==="en"?"Plan your day, work through blockers and finish what matters.":tr[87]}</p>
            <div className="line"><button className="soft" onClick={()=>setGuest(true)}>{deskLabels[0]}</button>
            <button onClick={()=>{reveal(false);revealConfirm(false);stepTour(0)}}>{how}<ArrowRight/></button></div>{preview}
          </section>
          <form
            className="auth card"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              const form = new FormData(e.currentTarget);
              if(sign && form.get("confirmPassword")!==form.get("password")){
                const confirm=e.currentTarget.querySelector<HTMLInputElement>("[name=confirmPassword]")!;
                confirm.setCustomValidity(english?"Passwords must match.":tr[10]+" ≠ "+tr[10]);
                confirm.reportValidity();
                return;
              }
              const fields = {name:form.get("name"),password:form.get("password")};
              if (
                String(fields.name).length < 3 ||
                String(fields.password).length < 10
              )
                return error(76);
              work(async () => {
                await api("auth", { ...fields, register: sign });
                const a = await api("state");
                if(!a) throw Error("76");
                enterWorkspace(a);
                if (sign || sessionStorage.manual === "yes") {
                  if (a.lang !== lang) {
                    const f = new FormData();
                    f.append(
                      "payload",
                      JSON.stringify({ op: "language", lang }),
                    );
                    set(await api("run", f));
                  }
                } else choose(a.lang);
                sessionStorage.removeItem("manual");
              });
            }}
          >

            <small>
              <Sparkles /> {tr[91]}
            </small>
            <h2>{tr[sign ? 7 : 8]}</h2>
            <label>
              {tr[9]}
              <div className="input">
                <Mail />
                <input
                  name="name"
                  autoComplete="username"
                  maxLength={80}
                  placeholder={tr[9]}
                />
              </div>
            </label>
            <label>
              {tr[10]}
              <div className="input">
                <LockKeyhole />
                <input
                  name="password"
                  autoComplete={sign ? "new-password" : "current-password"}
                  type={showPass?"text":"password"}
                  maxLength={128}
                  placeholder={tr[11]}
                />
                <button className="eye" type="button" aria-pressed={showPass} aria-label={lang==="en"?(showPass?"Hide password":"Show password"):tr[10]+" · "+tr[125]} onClick={()=>reveal(!showPass)}>{showPass?<EyeOff/>:<Eye/>}</button>
              </div>
            </label>
            {sign && <label>{english?"Confirm password":tr[10]+" · 2"}<div className="input"><LockKeyhole/><input name="confirmPassword" autoComplete="new-password" type={showConfirm?"text":"password"} maxLength={128} onInput={e=>e.currentTarget.setCustomValidity("")}/>
                <button className="eye" type="button" aria-pressed={showConfirm} aria-label={english?(showConfirm?"Hide password confirmation":"Show password confirmation"):tr[10]+" · 2 · "+tr[125]} onClick={()=>revealConfirm(!showConfirm)}>{showConfirm?<EyeOff/>:<Eye/>}</button>
              </div></label>}
            {warning}
            <button className="primary" disabled={busy}>
              {busy ? tr[18] : tr[sign ? 7 : 8]}
              <ArrowRight />
            </button>
            <div className="authDivider" role="separator"/>
            <button type="button" className="judgeEntry" disabled={busy} onClick={loginDemo}>
              <Play/>{busy?tr[18]:judgeLabel}
            </button>
            <button
              type="button" className="switchAuth"
              onClick={() => {
                reveal(false);revealConfirm(false);signup(!sign);
                error(0);
              }}
            >
              {tr[sign ? 86 : 85]} <em>{tr[sign ? 8 : 7]}</em>
            </button>
            <p>{tr[12]}</p>
          </form>
        </div>
      </div>
    );

  const a = d.analysis,
    tasks = [...d.tasks].sort((x, y) => x.start.localeCompare(y.start)),
    open = tasks.filter((t) => !t.done),
    f = d.sessions.at(-1),
    left =
      f && !f.ended
        ? Math.max(
            0,
            Math.ceil(
              (Date.parse(f.end) - (f.paused ? Date.parse(f.paused) : time)) /
                1000,
            ),
          )
        : 0,
    last = d.last,
    doc = d.docs.at(-1);
  const chart = Array.from({ length: 7 }, (_, i) => {
    const date = day(time - (6 - i) * 86400000);
    return {
      date: fmt(date, { weekday: "short" }),
      [tr[83]]: d.sessions.filter((session:any)=>session.start.startsWith(date)).reduce((sum:number,f:any)=>sum+Math.max(0,Math.floor(((Math.min(time,Date.parse(f.paused||f.ended||f.end))-Date.parse(f.start))/1000-(f.gap||0))/60)),0),
      [tr[36]]:tasks.filter(t=>t.start.startsWith(date)).reduce((n,t)=>n+t.delays,0),
      [tr[32]]: tasks.filter((t) => t.done.startsWith(date)).length,
    };
  });
  const [yr, mo] = selected.split("-").map(Number),
    month = (delta: number) => day(Date.UTC(yr, mo - 1 + delta, 1)),
    start = new Date(month(0)).getUTCDay(),
    count = new Date(Date.UTC(yr, mo, 0)).getUTCDate();
  const history = d.history
    .map((h: any, i: number) => ({ ...h, i }))
    .reverse()
    .filter(
      (h: any) =>
        tab !== 3 ||
        (h.goal + " " + h.reply).toLowerCase().includes(search.toLowerCase()),
    );
  const add = (date?: string) => (
    <button
      className="soft"
      onClick={() => editing(date ? { start: date + "T09:00" } : {})}
    >
      <Plus />
      {tr[29]}
    </button>
  );
  const empty = (title = 41) => (
    <div className="empty">
      <Orbit />
      <b>{tr[title]}</b>
      {title === 41 && <p>{tr[42]}</p>}
    </div>
  );
  const status = (t: any) =>
    t.done ? 32 : Date.parse(t.end) < time ? 33 : t.active ? 107 : 34;
  function row(t: any) {
    return (
      <article
        draggable={!t.done}
        onDragStart={(e) => e.dataTransfer.setData("text/plain", t.id)}
        key={t.id}
        className={"task s" + status(t)}
      >
        <button
          title={tr[51]}
          aria-label={tr[51]}
          disabled={!!t.done || d.desk?.rows?.find((r:any)=>r.id===t.id)?.blocked}
          onClick={() => run("complete", { id: t.id })}
        >
          {t.done ? <CheckCircle2 /> : <span className="circle" />}
        </button>
        <div className="grow">
          {t.parent && <p>↳ {tasks.find((v) => v.id === t.parent)?.title}</p>}
          <b>{t.title}</b>
          {t.deadline && <small className="due">{tr[121]} · {t.deadline}</small>}
          {tab===2 && !t.done && open.some(v=>v.id!==t.id&&v.start<t.end&&v.end>t.start)&&<small className="bad">{tr[77]}</small>}
          <p>
            {fmt(t.start)} · {numbers(t.minutes)} {tr[45]} · →{" "}
            {fmt(t.end, { hour: "numeric", minute: "2-digit" })} ·{" "}
            <span title={tr[46]}>{"◆".repeat(t.priority)}</span>
          </p>
          {!!t.delays && (
            <p>
              {tr[36]} ×{t.delays} · {fmt(t.original)}
            </p>
          )}
        </div>
        <div className="line actions">
          {!t.done && (
            <>
              {icon(30, Play, () => run("focus", { id: t.id }), !!left || d.desk?.rows?.find((r:any)=>r.id===t.id)?.blocked)}
              {tab === 1 && (
                <>
                  {icon(24, Globe2, () => translateText(t.title))}
                  {icon(108, CornerDownRight, () => editing({ parent: t.id }))}
                  {icon(
                    t.active ? 34 : 107,
                    t.active ? RotateCw : ListChecks,
                    () => run("progress", { id: t.id, custom: !t.active }),
                  )}
                </>
              )}
              {icon(50, Pencil, () => editing(t))}
            </>
          )}
          {icon(49, Trash2, () => run("delete", { id: t.id }))}
        </div>
      </article>
    );
  }
  const receipt = (h: any) => {
    const r = h?.reply || "";
    if (!r) return "";
    if (/^Today ·/.test(r))
      return [32, 30, 33, 35]
        .map((k, i) => tr[k] + " " + r.match(/\d+/g)?.[i])
        .join(" · ");
    if (r.includes("Draft ·")) return r;
    if (/^Scheduled \d+ blocks/.test(r)) return tr[34] + " · " + h.ids.length;
    if (r.startsWith("Focus timer started"))
      return tr[30] + " · " + r.match(/\d+/)?.[0] + " " + tr[45];
    if (r === "Translation unavailable") return tr[79];
    if (r === "No overdue blocks.") return tr[33] + " · 0";
    if (r === "No explicit deadlines found.") return tr[61];
    return r;
  };
  const method = (h: any) => (h.method.startsWith("Local") ? tr[66] : tr[91]);
  const workflow = last && (
    <div className="flow">
      {last.trace.filter((v:string)=>v.startsWith("Deadline conflicts")).map((v:string)=><div key={v}>{tr[77]} · {v.split("·").pop()}</div>)}
      {last.trace.filter((v:string)=>!v.startsWith("Deadline conflicts")).map((s: string, i: number) => (
        <button key={i} className={s.includes("skipped")?"skip":""} onClick={()=>change([4,7,8,5,2,1,4,3][i])}>
          {s.includes("skipped") ? "–" : d.pending && i>=5 ? <Clock3/> : <Check/>}
          {tr[[67,68,69,70,71,72,73,3][i]]}
        </button>
      ))}
    </div>
  );
  const stats = [
    [104, tasks.length, Layers3],
    [82, open.length, ListChecks],
    [33, a.late, Clock3],
    [32, a.completed, CheckCircle2],
    [83, a.focus, Clock3],
    [35, a.risk, Activity],
  ];

  const pending = d.pending,
    events = [...(d.events || [])].reverse(),
    today = day(time);
  const plusDay = (n: number) => day(Date.parse(selected) + 86400000 * n);
  const dates =
    cal === 113
      ? [selected]
      : cal === 112
        ? Array.from({ length: 7 }, (_, i) =>
            plusDay(i - new Date(selected).getUTCDay()),
          )
        : [selected];
  const stepDate = (n: number) =>
    pick(cal === 111 ? month(n) : plusDay(n * (cal === 112 ? 7 : 1)));
  const visible = tasks
    .filter(
      (t) =>
        t.title.toLowerCase().includes(taskQ.toLowerCase()) &&
        (!priority || t.priority === priority),
    )
    .sort((a, b) =>
      sort === 46 ? b.priority - a.priority : a.end.localeCompare(b.end),
    );
  const change = (i: number) => {
    if(i===12 && !d.admin) return;
    go(i);
    show("");
    window.scrollTo(0, 0);
  };
  async function refreshState() {
    if (refreshing) return;
    refresh(true);
    try {
      const fresh = await api("state");
      if (!fresh) {
        location.reload();
        return;
      }
      set(fresh);
      choose(fresh.lang);
      error(0);
    } catch {
      error(navigator.onLine ? 75 : 130);
    } finally {
      refresh(false);
    }
  }
  const taskCount = tasks.length - open.length,
    ratio = tasks.length ? Math.round((100 * taskCount) / tasks.length) : 0;
  const timer = (val: number) =>
    [Math.floor(val / 60), val % 60]
      .map((v) =>
        v.toLocaleString(locale, {
          minimumIntegerDigits: 2,
          useGrouping: false,
        }),
      )
      .join(":");
  const remaining =
    pausedBreak || Math.max(0, Math.ceil((breakEnd - time) / 1000));
  const sessions = (
    <section className="card">
      <h2>{tr[119]}</h2>
      {!d.sessions.length && empty(64)}
      {[...d.sessions]
        .reverse()
        .slice(0, 30)
        .map((s: any, i: number) => (
          <div className="entry" key={i}>
            <b>{s.title === "Focus" ? tr[30] : s.title}</b>
            <p>
              {fmt(s.start)} ·{" "}
              {
                tr[
                  s.paused
                    ? 116
                    : s.ended && s.ended < s.end
                      ? 31
                      : Date.parse(s.end) <= time
                        ? 32
                        : 107
                ]
              }{" "}
              ·{" "}
              {numbers(
                Math.floor(
                  Math.max(
                    0,
                    (Date.parse(s.paused || s.ended || s.end) -
                      Date.parse(s.start)) /
                      1000 -
                      (s.gap || 0),
                  ) / 60,
                ),
              )}{" "}
              {tr[45]}
            </p>
          </div>
        ))}
    </section>
  );
  const ops = (list: any[]) =>
    list.map((e, i) => (
      <div key={i} className="event">
        <div className="line">
          <b className="grow">{tr[operations[e.op] || 72]}</b>
          <span>
            {tr[e.status === "pending" ? 148 : e.status === "ok" ? 32 : 75]}{" "}

          </span>
        </div>
        <p>
          {fmt(e.at)} · {numbers(e.ms)} ms · {tr[138]} × {numbers(e.ids.length)}
        </p>
        {tab === 4 &&
          e.ids.map((id: string) => (
            <p key={id}>{tasks.find((t) => t.id === id)?.title}</p>
          ))}
        {tab === 4 && Number(e.status) > 0 && (
          <button onClick={() => change(5)}>{tr[75]}</button>
        )}
        {tab === 4 && (
          <div className="flow">
            {e.trace.filter((v:string)=>!v.startsWith("Deadline conflicts")).map((s: string, j: number) => (
              <div className={s.includes("skipped") ? "skip" : ""} key={j}>
                {e.status === "ok" && !s.includes("skipped") ? <Check /> : "–"}
                {tr[stages[s] || [67, 68, 69, 70, 71, 72, 73, 3][j]]}
              </div>
            ))}
          </div>
        )}
      </div>
    ));
  const todayTasks=tasks.filter(t=>t.start.startsWith(today));
  const finished=todayTasks.filter(t=>t.done).length;
  const percentDone=todayTasks.length?Math.round(100*finished/todayTasks.length):0;
  const startFocus=<button className="primary" disabled={!!left} onClick={()=>run("focus",{minutes:a.minutes})}><Play/>{lang==="en"?"Start focus":tr[30]} · {numbers(Math.min(a.next?.minutes||25,a.minutes))} {tr[45]}</button>;
  const keys=Object.keys(stages);
  const event=events[0];
  const stateList=keys.map((key,i)=>{
    if(busy && stage)return stage===key?"processing":"pending";
    if(Number(event?.status)>0)return event.trace?.includes(key)?"failed":"pending";
    const trace=last?.trace?.filter((v:string)=>!v.startsWith("Deadline conflicts"))||[];
    if(d.pending?.op==="schedule" && i>=5)return i===5?"waiting":"pending";
    return trace[i]?.includes("skipped")?"skipped":trace[i]?"completed":"pending";
  });
  const guideSteps=[
    ["Start with an overdue sample. Look at the risk score and next action.",0],
    ["Choose a goal below. Edit the text or use the microphone.",5],
    ["Submit the goal. Review the method and proposed times. Approve or cancel.",5],
    ["Open the sample course notice. No upload needed.",7],
    ["Expand Submit the portfolio and choose the date printed in the original.",7],
    ["Choose Add task. Review the time block and approve it once.",7],
    ["Check the saved schedule and use Undo before changing other tasks.",9],
    ["Review the missed block and the sample reviewer follow-up.",0],
    ["Explore the focus timer, memory and progress charts.",6],
    ["Voice Agents and Cowork require authorized workspace setup. No external message was sent.",9],
  ] as const;
  const spotlight=<section className="card spotlight">{tab===0&&<Space mode="progress" progress={percentDone/100}/>}<b><Target/>{lang==="en"?"Next best action":tr[40]}</b><h2>{a.next?.title||tr[87]}</h2><p>{a.next?fmt(a.next.start)+" · "+tr[46]+" "+numbers(a.next.priority):tr[42]}</p>{startFocus}
  {a.next && icon(27,Volume2,()=>run("speak",{text:a.next.title}))}</section>;
  const trend = (
    <section className="card weekly">
      <h2><ChartNoAxesCombined/> {lang==="en"?"Weekly progress":tr[32]+" · "+tr[62]}
      </h2>
      <div className="line series">{[32,83,36].map(k=><button key={k} aria-pressed={series===k} onClick={()=>setSeries(k)}>{tr[k]}</button>)}</div>
      <ResponsiveContainer width="100%" height={238}>
        <BarChart data={chart} margin={{top:20,right:8,left:0,bottom:0}}><CartesianGrid vertical={false} stroke="var(--border)"/><YAxis width={28} allowDecimals={false} tick={{fill:"var(--muted)"}}/>
          <XAxis dataKey="date" tick={{ fill: "var(--muted)", fontSize: 12 }} />
          <Tooltip contentStyle={{ background: "var(--bg)" }} />
          <Bar dataKey={tr[series]} fill={series===83?"var(--cyan)":"var(--violet)"} maxBarSize={42} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </section>
  );
  const logOut = () =>
    work(async () => {
      await api("logout", {});
      sessionStorage.clear();
      location.reload();
    });
  const speaker = (h: any) =>
    icon(sound ? 31 : 27, sound ? Square : Volume2, () =>
      sound ? sound.pause() : run("speak", { text: scheduleText(h) }),
    );
  const output = answer && answer.at === last?.at ? answer : last;
  const scheduleText = (h: any) =>
    [
      receipt(h),
      ...tasks
        .filter((t) => h.ids?.includes(t.id))
        .map((t) => fmt(t.start) + " · " + t.title),
    ]
      .join(". ")
      .slice(0, 500);
  const translateText = (text: string) =>
    run("translate", { text: text.slice(0, 950) }).then(() => change(5));
  const audioTools = (                              <>
                                <p>
                                  {tr[27]} → {tr[15]} → {tr[24]}
                                </p>
                                {clip && !d.studioPending && (
                                  <select
                                    value={dubLang}
                                    aria-label={tr[15]}
                                    onChange={(e) => setDubLang(e.target.value)}
                                  >
                                    {Object.entries(languages).map(
                                      ([code, name]) => (
                                        <option
                                          key={code}
                                          value={code}
                                          disabled={code === clip.lang}
                                        >
                                          {name}
                                        </option>
                                      ),
                                    )}
                                  </select>
                                )}
                                <button
                                  className="soft"
                                  disabled={
                                    !d.studioPending && (!clip || clip.lang === dubLang)
                                  }
                                  onClick={() =>
                                    work(async () => {
                                      if (
                                        !d.studioPending &&
                                        !window.confirm(
                                          tr[24]+" · "+tr[145],
                                        )
                                      )
                                        return;
                                      const data = new FormData();
                                      if (!d.studioPending) {
                                        data.append("source", clip.lang);
                                        data.append("target", dubLang);
                                        data.append(
                                          "file",
                                          new Blob(
                                            [
                                              Uint8Array.from(
                                                atob(clip.audio),
                                                (c: string) => c.charCodeAt(0),
                                              ),
                                            ],
                                            { type: "audio/wav" },
                                          ),
                                          "revision.wav",
                                        );
                                      }
                                      const response = await api(
                                        "studio",
                                        data,
                                      );
                                      set(response);
                                      if (response.audio)
                                        await playVoice(response.audio);
                                    })
                                  }
                                >
                                  {d.studioPending ? tr[89] : tr[24]}
                                </button>
                                {!clip && !d.studioPending && (
                                  <button onClick={() => change(5)}>
                                    {tr[91]}
                                  </button>
                                )}
                              </>);
  const provider = d.provider !== "configured" && (
    <p className="offline">
      {tr[66]} · Sarvam AI · {tr[d.provider === "invalid" ? 128 : 79]}
    </p>
  );

  return (
    <div
      className={
        "shell " + (thin ? "slim " : "") + (menu === "nav" ? "drawer" : "")
      }
    >
      <aside>
        {logo}
        <nav>
          {d.admin && tab===12 && <>
            <button className="active" data-tab={12} onClick={()=>document.querySelector(".admin")?.scrollIntoView()}><Activity/><span>Administration</span></button>
            <button onClick={()=>document.querySelector(".admin .insights")?.scrollIntoView({block:"center"})}><ChartNoAxesCombined/><span>Analytics</span></button>
            <button onClick={()=>{const el=document.querySelector<HTMLDetailsElement>(".system-events");if(el){el.open=true;el.scrollIntoView({block:"center"})}}}><Activity/><span>System activity</span></button>
            <button onClick={()=>document.querySelector(".tablewrap")?.scrollIntoView({block:"center"})}><UserRound/><span>Accounts</span></button>
            <button onClick={()=>document.querySelector(".hub")?.scrollIntoView()}><Layers3/><span>{tr[98]}</span></button>
          </>}
          {(d.admin?(tab===12?[0]:[12,...routes]):routes).map((i) => {
            const I = glyphs[i];
            return (
              <button
                key={i}
                data-tab={i}
                title={titleFor(i)}
                className={tab === i ? "active" : ""}
                onClick={() => change(i)}
              >
                <I />
                <span>{tab===12 && i===0 ? tr[74] : titleFor(i)}</span>
              </button>
            );
          })}
        </nav>
        <div className="profile">
          <span>{d.name[0]}</span>
          <b>{d.name}</b>
          {icon(13, LogOut, logOut)}
        </div>
      </aside>
      {menu && (
        <button
          className="scrim"
          aria-label={tr[81]}
          onClick={() => show("")}
        />
      )}
      <div className="bottom">
        {[0, 5, 1, 2].map((i) => {
          const I = glyphs[i];
          return (
            <button
              key={i}
              className={tab === i ? "active" : ""}
              onClick={() => change(i)}
            >
              <I />
              {titleFor(i)}
            </button>
          );
        })}
        {icon(17, Menu, () => show("nav"))}
      </div>
      <main>
        <header>
          {icon(17, PanelLeft, () =>
            innerWidth < 981 ? show("nav") : toggle(!thin),
          )}
          <span className="crumb">{tr[74]} /</span>
          <b>{titleFor(tab)}</b>
          {tools}
          {icon(75, RotateCw, refreshState, refreshing || busy)}
          {icon(137, Bell, () => show(menu === "events" ? "" : "events"))}
          {icon(147, UserRound, () =>
            show(menu === "account" ? "" : "account"),
          )}
        </header>
        {menu === "events" && (
          <div className="pop card">
            <h2>{tr[137]}</h2>
            {events.length ? ops(events.slice(0, 4)) : empty(64)}
            <button onClick={() => change(4)}>{tr[97]}</button>
          </div>
        )}
        {menu === "account" && (
          <div className="pop card">
            <b>{d.name}</b>
            <button onClick={() => change(10)}>{tr[99]}</button>
            <button onClick={logOut}>{tr[13]}</button>
          </div>
        )}
        {!edit && !memo && warning}
        {!busy && !err && time - saved < 2200 && (
          <div className="toast" role="status">
            <Check />
            {tr[146]}
          </div>
        )}
        {rec && (
          <div className="notice">
            <Wave rec={rec} />
            {tr[19]} {timer(Math.max(0, Math.floor((time - stamp) / 1000)))}
            {icon(139, Square, listen)}
            {icon(48, X, () => {
              discard.current = true;
              rec.stop();
            })}
          </div>
        )}
        {sound && (
          <div className="notice">
            {tr[20]}
            {icon(31, Square, () => sound.pause())}
          </div>
        )}
        <fieldset disabled={busy}>
          {busy && (
            <div role="status" className="notice">
              <RotateCw />
              {tr[stages[stage] || 18]}…{" "}
              {percent >= 0 && <progress max="100" value={percent} />}
            </div>
          )}
          {left > 0 && tab !== 6 && (
            <div className="notice">
              <Timer />
              {f.title === "Focus" ? tr[30] : f.title} · {Math.floor(left / 60)}
              :{String(left % 60).padStart(2, "0")}
              {icon(31, Square, () => run("stop"))}
            </div>
          )}
          {d.judge && <details className="judge card" open>
            <summary><Sparkles/> Explore KaryaFlow AI · 2 min <small>{d.temporaryDemo?"Private demo · 30 minutes · use sample data only":"Sample workspace · resets on sign-in"}</small></summary>
            <p><b>{guideStep+1} / 10</b>　{guideSteps[guideStep][0]}</p>
            <div className="line">
              <button disabled={!guideStep} onClick={()=>{guideTo(guideStep-1);change(guideSteps[guideStep-1][1])}}><ChevronLeft/> Back</button>
              <button className="primary guideNext" onClick={()=>{const i=(guideStep+1)%10;guideTo(i);change(guideSteps[i][1])}}>{guideStep===9?"Replay":"Next"} <ArrowRight/></button>
              <button onClick={()=>{change(5);type("I have an assignment tomorrow, an interview on Friday and a project submission next week. Help me plan and complete everything.")}}>Try a goal</button>
              <button onClick={()=>{change(5);type("రేపు exam ఉంది, శుక్రవారం interview ఉంది.");run("language",{lang:"te"})}}>తెలుగు</button>
              <button onClick={()=>{change(7);const i=d.docs.findIndex((doc:any)=>doc.name==="Sample - course office.txt");if(i>=0&&i!==d.docs.length-1)run("selectDoc",{id:String(i)})}}>Sample document</button>
              {[9,6,3,8].map(i=><button key={i} onClick={()=>change(i)}>{titleFor(i)}</button>)}
              <button className="resetDemo" onClick={()=>{if(confirm("Reset only this sample workspace?"))work(async()=>{await api("demo/reset",{});location.reload()})}}><RotateCw/> Reset Demo</button>
            </div>
          </details>}
          <div className={"page view"+tab} key={tab}>
            {refreshing ? (
              <div
                className={"skeleton sk" + tab}
                role="status"
                aria-label={tr[18]}
              >
                {Array.from(
                  { length: tab === 2 ? 35 : tab === 8 ? 7 : 6 },
                  (_, i) => (
                    <i
                      style={
                        tab === 8 ? { height: (3 + (i % 4)) * 30 } : undefined
                      }
                      key={i}
                    />
                  ),
                )}
              </div>
            ) : (
              <>
                {tab !== 0 && tab !== 1 && tab !== 3 && (
                  <h1 className="heading">{titleFor(tab)}</h1>
                )}
                {[0, 5, 7].includes(tab) && (
                  <>
                    {" "}
                    {tab === 0 && (
                      <div className="line heading welcome">
                        <div className="grow">
                          <small>
                            {fmt(day(time), {
                              weekday: "long",
                              day: "numeric",
                              month: "long",
                            })}{" "}
                            · IST
                          </small>
                          <h1>
                            {lang==="en"?["Good morning","Good afternoon","Good evening"][Number(new Date(time+19800000).getUTCHours()>=12)+Number(new Date(time+19800000).getUTCHours()>=17)]:tr[103]}, {d.name}
                          </h1>
                        </div>
                        {add()}
                      </div>
                    )}
                    <section className={"card command m" + mode}>
                      <button
                        className="voice"
                        title={tr[mode]}
                        onClick={listen}
                      >
                        <span>
                          {rec || sound ? <Square /> : <AudioLines />}
                          {tr[mode]}
                        </span>
                      </button>
                      <div className="composer">
                        <small>
                          <Sparkles /> KaryaFlow AI
                        </small>
                        <textarea
                          rows={1}
                          maxLength={2500}
                          value={q}
                          placeholder={
                            tab === 7
                              ? tr[124]
                              : prompts[Object.keys(languages).indexOf(lang)]
                          }
                          onChange={(e) => type(e.target.value)}
                          onKeyDown={(e) => {
                            if (
                              e.key === "Enter" &&
                              !e.shiftKey &&
                              !e.nativeEvent.isComposing &&
                              q.trim() &&
                              !rec
                            ) {
                              e.preventDefault();
                              run("agent", {
                                text: q,
                                intent: tab === 7 ? "question" : "",
                              });
                            }
                          }}
                        />
                        <div className="line">
                          <input
                            hidden
                            ref={picker}
                            type="file"
                            accept=".txt,.pdf,.docx,.png,.jpg,.jpeg"
                            onChange={(e) => {
                              attach(e.target.files?.[0]);
                              e.target.value = "";
                            }}
                          />
                          {icon(23, Paperclip, () => picker.current?.click())}
                          {tab === 5 && (
                            <button
                              className="chip"
                              disabled={!!rec}
                              onClick={() => listen(true)}
                            >
                              Dictate
                            </button>
                          )}
                          <span className="grow" />
                          {q && (
                            <button
                              onClick={() => run("translate", { text: q })}
                            >
                              {tr[24]}
                            </button>
                          )}
                          {icon(
                            rec || sound ? 31 : 21,
                            rec || sound ? Square : Mic,
                            listen,
                          )}
                          <button
                            className="primary"
                            aria-label={tr[22]}
                            disabled={!q.trim() || !!rec}
                            onClick={() =>
                              run("agent", {
                                text: q,
                                intent: tab === 7 ? "question" : "",
                              })
                            }
                          >
                            {lang==="en"&&tab===0?"Plan":null}<ArrowRight />
                          </button>
                        </div>
                        {tab !== 7 && <details className="quick">
                          <summary>{tr[40]} · {guide[0]}</summary>
                          <div className="examples">{guide.slice(0,7).map(label=><button key={label} onClick={()=>type(label)}>{label}</button>)}
                          <button onClick={()=>change(7)}>{tr[94]}</button>
                          <button onClick={()=>run("focus",{minutes:d.analysis.minutes})}>{tr[30]} · {d.analysis.minutes} {tr[45]}</button></div>
                        </details>}
                        {tab === 7 && file && (
                          <button
                            className="soft"
                            onClick={() => run("upload")}
                          >
                            {tr[140]}
                          </button>
                        )}
                        {(file || doc) && (
                          <div className="line attached">
                            <FileText />
                            {file?.name || doc.name}
                            {!file &&
                              " · " +
                                (doc.source === "Local" ? tr[66] : tr[94])}
                            {icon(26, X, () =>
                              file ? attach(undefined) : run("removeDoc"),
                            )}
                          </div>
                        )}
                      </div>
                    </section>
                    {tab===5 && (clip || d.studioPending) && <div className="card line">{audioTools}</div>}
                    {note && (
                      <section className="card">
                        <b>Dictate · {tr[122]}</b>
                        <p>{note}</p>
                      </section>
                    )}
                    {output?.reply && (
                      <section className="card response">
                        <small>
                          {method(output)} · {output.source}{" "}
                          {output.source &&
                            method(output) === tr[66] &&
                            tr[143]}
                        </small>
                        <div className="line">
                          <div className="grow reply">{receipt(output)}</div>
                          {speaker(output)}
                          {icon(24, Globe2, () =>
                            translateText(scheduleText(output)),
                          )}
                        </div>
                        {output.intent==="actions" && output.reply.split("\n").filter((v:string)=>v.trim()).slice(0,10).map((v:string,i:number)=>
                          <button key={i} disabled={busy || tasks.some(t=>t.title===v.trim())}
                            onClick={()=>{if(window.confirm(tr[29]+" · "+v)) run("add",{text:v.trim().slice(0,240)})}}>
                            + {v.slice(0,100)}
                          </button>)}
                        {output.reply && <button className="soft" onClick={()=>{
                          const link=document.createElement("a");
                          link.href=URL.createObjectURL(new Blob([receipt(output)],{type:"text/plain;charset=utf-8"}));
                          link.download="KaryaFlow-result.txt";link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1500)
                        }}>{tr[54]} · {tr[135]}</button>}
                        {output.improvement && (
                          <p>{output.improvement}</p>
                        )}
                        {!!output.matches && (
                          <p>
                            {tr[3]} × {output.matches}
                          </p>
                        )}
                        {output.decision?.priority && (
                          <p>
                            {tr[46]} {output.decision.priority} ·{" "}
                            {tr[35]} {output.decision.risk} · {tr[73]}{" "}
                            {output.decision.coverage}
                          </p>
                        )}
                        {tab !== 0 && tab!==5 &&
                          tasks
                            .filter((t) => output.ids?.includes(t.id))
                            .map(row)}
                        {tab!==5 && last === output && workflow}
                      </section>
                    )}
                    {tab === 5 && (
                      <>
                        <div className="line">
                          <button
                            className="soft"
                            onClick={() => {
                              type(tr[123]);
                              run("agent", {
                                text: tr[123],
                                intent: doc ? "study" : "",
                              });
                            }}
                            disabled={!doc}
                          >
                            {tr[123]}
                          </button>
                          <button
                            className="soft"
                            onClick={() => run("report")}
                          >
                            {tr[37]}
                          </button>
                          <button className="soft" onClick={() => change(7)}>
                            {tr[94]}
                          </button>
                          <button onClick={() => change(3)}>{tr[58]}</button>
                        </div>
                        <section className="card goals"><div className="line"><h2 className="grow"><ListTodo/>{tr[28]}</h2><button onClick={()=>change(2)}>{tr[2]} <ArrowRight/></button></div>
                          {!open.length && empty()}
                          {Array.from(new Set(open.map(t=>t.deadline||""))).sort().map(due=>{
                            const group=open.filter(t=>(t.deadline||"")===due);
                            return <section className="goalGroup" key={due}><div className="line"><b className="grow">{due?tr[121]+" · "+due:tr[82]}</b><small>{group.reduce((n,t)=>n+t.minutes,0)} {tr[45]}</small></div>{group.map(row)}</section>
                          })}
                        </section>
                        {history.length
                          ? history.map((h: any) => (
                              <section className="card entry" key={h.i}>
                                <small>
                                  {fmt(h.at)} · {method(h)}
                                </small>
                                <h2>{h.goal}</h2>
                                <div className="reply">{receipt(h)}</div>
                                <div className="line">
                                  {h.reply && speaker(h)}
                                  <button
                                    onClick={() => {
                                      type(h.goal);
                                      window.scrollTo(0, 0);
                                    }}
                                  >
                                    {tr[60]}
                                  </button>
                                  {icon(49, Trash2, () =>
                                    run("removeGoal", { id: String(h.i) }),
                                  )}
                                </div>
                              </section>
                            ))
                          : empty(64)}
                      </>
                    )}
                    {tab === 7 && (
                      <div className="split">
                        <section className="card">
                          <h2>{tr[125]}</h2>
                          {doc ? (
                            <>
                              <p>
                                {doc.name} ·{" "}
                                {doc.source === "Local" ? tr[66] : tr[94]}
                              </p>
                              <div className="reply preview">{doc.text}</div>
                              <h3>{english?"Source evidence":tr[68]}</h3>
                              {!d.evidence?.length && <p>{english?"No labeled fields or deadlines detected. Check the original.":tr[61]}</p>}
                              {d.evidence?.map((r:any,i:number)=><details key={doc.desk_hash+i} className="evidence">
                                <summary>{r.quote}</summary>
                                {r.action && <form onSubmit={e=>{
                                  e.preventDefault();
                                  const form=new FormData(e.currentTarget);
                                  run("add",{text:String(form.get("title")).trim(),document_key:doc.desk_hash,quote:r.quote,confirmed_due:form.get("due")==="none"?null:form.get("due")});
                                }}>
                                  <label>{tr[1]}<input required name="title" maxLength={240} defaultValue={r.quote.slice(0,240)}/></label>
                                  <label>{english?"Confirm deadline from source":tr[68]}<select required name="due" defaultValue="">
                                    <option disabled value="">{english?"Check the original before choosing":tr[68]}</option>
                                    <option value="none">{english?"No confirmed deadline":tr[61]}</option>
                                    {r.dates.map((date:string)=><option key={date}>{date}</option>)}
                                  </select></label>
                                  <button className="soft" disabled={busy}>{tr[29]} →</button>
                                </form>}
                                {!r.action && <small>{doc.name}</small>}
                              </details>)}
                            </>
                          ) : (
                            <button onClick={() => picker.current?.click()}>
                              <Paperclip />
                              PDF · TXT · DOCX · PNG · JPEG (5 MB)
                            </button>
                          )}
                        </section>
                        <section className="card">
                          <h2>{tr[68]}</h2>
                          {d.docs.map((v: any, i: number) => (
                            <button
                              disabled={i === d.docs.length - 1}
                              key={i}
                              onClick={() =>
                                run("selectDoc", { id: String(i) })
                              }
                            >
                              <FileText />
                              {v.name}
                            </button>
                          ))}
                          {doc &&
                            ["summary", "deadlines", "actions", "study"].map(
                              (intent, i) => (
                                <button
                                  className="soft"
                                  disabled={!!file}
                                  key={i}
                                  onClick={() =>
                                    run("agent", { text: tr[120 + i], intent })
                                  }
                                >
                                  {tr[120 + i]}
                                  <ArrowRight />
                                </button>
                              ),
                            )}
                        </section>
                      </div>
                    )}
                  </>
                )}
                {tab===0 && <div className="dashboard">
                  <Coach key={d.name} data={d} time={time} focus={startFocus} lang={lang} tr={tr}/>
                  <div className="stats pulse">{spotlight}
                    <section className="card metric"><b><CheckCircle2/>{tr[0]}</b><strong>{finished}/{todayTasks.length}</strong><div className="meter" style={{background:"conic-gradient(var(--violet) "+percentDone+"%,var(--border) 0)"}}><b>{percentDone}%</b></div><small>{tr[32]}</small></section>
                    <section className="card metric"><b><Timer/>{tr[30]}</b><strong>{numbers(a.focus)} <small>{tr[45]}</small></strong><button onClick={()=>change(6)}>{tr[93]} <ArrowRight/></button></section>
                    <section className="card metric"><b><Activity/>{tr[35]}</b><strong style={{color:a.risk>=60?"var(--red)":"var(--cyan)"}}>{a.risk}<small>/100</small></strong><button onClick={()=>change(8)}>{tr[33]} · {a.late}<ArrowRight/></button></section>
                  </div>
                  <div className="agendaGrid"><div>
                    <section className="card schedule"><div className="line"><h2 className="grow"><CalendarDays/>{lang==="en"?"Today’s schedule":tr[0]}</h2><button onClick={()=>{pick(today);change(2)}}>{tr[2]} <ArrowRight/></button></div>
                    {todayTasks.length?todayTasks.map(t=><div key={t.id} className={"timeRow "+(t.id===a.next?.id?"current":"")}><time>{t.start.slice(11,16)} – {t.end.slice(11,16)}</time>{row(t)}</div>):empty()}</section>
                    <section className="card next recovery"><b><Zap/>{tr[38]}</b><span>{tr[33]} · {a.late} · {tr[36]} · {a.delays}</span>
                    {a.late>0 && <button onClick={()=>run("reschedule")}><RotateCw/>{tr[71]}</button>}
                    <label className="line" title={tr[39]}><input type="checkbox" checked={!!d.auto} onChange={()=>run("auto")}/>{tr[44]}</label>
                    <button onClick={()=>run("report")}><ChartNoAxesCombined/>{tr[37]}</button></section>
                  </div>{trend}</div>
                  <div className="split"><section className="card"><h2>{tr[82]} · {open.length}</h2>{open.slice(0,5).map(t=><button className="pendingLink" key={t.id} onClick={()=>change(1)}>{t.title}<small>{t.deadline||fmt(t.end)}</small></button>)}{!open.length&&empty()}</section><section className="card"><h2>{tr[97]}</h2>{events.length?ops(events.slice(0,3)):empty(64)}</section></div>
                </div>}
                {tab===5 && <div className="agentRail">
                  <section className="card"><h2><Layers3/>{tr[97]}</h2>
                  <Space mode="live" states={stateList} index={inspect} pick={inspectNode}/>
                  <div className="liveKeys">{keys.map((k,i)=><button key={k} aria-pressed={inspect===i} onClick={()=>inspectNode(i)}>{tr[stages[k]]} · {stateList[i]}</button>)}</div>
                  <p>{explanations[[1,2,3,4,5,7,8,9][inspect]]}</p>
                  {busy?<p role="status">{tr[stages[stage]||18]}…</p>:events[0]&&Number(events[0].status)>0?ops(events.slice(0,1)):last?<details open><summary>{tr[63]} · {fmt(last.at)}</summary>{workflow}</details>:empty(64)}
                  <button onClick={()=>change(4)}>{tr[4]} <ArrowRight/></button></section>{spotlight}
                  <section className="card"><h2>{titleFor(9)}</h2><p>{tr[82]} · {open.length}</p><button onClick={()=>change(9)}>{deskLabels[4]} · {deskLabels[7]} <ArrowRight/></button></section>
                </div>}
                {tab===8 && (
                  <>
                    <div className="stats">
                      {stats.map(([k, n, I]: any) => (
                        <div className="card" key={k}>
                          <span>
                            <I />
                          </span>
                          <div>
                            <p>
                              {tr[k]}
                              {k === 32 && " · " + tr[0]}
                            </p>
                            <strong>{numbers(n)}</strong>{" "}
                            {k === 35 ? "/100" : k === 83 ? tr[45] : ""}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="split">
                      <section className="card">
                        <div className="line">
                          <h2 className="grow">{tr[28]}</h2>
                          {icon(1, ArrowRight, () => go(1))}
                        </div>
                        {open.length?open.map(row):empty()}
                        <div className="line">
                          <b>
                            {tr[105]} · {numbers(ratio)}%
                          </b>
                          <progress max={100} value={ratio} />
                        </div>
                      </section>
                      <section className="card next">
                        <small>
                          <Zap />
                          {tr[40]}
                        </small>
                        <h2>{a.next?.title || tr[87]}</h2>
                        {a.next && (
                          <button
                            onClick={() =>
                              run("speak", {
                                text: fmt(a.next.start) + " · " + a.next.title,
                              })
                            }
                          >
                            <Volume2 />
                            {tr[27]}
                          </button>
                        )}
                        <p>
                          {tr[33]} · {numbers(a.late)}　{tr[36]} ·{" "}
                          {numbers(a.delays)}
                        </p>
                        <button
                          className="primary"
                          disabled={!!left}
                          onClick={() => run("focus", { minutes: a.minutes })}
                        >
                          <Play />
                          {tr[30]} ·{" "}
                          {numbers(Math.min(a.next?.minutes || 25, a.minutes))}{" "}
                          {tr[45]}
                        </button>
                        {a.late > 0 && (
                          <button onClick={() => run("reschedule")}>
                            <RotateCw />
                            {tr[71]} · {numbers(a.late)}
                          </button>
                        )}
                        <button onClick={() => run("report")}>
                          <ChartNoAxesCombined />
                          {tr[37]}
                        </button>
                        <label className="line">
                          <input
                            type="checkbox"
                            checked={!!d.auto}
                            onChange={() => run("auto")}
                          />
                          {tr[38]}
                        </label>
                        <p>
                          {tr[39]} {d.autoAt && fmt(d.autoAt)}
                        </p>
                      </section>
                    </div>
                    <div className="split">
                      {trend}
                      <section className="card">
                        <h2>{tr[106]}</h2>
                        {open.length
                          ? open
                              .filter(
                                (t) =>
                                  t.end >=
                                  new Date(time + 19800000)
                                    .toISOString()
                                    .slice(0, 19),
                              )
                              .slice(0, 4)
                              .map((t) => (
                                <button
                                  key={t.id}
                                  onClick={() => {
                                    pick(t.start.slice(0, 10));
                                    change(2);
                                  }}
                                >
                                  {t.title} · {fmt(t.end)}
                                </button>
                              ))
                          : empty()}
                      </section>
                    </div>
                      <div className="split">
                        {sessions}
                        <section className="card">
                          <h2>
                            {tr[35]} · {numbers(a.risk)}/100
                          </h2>
                          {[
                            [33, a.late, 20], [106, +a.near, 15], [136, Math.min(3,a.complex_count), 5],
                            [36, a.delays, 10],
                            [82, Math.max(0, open.length - 3), 5],
                            [134, a.missed, 5],
                            [133, a.short, 5],
                            [132, +open.some((t) => t.urgent), 30],
                          ].map(([k, n, w]) => (
                            <div className="entry" key={k}>
                              {tr[k]} {k===136?" ≥ 45":k===106?" ≤ 6h":""} {k === 82 ? " > 3" : ""} · {numbers(n)} ×{" "}
                              {w}
                            </div>
                          ))}
                          {last?.reply && <p>{receipt(last)}</p>}
                        </section>
                      </div>
                  </>
                )}
                {tab === 1 && (
                  <>
                    <div className="line heading">
                      <h1 className="grow">{tr[92]}</h1>
                      {add()}
                    </div>

                    <div className="line filters">
                      <input
                        placeholder={tr[57]}
                        value={taskQ}
                        onChange={(e) => filter(e.target.value)}
                      />
                      <select
                        aria-label={tr[46]}
                        onChange={(e) => limit(+e.target.value)}
                        value={priority}
                      >
                        {[0, 1, 2, 3].map((k) => (
                          <option key={k} value={k}>
                            {tr[46]} · {k || tr[110]}
                          </option>
                        ))}
                      </select>
                      <select
                        aria-label={tr[109]}
                        value={sort}
                        onChange={(e) => order(+e.target.value)}
                      >
                        {[131, 46].map((k) => (
                          <option key={k} value={k}>
                            {tr[109]} · {tr[k]}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="board">
                      {[34, 107, 33, 32].map((k) => {
                        const list = visible.filter((t) => status(t) === k);
                        return (
                          <section
                            onDragOver={(e) => {
                              if (k !== 33) e.preventDefault();
                            }}
                            onDrop={(e) => {
                              const t = tasks.find(
                                (t) =>
                                  t.id === e.dataTransfer.getData("text/plain"),
                              );
                              if (!t || t.done || status(t) === k) return;
                              if (k === 32) run("complete", { id: t.id });
                              else if (status(t) === 33) editing(t);
                              else
                                run("progress", {
                                  id: t.id,
                                  custom: k === 107,
                                });
                            }}
                            className={"lane s" + k}
                            key={k}
                          >
                            <h2>
                              {tr[k]} <em>{numbers(list.length)}</em>
                            </h2>
                            {list.length ? list.map(row) : empty(61)}
                          </section>
                        );
                      })}
                    </div>
                  </>
                )}
                {tab === 2 && (
                  <>
                    <div className="line">
                      {[111, 112, 113].map((k) => (
                        <button
                          className={cal === k ? "primary" : "soft"}
                          key={k}
                          onClick={() => view(k)}
                        >
                          {tr[k]}
                        </button>
                      ))}
                    </div>
                    <div className={cal === 111 ? "split" : "calendar"}>
                      <section className="card">
                        <div className="line">
                          <h2 className="grow">
                            {fmt(selected, { month: "long", year: "numeric" })}
                          </h2>
                          {icon(55, ChevronLeft, () => stepDate(-1))}
                          <button onClick={() => pick(day(time))}>
                            {tr[0]}
                          </button>
                          {icon(56, ChevronRight, () => stepDate(1))}
                        </div>
                        {cal === 111 && (
                          <div className="days">
                            {Array.from({ length: 7 }, (_, i) => (
                              <p key={i}>
                                {fmt(day(Date.UTC(2026, 0, 4 + i)), {
                                  weekday: "short",
                                })}
                              </p>
                            ))}
                            {Array.from({ length: start }, (_, i) => (
                              <span key={i} />
                            ))}
                            {Array.from({ length: count }, (_, i) => {
                              const date =
                                  selected.slice(0, 8) +
                                  String(i + 1).padStart(2, "0"),
                                n = tasks.filter((t) =>
                                  t.start.startsWith(date),
                                ).length;
                              return (
                                <button
                                  key={date}
                                  className={
                                    date === selected
                                      ? "chosen"
                                      : date === day(time)
                                        ? "today"
                                        : ""
                                  }
                                  onClick={() => pick(date)}
                                >
                                  {numbers(i + 1)}
                                  {!!n && <em>● {numbers(n)}</em>}
                                </button>
                              );
                            })}
                          </div>
                        )}
                        <a href="/api/calendar">
                          <Download />
                          {tr[54]} ICS
                        </a>
                      </section>
                      <div>
                        {dates.map((date) => (
                          <section className="card agenda" key={date}>
                            <small>
                              {fmt(date, {
                                weekday: "long",
                                day: "numeric",
                                month: "long",
                              })}{" "}
                              · IST
                            </small>
                            {tasks
                              .filter(
                                (t) =>
                                  t.start.startsWith(date) ||
                                  t.end.startsWith(date),
                              )
                              .map(row)}
                            {d.sessions
                              .filter((v: any) => v.start.startsWith(date))
                              .map((v: any, i: number) => (
                                <p key={i}>
                                  {tr[30]} · {fmt(v.start)} ·{" "}
                                  {v.title === "Focus" ? tr[30] : v.title}
                                </p>
                              ))}
                            {add(date)}
                          </section>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {tab === 3 && (
                  <>
                    <div className="line heading">
                      <h1 className="grow">{tr[58]}</h1>
                      <label className="line">
                        <input
                          type="checkbox"
                          checked={d.memory}
                          onChange={() => run("memory")}
                        />
                        {tr[3]}
                      </label>
                      <button
                        disabled={!d.history.length}
                        onClick={() => run("forget")}
                      >
                        <Trash2 />
                        {tr[59]}
                      </button>
                    </div>
                    <div className="input">
                      <Search />
                      <input
                        placeholder={tr[57]}
                        value={search}
                        onChange={(e) => find(e.target.value)}
                      />
                    </div>
                    <section className="card entry">
                      <h2>
                        {tr[141]} · {languages[lang as keyof typeof languages]}
                      </h2>
                      <p>
                        {tr[36]} · {numbers(a.delays)}　{tr[144]} ·{" "}
                        {tasks.filter((t) => t.done && t.done <= t.end).length}
                      </p>
                      {tasks
                        .filter((t) =>
                          t.title.toLowerCase().includes(search.toLowerCase()),
                        )
                        .map((t) => (
                          <div key={t.id} className="line entry">
                            <b>{t.title}</b>

                            {tr[status(t)]} · {t.minutes} {tr[45]}{" "}
                            {t.done && t.done <= t.end && tr[144]}
                          </div>
                        ))}
                    </section>
                    <div className="history">
                      {history.map((h: any) => (
                        <section className="card" key={h.i}>
                          <small>
                            <History />
                            {fmt(h.at)} · {method(h)}
                          </small>
                          <h2>{h.goal}</h2>
                          <p className="reply">{receipt(h)}</p>
                          <div className="line">
                            <button
                              onClick={() => {
                                type(h.goal);
                                change(5);
                              }}
                            >
                              <RotateCw />
                              {tr[60]}
                            </button>
                            {icon(50, Pencil, () => remember(h))}
                            {icon(49, Trash2, () =>
                              run("removeGoal", { id: String(h.i) }),
                            )}
                            <button
                              onClick={() =>
                                run("translate", { text: h.goal }).then(() =>
                                  change(5),
                                )
                              }
                            >
                              {tr[24]}
                            </button>
                          </div>
                        </section>
                      ))}
                    </div>
                    {!history.length && empty(search ? 61 : 64)}
                  </>
                )}
                {tab === 4 && (
                  <section className="card">
                    {events.length ? ops(events) : workflow || empty(64)}
                  </section>
                )}
                {tab === 6 && (
                  <div className="split">
                    <section className="card studio"><Space mode="focus" progress={left&&f?1-left/Math.max(1,(Date.parse(f.end)-Date.parse(f.start))/1000):0}/>
                      <small>
                        <Timer />
                        {tr[remaining ? 116 : 30]} · {tr[83]} {numbers(a.focus)}{" "}
                        {tr[45]}
                      </small>
                      <h2>
                        {left
                          ? f.title === "Focus"
                            ? tr[30]
                            : f.title
                          : remaining
                            ? tr[116]
                            : tr[30]}
                      </h2>
                      <div className="clock" style={{"--arc":left?Math.min(100,100*left/Math.max(1,(Date.parse(f.end)-Date.parse(f.start))/1000))+"%":"100%"} as React.CSSProperties}>
                        {timer(left || remaining || duration * 60)}
                      </div>
                      {left ? (
                        <div className="line">
                          <button
                            className="primary"
                            onClick={() => run(f.paused ? "resume" : "pause")}
                          >
                            {tr[f.paused ? 117 : 116]}
                          </button>
                          <button onClick={() => run("stop")}>{tr[118]}</button>
                        </div>
                      ) : remaining ? (
                        <div className="line">
                          <button
                            onClick={() => {
                              if (pausedBreak) {
                                rest(Date.now() + pausedBreak * 1000);
                                hold(0);
                              } else hold(remaining);
                            }}
                          >
                            {tr[pausedBreak ? 117 : 116]}
                          </button>
                          <button
                            onClick={() => {
                              rest(0);
                              hold(0);
                            }}
                          >
                            {tr[118]}
                          </button>
                        </div>
                      ) : (
                        <>
                          {(breakEnd || (f && !f.ended)) && <p>{tr[32]} ✓</p>}
                          <select
                            aria-label={tr[138]}
                            value={target}
                            onChange={(e) => select(e.target.value)}
                          >
                            <option value="">{tr[30]}</option>
                            {open.map((t) => (
                              <option value={t.id} key={t.id}>
                                {t.title}
                              </option>
                            ))}
                          </select>
                          <label>
                            {tr[45]}
                            <input
                              type="number"
                              min={5}
                              max={180}
                              value={duration}
                              onChange={(e) => minutes(+e.target.value)}
                            />
                          </label>
                          <div className="line">
                            <button
                              className="primary"
                              disabled={
                                duration < 5 ||
                                duration > 180 ||
                                !Number.isInteger(duration)
                              }
                              onClick={() =>
                                run("focus", {
                                  id: target,
                                  custom: true,
                                  minutes: duration,
                                })
                              }
                            >
                              <Play />
                              {tr[30]}
                            </button>
                            {[5, 15].map((n, i) => (
                              <button
                                key={n}
                                onClick={() => rest(Date.now() + 60000 * n)}
                              >
                                {tr[114 + i]} · {n}
                              </button>
                            ))}
                          </div>
                        </>
                      )}
                    </section>
                    {sessions}
                  </div>
                )}
                {tab === 9 && <>
                  {d.undoId && <button disabled={busy} onClick={()=>{if(window.confirm("Undo last schedule change?"))run("undo",{id:d.undoId})}}><RotateCw/> Undo last schedule change</button>}
                  <div className="line"><button className="soft" onClick={()=>{
                    const body=tasks.map(t=>[t.done?"✓":"□",t.start,t.title,t.deadline||""].join(" ")).join("\n");
                    const link=document.createElement("a");
                    link.href=URL.createObjectURL(new Blob([body],{type:"text/plain;charset=utf-8"}));
                    link.download="KaryaFlow-plan.txt";link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1500);
                  }} disabled={!tasks.length}>{tr[54]} · {tr[28]}</button><a href="/api/calendar">{tr[54]} · {tr[2]}</a></div>
                  <TaskExport tasks={tasks}/><ExecutionDesk labels={deskLabels} title={titleFor(9)} key={lang} data={d} onChange={set} disabled={busy}/>
                </>}
                {tab === 12 && d.admin && (
                  <>
                    <AdminOverview/>
                    {provider}
                    <small>{tr[145]}</small>
                    <div className="hub">
                      {[
                        "105B",
                        "Token Factory",
                        "Bulbul",
                        "Translate",
                        "Saaras",
                        "Prism",
                        "Vision",
                        "Dictate",
                        "Content Studio",
                        "Voice Agents",
                        "Cowork",
                      ].map((k, i) => {
                        const v = d.hub[k],
                          emb = k === "Token Factory" ? d.hub.Embeddings : null,
                          manual = i >= 9,
                          I = [
                            Brain,
                            Layers3,
                            AudioLines,
                            Globe2,
                            Mic,
                            ListChecks,
                            FileText,
                            Mic,
                            AudioLines,
                            Bot,
                            Activity,
                          ][i];
                        const ok =
                          v?.success > 0 &&
                          /^(2\d\d|completed|partially_completed)$/.test(
                            v.status,
                          );
                        const label = manual
                          ? labels[0]
                          : v?.status === "processing"
                            ? tr[18]
                            : ok
                              ? labels[1]
                              : v
                                ? labels[2]
                                : d.provider !== "configured"
                                  ? tr[79]
                                  : labels[3];
                        return (
                          <section key={k} className="card">
                            <div className="line">
                              <I />
                              <b className="grow">
                                {
                                  [
                                    "Sarvam 105B",
                                    "Token Factory",
                                    "Bulbul",
                                    "Mayura / Translate",
                                    "Saaras",
                                    "Sarvam Prism",
                                    "Document AI",
                                    "Dictate",
                                    "Content Studio",
                                    "Voice Agents",
                                    "Cowork",
                                  ][i]
                                }
                              </b>
                            </div>
                            <p>
                              <span className={ok ? "ok" : v ? "bad" : ""}>
                                {label}
                              </span>{" "}
                              {v &&
                                (/^\d+$/.test(v.status)
                                  ? "HTTP " + v.status
                                  : v.status === "completed"
                                    ? ""
                                    : v.status)}
                            </p>
                            <h3>
                              {
                                tr[
                                  [
                                    70, 73, 27, 24, 21, 46, 94, 122, 123, 91,
                                    37,
                                  ][i]
                                ]
                              }
                            </h3>
                            <p>
                              {tr[65]} · {numbers(v?.success || 0)}　{tr[126]} ·{" "}
                              {numbers(v?.failed || 0)} {!!(v?.success||v?.failed)&&<small> · {numbers(Math.round(100*(v.success||0)/((v.success||0)+(v.failed||0))))}% {tr[65]}</small>} {v?.latencyMs!=null && <small> · {numbers(v.latencyMs)} ms</small>}
                            </p>
                            <p>
                              {tr[142]} ·{" "}
                              {v?.lastSuccess ? fmt(v.lastSuccess) : "—"}
                            </p>
                            <p>
                              {tr[15]} ·{" "}
                              {v?.languages
                                ?.map(
                                  (l: string) =>
                                    languages[l as keyof typeof languages] || l,
                                )
                                .join(" · ") || "—"}
                            </p>
                            {emb && (
                              <p>
                                EmbeddingGemma 2 · {tr[65]} {emb.success} ·{" "}
                                {tr[126]} {emb.failed || 0}
                              </p>
                            )}
                            {manual ? (
                              <p>
                                {k === "Voice Agents"
                                  ? "Karya Coach"
                                  : "Cowork"}{" "}
                                · HTTPS · README.md
                              </p>
                            ) : k === "Content Studio" ? (
audioTools
                            ) : (
                              <button
                                className="soft"
                                onClick={() =>
                                  work(async () => {
                                    const state = await api("state");
                                    set(state);
                                    if (state.provider !== "configured")
                                      throw Error(
                                        state.provider === "invalid"
                                          ? "128"
                                          : "79",
                                      );
                                    if (k === "Saaras" || k === "Dictate") {
                                      change(5);
                                      await listen(k === "Dictate");
                                      return;
                                    }
                                    const data = new FormData();
                                    data.append("product", k);
                                    set(await api("check", data));
                                  })
                                }
                              >
                                {tr[127]}
                                {(k === "Saaras" || k === "Dictate") && <Mic />}
                              </button>
                            )}
                          </section>
                        );
                      })}
                    </div>
                  </>
                )}
                {tab === 10 && (
                  <div className="card settings"><small>{tr[147]}</small>
                    <h2>{d.name}</h2>
                    <p>{tr[141]}</p>
                    <section><h3>{tr[14]} · {tr[15]}</h3>{tools}</section>
                    <button onClick={() => run("memory")}>
                      {tr[3]} {d.memory ? "✓" : "–"}
                    </button>
                    <button onClick={() => run("auto")}>
                      {tr[38]} {d.auto ? "✓" : "–"}
                    </button>
                    <details className="preferences"><summary><Clock3/> {english?"Work hours & check-ins":tr[30]+" · "+tr[38]} · IST</summary>
                      <form key={JSON.stringify(d.preferences)} onSubmit={e=>{
                        e.preventDefault();
                        const preferences=Object.fromEntries(Array.from(new FormData(e.currentTarget),([key,v])=>[key,Number(v)]));
                        run("preferences",{preferences});
                      }}>
                      <small>{english?"Choose a work window of at least 3 hours. Check-ins appear on Overview only. Equal quiet hours disable silence.":tr[38]}</small>
                      {([["start","Work starts",7,0,23],["end","Work ends",23,1,24],["focus","Focus minutes",25,5,60],["quiet","Quiet from",22,0,23],["resume","Resume at",7,0,23]] as const).map(([key,label,v,min,max])=><label key={key}>{label}<input type="number" required min={min} max={max} name={key} defaultValue={d.preferences?.[key]??v}/></label>)}
                      <label>Check-in snooze<select name="interval" defaultValue={d.preferences?.interval??0}>{[0,30,60,120,240].map(v=><option key={v} value={v}>{v?v+" "+tr[45]:"Off"}</option>)}</select></label>
                      <button disabled={busy} className="soft"><Check/> {english?"Save preferences":tr[50]}</button>
                      <button type="button" disabled={busy||!d.preferences} onClick={()=>{if(window.confirm(tr[52]))run("preferences")}}>{english?"Reset":tr[52]}</button>
                      </form>
                    </details>
                    <button className="reviewTour" onClick={()=>{replayTour(true);stepTour(0)}}>{how}</button>
                    <button onClick={install ? installNow : () => change(11)}>{tr[100]}</button>
                    <button onClick={logOut}>{tr[13]}</button>
                  </div>
                )}
                {tab === 11 && (
                  <div className="card">
                    <h2>KaryaFlow AI · PWA</h2>
                    <div role="status" data-install={isInstalled?"installed":install?"ready":installation}>
                      {isInstalled ? "✓ Installed" : install ?
                        <button className="primary" onClick={installNow}>{tr[100]}</button> :
                        installation==="accepted" ? <p>Installation requested · {tr[100]}</p> : installation==="waiting" ? <progress/> :
                        <><p>{tr[129]}</p>{english && <p>Chrome or Edge → Menu → Install KaryaFlow AI, when available.</p>}{(/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform==="MacIntel" && navigator.maxTouchPoints>1)) && <p>Safari → Share → Add to Home Screen</p>}</>}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
          {pending && (
            <div className="overlay">
              <section className="card">
                <h2>{["schedule","proposal"].includes(pending.op) ? tr[148] : tr[52]}</h2>
                {pending.op==="schedule" && <div className="planReview">
                  <b>{english?"Review schedule":tr[2]} · {pending.method}</b>
                  {pending.notice && <p role="status">{pending.notice}</p>}
                  {pending.slots.map((slot:any)=><p key={slot.id}><strong>{slot.title}</strong><br/>{fmt(slot.start)} · {slot.minutes} {tr[45]} · {tr[46]} {slot.priority}{slot.deadline && " · "+slot.deadline}</p>)}
                  {pending.plan?.text?.startsWith("Draft ·") && <pre>{pending.plan.text}</pre>}
                  <small>{english?"Approve within 10 minutes or cancel to revise.":tr[48]+" / "+tr[148]}</small>
                </div>}
                {pending.op === "proposal" && (
                  <p>
                    {pending.source} · {pending.action}
                  </p>
                )}
                <p>
                  {pending.op === "forget"
                    ? tr[58]
                    : pending.op === "removeDoc"
                      ? doc?.name
                      : pending.label}
                </p>
                <div className="line">
                  <button onClick={() => run("cancel")}>
                    {tr[["schedule","proposal"].includes(pending.op) ? 48 : 53]}
                  </button>
                  <button
                    className="primary"
                    onClick={() => run("approve", { id: pending.nonce })}
                  >
                    {tr[["schedule","proposal"].includes(pending.op) ? 148 : 49]}
                  </button>
                </div>
              </section>
            </div>
          )}
          {(edit || memo) && (
            <div className="overlay">
              <form
                className="card auth"
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  const v = Object.fromEntries(new FormData(e.currentTarget));
                  if (
                    !String(v.text).trim() ||
                    !e.currentTarget.checkValidity()
                  )
                    return error(76);
                  if (memo)
                    run("editGoal", { text: v.text, id: String(memo.i) });
                  else
                    run(edit.id ? "edit" : "add", {
                      ...v,
                      id: edit.id || "",
                      parent: edit.parent || "",
                      start: v.start || null,
                    });
                }}
              >
                <h2>{tr[memo || edit?.id ? 50 : 29]}</h2>
                <label>
                  {tr[84]}
                  <input
                    name="text"
                    autoFocus
                    required
                    maxLength={memo ? 2500 : 240}
                    defaultValue={memo?.goal || edit?.title}
                  />
                </label>
                {edit && (
                  <>
                    <label>
                      {tr[43]} · IST ({tr[44]})
                      <input
                        type="datetime-local"
                        name="start"
                        defaultValue={edit.start?.slice(0, 16)}
                      />
                    </label>
                    <label>
                      {tr[45]}
                      <input
                        name="minutes"
                        type="number"
                        min="5"
                        max="180"
                        required
                        defaultValue={edit.minutes || 25}
                      />
                    </label>
                    <label>
                      {tr[46]} · 1 → 3
                      <input
                        name="priority"
                        required
                        type="number"
                        min="1"
                        max="3"
                        defaultValue={edit.priority || 2}
                      />
                    </label>
                  </>
                )}
                {warning}
                <button className="primary">{tr[47]}</button>
                <button
                  type="button"
                  onClick={() => {
                    editing(undefined);
                    remember(undefined);
                    error(0);
                  }}
                >
                  {tr[48]}
                </button>
              </form>
            </div>
          )}
        </fieldset>
      </main>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
if ("serviceWorker" in navigator && location.port !== "5173")
  navigator.serviceWorker.register("/sw.js",{updateViaCache:"none"}).catch(()=>console.warn("Offline shell unavailable"));
