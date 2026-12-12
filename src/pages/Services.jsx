import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Services() {
  const [showCertificates, setShowCertificates] = useState(false);
  const [showUtilities, setShowUtilities] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);
  const [showSocialSchemes, setShowSocialSchemes] = useState(false);

  const certificateData = [
    { name: "మీసేవ పోర్టల్", en: "Meeseva 2.0", service: "కులం, ఆదాయ ధృవీకరణ పత్రాలు", link: "https://onlineap.meeseva.gov.in/" },
    { name: "ఆధార్ సేవలు", en: "Aadhaar Services", service: "అప్‌డేట్ మరియు డౌన్‌లోడ్", link: "https://uidai.gov.in/" },
    { name: "ఓటరు నమోదు", en: "Voter Services", service: "కొత్త ఓటరు కార్డు / మార్పులు", link: "https://voters.eci.gov.in/" },
    { name: "రేషన్ కార్డ్ సేవలు", en: "Ration Card", service: "బియ్యం కార్డు స్టేటస్", link: "https://aepos.ap.gov.in/SRC_Trans_Int" },
    { name: "జనన/మరణ ధృవీకరణ", en: "Birth/Death Certificate", service: "మున్సిపల్ సర్టిఫికెట్లు", link: "http://ubd.ap.gov.in:8080/UBDMIS/getSTBirDetails.do?pstcode=28&style=bluetheme" },
    { name: "పాన్ కార్డ్", en: "PAN Card", service: "కొత్త పాన్ కార్డు దరఖాస్తు", link: "https://onlineservices.proteantech.in/paam/endUserRegisterContact.html" }
  ];

  const utilityData = [
    { name: "విద్యుత్ బిల్లు", en: "Electricity Bill", service: "APCPDCL బిల్లు చెల్లింపు", link: "https://www.apcpdcl.in/" },
    { name: "నీటి పన్ను", en: "Water Tax", service: "మున్సిపల్ పన్ను చెల్లింపు", link: "https://cdma.ap.gov.in/services/payments/" },
    { name: "ఆస్తి పన్ను", en: "Property Tax", service: "ఇంటి పన్ను వివరాలు", link: "https://cdma.ap.gov.in/services/payments/" },
    { name: "గ్యాస్ సిలిండర్", en: "Gas Booking", service: "HP / Indane / Bharat Gas", link: "https://www.mylpg.in/" }
  ];

  const emergencyData = [
    { name: "పోలీస్", en: "Police", number: "100 / 112" },
    { name: "అంబులెన్స్", en: "Ambulance", number: "108" },
    { name: "అగ్నిమాపక దళం", en: "Fire Station", number: "101" },
    { name: "మహిళా హెల్ప్‌లైన్", en: "Women Helpline", number: "181 / 1091" },
    { name: "రైతు భరోసా కేంద్రం", en: "RBK Support", number: "155251" },
    { name: "దిశ హెల్ప్‌లైన్", en: "Disha App Support", number: "1090" }
  ];

  const socialSchemesData = [
  
  { 
    name: "ఎన్టీఆర్ భరోసా పెన్షన్", 
    en: "NTR bharosa pension", 
    benefit: "నెలకు ₹3,000 పెన్షన్", 
    eligibility: "వృద్ధులు, వితంతువులు, వికలాంగులు", 
    link: "https://sspensions.ap.gov.in/" 
  },
  { 
    name: "పిఎం స్వనిధి - ఆత్మనిర్భర్ నిధి", 
    en: "PM SVANidhi - AtmaNirbhar Nidh", 
    benefit: "₹10,000 వడ్డీ లేని రుణం", 
    eligibility: "చిరు వ్యాపారులు మరియు హస్తకళాకారులు", 
    link: "https://pmsvanidhi.mohua.gov.in/" 
  },
  { 
    name: "కాపు నేస్తం", 
    en: "Kapu Nestham", 
    benefit: "ఏడాదికి ₹15,000 ఆర్థిక సాయం", 
    eligibility: "45-60 ఏళ్ల కాపు మహిళలు", 
    link: "https://gsws-nbm.ap.gov.in/" 
  },
  { 
    name: "తల్లికి వందనం", 
    en: "Thalliki Vandanam", 
    benefit: "ఏడాదికి ₹15,000 సహాయం", 
    eligibility: "బడికి వెళ్లే పిల్లల తల్లులకు", 
    link: "https://pmsuryaghar.gov.in/" 
  },
  { 
    name: "ఆడబిడ్డ నిధి", 
    en: "Aadabidda Nidhi", 
    benefit: "నెలకు ₹1,500 ఆర్థిక సాయం", 
    eligibility: "18 నుండి 59 ఏళ్ల మహిళలు", 
    link: "https://gsws-nbm.ap.gov.in/" 
  },
  { 
    name: "ఉచిత బస్సు ప్రయాణం", 
    en: "Free Bus Travel for Women", 
    benefit: "ఆర్టీసీ బస్సుల్లో ఉచిత ప్రయాణం", 
    eligibility: "రాష్ట్రంలోని మహిళలందరికీ", 
    link: "https://www.apsrtc.ap.gov.in/" 
  },
  { 
    name: "చంద్రన్న బీమా", 
    en: "Chandranna Bima", 
    benefit: "ప్రమాద బీమా సౌకర్యం", 
    eligibility: "అసంఘటిత రంగ కార్మికులు", 
    link: "https://www.bima.ap.gov.in/" 
  }
];

  return (
    <div className="min-h-screen bg-teal-50 font-sans w-full pb-10 text-left">
      
      {/* Header  */}
      <header className="bg-teal-700 text-white p-4 shadow-lg flex items-center justify-between w-full">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-2xl hover:scale-110 transition p-1 bg-white/20 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </Link>
          <div className="flex flex-col text-left">
            <h1 className="text-4xl font-bold font-teluguTitle leading-none">ప్రభుత్వ సేవలు</h1>
            <span className="text-xs uppercase tracking-widest opacity-80 font-bold">Govt Services</span>
          </div>
        </div>
      </header>

      <main className="w-full space-y-4 p-4 text-left">
        
        {/* Welcome Card */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border-b-4 border-teal-700">
          <h2 className="text-3xl font-bold text-gray-800 font-teluguTitle leading-tight">మీకు అవసరమైన ప్రభుత్వ సేవలు</h2>
          <p className="text-sm text-gray-400 uppercase font-bold">Essential Government & Utility Services</p>
          <p className="text-2xl text-gray-600 mt-1 font-teluguBody leading-relaxed">ధృవీకరణ పత్రాలు మరియు బిల్లుల చెల్లింపు ఇక్కడ సులభం.</p>
          <p className="text-sm text-gray-400">Access certificates and pay bills easily here</p>
        </div>

        <div className="space-y-4">
          
          {/* 1. CERTIFICATES TOGGLE */}
          <div onClick={() => setShowCertificates(!showCertificates)} className={`p-6 rounded-3xl shadow-sm flex flex-col border transition-all cursor-pointer group ${showCertificates ? 'bg-teal-600 border-teal-600 text-white' : 'bg-white border-gray-100'}`}>
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-6">
                <span className="text-6xl group-hover:scale-110 transition-transform">📄</span>
                <div className="text-left">
                  <h3 className={`text-3xl font-bold font-teluguTitle leading-tight ${showCertificates ? 'text-white' : 'text-gray-800'}`}>ధృవీకరణ పత్రాలు</h3>
                  <p className={`text-sm uppercase font-bold ${showCertificates ? 'text-teal-100' : 'text-gray-400'}`}>Certificates & IDs</p>
                </div>
              </div>
              <span className="font-black text-xl">{showCertificates ? '▲' : '↗'}</span>
            </div>
            {showCertificates && (
              <div className="mt-8 overflow-x-auto bg-white rounded-2xl text-gray-800 shadow-xl" onClick={(e) => e.stopPropagation()}>
                <table className="w-full text-left border-collapse">
                  <thead className="bg-teal-50 text-teal-700 uppercase text-xs font-black tracking-widest">
                    <tr>
                      <th className="text-xl p-5 border-b">సేవ (Service)</th>
                      <th className="text-xl p-5 border-b">వివరణ (Description)</th>
                      <th className="text-xl p-5 border-b">లింక్</th>
                    </tr>
                  </thead>
                  <tbody>
                    {certificateData.map((item, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-teal-50 transition-colors text-left">
                        <td className="p-5 flex flex-col">
                          <span className="font-bold font-teluguTitle text-3xl text-gray-800 leading-tight">{item.name}</span>
                          <span className="text-xs text-gray-400 font-bold uppercase">{item.en}</span>
                        </td>
                        <td className="p-5 font-bold font-teluguBody text-2xl text-gray-600">{item.service}</td>
                        <td className="text-lg p-5"><a href={item.link} target="_blank" rel="noreferrer" className="text-teal-600 font-black hover:underline">Open ↗</a></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* 2. UTILITIES TOGGLE */}
          <div onClick={() => setShowUtilities(!showUtilities)} className={`p-6 rounded-3xl shadow-sm flex flex-col border transition-all cursor-pointer group ${showUtilities ? 'bg-teal-600 border-teal-600 text-white' : 'bg-white border-gray-100'}`}>
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-6">
                <span className="text-6xl group-hover:scale-110 transition-transform">💳</span>
                <div className="text-left">
                  <h3 className={`text-3xl font-bold font-teluguTitle leading-tight ${showUtilities ? 'text-white' : 'text-gray-800'}`}>బిల్లుల చెల్లింపు</h3>
                  <p className={`text-sm uppercase font-bold ${showUtilities ? 'text-teal-100' : 'text-gray-400'}`}>Utility Bills</p>
                </div>
              </div>
              <span className="font-black text-xl">{showUtilities ? '▲' : '↗'}</span>
            </div>
            {showUtilities && (
              <div className="mt-8 overflow-x-auto bg-white rounded-2xl text-gray-800 shadow-xl" onClick={(e) => e.stopPropagation()}>
                <table className="w-full text-left border-collapse">
                  <thead className="bg-teal-50 text-teal-700 uppercase text-xs font-black tracking-widest">
                    <tr>
                      <th className="text-xl p-5 border-b">బిల్లు రకం (Bill Type)</th>
                      <th className="text-xl p-5 border-b">వెబ్‌సైట్</th>
                    </tr>
                  </thead>
                  <tbody>
                    {utilityData.map((item, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-teal-50 transition-colors text-left">
                        <td className="p-5 flex flex-col">
                          <span className="font-bold font-teluguTitle text-3xl text-gray-800 leading-tight">{item.name}</span>
                          <span className="text-xs text-gray-400 font-bold uppercase">{item.service}</span>
                        </td>
                        <td className="p-5"><a href={item.link} target="_blank" rel="noreferrer" className="bg-teal-100 text-teal-700 px-4 py-2 rounded-xl font-black">Pay Now ↗</a></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        
         {/* SOCIAL WELFARE SCHEMES TOGGLE */}
        <div 
          onClick={() => setShowSocialSchemes(!showSocialSchemes)} 
          className={`p-6 rounded-3xl shadow-sm flex flex-col border transition-all cursor-pointer group ${showSocialSchemes ? 'bg-teal-600 border-teal-600 text-white' : 'bg-white border-gray-100'}`}
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-6">
              <span className="text-6xl group-hover:scale-110 transition-transform">🤝</span>
              <div className="text-left">
                <h3 className={`text-3xl font-bold font-teluguTitle leading-tight ${showSocialSchemes ? 'text-white' : 'text-gray-800'}`}>ప్రభుత్వ పథకాలు</h3>
                <p className={`text-sm uppercase font-bold ${showSocialSchemes ? 'text-teal-100' : 'text-gray-400'}`}>Welfare Schemes</p>
              </div>
            </div>
            <span className="font-black text-xl">{showSocialSchemes ? '▲' : '↗'}</span>
          </div>

          {showSocialSchemes && (
            <div className="mt-8 overflow-x-auto bg-white rounded-2xl text-gray-800 shadow-xl border border-teal-200" onClick={(e) => e.stopPropagation()}>
              <table className="w-full text-left border-collapse">
                <thead className="bg-teal-50 text-teal-700 uppercase text-xs font-black tracking-widest">
                  <tr>
                    <th className="text-xl p-5 border-b">పథకం (Scheme)</th>
                    <th className="text-xl p-5 border-b text-teal-700">ప్రయోజనం (Benefit)</th>
                    <th className="text-xl p-5 border-b">అర్హత (Eligibility)</th>
                    <th className="text-xl p-5 border-b">లింక్</th>
                  </tr>
                </thead>
                <tbody>
                  {socialSchemesData.map((item, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-teal-50 transition-colors text-left">
                      <td className="p-5 flex flex-col">
                        <span className="font-bold font-teluguTitle text-3xl text-gray-800 leading-tight">{item.name}</span>
                        <span className="text-xs text-gray-400 font-bold uppercase">{item.en}</span>
                      </td>
                      <td className="p-5 font-bold font-teluguBody text-2xl text-teal-800">{item.benefit}</td>
                      <td className="p-5 font-bold font-teluguBody text-2xl text-gray-600">{item.eligibility}</td>
                      <td className="p-5">
                        <a href={item.link} target="_blank" rel="noreferrer" className="bg-teal-100 text-teal-700 px-4 py-2 rounded-xl font-black hover:bg-teal-700 hover:text-white transition-all inline-block">
                          Apply ↗
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

          {/* 3. EMERGENCY CONTACTS TOGGLE */}
          <div onClick={() => setShowEmergency(!showEmergency)} className={`p-6 rounded-3xl shadow-sm flex flex-col border transition-all cursor-pointer group ${showEmergency ? 'bg-red-600 border-red-600 text-white' : 'bg-white border-gray-100'}`}>
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-6">
                <span className="text-6xl group-hover:scale-110 transition-transform">📞</span>
                <div className="text-left">
                  <h3 className={`text-3xl font-bold font-teluguTitle leading-tight ${showEmergency ? 'text-white' : 'text-gray-800'}`}>అత్యవసర నంబర్లు</h3>
                  <p className={`text-sm uppercase font-bold ${showEmergency ? 'text-red-100' : 'text-red-500'}`}>Emergency Contacts</p>
                </div>
              </div>
              <span className="font-black text-xl">{showEmergency ? '▲' : '↗'}</span>
            </div>
            {showEmergency && (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4" onClick={(e) => e.stopPropagation()}>
                {emergencyData.map((item, index) => (
                  <div key={index} className="bg-white p-5 rounded-2xl border-2 border-red-50 flex items-center justify-between shadow-sm">
                    <div className="text-left">
                      <h4 className="text-3xl font-bold font-teluguTitle text-gray-800">{item.name}</h4>
                      <p className="text-xs font-bold text-gray-400 uppercase">{item.en}</p>
                    </div>
                    <span className="text-3xl font-black text-red-600">{item.number}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}