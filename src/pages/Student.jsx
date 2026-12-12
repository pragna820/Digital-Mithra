import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Student() {
  // Toggle states 
  const [showScholarships, setShowScholarships] = useState(false);
  const [showOnlineClasses, setShowOnlineClasses] = useState(false);
  const [showExams, setShowExams] = useState(false);
  const [showBooks, setShowBooks] = useState(false);
  const [showCareer, setShowCareer] = useState(false);

  const scholarships = [
    { name: "విద్యా దీవెన", en: "Vidya Deevena", benefit: "పూర్తి ఫీజు రీయింబర్స్మెంట్ (Full Fee)", eligibility: "SC/ST/BC/EBC విద్యార్థులు", link: "https://jnanabhumi.ap.gov.in/" },
    { name: "వసతి దీవెన", en: "Vasathi Deevena", benefit: "వసతి మరియు భోజన ఖర్చులు (₹20,000)", eligibility: "డిగ్రీ, ఐటిఐ, పాలిటెక్నిక్ విద్యార్థులు", link: "https://jnanabhumi.ap.gov.in/" },
    { name: "జాతీయ స్కాలర్‌షిప్ (NSP)", en: "National Scholarship", benefit: "కేంద్ర ప్రభుత్వ స్కాలర్‌షిప్‌లు", eligibility: "మెరిట్ విద్యార్థులు", link: "https://scholarships.gov.in/" },
    { name: "అంబేద్కర్ ఓవర్సీస్ విద్యానిధి", en: "Overseas Vidya Nidhi", benefit: "విదేశీ విద్య కోసం ₹15 లక్షల వరకు సాయం", eligibility: "SC/ST/BC/EBC అభ్యర్థులు", link: "https://jnanabhumi.ap.gov.in/" },
    { name: "మైనారిటీ స్కాలర్‌షిప్", en: "Post-Matric Scholarship", benefit: "పూర్తి విద్యా ఖర్చులు మరియు స్టైపెండ్", eligibility: "ముస్లిం, క్రిస్టియన్, సిక్కు మైనారిటీ విద్యార్థులు", link: "https://scholarships.gov.in/" },
    { name: "ప్రగతి స్కాలర్‌షిప్", en: "AICTE Pragati Scheme", benefit: "ఏడాదికి ₹50,000 ఆర్థిక సాయం", eligibility: "టెక్నికల్ కోర్సులు చదివే మహిళా విద్యార్థులు", link: "https://www.aicte-india.org/schemes/students-development-schemes" },
    { name: "శక్తి స్కాలర్‌షిప్", en: "Santooshakti Scholarship", benefit: "ఉన్నత విద్య కోసం ఆర్థిక ప్రోత్సాహం", eligibility: "మెరిట్ కలిగిన పేద విద్యార్థినులు", link: "https://www.buddy4study.com/" },
    { name: "హెచ్‌డిఎఫ్‌సి బడ్తే కదమ్", en: "HDFC Badhte Kadam", benefit: "కోర్సు ఫీజులో ₹15,000 - ₹75,000 వరకు సాయం", eligibility: "ప్రభుత్వ మరియు ప్రైవేట్ కళాశాల విద్యార్థులు", link: "https://www.buddy4study.com/page/hdfc-bank-parivartan-s-ecss-programme" },
    { name: "రిలయన్స్ ఫౌండేషన్ స్కాలర్‌షిప్", en: "Reliance Foundation", benefit: "డిగ్రీ విద్యార్థులకు ₹2 లక్షల వరకు గ్రాంట్", eligibility: "మెరిట్ మరియు ఆర్థిక అవసరం ఉన్న విద్యార్థులు", link: "https://www.scholarships.reliancefoundation.org/" }
  ];

  const examData = [
    { name: "పదో తరగతి పరీక్షలు", en: "SSC Public Exams", date: "మార్చి/ఏప్రిల్", link: "https://bse.ap.gov.in/" },
    { name: "ఇంటర్మీడియట్ పరీక్షలు", en: "Intermediate Board Exams", date: "మార్చి", link: "https://bie.ap.gov.in/" },
    { name: "ఏపీ ఈఏపీసెట్", en: "AP EAPCET (EAMCET)", date: "మే", link: "https://cets.apsche.ap.gov.in/" },
    { name: "ఏపీ ఐసెట్", en: "AP ICET (MBA/MCA)", date: "మే", link: "https://cets.apsche.ap.gov.in/" },
    { name: "ఏపీ ఎడ్‌సెట్", en: "AP EdCET (B.Ed)", date: "జూన్", link: "https://cets.apsche.ap.gov.in/" },
    { name: "ఏపీ లాసెట్", en: "AP LAWCET", date: "జూన్", link: "https://cets.apsche.ap.gov.in/" },
    { name: "ఏపీ పాలిసెట్", en: "AP POLYCET", date: "ఏప్రిల్/మే", link: "https://polycetap.nic.in/" },
    { name: "టీఎస్ ఈఏంసెట్", en: "TS EAMCET", date: "మే", link: "https://eamcet.tsche.ac.in/" },
    { name: "నీట్ (NEET UG)", en: "National Medical Entrance", date: "మే", link: "https://neet.nta.nic.in/" },
    { name: "జేఈఈ మెయిన్స్", en: "JEE Mains (Engineering)", date: "జనవరి/ఏప్రిల్", link: "https://jeemain.nta.nic.in/" },
    { name: "ఏపీ మోడల్ స్కూల్ ఎంట్రన్స్", en: "Model School Admission", date: "ఏప్రిల్", link: "https://apms.apcfss.in/" },
    { name: "నవోదయ అడ్మిషన్స్", en: "Navodaya Entrance (Class 6)", date: "జనవరి", link: "https://navodaya.gov.in/" },
    { name: "టెట్ (AP TET)", en: "Teacher Eligibility Test", date: "నోటిఫికేషన్ బట్టి", link: "https://tet2dsc.apcfss.in/" },
    { name: "డిఎస్సీ (AP DSC)", en: "Teacher Recruitment", date: "నోటిఫికేషన్ బట్టి", link: "https://tet2dsc.apcfss.in/" },
    { name: "గ్రూప్ 1 & 2 (APPSC)", en: "APPSC Civil Services", date: "క్యాలెండర్ ప్రకారం", link: "https://psc.ap.gov.in/" },
    { name: "పోలీస్ కానిస్టేబుల్/SI", en: "AP Police Recruitment", date: "ప్రకటనను బట్టి", link: "https://slprb.ap.gov.in/" },
    { name: "రైల్వే రిక్రూట్‌మెంట్ (RRB)", en: "Railway Jobs", date: "విడతల వారీగా", link: "https://www.rrbsecunderabad.gov.in/" },
    { name: "స్టాఫ్ సెలక్షన్ (SSC)", en: "SSC CGL/CHSL", date: "వార్షిక క్యాలెండర్", link: "https://ssc.nic.in/" },
    { name: "బ్యాంక్ ఉద్యోగాలు (IBPS)", en: "Bank PO/Clerk", date: "ఆగస్టు-డిసెంబర్", link: "https://www.ibps.in/" },
    { name: "ఆర్మీ అగ్నివీర్", en: "Army Recruitment", date: "ర్యాలీ షెడ్యూల్", link: "https://joinindianarmy.nic.in/" },
    
  ];

  const bookResources = [
    { name: "ఏపీ పాఠ్యపుస్తకాలు (1-10)", en: "AP State Textbooks", type: "స్కూల్ బుక్స్", link: "https://cse.ap.gov.in/" },
    { name: "ఇంటర్మీడియట్ బుక్స్", en: "Intermediate Textbooks", type: "బోర్డ్ బుక్స్", link: "https://bie.ap.gov.in/" },
    { name: "ఎన్సీఈఆర్‌టీ (NCERT)", en: "NCERT Digital Books", type: "సీబీఎస్‌ఈ బుక్స్", link: "https://ncert.nic.in/textbook.php" },
    { name: "తెలుగు అకాడమీ బుక్స్", en: "Telugu Academy", type: "పోటీ పరీక్షలు", link: "https://www.teluguacademy.andhra.gov.in/" },
    { name: "నేషనల్ డిజిటల్ లైబ్రరీ", en: "National Digital Library", type: "అన్ని రకాల పుస్తకాలు", link: "https://ndl.iitkgp.ac.in/" },
    { name: "ఓపెన్ లైబ్రరీ", en: "Open Library", type: "ప్రపంచ ప్రసిద్ధ పుస్తకాలు", link: "https://openlibrary.org/" },
    { name: "వికీసోర్స్ (తెలుగు)", en: "Telugu Wikisource", type: "సాహిత్యం & చరిత్ర", link: "https://te.wikisource.org/" },
    { name: "ప్రాజెక్ట్ గుటెన్‌బర్గ్", en: "Project Gutenberg", type: "ఉచిత ఈ-బుక్స్", link: "https://www.gutenberg.org/" },
    { name: "సాక్షి ఎడ్యుకేషన్ బుక్స్", en: "Sakshi Education", type: "మెటీరియల్స్", link: "https://www.sakshieducation.com/" },
    { name: "ఈనాడు ప్రతిభ", en: "Eenadu Pratibha", type: "పరీక్షల మెటీరియల్", link: "https://www.eenadupratibha.net/" },
    { name: "డిజిటల్ లైబ్రరీ ఆఫ్ ఇండియా", en: "Digital Library of India", type: "అరుదైన పుస్తకాలు", link: "https://ndl.iitkgp.ac.in/" },
    { name: "గూగుల్ బుక్స్ (Free)", en: "Google Books", type: "సెర్చ్ & రీడ్", link: "https://books.google.com/" },
    { name: "పీడీఎఫ్ డ్రైవ్", en: "PDF Drive", type: "ఉచిత పీడీఎఫ్ ఫైల్స్", link: "https://www.pdfdrive.com/" },
    { name: "జ్ఞానభూమి ఈ-లెర్నింగ్", en: "Jnanabhumi E-Learning", type: "అకడమిక్ రిసోర్స్", link: "https://jnanabhumi.ap.gov.in/" },
    { name: "ఇగ్నో (IGNOU) మెటీరియల్", en: "eGyanKosh", type: "డిగ్రీ & పీజీ", link: "https://egyankosh.ac.in/" },
    { name: "లిబ్రివోక్స్ (ఆడియో బుక్స్)", en: "LibriVox", type: "ఆడియో పుస్తకాలు", link: "https://librivox.org/" },
    { name: "ఆర్కైవ్ డాట్ ఆర్గ్", en: "Archive.org", type: "మల్టీమీడియా లైబ్రరీ", link: "https://archive.org/" },
    { name: "ఫ్రీ టెక్ బుక్స్", en: "Free Tech Books", type: "కంప్యూటర్ సైన్స్", link: "https://www.freetechbooks.com/" },
    { name: "మ్యాన్య బుక్స్", en: "ManyBooks", type: "నవలలు & కథలు", link: "https://manybooks.net/" },
    { name: "రీడ్ ప్రింట్", en: "Read Print", type: "క్లాసిక్ లిటరేచర్", link: "http://www.readprint.com/" }
  ];

 
  const onlineClassesData = [
    { title: "స్వయం (SWAYAM)", en: "SWAYAM - Govt of India", subject: "అన్ని డిగ్రీ సబ్జెక్టులు", link: "https://swayam.gov.in/" },
    { title: "ఎన్.పి.టి.ఇ.ఎల్ (NPTEL)", en: "IIT Video Lectures", subject: "ఇంజనీరింగ్ మరియు సైన్స్", link: "https://nptel.ac.in/" },
    { title: "ఖాన్ అకాడమీ (తెలుగు)", en: "Khan Academy Telugu", subject: "స్కూల్ గణితం మరియు సైన్స్", link: "https://te.khanacademy.org/" },
    { title: "దీక్ష (DIKSHA)", en: "DIKSHA Platform", subject: "స్కూల్ పాఠాలు (1-12 తరగతులు)", link: "https://diksha.gov.in/" },
    { title: "ఈ-పిజి పాఠశాల", en: "e-PG Pathshala", subject: "పీజీ కోర్సులు (Post Graduate)", link: "https://epgp.inflibnet.ac.in/" },
    { title: "కోర్సెరా (Coursera)", en: "Coursera Free Courses", subject: "వృత్తిపరమైన నైపుణ్యాలు", link: "https://www.coursera.org/courses?query=free" },
    { title: "ఎడెక్స్ (edX)", en: "edX Free Learning", subject: "యూనివర్సిటీ స్థాయి కోర్సులు", link: "https://www.edx.org/free-online-courses" },
    { title: "యుడెమీ (Udemy)", en: "Udemy Free Content", subject: "ప్రోగ్రామింగ్ మరియు డిజైన్", link: "https://www.udemy.com/courses/free/" },
    { title: "గూగుల్ క్లౌడ్", en: "Google Cloud Skills", subject: "క్లౌడ్ కంప్యూటింగ్ శిక్షణ", link: "https://www.cloudskillsboost.google/" },
    { title: "మైక్రోసాఫ్ట్ లెర్న్", en: "Microsoft Learn", subject: "సాఫ్ట్‌వేర్ డెవలప్‌మెంట్", link: "https://learn.microsoft.com/" },
    { title: "అన్ అకాడమీ (Free)", en: "Unacademy Free Lessons", subject: "పోటీ పరీక్షల శిక్షణ (Competitive)", link: "https://unacademy.com/goal/ssc-exams/VLEMN/free-live-classes" },
    { title: "బైజూస్ (Free)", en: "BYJU'S Free Classes", subject: "స్కూల్ విద్య (KG-12)", link: "https://byjus.com/free-live-classes/" },
    { title: "వేదాంతు (Vedantu)", en: "Vedantu Free Sessions", subject: "జేఈఈ మరియు నీట్ శిక్షణ", link: "https://www.vedantu.com/v-masterclass" },
    { title: "సిస్కో నెట్వర్కింగ్", en: "Cisco Networking Academy", subject: "సైబర్ సెక్యూరిటీ మరియు ఐటి", link: "https://www.netacad.com/" },
    { title: "అలిసన్ (Alison)", en: "Alison Free Courses", subject: "డిప్లొమా మరియు సర్టిఫికెట్లు", link: "https://alison.com/" },
    { title: "గ్రేట్ లెర్నింగ్", en: "Great Learning Academy", subject: "ఆర్టిఫిషియల్ ఇంటెలిజెన్స్ (AI)", link: "https://www.mygreatlearning.com/academy" }
  ];

  const careerData = [
    { name: "ఏపీపీఎస్‌సీ (APPSC)", en: "AP Public Service Commission", type: "రాష్ట్ర ప్రభుత్వ ఉద్యోగాలు", link: "https://psc.ap.gov.in/" },
    { name: "ఏపీ పోలీస్ రిక్రూట్‌మెంట్", en: "AP Police Jobs", type: "కానిస్టేబుల్ & SI", link: "https://slprb.ap.gov.in/" },
    { name: "ఏపీ ఎస్ఎస్డీసీ (APSSDC)", en: "AP Skill Development", type: "నైపుణ్య శిక్షణ & జాబ్ మేళాలు", link: "https://www.apssdc.in/" },
    { name: "జాతీయ కెరీర్ సర్వీస్ (NCS)", en: "National Career Service", type: "కేంద్ర ప్రభుత్వ పోర్టల్", link: "https://www.ncs.gov.in/" },
    { name: "ఎస్ఎస్సీ (SSC)", en: "Staff Selection Commission", type: "కేంద్ర ప్రభుత్వ ఉద్యోగాలు", link: "https://ssc.gov.in/" },
    { name: "రైల్వే రిక్రూట్‌మెంట్ (RRB)", en: "Railway Recruitment Board", type: "రైల్వే ఉద్యోగాలు", link: "https://indianrailways.gov.in/railwayboard/view_section.jsp?lang=0&id=0,7,1281" },
    { name: "ఐబీపీఎస్ (IBPS)", en: "Banking Jobs", type: "బ్యాంక్ ఉద్యోగాలు", link: "https://www.ibps.in/" },
    { name: "యూపీఎస్‌సీ (UPSC)", en: "Union Public Service", type: "సివిల్ సర్వీసెస్ (IAS/IPS)", link: "https://www.upsc.gov.in/" },
    { name: "అగ్నిపథ్ (Agniveer)", en: "Indian Army / Navy / Airforce", type: "రక్షణ రంగా సేవలు", link: "https://joinindianarmy.nic.in/" },
    { name: "నేషనల్ అప్రెంటీస్ షిప్", en: "NAPS Portal", type: "అప్రెంటీస్ అవకాశాలు", link: "https://www.apprenticeshipindia.gov.in/" },
    { name: "లింక్డ్ఇన్ (LinkedIn)", en: "LinkedIn Jobs", type: "ప్రైవేట్ & సాఫ్ట్‌వేర్ ఉద్యోగాలు", link: "https://www.linkedin.com/jobs/" },
    { name: "నౌకరీ (Naukri.com)", en: "Naukri Job Portal", type: "ప్రైవేట్ కంపెనీలు", link: "https://www.naukri.com/" },
    { name: "ఇంటర్న్‌శాలా", en: "Internshala", type: "ఇంటర్న్‌షిప్స్ (Internships)", link: "https://internshala.com/" },
    { name: "ఫ్రెషర్స్ వరల్డ్", en: "Freshersworld", type: "కొత్తగా గ్రాడ్యుయేట్ అయిన వారికి", link: "https://www.freshersworld.com/" },
    { name: "ఏపీ గ్రామ వార్డు సచివాలయం", en: "Village/Ward Secretariat", type: "స్థానిక ప్రభుత్వ ఉద్యోగాలు", link: "https://gramasachivalayam.ap.gov.in/" },
    { name: "నేషనల్ స్కాలర్‌షిప్ పోర్టల్", en: "Career Counseling", type: "కెరీర్ మార్గదర్శకత్వం", link: "https://scholarships.gov.in/" },
    { name: "టీసీఎస్ అయాన్", en: "TCS iON Digital Learning", type: "సర్టిఫికేషన్ కోర్సులు", link: "https://learning.tcsionhub.in/" },
    { name: "ఇన్ఫోసిస్ స్ప్రింగ్‌బోర్డ్", en: "Infosys Springboard", type: "సాఫ్ట్‌వేర్ ట్రైనింగ్", link: "https://infyspringboard.onwingspan.com/" },
    { name: "గూగుల్ కెరీర్ సర్టిఫికేట్స్", en: "Google Career Certificates", type: "ఐటి & డేటా సైన్స్", link: "https://grow.google/intl/en_in/certificates/" },
    { name: "ఏపీపీఎస్‌సీ క్యాలెండర్", en: "APPSC Annual Calendar", type: "రాబోయే నోటిఫికేషన్లు", link: "https://psc.ap.gov.in/" }
  ];

  return (
    <div className="min-h-screen bg-indigo-50 font-sans w-full pb-10 text-left">
      
      {/* Student Header */}
      <header className="bg-indigo-700 text-white p-4 shadow-lg flex items-center justify-between w-full">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-2xl hover:scale-110 transition p-1 bg-white/20 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </Link>
          <div className="flex flex-col text-left">
            <h1 className="text-4xl font-bold font-teluguTitle leading-none">విద్యార్థి మిత్ర</h1>
            <span className="text-s uppercase tracking-widest opacity-80 font-bold">Student Mitra</span>
          </div>
        </div>
      </header>

      <main className="w-full space-y-4 p-4 text-left">
        
        <div className="bg-white p-6 rounded-3xl shadow-sm border-b-4 border-indigo-700">
          <h2 className="text-3xl font-bold text-gray-800 font-teluguTitle leading-tight">మీ చదువుకు మా సహకారం</h2>
          <p className="text-sm text-gray-400 uppercase tracking-tighter font-bold">Our Support to Students</p>
          <p className="text-2xl text-gray-600 mt-1 font-teluguBody leading-relaxed">ఇక్కడ మీకు కావాల్సిన స్కాలర్‌షిప్స్ మరియు తరగతులు లభిస్తాయి.</p>
          <p className="text-sm text-gray-400">Get Scholarships and Courses here.</p>
        </div>

        <div className="space-y-4">
          
          {/* 1. SCHOLARSHIPS TOGGLE */}
          <div 
            onClick={() => setShowScholarships(!showScholarships)}
            className={`p-6 rounded-3xl shadow-sm flex flex-col border transition-all cursor-pointer group ${showScholarships ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-gray-100'}`}
          >
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-6">
                <span className="text-6xl group-hover:scale-110 transition-transform">💰</span>
                <div className="text-left">
                  <h3 className={`text-3xl font-bold font-teluguTitle leading-tight ${showScholarships ? 'text-white' : 'text-gray-800'}`}>స్కాలర్‌షిప్‌లు</h3>
                  <p className={`text-sm uppercase font-bold ${showScholarships ? 'text-indigo-100' : 'text-gray-400'}`}>Scholarship Schemes</p>
                </div>
              </div>
              <span className={`font-bold text-xl px-4 py-2 rounded-xl ${showScholarships ? 'bg-white/20 text-white' : 'text-indigo-500'}`}>
                {showScholarships ? 'మూసివేయి ▲' : 'చూడండి ↗'}
              </span>
            </div>

            {showScholarships && (
              <div className="mt-8 overflow-x-auto bg-white rounded-2xl text-gray-800 shadow-xl border border-indigo-200" onClick={(e) => e.stopPropagation()}>
                <table className="w-full text-left border-collapse">
                  <thead className="bg-indigo-50 text-indigo-700 uppercase text-xs font-black tracking-widest">
                    <tr>
                      <th className="text-xl p-5 border-b">పథకం (Scheme)</th>
                      <th className="text-xl p-5 border-b">ప్రయోజనం (Benefit)</th>
                      <th className="text-xl p-5 border-b">అర్హత (Eligibility)</th>
                      <th className="text-xl p-5 border-b">దరఖాస్తు</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scholarships.map((item, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-indigo-50 transition-colors">
                        <td className="p-5 flex flex-col">
                          <span className="font-bold font-teluguTitle text-3xl text-gray-800">{item.name}</span>
                          <span className="text-xs text-gray-400 font-bold uppercase">{item.en}</span>
                        </td>
                        <td className="p-5 font-bold font-teluguBody text-xl text-gray-600">{item.benefit}</td>
                        <td className="p-5 font-bold font-teluguBody text-xl text-gray-600">{item.eligibility}</td>
                        <td className="p-5">
                          <a href={item.link} target="_blank" rel="noreferrer" className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-xl font-black hover:bg-indigo-700 hover:text-white transition-all inline-block">Apply ↗</a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* 2. ONLINE CLASSES TOGGLE (New Sub-section) */}
          <div 
            onClick={() => setShowOnlineClasses(!showOnlineClasses)}
            className={`p-6 rounded-3xl shadow-sm flex flex-col border transition-all cursor-pointer group ${showOnlineClasses ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-gray-100'}`}
          >
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-6">
                <span className="text-6xl group-hover:scale-110 transition-transform">💻</span>
                <div className="text-left">
                  <h3 className={`text-3xl font-bold font-teluguTitle leading-tight ${showOnlineClasses ? 'text-white' : 'text-gray-800'}`}>ఆన్‌లైన్ తరగతులు</h3>
                  <p className={`text-sm uppercase font-bold ${showOnlineClasses ? 'text-indigo-100' : 'text-gray-400'}`}>Online Courses</p>
                </div>
              </div>
              <span className={`font-black text-xl px-4 py-2 rounded-xl ${showOnlineClasses ? 'bg-white/20 text-white' : 'text-indigo-500'}`}>
                {showOnlineClasses ? 'మూసివేయి ▲' : 'చూడండి ↗'}
              </span>
            </div>

            {showOnlineClasses && (
              <div className="mt-8 overflow-x-auto bg-white rounded-2xl text-gray-800 shadow-xl border border-indigo-200" onClick={(e) => e.stopPropagation()}>
                <table className="w-full text-left border-collapse">
                  <thead className="bg-indigo-50 text-indigo-700 uppercase text-xs font-black tracking-widest">
                    <tr>
                      <th className="text-xl p-5 border-b">ప్లాట్‌ఫారం (Platform)</th>
                      <th className="text-xl p-5 border-b">విషయం (Subjects)</th>
                      <th className="text-xl p-5 border-b">లింక్</th>
                    </tr>
                  </thead>
                  <tbody>
                    {onlineClassesData.map((item, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-indigo-50 transition-colors">
                        <td className="p-5 flex flex-col">
                          <span className="font-bold font-teluguTitle text-3xl text-gray-800 leading-tight">{item.title}</span>
                          <span className="text-xs text-gray-400 font-bold uppercase">{item.en}</span>
                        </td>
                        <td className="p-5 font-bold font-teluguBody text-2xl text-gray-600">{item.subject}</td>
                        <td className="p-5">
                          <a href={item.link} target="_blank" rel="noreferrer" className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-xl font-black hover:bg-indigo-700 hover:text-white transition-all inline-block">Learn ↗</a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Exams */}
          <div 
          onClick={() => setShowExams(!showExams)}
          className={`p-6 rounded-3xl shadow-sm flex flex-col border transition-all cursor-pointer group ${showExams ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-gray-100'}`}
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-6">
              <span className="text-6xl group-hover:scale-110 transition-transform">📝</span>
              <div>
                <h3 className={`text-3xl font-bold font-teluguTitle leading-tight ${showExams ? 'text-white' : 'text-gray-800'}`}>పరీక్షల సమాచారం</h3>
                <p className={`text-sm uppercase font-bold ${showExams ? 'text-indigo-100' : 'text-gray-400'}`}>Exam Notifications</p>
              </div>
            </div>
            <span className={`font-black text-xl px-4 py-2 rounded-xl ${showExams ? 'bg-white/20 text-white' : 'text-indigo-500'}`}>
              {showExams ? 'మూసివేయి ▲' : 'చూడండి ↗'}
            </span>
          </div>

          {showExams && (
            <div className="mt-8 overflow-x-auto bg-white rounded-2xl text-gray-800 shadow-xl border border-indigo-200" onClick={(e) => e.stopPropagation()}>
              <table className="w-full text-left border-collapse">
                <thead className="bg-indigo-50 text-indigo-700 uppercase text-xs font-black tracking-widest">
                  <tr>
                    <th className="text-xl p-5 border-b">పరీక్ష పేరు (Exam)</th>
                    <th className="text-xl p-5 border-b text-indigo-600">సమయం (Expected Date)</th>
                    <th className="text-xl p-5 border-b">వెబ్‌సైట్</th>
                  </tr>
                </thead>
                <tbody>
                  {examData.map((item, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-indigo-50 transition-colors">
                      <td className="p-5 flex flex-col">
                        <span className="font-bold font-teluguTitle text-3xl text-gray-800 leading-tight">{item.name}</span>
                        <span className="text-xs text-gray-400 font-bold uppercase">{item.en}</span>
                      </td>
                      <td className="p-5 font-bold font-teluguBody text-2xl text-violet-600">
                        {item.date}
                      </td>
                      <td className="p-5">
                        <a href={item.link} target="_blank" rel="noreferrer" className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-xl font-black hover:bg-indigo-700 hover:text-white transition-all inline-block">
                          Link ↗
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

       {/* 4. E-BOOKS TOGGLE */}
        <div 
          onClick={() => setShowBooks(!showBooks)}
          className={`p-6 rounded-3xl shadow-sm flex flex-col border transition-all cursor-pointer group ${showBooks ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-gray-100'}`}
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-6">
              <span className="text-6xl group-hover:scale-110 transition-transform">📚</span>
              <div>
                <h3 className={`text-3xl font-bold font-teluguTitle leading-tight ${showBooks ? 'text-white' : 'text-gray-800'}`}>పుస్తకాలు (e-Books)</h3>
                <p className={`text-sm uppercase font-bold ${showBooks ? 'text-indigo-100' : 'text-gray-400'}`}>Digital Library Resources</p>
              </div>
            </div>
            <span className={`font-black text-xl px-4 py-2 rounded-xl ${showBooks ? 'bg-white/20 text-white' : 'text-indigo-500'}`}>
              {showBooks ? 'మూసివేయి ▲' : 'చూడండి ↗'}
            </span>
          </div>

          {showBooks && (
            <div className="mt-8 overflow-x-auto bg-white rounded-2xl text-gray-800 shadow-xl border border-indigo-200" onClick={(e) => e.stopPropagation()}>
              <table className="w-full text-left border-collapse">
                <thead className="bg-indigo-50 text-indigo-700 uppercase text-xs font-black tracking-widest">
                  <tr>
                    <th className="text-xl p-5 border-b">పుస్తకం/లైబ్రరీ (Resource)</th>
                    <th className="text-xl p-5 border-b">రకం (Type)</th>
                    <th className="text-xl p-5 border-b">లింక్</th>
                  </tr>
                </thead>
                <tbody>
                  {bookResources.map((item, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-indigo-50 transition-colors text-left">
                      <td className="p-5 flex flex-col">
                        <span className="font-bold font-teluguTitle text-3xl text-gray-800 leading-tight">{item.name}</span>
                        <span className="text-xs text-gray-400 font-bold uppercase">{item.en}</span>
                      </td>
                      <td className="p-5 font-bold font-teluguBody text-2xl text-gray-600">
                        {item.type}
                      </td>
                      <td className="p-5">
                        <a href={item.link} target="_blank" rel="noreferrer" className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-xl font-black hover:bg-indigo-700 hover:text-white transition-all inline-block">
                          Read ↗
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* 5. CAREER GUIDANCE (Last sub-section) */}
        
          <div 
          onClick={() => setShowCareer(!showCareer)}
          className={`p-6 rounded-3xl shadow-sm flex flex-col border transition-all cursor-pointer group ${showCareer ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-gray-100'}`}
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-6">
              <span className="text-6xl group-hover:scale-110 transition-transform">🚀</span>
              <div>
                <h3 className={`text-3xl font-bold font-teluguTitle leading-tight ${showCareer ? 'text-white' : 'text-gray-800'}`}>ఉద్యోగ సమాచారం</h3>
                <p className={`text-sm uppercase font-bold ${showCareer ? 'text-indigo-100' : 'text-gray-400'}`}>Career & Jobs Guidance</p>
              </div>
            </div>
            <span className={`font-black text-xl px-4 py-2 rounded-xl ${showCareer ? 'bg-white/20 text-white' : 'text-indigo-500'}`}>
              {showCareer ? 'మూసివేయి ▲' : 'చూడండి ↗'}
            </span>
          </div>

          {showCareer && (
            <div className="mt-8 overflow-x-auto bg-white rounded-2xl text-gray-800 shadow-xl border border-indigo-200" onClick={(e) => e.stopPropagation()}>
              <table className="w-full text-left border-collapse">
                <thead className="bg-indigo-50 text-indigo-700 uppercase text-xs font-black tracking-widest">
                  <tr>
                    <th className="text-xl p-5 border-b">పోర్టల్ పేరు (Portal)</th>
                    <th className="text-xl p-5 border-b">ఉద్యోగ రకం (Type)</th>
                    <th className="text-xl p-5 border-b">లింక్</th>
                  </tr>
                </thead>
                <tbody>
                  {careerData.map((item, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-indigo-50 transition-colors text-left">
                      <td className="p-5 flex flex-col">
                        <span className="font-bold font-teluguTitle text-3xl text-gray-800 leading-tight">{item.name}</span>
                        <span className="text-xs text-gray-400 font-bold uppercase">{item.en}</span>
                      </td>
                      <td className="p-5 font-bold font-teluguBody text-xl text-gray-600">
                        {item.type}
                      </td>
                      <td className="p-5">
                        <a href={item.link} target="_blank" rel="noreferrer" className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-xl font-black hover:bg-indigo-700 hover:text-white transition-all inline-block">
                          Open ↗
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        </div>
      </main>
    </div>
  );
}