import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Farmer() {
  const [selectedCity, setSelectedCity] = useState("Guntur");
  const [weather, setWeather] = useState({ temp: "--", desc: "లోడింగ్...", icon: "⌛" });
  
  // State to toggle 
  const [showMandi, setShowMandi] = useState(false);
  const [showFertilizer, setShowFertilizer] = useState(false);
  const [showSchemes, setShowSchemes] = useState(false);
  const [showProtection, setShowProtection] = useState(false);

  const mandiPrices = [
    { crop: "మిర్చి (Chilli)", variety: "Teja / AC", price: "₹185", trend: "up", change: "+2" },
    { crop: "వరి (Paddy)", variety: "BPT / Sona", price: "₹23", trend: "down", change: "-1" },
    { crop: "పసుపు (Turmeric)", variety: "Duggirala", price: "₹142", trend: "stable", change: "0" },
    { crop: "మొక్కజొన్న (Maize)", variety: "Hybrid", price: "₹21", trend: "up", change: "+1" },
    { crop: "టమోటా (Tomato)", variety: "Local", price: "₹45", trend: "up", change: "+5" },
    { crop: "ఉల్లిపాయ (Onion)", variety: "Nasik", price: "₹35", trend: "down", change: "-2" },
    { crop: "పత్తి (Cotton)", variety: "Long Staple", price: "₹75", trend: "stable", change: "0" },
    { crop: "మినుములు (Black Gram)", variety: "Urad", price: "₹95", trend: "up", change: "+3" },
    { crop: "పెసలు (Green Gram)", variety: "Local", price: "85", trend: "up", change: "+4" },
    { crop: "వేరుశనగ (Groundnut)", variety: "G-7", price: "68", trend: "down", change: "-2" },
    { crop: "నిమ్మ (Lemon)", variety: "Local", price: "55", trend: "up", change: "+10" },
  ];

  const fertilizerData = [
    { name: "యూరియా (Urea)", company: "IFFCO / KRIBHCO", price: "₹266", bag: "45 KG", subsidy: "Available" },
    { name: "డి.ఎ.పి (DAP)", company: "Coromandel / PPL", price: "₹1,350", bag: "50 KG", subsidy: "Available" },
    { name: "పొటాష్ (MOP)", company: "IPL", price: "₹1,700", bag: "50 KG", subsidy: "Limited" },
    { name: "కాంప్లెక్స్ (20:20:0:13)", company: "Gromor", price: "₹1,250", bag: "50 KG", subsidy: "Available" },
    { name: "కాంప్లెక్స్ (28:28:0)", company: "Gromor / IFFCO", price: "₹1,450", bag: "50 KG", subsidy: "Available" },
    { name: "కాంప్లెక్స్ (10:26:26)", company: "IFFCO", price: "₹1,470", bag: "50 KG", subsidy: "Available" },
    { name: "కాంప్లెక్స్ (12:32:16)", company: "IFFCO", price: "₹1,450", bag: "50 KG", subsidy: "Available" },
    { name: "కాంప్లెక్స్ (14:35:14)", company: "Gromor", price: "₹1,500", bag: "50 KG", subsidy: "Available" },
    { name: "సూపర్ ఫాస్ఫేట్ (SSP)", company: "Coromandel", price: "₹600", bag: "50 KG", subsidy: "Available" },
    { name: "లిక్విడ్ యూరియా (Nano)", company: "IFFCO", price: "₹240", bag: "500 ML", subsidy: "N/A" },
    { name: "జింక్ సల్ఫేట్ (Zinc)", company: "Aries / Local", price: "₹650", bag: "10 KG", subsidy: "N/A" },
    { name: "మెగ్నీషియం సల్ఫేట్", company: "Local", price: "₹450", bag: "25 KG", subsidy: "N/A" },
    { name: "బోరాన్ (Boron)", company: "Aries", price: "₹250", bag: "1 KG", subsidy: "N/A" },
    { name: "సల్ఫర్ (Bentonite)", company: "Gromor", price: "₹750", bag: "10 KG", subsidy: "Available" },
    { name: "అమ్మోనియం ఫాస్ఫేట్", company: "Factamfos", price: "₹1,150", bag: "50 KG", subsidy: "Available" },
    { name: "కాల్షియం నైట్రేట్", company: "Mahadhan", price: "₹1,200", bag: "25 KG", subsidy: "N/A" },
    { name: "నైట్రోజన్ (19:19:19)", company: "WSF", price: "₹150", bag: "1 KG", subsidy: "N/A" },
    { name: "పొటాషియం నైట్రేట్ (13:0:45)", company: "WSF", price: "₹180", bag: "1 KG", subsidy: "N/A" },
    { name: "లిక్విడ్ DAP (Nano)", company: "IFFCO", price: "₹600", bag: "500 ML", subsidy: "N/A" },
    { name: "బోన్ మీల్ (Bone Meal)", company: "Organic", price: "₹800", bag: "50 KG", subsidy: "N/A" },
    { name: "వర్మీకంపోస్ట్ (Vermicompost)", company: "Local", price: "₹400", bag: "50 KG", subsidy: "Available" },
    { name: "వేప పిండి (Neem Cake)", company: "Organic", price: "₹700", bag: "40 KG", subsidy: "N/A" },
    { name: "కాపర్ సల్ఫేట్ (Copper)", company: "Blue Vitriol", price: "₹350", bag: "1 KG", subsidy: "N/A" },
    { name: "మాంగనీస్ సల్ఫేట్", company: "Micronutrient", price: "₹400", bag: "5 KG", subsidy: "N/A" },
    { name: "ఫెర్రస్ సల్ఫేట్ (Iron)", company: "Local", price: "₹300", bag: "10 KG", subsidy: "N/A" }
  ];

  const cropProtectionData = [
  { crop: "మిర్చి (Chilli)", problem: "తామర పురుగు (Thrips)", solution: "నీమ్ ఆయిల్ లేదా ఎసిఫేట్ పిచికారీ చేయండి", en: "Spray Neem Oil or Acephate" },
  { crop: "వరి (Paddy)", problem: "కాండం తొలిచే పురుగు (Stem Borer)", solution: "కార్టాప్ హైడ్రోక్లోరైడ్ గుళికలు వేయండి", en: "Apply Cartap Hydrochloride granules" },
  { crop: "పత్తి (Cotton)", problem: "గులాబీ రంగు పురుగు (Pink Bollworm)", solution: "ఫెరోమోన్ ట్రాప్స్ ఏర్పాటు చేయండి", en: "Install Pheromone Traps" },
  { crop: "టమోటా (Tomato)", problem: "ఆకు మాడు తెగులు (Early Blight)", solution: "మాంకోజెబ్ లేదా కాపర్ ఆక్సిక్లోరైడ్", en: "Spray Mancozeb or Copper Oxychloride" },
  { crop: "నిమ్మ (Lemon)", problem: "క్యాంకర్ తెగులు (Canker)", solution: "స్ట్రెప్టోసైక్లిన్ మరియు కాపర్ మిశ్రమం", en: "Apply Streptocycline + Copper mixture" },
  { crop: "పొగాకు (Tobacco)", problem: "ఆకు తినే పురుగు (Caterpillar)", solution: "క్లోరిపైరిఫాస్ పిచికారీ చేయండి", en: "Spray Chlorpyrifos" },
  { crop: "వేరుశనగ (Groundnut)", problem: "వేరు కుళ్ళు తెగులు (Root Rot)", solution: "ట్రైకోడెర్మా విరిడితో విత్తన శుద్ధి", en: "Seed treatment with Trichoderma viride" },
  { crop: "మొక్కజొన్న (Maize)", problem: "కత్తెర పురుగు (Fall Armyworm)", solution: "ఎమామెక్టిన్ బెన్జోయేట్ వాడండి", en: "Use Emamectin Benzoate" },
  { crop: "అరటి (Banana)", problem: "పనామా విల్ట్ (Panama Wilt)", solution: "కార్బండిజం ద్రావణాన్ని మొదళ్ళలో పోయండి", en: "Drench soil with Carbendazim solution" },
  { crop: "మామిడి (Mango)", problem: "తేనెమంచు పురుగు (Hopper)", solution: "ఇమిడాక్లోప్రిడ్ పిచికారీ చేయండి", en: "Spray Imidacloprid" },
  { crop: "మినుము (Urad Dal)", problem: "పల్లాకు తెగులు (Yellow Mosaic)", solution: "తెల్లదోమ నివారణకు మందులు వాడండి", en: "Control Whitefly using insecticides" },
  { crop: "కూరగాయలు (Vegetables)", problem: "నులిపురుగులు (Nematodes)", solution: "వేప పిండిని భూమిలో కలపండి", en: "Mix Neem Cake in the soil" },
  { crop: "వంకాయ (Brinjal)", problem: "కాయ తొలిచే పురుగు (Fruit Borer)", solution: "పురుగు సోకిన కాయలను తీసివేయండి", en: "Remove infested fruits & spray Coragen" },
  { crop: "ఉల్లి (Onion)", problem: "నేల కుళ్ళు (Purple Blotch)", solution: "సాఫ్ (SAAF) పిచికారీ చేయండి", en: "Spray SAAF fungicide" },
  { crop: "బెండ (Okra)", problem: "బూజు తెగులు (Powdery Mildew)", solution: "నీటిలో కరిగే గంధకం (Sulphur) వాడండి", en: "Use Wettable Sulphur" }
];

  const govtSchemes = [
    
    { 
      name: "పిఎం కిసాన్", 
      en: "PM-Kisan", 
      benefit: "ఏడాదికి ₹6,000 నగదు బదిలీ (3 విడతలలో)", 
      eligibility: "భూమి ఉన్న రైతులందరూ", 
      link: "https://pmkisan.gov.in/" 
    },
    { 
      name: "ఉచిత పంటల బీమా", 
      en: "Free Crop Insurance", 
      benefit: "పంట నష్టానికి పూర్తి పరిహారం", 
      eligibility: "ఈ-క్రాప్ నమోదు చేసుకున్న రైతులు", 
      link: "https://karshak.ap.gov.in/" 
    },
    { 
      name: "సున్నా వడ్డీ", 
      en: "Zero Interest", 
      benefit: "రూ. 1 లక్ష వరకు వడ్డీ లేని రుణాలు", 
      eligibility: "సకాలంలో రుణాలు చెల్లించే రైతులు", 
      link: "https://pmsvanidhi.mohua.gov.in/" 
    },
    { 
      name: "రైతు భరోసా కేంద్రాలు", 
      en: "RBK Services", 
      benefit: "నాణ్యమైన విత్తనాలు మరియు ఎరువుల పంపిణీ", 
      eligibility: "గ్రామస్థాయిలోని రైతులందరూ", 
      link: "https://nfs.inroad.in/best-practice-detail?id=104426" 
    },
    
    { 
      name: "పశు కిసాన్ క్రెడిట్ కార్డ్", 
      en: "Pashu Kisan CC", 
      benefit: "పశువుల పెంపకానికి తక్కువ వడ్డీతో రుణం", 
      eligibility: "పాడి పశువులు మరియు గొర్రెలు ఉన్నవారు", 
      link: "https://dahd.gov.in/division/kcc" 
    },
    { 
      name: "యంత్రీకరణ పథకం", 
      en: "Farm Mechanization", 
      benefit: "ట్రాక్టర్లు, యంత్రాలపై 40% - 50% సబ్సిడీ", 
      eligibility: "రైతు సంఘాలు మరియు గ్రూపులు", 
      link: "https://agrimachinery.nic.in/" 
    },
    { 
      name: "కుసుమ్ పథకం", 
      en: "PM-KUSUM", 
      benefit: "సోలార్ పంపు సెట్లకు భారీ సబ్సిడీ", 
      eligibility: "సాగు నీటి సౌకర్యం కావాల్సిన రైతులు", 
      link: "https://pmkusum.mnre.gov.in/" 
    },
    { 
      name: "నేల ఆరోగ్య కార్డు", 
      en: "Soil Health Card", 
      benefit: "ఉచిత నేల పరీక్ష మరియు రిపోర్ట్", 
      eligibility: "సాగు భూమి ఉన్న రైతులందరూ", 
      link: "https://www.soilhealth.dac.gov.in/" 
    },
    { 
      name: "రైతు భరోసా", 
      en: "Rythu Bharosa", 
      benefit: "సంవత్సరానికి ₹13,500 పెట్టుబడి సాయం", 
      eligibility: "సన్న, చిన్నకారు రైతులు మరియు కౌలు రైతులు", 
      link: "https://services.india.gov.in/service/detail/ysr-raithu-bharosa-new-farmer-registration-andhra-pradesh-1" 
    },
    
  ];

  const cities = [
    { name: "Guntur", telugu: "గుంటూరు" },
    { name: "Mangalagiri", telugu: "మంగళగిరి" },
    { name: "Vijayawada", telugu: "విజయవాడ" },
    { name: "Tenali", telugu: "తెనాలి" },
    { name: "Amaravati", telugu: "అమరావతి" }
  ];

  useEffect(() => {
    const API_KEY = "fc7eebea3e16a74a1dba08576be474ee";
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${selectedCity}&units=metric&appid=${API_KEY}`)
      .then(res => res.json())
      .then(data => {
        const condition = data.weather[0].main;
        let icon = "☁️";
        if (condition === 'Clear') icon = "☀️";
        if (condition === 'Rain') icon = "🌧️";
        if (condition === 'Clouds') icon = "☁️";
        if (condition === 'Haze' || condition === 'Mist') icon = "🌫️";

        setWeather({
          temp: Math.round(data.main.temp),
          desc: data.weather[0].description,
          icon: icon
        });
      })
      .catch(err => console.error("Weather failed", err));
  }, [selectedCity]);

  return (
    <div className="min-h-screen bg-blue-50 font-sans w-full pb-10">
      
      {/* HEADER */}
      <header className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 shadow-lg flex items-center justify-between w-full">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-2xl hover:scale-110 transition p-1 bg-white/20 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </Link>
          <div className="flex flex-col text-left">
            <h1 className="text-4xl font-bold font-teluguTitle leading-none">రైతు మిత్ర</h1>
            <span className="text-xs uppercase tracking-widest opacity-80">Farmer Mitra</span>
          </div>
        </div>
      </header>

      <main className="w-full space-y-4 p-4 text-left">
        
        {/* Welcome Card */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border-b-4 border-mitra-blue text-left">
          <h2 className="text-3xl font-bold text-gray-800 font-teluguTitle leading-tight">రైతులకు మా సహకారం</h2>
          <p className="text-sm text-gray-400 uppercase tracking-tighter font-bold">Our Support to Farmers</p>
          <p className="text-2xl text-gray-600 mt-1 font-teluguBody leading-relaxed">ఇక్కడ మీకు కావాల్సిన వాతావరణం మరియు మార్కెట్ ధరలు లభిస్తాయి.</p>
          <p className="text-sm text-gray-400">Get weather and market price updates here.</p>
        </div>

        {/* Selection & Weather Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-blue-100 flex flex-col justify-center text-left">
            <label className="block text-gray-700 font-bold font-teluguTitle text-3xl mb-1">ప్రాంతాన్ని ఎంచుకోండి</label>
            <p className="text-xs text-gray-400 mb-3 uppercase font-semibold tracking-widest">Select Area</p>
            <select 
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full p-4 bg-blue-50 border-2 border-mitra-blue rounded-xl text-2xl font-bold text-mitra-blue outline-none"
            >
              {cities.map((city) => (
                <option key={city.name} value={city.name}>{city.telugu}</option>
              ))}
            </select>
          </div>

          <section className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-2xl shadow-md text-white flex justify-between items-center text-left">
            <div>
              <p className="font-bold font-teluguTitle text-3xl leading-tight">{selectedCity} వాతావరణం</p>
              <p className="text-xs opacity-80 uppercase mb-2 font-bold">Current Weather</p>
              <div className="flex items-center gap-3">
                <h2 className="text-6xl font-black">{weather.temp}°C</h2>
                <div className="flex flex-col border-l border-white/30 pl-3">
                   <p className="font-bold text-xl leading-none uppercase">{weather.desc}</p>
                   <p className="text-[10px] opacity-70 uppercase tracking-tighter font-bold">Status</p>
                </div>
              </div>
            </div>
            <span className="text-8xl drop-shadow-lg">{weather.icon}</span>
          </section>
        </div>

        <div className="space-y-4">
          
          {/* 1. MARKET PRICES TOGGLE */}
          <div 
            onClick={() => setShowMandi(!showMandi)}
            className={`p-6 rounded-2xl shadow-sm flex flex-col border transition-all cursor-pointer group ${showMandi ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-gray-100'}`}
          >
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-5 text-left">
                <span className="text-6xl group-hover:scale-110 transition-transform">💰</span>
                <div>
                  <h3 className={`text-3xl font-bold font-teluguTitle leading-tight ${showMandi ? 'text-white' : 'text-gray-800'}`}>మార్కెట్ ధరలు</h3>
                  <p className={`text-sm uppercase font-bold ${showMandi ? 'text-blue-100' : 'text-gray-400'}`}>Market Prices</p>
                </div>
              </div>
              <span className={`font-bold text-xl ${showMandi ? 'text-white' : 'text-blue-500'}`}>
                {showMandi ? 'మూసివేయి (Close) ▲' : 'చూడండి (View) ↗'}
              </span>
            </div>

            {showMandi && (
              <div className="mt-8 overflow-x-auto bg-white rounded-2xl text-gray-800 shadow-inner" onClick={(e) => e.stopPropagation()}>
                <table className="w-full text-left border-collapse">
                  <thead className="bg-gray-100 text-gray-600 uppercase text-xs font-black tracking-widest">
                    <tr>
                      <th className="text-xl p-5 border-b">పంట (Crop)</th>
                      <th className="text-xl p-5 border-b text-blue-700">ధర (Price per KG)</th>
                      <th className="text-xl p-5 border-b">మార్పు (Change)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mandiPrices.map((item, index) => (
                      <tr key={index} className="border-b border-gray-50 hover:bg-blue-50/30 transition-colors">
                        <td className="p-5 font-bold font-teluguTitle text-3xl">{item.crop}</td>
                        <td className="p-5 font-black text-3xl text-blue-800">{item.price}</td>
                        <td className={`p-5 font-black text-lg ${item.trend === 'up' ? 'text-green-600' : item.trend === 'down' ? 'text-red-600' : 'text-gray-400'}`}>
                          {item.trend === 'up' ? '▲' : item.trend === 'down' ? '▼' : '●'} {item.change}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* 2. FERTILIZERS TOGGLE */}
          <div 
            onClick={() => setShowFertilizer(!showFertilizer)}
            className={`p-6 rounded-2xl shadow-sm flex flex-col border transition-all cursor-pointer group ${showFertilizer ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-gray-100'}`}
          >
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-5 text-left">
                <span className="text-6xl group-hover:scale-110 transition-transform">🧪</span>
                <div>
                  <h3 className={`text-3xl font-bold font-teluguTitle leading-tight ${showFertilizer ? 'text-white' : 'text-gray-800'}`}>ఎరువుల సమాచారం</h3>
                  <p className={`text-sm uppercase font-bold ${showFertilizer ? 'text-blue-100' : 'text-gray-400'}`}>Fertilizer Information</p>
                </div>
              </div>
              <span className={`font-bold text-xl ${showFertilizer ? 'text-white' : 'text-blue-500'}`}>
                {showFertilizer ? 'మూసివేయి (Close) ▲' : 'చూడండి (View) ↗'}
              </span>
            </div>

            {showFertilizer && (
              <div className="mt-8 overflow-x-auto bg-white rounded-2xl text-gray-800 shadow-inner" onClick={(e) => e.stopPropagation()}>
                <table className="w-full text-left border-collapse">
                  <thead className="bg-gray-100 text-gray-600 uppercase text-xs font-black tracking-widest">
                    <tr>
                      <th className="text-xl p-5 border-b">ఎరువు (Fertilizer)</th>
                      <th className="text-xl p-5 border-b text-blue-700">ధర (Price)</th>
                      <th className="text-xl p-5 border-b">పరిమాణం (Weight)</th>
                      <th className="text-xl p-5 border-b">సబ్సిడీ (Subsidy)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fertilizerData.map((item, index) => (
                      <tr key={index} className="border-b border-gray-50 hover:bg-blue-50/30 transition-colors">
                        <td className="p-5 flex flex-col text-left">
                          <span className="font-bold font-teluguTitle text-2xl text-gray-800">{item.name}</span>
                          <span className="text-xs text-gray-400 font-bold uppercase">{item.company}</span>
                        </td>
                        <td className="p-5 font-black text-3xl text-blue-800">{item.price}</td>
                        <td className="p-5 font-bold text-gray-600 text-xl">{item.bag}</td>
                        <td className="p-5">
                          <span className={`font-bold px-3 py-1 rounded-full text-sm ${item.subsidy === 'Available' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                            {item.subsidy === 'Available' ? 'ఉంది (Yes)' : 'లేదు (No)'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* 3. GOVERNMENT SCHEMES TOGGLE */}

        <div 
          onClick={() => setShowSchemes(!showSchemes)}
          className={`p-6 rounded-3xl shadow-sm flex flex-col border transition-all cursor-pointer group ${showSchemes ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-gray-100'}`}
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-6">
              <span className="text-6xl group-hover:scale-110 transition-transform">📜</span>
              <div>
                <h3 className={`text-3xl font-bold font-teluguTitle leading-tight ${showSchemes ? 'text-white' : 'text-gray-800'}`}>ప్రభుత్వ పథకాలు</h3>
                <p className={`text-sm uppercase font-bold ${showSchemes ? 'text-blue-100' : 'text-gray-400'}`}>Government Schemes</p>
              </div>
            </div>
            <span className={`font-bold text-xl ${showSchemes ? 'bg-white/20 text-white' : 'text-blue-500'}`}>
              {showSchemes ? 'మూసివేయి (Close) ▲' : 'చూడండి (View) ↗'}
            </span>
          </div>

          {showSchemes && (
            <div className="mt-8 overflow-x-auto bg-white rounded-2xl text-gray-800 shadow-xl border border-blue-200" onClick={(e) => e.stopPropagation()}>
              <table className="w-full text-left border-collapse">
                <thead className="bg-blue-50 text-mitra-blue uppercase text-xs font-black tracking-widest">
                  <tr>
                    <th className="text-xl p-5 border-b">పథకం (Scheme)</th>
                    <th className="text-xl p-5 border-b text-blue-700">ప్రయోజనం (Benefit)</th>
                    <th className="text-xl p-5 border-b">అర్హత (Eligibility)</th>
                    <th className="text-xl p-5 border-b">దరఖాస్తు (Link)</th>
                  </tr>
                </thead>
                <tbody>
                  {govtSchemes.map((item, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                      <td className="p-5 flex flex-col min-w-[200px]">
                        <span className="font-bold font-teluguTitle text-2xl text-gray-800 leading-tight">{item.name}</span>
                        <span className="text-xs text-gray-400 font-bold uppercase">{item.en}</span>
                      </td>
                      <td className="p-5 font-bold font-teluguBody text-xl text-blue-800 min-w-[250px]">{item.benefit}</td>
                      <td className="p-5 font-medium font-teluguBody text-xl text-gray-600 min-w-[200px]">{item.eligibility}</td>
                      <td className="p-5">
                        <a 
                          href={item.link} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl font-black hover:bg-blue-700 hover:text-white transition-all inline-block"
                        >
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
         
    
          {/* 4. CROP PROTECTION TOGGLE */}

          <div 
          onClick={() => setShowProtection(!showProtection)}
          className={`p-6 rounded-3xl shadow-sm flex flex-col border transition-all cursor-pointer group ${showProtection ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-gray-100'}`}
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-6">
              <span className="text-6xl group-hover:scale-110 transition-transform">🛡️</span>
              <div>
                <h3 className={`text-3xl font-bold font-teluguTitle leading-tight ${showProtection ? 'text-white' : 'text-gray-800'}`}>పంట రక్షణ</h3>
                <p className={`text-sm uppercase font-bold ${showProtection ? 'text-blue-100' : 'text-gray-400'}`}>Crop Protection</p>
              </div>
            </div>
            <span className={`font-bold text-xl  ${showProtection ? 'bg-white/20 text-white' : 'text-blue-500'}`}>
              {showProtection ? 'మూసివేయి (Close) ▲' : 'చూడండి (View) ↗'}
            </span>
          </div>

          {showProtection && (
            <div className="mt-8 overflow-x-auto bg-white rounded-2xl text-gray-800 shadow-xl border border-blue-200" onClick={(e) => e.stopPropagation()}>
              <table className="w-full text-left border-collapse">
                <thead className="bg-blue-50 text-mitra-blue uppercase text-xs font-black tracking-widest">
                  <tr>
                    <th className="text-2xl p-5 border-b">పంట (Crop)</th>
                    <th className="text-2xl p-5 border-b text-red-600">సమస్య (Problem)</th>
                    <th className="text-2xl p-5 border-b text-green-700">నివారణ (Solution)</th>
                  </tr>
                </thead>
                <tbody>
                  {cropProtectionData.map((item, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                      <td className="p-5 font-bold font-teluguTitle text-2xl text-gray-800">{item.crop}</td>
                      <td className="p-5 font-bold font-teluguBody text-2xl text-red-600">{item.problem}</td>
                      <td className="p-5 flex flex-col">
                        <span className="font-bold font-teluguBody text-2xl text-green-700 leading-tight">{item.solution}</span>
                        <span className="text-xs text-gray-400 font-bold uppercase mt-1">{item.en}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="p-4 bg-red-50 text-sm text-red-800 font-medium">
                * గమనిక: మందులు వాడే ముందు వ్యవసాయ అధికారిని సంప్రదించండి. (Note: Consult an Agriculture Officer before using pesticides.)
              </div>
            </div>
          )}
        </div>
          
        </div>
      </main>
    </div>
  );
}