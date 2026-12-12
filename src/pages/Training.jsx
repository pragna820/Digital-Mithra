import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function DigitalTraining() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(null);

  
  const tutorialDatabase = {
    // Basic Digital Skills 
    "గూగుల్ ఖాతా సృష్టించడం": { link: "https://www.youtube.com/watch?v=dF7f5wWmBnQ", steps: [{ s: "Gmail యాప్ ఓపెన్ చేసి 'Add account' నొక్కండి.", en: "Open Gmail and tap Add account" }, { s: "'Create account' ఎంచుకుని మీ పేరు ఇవ్వండి.", en: "Select Create account" }, { s: "కొత్త పాస్‌వర్డ్ సెట్ చేయండి.", en: "Set a new password" }] },
    "ప్లే స్టోర్ వాడకం": { link: "https://youtu.be/DHiMTi926-8?si=5niMAV2WG8zLIAj", steps: [{ s: "Play Store లో మీకు కావాల్సిన యాప్ వెతకండి.", en: "Search for the app" }, { s: "'Install' బటన్ నొక్కి డౌన్‌లోడ్ చేయండి.", en: "Click Install" }, { s: "యాప్ అప్‌డేట్స్ చూసుకోండి.", en: "Check for updates" }] },
    "తెలుగు టైపింగ్": { link: "https://youtu.be/Zl1TXOEQDjw?si=Uw_Xp8sGX5h2mJHT", steps: [{ s: "Gboard సెట్టింగ్స్‌లో 'Languages' ఎంచుకోండి.", en: "Go to Settings > Languages" }, { s: "Telugu (ABC -> తెలుగు) యాడ్ చేయండి.", en: "Add Telugu keyboard" }, { s: "ఇంగ్లీష్ లో టైప్ చేస్తే తెలుగులో మారుతుంది.", en: "Type in English to get Telugu" }] },
    "స్మార్ట్ ఫోన్ సెట్టింగ్స్": { link: "https://www.youtube.com/watch?v=vO-FwS1FzXk", steps: [{ s: "సెట్టింగ్స్ యాప్ ఓపెన్ చేయండి.", en: "Open Settings App" }, { s: "Wi-Fi మరియు మొబైల్ డేటా ఆన్ చేయడం నేర్చుకోండి.", en: "Turn on Wi-Fi and Data" }, { s: "డిస్ప్లే బ్రైట్‌నెస్ సర్దుబాటు చేయండి.", en: "Adjust Brightness" }] },
    "ఇంటర్నెట్ బ్రౌజింగ్": { link: "https://www.youtube.com/watch?v=U3B2pTzP_5Y", steps: [{ s: "Chrome బ్రౌజర్ ఓపెన్ చేయండి.", en: "Open Chrome" }, { s: "సెర్చ్ బార్‌లో సమాచారం వెతకండి.", en: "Type in search bar" }, { s: "నమ్మకమైన సైట్లు మాత్రమే చూడండి.", en: "Use trusted websites" }] },
    // Digital Payments
    "యూపీఐ (UPI) వాడకం": { link: "https://youtu.be/ysYqOh7CIUg?si=Wf7DDlPiGcimduSf", steps: [{ s: "PhonePe/GPay ఓపెన్ చేసి QR స్కాన్ చేయండి.", en: "Scan QR" }, { s: "అమౌంట్ ఎంటర్ చేసి పేమెంట్ నొక్కండి.", en: "Enter amount and Pay" }, { s: "మీ UPI పిన్ ఎంటర్ చేయండి.", en: "Enter UPI PIN" }] },
    "మొబైల్ బ్యాంకింగ్": { link: "https://youtu.be/aQpE60yR4VU?si=2DdICdZFQOaMul02", steps: [{ s: "మీ బ్యాంక్ యాప్ డౌన్‌లోడ్ చేయండి.", en: "Download Bank App" }, { s: "బ్యాలెన్స్ ఎంక్వైరీ చూడండి.", en: "Check Balance" }, { s: "పని అయ్యాక 'Logout' చేయండి.", en: "Always Logout" }] },
    "విద్యుత్ & గ్యాస్ బిల్లులు": { link: "https://youtu.be/zWGZDT4dGP8?si=evArARtAxZ_euS09", steps: [{ s: "బిల్లు విభాగానికి వెళ్ళండి.", en: "Go to Bills section" }, { s: "సర్వీస్ నంబర్ ఇచ్చి అమౌంట్ చూడండి.", en: "Check amount with Service No" }, { s: "డబ్బులు చెల్లించి రిసీప్ట్ తీసుకోండి.", en: "Pay and take receipt" }] },
    "టికెట్ బుకింగ్": { link: "https://youtu.be/xsnf3dARssQ?si=Yzb-OKCKFFr6URYH", steps: [{ s: "ప్రయాణ తేదీ, గమ్యం ఎంచుకోండి.", en: "Select date and destination" }, { s: "సీటు సెలెక్ట్ చేసుకోండి.", en: "Select seat" }, { s: "పేమెంట్ పూర్తి చేయండి.", en: "Complete payment" }] },
    "ఆన్‌లైన్ షాపింగ్": { link: "https://youtu.be/DZmeWpxaBTI?si=M7WYbxmzgdLBUvBb", steps: [{ s: "వస్తువును వెతికి రివ్యూలు చూడండి.", en: "Search item and check reviews" }, { s: "'Add to Cart' నొక్కండి.", en: "Add to cart" }, { s: "మీ అడ్రస్ ఇచ్చి ఆర్డర్ చేయండి.", en: "Provide address and order" }] },
    // Govt App Training
    "దిశ యాప్ (Disha App)": { link: "https://youtu.be/Q1qPo3b9b2g?si=gTU9udTirtB5VOPr", steps: [{ s: "Disha SOS యాప్ ఇన్‌స్టాల్ చేయండి.", en: "Install Disha App" }, { s: "కాంటాక్ట్ నంబర్లు యాడ్ చేయండి.", en: "Add contacts" }, { s: "అపదలో ఫోన్ షేక్ చేయండి.", en: "Shake phone in danger" }] },
    "ఈ-క్రాప్ నమోదు": { link: "https://youtu.be/uqp1zYhHozA?si=TP_4Cr--jJ2NN9EB", steps: [{ s: "పొలం వద్ద ఫోటో క్యాప్చర్ చేయాలి.", en: "Capture photo at farm" }, { s: "సర్వే నంబర్ వెరిఫై చేయండి.", en: "Verify survey number" }, { s: "ఈ-కేవైసీ పూర్తి చేయండి.", en: "Complete e-KYC" }] },
    "డిజీలాకర్ (DigiLocker)": { link: "https://youtu.be/_MM6JQMIG-U?si=8nd1p6eg6MKmJ2q1", steps: [{ s: "ఆధార్ తో లాగిన్ అవ్వండి.", en: "Login with Aadhaar" }, { s: "సర్టిఫికెట్లు డౌన్‌లోడ్ చేయండి.", en: "Download certificates" }, { s: "వీటిని ఒరిజినల్ లాగే వాడవచ్చు.", en: "Use as valid originals" }] },
    "ఉమాంగ్ (UMANG)": { link: "https://youtu.be/lcU6fjEdg3k?si=jOQvTaE6yCGpOFpX", steps: [{ s: "ఒకే యాప్‌లో అన్ని సేవలు చూడండి.", en: "Access all services in one app" }, { s: "PF బ్యాలెన్స్ చెక్ చేయండి.", en: "Check PF Balance" }, { s: "పథకాలకు దరఖాస్తు చేయండి.", en: "Apply for schemes" }] },
    "మీసేవ ఆన్‌లైన్": { link: "https://youtu.be/5-tA_XR8Mpk?si=uBbLwf-VuKqgBiLX", steps: [{ s: "పోర్టల్‌లో యూజర్ ఐడి సృష్టించండి.", en: "Create User ID" }, { s: "డాక్యుమెంట్లు అప్‌లోడ్ చేయండి.", en: "Upload documents" }, { s: "స్టేటస్ చెక్ చేయండి.", en: "Check status" }] },
    // Cyber Security
    "ఓటీపీ (OTP) భద్రత": { link: "https://youtu.be/8wiJ81QjuBQ?si=tjs5A65FssOumCDe", steps: [{ s: "ఎవరికీ ఓటీపీ చెప్పకండి.", en: "Never share OTP" }, { s: "బ్యాంక్ వారు ఫోన్‌లో అడగరని గుర్తించండి.", en: "Banks never call for OTP" }, { s: "ఓటీపీ మెసేజ్ జాగ్రత్తగా చదవండి.", en: "Read OTP message carefully" }] },
    "స్పామ్ మెసేజ్ గుర్తింపు": { link: "https://youtu.be/0azg32gtFIA?si=HNxslOredY1mJAVP", steps: [{ s: "డబ్బులు గెలిచారనే మెసేజ్ నమ్మకండి.", en: "Don't trust winning messages" }, { s: "తెలియని లింకులు నొక్కకండి.", en: "Don't click unknown links" }, { s: "వ్యక్తిగత వివరాలు పంపకండి.", en: "Don't send personal info" }] },
    "స్ట్రాంగ్ పాస్‌వర్డ్": { link: "https://www.youtube.com/watch?v=w74m9C72o_M", steps: [{ s: "పేరు, ఫోన్ నంబర్ వాడకండి.", en: "Don't use name or phone" }, { s: "నంబర్లు మరియు గుర్తులు వాడండి.", en: "Use numbers and symbols" }, { s: "పాస్‌వర్డ్ తరచుగా మార్చండి.", en: "Change password regularly" }] },
    "ఏటీఎం (ATM) భద్రత": { link: "https://youtu.be/gQEN1OC-FtM?si=vdGkL4zMUcYysR8M", steps: [{ s: "ATM పిన్ ఎవరికీ చెప్పకండి.", en: "Never share ATM PIN" }, { s: "కీప్యాడ్ ను కవర్ చేయండి.", en: "Cover the keypad" }, { s: "సహాయం కోసం అపరిచితులను అడగకండి.", en: "Don't ask strangers for help" }] },
    "సోషల్ మీడియా సేఫ్టీ": { link: "https://youtu.be/StBNLx03FMM?si=DW8_lleJUQlTKAOI", steps: [{ s: "సోషల్ మీడియా ప్రైవసీ చెక్ చేయండి.", en: "Check Privacy settings" }, { s: "అపరిచితులకు ఫోటోలు కనిపించనీకండి.", en: "Limit photo visibility" }, { s: "టూ-స్టెప్ వెరిఫికేషన్ ఆన్ చేయండి.", en: "Turn on 2-step verification" }] }
  };

  const trainingCategories = [
    {
      category: "ప్రాథమిక నైపుణ్యాలు (Basic Digital Skills)",
      icon: "📱",
      modules: [
      
        { title: "గూగుల్ ఖాతా సృష్టించడం", sub: "Create Google Account", desc: "కొత్త ఈమెయిల్ ఐడిని ఎలా తయారు చేయాలి?" },
        { title: "ప్లే స్టోర్ వాడకం", sub: "Play Store Usage", desc: "ప్లే స్టోర్ నుండి సురక్షితంగా యాప్స్ డౌన్‌లోడ్ చేయడం." },
        { title: "తెలుగు టైపింగ్", sub: "Telugu Typing", desc: "కీబోర్డ్‌లో తెలుగులో మెసేజ్‌లు పంపడం." },
        { title: "స్మార్ట్ ఫోన్ సెట్టింగ్స్", sub: "Phone Settings", desc: "వైఫై, డేటా మరియు డిస్ప్లే సెట్టింగ్స్ మార్చడం." },
        { title: "ఇంటర్నెట్ బ్రౌజింగ్", sub: "Web Browsing", desc: "గూగుల్‌లో సమాచారం వెతకడం ఎలా?" }
      ]
    },
    {
      category: "ఆన్‌లైన్ ఆర్థిక లావాదేవీలు (Digital Payments)",
      icon: "🏦",
      modules: [
        { title: "యూపీఐ (UPI) వాడకం", sub: "Using PhonePe/GPay", desc: "డబ్బులు పంపడం మరియు స్కాన్ చేసి పే చేయడం." },
        { title: "మొబైల్ బ్యాంకింగ్", sub: "Mobile Banking", desc: "మీ బ్యాంక్ యాప్ ద్వారా బ్యాలెన్స్ చూడటం." },
        { title: "విద్యుత్ & గ్యాస్ బిల్లులు", sub: "Utility Payments", desc: "ఇంటి నుండే కరెంట్ మరియు గ్యాస్ బిల్లులు కట్టడం." },
        { title: "టికెట్ బుకింగ్", sub: "Ticket Booking", desc: "IRCTC మరియు APSRTC టికెట్లు బుక్ చేయడం." },
        { title: "ఆన్‌లైన్ షాపింగ్", sub: "E-Commerce", desc: "అమెజాన్/ఫ్లిప్‌కార్ట్ లో ఆర్డర్ చేయడం ఎలా?" }
      ]
    },
    {
      category: "ప్రభుత్వ సేవలు (Government App Training)",
      icon: "🏛️",
      modules: [
        { title: "దిశ యాప్ (Disha App)", sub: "Women Safety", desc: "అపదలో ఉన్నప్పుడు దిశ యాప్ ఎలా వాడాలి?" },
        { title: "ఈ-క్రాప్ నమోదు", sub: "e-Crop Registration", desc: "పంట వివరాలను ఆన్‌లైన్‌లో నమోదు చేయడం." },
        { title: "డిజీలాకర్ (DigiLocker)", sub: "Digital Documents", desc: "సర్టిఫికెట్లు ఫోన్‌లో భద్రపరుచుకోవడం." },
        { title: "ఉమాంగ్ (UMANG)", sub: "All-in-One Govt App", desc: "కేంద్ర ప్రభుత్వ పథకాల వివరాలు." },
        { title: "మీసేవ ఆన్‌లైన్", sub: "Meeseva Online", desc: "కుల/ఆదాయ ధృవీకరణ పత్రాల స్టేటస్ చూడటం." }
      ]
    },
    {
      category: "సైబర్ భద్రత (Cyber Security & Safety)",
      icon: "🔐",
      modules: [
        { title: "ఓటీపీ (OTP) భద్రత", sub: "OTP Safety", desc: "ఎవరికీ ఓటీపీ చెప్పకూడదని నేర్చుకోండి." },
        { title: "స్పామ్ మెసేజ్ గుర్తింపు", sub: "Spam Detection", desc: "మోసపూరిత లింకులను ఎలా గుర్తించాలి?" },
        { title: "స్ట్రాంగ్ పాస్‌వర్డ్", sub: "Strong Passwords", desc: "మీ అకౌంట్‌లకు గట్టి పాస్‌వర్డ్ పెట్టడం." },
        { title: "ఏటీఎం (ATM) భద్రత", sub: "ATM Security", desc: "ఏటీఎం దగ్గర పిన్ (PIN) భద్రత." },
        { title: "సోషల్ మీడియా సేఫ్టీ", sub: "Privacy Settings", desc: "ఫేస్‌బుక్/వాట్సాప్ ప్రైవసీ సెట్టింగ్స్." }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 text-left">
      <main className="p-4 space-y-6">
        
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-all group flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="text-xl font-bold text-amber-600">వెనుకకు (Back)</span>
        </button>

        {/*WELCOME HEADER */}
        <div className="bg-amber-500 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-5xl font-black font-teluguTitle mb-2">డిజిటల్ శిక్షణ కేంద్రం</h2>
            <p className="text-xl font-bold opacity-90 uppercase">Digital Training Center</p>
            <p className="mt-2 text-xl font-teluguBody leading-relaxed max-w-2xl">మొబైల్ ఫోన్ మరియు ఇంటర్నెట్‌ వాడకం నేర్చుకోండి.</p>
          </div>
          <span className="absolute -right-10 -bottom-10 text-[10rem] opacity-20 rotate-12">🎓</span>
        </div>

        {/* CATEGORIES LOOP*/}
        {trainingCategories.map((cat, idx) => (
          <section key={idx} className="space-y-6" style={{ marginTop: '2rem' }}>
            <div className="flex items-center gap-4 border-l-8 border-amber-500 pl-4">
              
              <span className="text-5xl">{cat.icon}</span>
              <div className="text-left">
                <h3 className="text-4xl font-black font-teluguTitle text-gray-800 leading-tight">{cat.category}</h3>
                <div className="h-1 w-24 bg-gray-200 mt-1"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cat.modules.map((module, mIdx) => (
                <div 
                  key={mIdx}
                  onClick={() => setActiveStep(module.title)}
                  className="bg-white p-6 rounded-[2.5rem] border border-gray-100 hover:shadow-2xl hover:border-amber-300 transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div className="text-left">
                    <h4 className="text-3xl font-bold font-teluguTitle text-gray-800 group-hover:text-amber-600 transition-colors">{module.title}</h4>
                    <p className="text-s font-black text-gray-400 uppercase tracking-tighter mb-3">{module.sub}</p>
                    <p className="text-xl text-gray-500 font-teluguBody leading-snug">{module.desc}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-amber-600 text-xl font-black">ప్రారంభించండి (Start) ↗</span>
                    <span className="bg-gray-100 text-[15px] font-bold px-2 py-1 rounded text-gray-400">5 MINS</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>

      {/*MODAL */}
      {activeStep && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-3xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
            <div className="bg-amber-500 p-6 text-white flex justify-between items-center">
              <h3 className="text-3xl font-black font-teluguTitle">{activeStep} - శిక్షణ</h3>
              <button onClick={() => setActiveStep(null)} className="text-3xl font-black">&times;</button>
            </div>
            <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
              {/* VIDEO BUTTON SECTION */}
              <div className="bg-amber-50 border-2 border-dashed border-amber-300 p-6 rounded-3xl text-center">
                <span className="text-5xl block mb-4">📺</span>
                <p className="text-xl font-bold text-amber-900 mb-4 font-teluguBody">వీడియో ద్వారా నేర్చుకోవడానికి ఇక్కడ క్లిక్ చేయండి</p>
                <a 
                  href={tutorialDatabase[activeStep]?.link} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="bg-red-600 text-white px-8 py-4 rounded-2xl font-black text-lg shadow-lg hover:bg-red-700 transition-all inline-block"
                >
                  Watch on YouTube ↗
                </a>
              </div>
              {/* STEPS */}
              <div className="space-y-4">
                {tutorialDatabase[activeStep]?.steps.map((s, i) => (
                  <div key={i} className="flex gap-4 items-start bg-gray-50 p-4 rounded-2xl">
                    <span className="bg-amber-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-black shrink-0">{i+1}</span>
                    <div>
                      <p className="text-2xl font-bold font-teluguBody text-gray-800">{s.s}</p>
                      <p className="text-s text-gray-400 font-bold uppercase">{s.en}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => setActiveStep(null)} className="w-full bg-amber-600 text-white py-4 rounded-2xl font-black text-2xl">పూర్తయింది (Done)</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}