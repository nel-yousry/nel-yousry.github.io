// اللغة: عربي (افتراضي) وإنجليزي. النص العربي مكتوب في index.html نفسه، وهنا الترجمة الإنجليزية بس.
var LANG=(document.documentElement.dataset.lang==="ar")?"ar":"en";
var I18N_AR={};
document.querySelectorAll("[data-i18n]").forEach(function(n){I18N_AR[n.getAttribute("data-i18n")]=n.tagName==="META"?(n.getAttribute("content")||""):n.textContent});
document.querySelectorAll("[data-i18n-aria]").forEach(function(n){I18N_AR["@"+n.getAttribute("data-i18n-aria")]=n.getAttribute("aria-label")||""});
var I18N_AR_EXTRA={view_sample:"شوف النموذج ↗"};
var I18N_AR_DESC=(document.querySelector('meta[name="description"]')||{content:""}).content;
var I18N_EN={
"title":"NEL | Mohamed Yousry — websites & data entry",
"desc":"Mohamed Yousry (NEL), freelancer in Cairo. Clean websites and tidy data entry. You talk to me directly, no middleman.",
"@aria_nav":"Menu","nav_work":"Work","nav_services":"Services","nav_about":"About","nav_contact":"Contact",
"kicker":"Mohamed Yousry · Freelancer in Cairo",
"h1a":"Clean websites","h1b":"and tidy data work.",
"lead":"You talk to me directly. No agency, no middleman.",
"cta_work":"See my work","cta_contact":"Get in touch",
"@aria_theme":"Choose theme","@aria_day":"Day mode","@aria_night":"Night mode",
"@aria_scene":"A window onto Cairo and the pyramids, with a desk and a laptop in front",
"hero_f1":"A one-page site or a small multi-page site","hero_f2":"Works on phones from the first version","hero_f3":"Price and delivery date agreed before we start",
"how_title":"How we work",
"s1t":"The idea","s1p":"First I ask: who it's for, what they need to find, and what you already have. Then I start.",
"s2t":"The look","s2p":"I set the colours, type and layout that fit the project, and show you the look before any code.",
"s3t":"The words","s3p":"I write the page copy, or tidy what you wrote, in short sentences that say what the visitor needs.",
"s4t":"The code","s4p":"I write the code by hand, no heavy templates, so pages open fast.",
"s5t":"The phone","s5p":"I check every page on a real phone before you see it.",
"s6t":"Going live","s6p":"I put the site on hosting, connect the domain, and make sure it opens from anywhere.",
"s7t":"Review and fixes","s7p":"You go through the whole site and mark what needs changing. I make the changes and send you the next version. We agree how many rounds before we start.",
"s8t":"Handover","s8p":"The site and its files are yours, and I show you how to edit the text yourself. If you need anything later, you call me.",
"work_title":"Work",
"work_note":"Samples of my own work: I built these to show what I can do. Not real clients.",
"@aria_lb":"Enlarged image",
"svc_title":"Services",
"sv1t":"Website design & build",
"sv1p":"A landing page or a small site for your business, fast to load and solid on phones.",
"sv1l1":"Arabic, right-to-left by default","sv1l2":"Fast, with the SEO basics",
"sv1l3":"WhatsApp and email buttons wired up","sv1l4":"Checked on phone and desktop",
"sv2t":"Data entry",
"sv2p":"Clean Excel sheets, data typed up from files or photos, delivered on time.",
"sv2l1":"Clear, easy-to-read tables","sv2l2":"From files, photos or paper",
"sv2l3":"Accuracy checked before delivery","sv2l4":"Delivered on the agreed date",
"svc_note":"Hosting and domain are on your account, and the price is agreed before I start. If something is beyond me, I say so up front.",
"about_title":"Straight talk",
"about1":"If your idea won't work, I'll tell you before we start.",
"about2":"It has to work, not just look nice.",
"about3":"You talk to me, not to an agency.",
"faq_title":"Questions",
"q1":"How long does a site take?","a1":"Depends on the size, and on how ready your text and photos are. Once I understand the job I tell you a timeline before we start.",
"q2":"How do you price it?","a2":"By page count and how much detail is in it. Tell me what you need and I'll answer with a clear price before we start.",
"q3":"How many revisions?","a3":"We agree on the number before we start, so there are no surprises.",
"q4":"Do you put it online too?","a4":"Yes. I put it on hosting so it opens anywhere.",
"start_step":"Send me the idea in two lines and I'll answer with a plan and a clear price.",
"contact_a":"Got a project?","contact_b":"Let's start.",
"cta_wa":"WhatsApp","cta_mail":"Email","cta_mostaql":"Mostaql","cta_khamsat":"Khamsat","cta_cv":"Download CV",
"avail":"Available for work","footer_name":"Mohamed Yousry",
"view_sample":"View the sample ↗","reply":"I reply within hours",
"nav_home":"Home","@aria_fnav":"Site links","footer_about":"About","footer_privacy":"Privacy","footer_contact":"Contact","ab_t":"About | NEL — Mohamed Yousry","ab_desc":"Mohamed Yousry (NEL), a freelancer in Cairo: small fast websites and tidy data entry. How I work, what I do, and my background.","ab_h1":"Hi, I'm Mohamed Yousry.","ab_intro":"I work as NEL. I'm based in Cairo and work online with anyone, anywhere.","ab_h2a":"What I do","ab_p1":"I design and build small, fast websites: a one-page site for your project, or a site of a few pages. I also do data entry: tidy Excel sheets, and data typed up from files and photos.","ab_p2":"The work under Work is mine: I built those sites myself to show what I can do. They are not real clients.","ab_h2b":"How I work","ab_p3":"I work alone. No team, no middleman: the person you talk to is the one who writes the code.","ab_p4":"Before we start we agree on two things: the price, and how many rounds of changes. That way there are no surprises halfway through.","ab_p5":"The steps are on the home page:","ab_p5_link":"how we work","ab_h2c":"My background","ab_p6":"Before design, I spent more than ten years in sales, operations and customer service, and I have supervised teams since 2021. That taught me two things: finish on the date you promised, and say things clearly the first time.","ab_p7":"I work from my phone and I keep learning. Every project opens something new.","ab_h2d":"Price","ab_p8":"The price depends on the size of the job, and we agree on it before I start. If something is beyond me, I tell you up front.","ab_h2e":"Got a question?","ab_cta":"Send your question in two lines and I'll reply.","pv_t":"Privacy policy | NEL","pv_desc":"What this site collects about you, in plain words: no accounts, no analytics, no tracking. Google ads, cookies, and local storage.","pv_h1":"Privacy policy","pv_intro":"In short: the site collects nothing about you by itself. The details are below, in plain words.","pv_h2a":"Who runs this site","pv_p1":"This site is mine, Mohamed Yousry (NEL), based in Cairo. If you have a question about privacy, contact me the same way as on the contact page.","pv_h2b":"What the site collects","pv_p2":"No accounts, no sign-up, and no forms that send anything to a server. I don't use analytics tools such as Google Analytics, and I don't track you across sites.","pv_h2c":"What is stored in your browser","pv_p3":"The site saves your choice of language (Arabic or English) and theme (day or night) in your browser's local storage. That is not a cookie, it does not reach me, and it goes away when you clear your browser data.","pv_h2d":"Hosting","pv_p4":"The site is hosted on GitHub Pages. Like any host, GitHub records basic technical data (such as your IP address and browser type) in its logs for security reasons. Those logs are theirs, not mine, and GitHub's privacy statement applies to them:","pv_link_github":"GitHub privacy statement","pv_h2e":"Ads","pv_p5":"The site shows ads from Google's network (Google AdSense). Google and other ad providers use cookies to show ads based on your visit to this site and other sites.","pv_p6":"You can turn off personalised ads from your Google ad settings, and read more in Google's privacy policy:","pv_link_settings":"Google ad settings","pv_link_ads":"How Google uses cookies in ads","pv_link_privacy":"Google privacy policy","pv_p7":"If you don't want ad cookies at all, your browser settings can block them, though that may affect which ads you see.","pv_h2f":"If you message me","pv_p8":"If you message me on WhatsApp or email, the message comes to me, and I use it to reply to you and nothing else. I don't sell it or share it with anyone. You can ask me to delete it at any time.","pv_h2g":"Your rights","pv_p9":"You can ask what data I hold about you, and ask me to delete it. There isn't much to tell, because the site doesn't collect anything.","pv_h2h":"Updates","pv_p10":"If anything on this page changes, I write the date below.","pv_updated":"Last updated: 28 November 2026.","ct_t":"Contact | NEL — Mohamed Yousry","ct_desc":"How to reach Mohamed Yousry (NEL): WhatsApp, email, Mostaql or Khamsat. Send your idea in two lines and I reply within hours.","ct_h1":"Get in touch","ct_intro":"The fastest way is WhatsApp. Send your idea in two lines and I'll reply.","ct_h2a":"What to send","ct_li1":"Your idea in two lines: what the site is for, and who it's for.","ct_li2":"A link to your current site or page, if you have one.","ct_li3":"The date you need it by.","ct_li4":"Any files or photos, straight on WhatsApp.","ct_h2b":"Where to find me","ct_p1":"There is no form on the site: your message goes straight to WhatsApp or email, and nobody but me sees it.","ct_p2":"If you'd rather work through Mostaql or Khamsat, the accounts are in the buttons above."};
function t(k){var v=(LANG==="en"?I18N_EN[k]:I18N_AR[k]);if(v===undefined||v===null)v=I18N_AR_EXTRA[k];return (v===undefined||v===null)?k:v}
function applyLang(){
var en=LANG==="en";
document.documentElement.lang=en?"en":"ar";
document.documentElement.dir=en?"ltr":"rtl";
document.documentElement.dataset.lang=en?"en":"ar";
document.querySelectorAll("[data-i18n]").forEach(function(n){n.textContent=t(n.getAttribute("data-i18n"))});
document.querySelectorAll("[data-i18n-aria]").forEach(function(n){n.setAttribute("aria-label",t("@"+n.getAttribute("data-i18n-aria")))});
document.querySelectorAll('meta[data-i18n]').forEach(function(n){n.setAttribute('content',t(n.getAttribute('data-i18n')))});
var m=document.querySelector('meta[name="description"]:not([data-i18n])');if(m)m.content=en?(I18N_EN.desc||I18N_AR_DESC):I18N_AR_DESC;
var b=document.getElementById("lang");
if(b){b.textContent=en?"عربي":"EN";b.setAttribute("aria-label",en?"التبديل للعربية":"Switch to English")}
document.dispatchEvent(new CustomEvent("nel:lang",{detail:{lang:LANG}}));
}
var langBtn=document.getElementById("lang");
if(langBtn)langBtn.onclick=function(){LANG=(LANG==="en")?"ar":"en";try{localStorage.setItem("nel-lang",LANG)}catch(e){}applyLang()};
applyLang();
