/* =========================================================
   SHARE THE CITY WITH CARE — script.js
   Language switching, navigation, scroll reveals, hero motion,
   quiz, myths-vs-facts game and the pledge.
   ========================================================= */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  const store = {
    get(k, fallback) { try { const v = localStorage.getItem(k); return v === null ? fallback : JSON.parse(v); } catch (e) { return fallback; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };

  /* =======================================================
     1. TRANSLATIONS (Azerbaijani). English is read from the HTML.
     ======================================================= */
  const AZ = {
    "skip": "Məzmuna keç",
    "nav.actions": "Üç addım",
    "nav.report": "Xəbər ver",
    "nav.quiz": "Test",
    "nav.myths": "Miflər və faktlar",
    "nav.pledge": "Öhdəlik",
    "nav.cta": "Öhdəlik götür",

    "hero.eyebrow": "Birlikdə yaşadığımız şəhər üçün kampaniya",
    "hero.t1": "Onlar da",
    "hero.t2": "Burada <em>Yaşayır.</em>",
    "hero.lead": "Necə davranmağımız həm onların, həm də bizim təhlükəsizliyimizə təsir edir. Üç sadə addım, bir əlaqə məlumatı və bir söz — şəhəri qayğı ilə bölüşmək üçün bu qədəri kifayətdir.",
    "hero.cta1": "Üç addıma bax",
    "hero.cta2": "Öhdəlik götür",
    "pill.calm": "Sakit ol",
    "pill.harm": "Zərər vermə",
    "pill.report": "Xəbər ver",
    "alt.dog": "Şəhər parkında açıq havada sakitcə dincələn it.",
    "alt.cat": "Şəhər parkında sakitcə oturan pişik.",
    "badge": "ŞƏHƏRİ QAYĞI İLƏ BÖLÜŞ ✺ ONLAR DA BURADA YAŞAYIR ✺ ",
    "marquee": "Sakit Ol ✺ Zərər Vermə ✺ Xəbər Ver ✺ Ev heyvanımı tərk etməyəcəyəm ✺",

    "act.tag": "Üç addım",
    "act.title": "Mehribanlıq <em>məsafə saxlaya bilər.</em>",
    "act.lead": "Heyvana mehriban olmaq üçün ona toxunmaq lazım deyil. Bu üç addım görüşləri həm heyvanlar, həm də insanlar üçün sakit və təhlükəsiz saxlayır.",
    "a1.t": "Sakit Ol.",
    "a1.p": "Bərabər addımlarla yanından keçin və heyvanlara uzaqlaşmaq üçün yer verin.",
    "a1.l1": "Hörmətli məsafə saxlayın",
    "a1.l2": "Qəfil hərəkətlərdən çəkinin",
    "a1.l3": "Uşaqları yanınızda və nəzarət altında saxlayın",
    "a1.src": "İt dişləmələrində ən yüksək risk uşaqlardadır — ÜST, 2024",
    "a2.t": "Zərər Vermə.",
    "a2.p": "Tanımadığınız heyvanları heç vaxt qovmayın, təhrik etməyin, onlara toxunmayın və əldən yem verməyin.",
    "a2.l1": "Qovmayın, ələ salmayın, heç nə atmayın",
    "a2.l2": "Tanımadığınız heyvanlara toxunmayın və əldən yem verməyin",
    "a2.l3": "Kimsə heyvanı təhrik edirsə, sakitcə deyin: “Xahiş edirəm, etmə. Gəl ona yer verək.”",
    "a2.src": "Təhrik nəticəsində baş verən dişləmələr çox vaxt heyvanı yemləmək və ya tutmaq cəhdlərindən sonra olur — ÜST, 2024",
    "a3.t": "Xəbər Ver.",
    "a3.p": "Heyvan yaralıdırsa və ya ona pis rəftar edilirsə, məsafə saxlayın və təsdiqlənmiş xidmətə bildirin.",
    "a3.l1": "Onu tək başına xilas etməyə çalışmayın",
    "a3.l2": "Onu harada və nə vaxt gördüyünüzü qeyd edin",
    "a3.l3": "Təsdiqlənmiş xidmətlə əlaqə saxlayın",
    "a3.btn": "Əlaqə məlumatına bax",
    "bite.t": "Kimisə heyvan dişləsə:",
    "bite.p": "yaranı 15 dəqiqə sabun və axar su ilə yuyun, sonra tibbi yardıma müraciət edin.",

    "rep.tag": "Əlaqə məlumatı",
    "rep.title": "Kimə müraciət edəcəyinizi <em>bilin.</em>",
    "rep.lead": "Kimə zəng edəcəyini bilməmək kömək etməyin ən böyük maneələrindən biridir. Təsdiqlənmiş əlaqəni ehtiyac yaranmamışdan əvvəl yadda saxlayın.",
    "rep.t1": "Heyvanın harada olduğunu",
    "rep.t2": "Nə gördüyünüzü — yaralı və ya pis rəftara məruz qalan",
    "rep.t3": "Onu nə vaxt gördüyünüzü",
    "rep.badge": "Təsdiqlənmiş əlaqə",
    "rep.service": "Xidmət",
    "rep.phone": "Telefon",
    "rep.online": "Onlayn",
    "rep.hours": "İş saatları",
    "rep.note": "Əlaqə məlumatlarını yalnız təsdiqləndikdən sonra dərc edirik. Yerli olaraq, 2025-ci ildə Bakı Şəhər İcra Hakimiyyəti yanında ictimai Sahibsiz Heyvanlara Qayğı Mərkəzi yaradılıb (APA, 2025).",
    "rep.tip": "Xəbər verərkən məsafə saxlayın.",

    "quiz.kicker": "Özünü yoxla",
    "quiz.title": "Sən nə edərdin?",
    "quiz.intro": "Altı gündəlik vəziyyət. Ən sakit və ən təhlükəsiz seçimi et.",

    "myth.tag": "Miflər və faktlar",
    "myth.title": "Mif, yoxsa fakt? <em>Sən</em> qərar ver.",
    "myth.lead": "Mehribanlıq, risk və məsuliyyət haqqında yayğın fikirlər — ÜST və WOAH tövsiyələri ilə yoxlanılıb.",
    "myth.score": "düzgün cavab",
    "myth.btnMyth": "Mif",
    "myth.btnFact": "Fakt",
    "myth.next": "Növbəti fikir →",

    "pledge.tag": "Öhdəlik",
    "pledge.t1": "Ev heyvanımı",
    "pledge.t2": "<em>tərk</em>",
    "pledge.t3": "etməyəcəyəm.",
    "pledge.lead": "Sahibli itlər sərbəst gəzən itlərin yayğın mənbəyidir (WOAH, 2022). Ev heyvanınıza artıq baxa bilmirsinizsə, onun qayğısını təşkil edin — heç vaxt çölə buraxmayın.",
    "pledge.name": "Adınız (istəyə bağlı)",
    "pledge.namePh": "məs. Aysel",
    "pledge.extra": "Əlavə öhdəliklər (istəyə bağlı)",
    "pledge.c1": "Ev heyvanıma artıq baxa bilməsəm, onun qayğısını təşkil edəcəyəm.",
    "pledge.c2": "Sakit qalacağam və heyvanlara yer verəcəyəm.",
    "pledge.c3": "Yaralı və ya pis rəftara məruz qalan heyvanlar barədə xəbər verəcəyəm.",
    "pledge.hold": "Basıb saxla",
    "pledge.hint": "Söz vermək üçün düyməni basıb saxlayın (və ya Enter / Space düyməsini saxlayın).",
    "pledge.empty": "Öhdəlik kartınız burada görünəcək.",
    "pledge.promise": "Ev heyvanımı tərk etməyəcəyəm.",
    "pledge.download": "Kartı yüklə",
    "pledge.share": "Paylaş",
    "pledge.again": "Yenidən başla",
    "pledge.local": "Bu cihazda imzalanan öhdəliklər:",
    "pledge.privacy": "Yalnız brauzerinizdə sayılır. Heç bir məlumat heç yerə göndərilmir.",

    "foot.about": "Sakit Ol. Zərər Vermə. Xəbər Ver. İnsanlar və heyvanlar üçün sakit, təhlükəsiz və humanist şəhər həyatı uğrunda kampaniya.",
    "foot.lang": "Dil",
    "foot.explore": "Bu səhifədə",
    "foot.refs": "İstinadlar",
    "foot.note": "Sağlamlıq tövsiyələri ÜST-dən götürülüb. Statistika, dəstək və ya kampaniya nəticələri uydurmuruq.",
    "foot.top": "Yuxarı qayıt ↑"
  };

  /* Dynamic UI strings (both languages) */
  const UI = {
    en: {
      title: "Share the City with Care — They Live Here Too",
      qOf: (a, b) => `Question ${a} of ${b}`,
      qScore: (a, b) => `Score: ${a} / ${b}`,
      qRight: "Exactly right.", qWrong: "Not quite.",
      qNext: "Next question →", qFinish: "See my result", qRestart: "Try again",
      qRes: (s, t) => `You chose the calmest, safest option ${s} out of ${t} times.`,
      qHigh: "You’re a natural at sharing the city. Pass it on!",
      qMid: "Good instincts. A quick look at the three actions will make them second nature.",
      qLow: "Everyone starts somewhere. Revisit the three actions above and try again.",
      copied: "Copied to clipboard",
      mOf: (a, b) => `Statement ${a} of ${b}`,
      mRightMyth: "Correct — it’s a myth.", mRightFact: "Correct — it’s a fact.",
      mWrongMyth: "Not quite — it’s a myth.", mWrongFact: "Not quite — it’s a fact.",
      mDone: (s, t) => `You got ${s} of ${t} right.`,
      mDoneP: "Thank you for checking the facts. Share what surprised you — myths spread, but so do facts.",
      mAgain: "Play again ↺", mNext: "Next statement →", mFinish: "See my score →",
      holdDone: "Signed ✓",
      pledgeDone: "Thank you. Your pledge is signed.",
      who: (n) => `${n} promises:`, whoAnon: "I promise:",
      signed: "Signed", downloaded: "Pledge card downloaded",
      pledgeShare: "I will not abandon my pet. I took the pledge with Share the City with Care. #ShareTheCityWithCare"
    },
    az: {
      title: "Şəhəri Qayğı ilə Bölüş — Onlar da Burada Yaşayır",
      qOf: (a, b) => `Sual ${a} / ${b}`,
      qScore: (a, b) => `Xal: ${a} / ${b}`,
      qRight: "Tamamilə düzdür.", qWrong: "Tam deyil.",
      qNext: "Növbəti sual →", qFinish: "Nəticəmi göstər", qRestart: "Yenidən cəhd et",
      qRes: (s, t) => `${t} vəziyyətdən ${s}-də ən sakit və təhlükəsiz seçimi etdiniz.`,
      qHigh: "Şəhəri bölüşməyi əla bacarırsınız. Başqalarına da ötürün!",
      qMid: "Yaxşı instinktlər. Üç addıma qısa nəzər onları adətə çevirəcək.",
      qLow: "Hər kəs haradansa başlayır. Yuxarıdakı üç addıma yenidən baxın və bir daha cəhd edin.",
      copied: "Panoya kopyalandı",
      mOf: (a, b) => `Fikir ${a} / ${b}`,
      mRightMyth: "Düzdür — bu mifdir.", mRightFact: "Düzdür — bu faktdır.",
      mWrongMyth: "Tam deyil — bu mifdir.", mWrongFact: "Tam deyil — bu faktdır.",
      mDone: (s, t) => `${t} fikirdən ${s}-ni düzgün tapdınız.`,
      mDoneP: "Faktları yoxladığınız üçün təşəkkür edirik. Sizi təəccübləndirəni paylaşın — miflər yayılır, amma faktlar da yayıla bilər.",
      mAgain: "Yenidən oyna ↺", mNext: "Növbəti fikir →", mFinish: "Nəticəmi göstər →",
      holdDone: "İmzalandı ✓",
      pledgeDone: "Təşəkkür edirik. Öhdəliyiniz imzalandı.",
      who: (n) => `${n} söz verir:`, whoAnon: "Söz verirəm:",
      signed: "İmzalanıb", downloaded: "Öhdəlik kartı yükləndi",
      pledgeShare: "Ev heyvanımı tərk etməyəcəyəm. Share the City with Care ilə öhdəlik götürdüm. #ShareTheCityWithCare"
    }
  };

  /* Quiz data */
  const QUIZ = [
    {
      en: { q: "A calm dog is resting on the grass near your path. What’s the kindest thing to do?", o: ["Call it over to say hello", "Walk calmly past and let it rest", "Offer it some of your snack"], e: "Kindness can keep distance. WHO notes that provoked bites often follow attempts to feed or handle animals." },
      az: { q: "Yolunuzun yaxınlığında sakit bir it otun üstündə dincəlir. Ən mehriban addım hansıdır?", o: ["Salamlaşmaq üçün onu yanına çağırmaq", "Sakitcə yanından keçib onu dincəlməyə buraxmaq", "Qəlyanaltınızdan ona bir az vermək"], e: "Mehribanlıq məsafə saxlaya bilər. ÜST qeyd edir ki, təhrik nəticəsində baş verən dişləmələr çox vaxt heyvanı yemləmək və ya tutmaq cəhdlərindən sonra olur." },
      a: 1
    },
    {
      en: { q: "Your child wants to hug a cat sitting on a park bench.", o: ["Let them — the cat looks calm", "Keep them close and explain: we look, we don’t touch", "Lift the cat so they can stroke it"], e: "Children are at highest risk of bites (WHO, 2024). Supervision and a simple family rule keep everyone safer." },
      az: { q: "Uşağınız park skamyasında oturan pişiyi qucaqlamaq istəyir.", o: ["İcazə vermək — pişik sakit görünür", "Onu yanınızda saxlayıb izah etmək: baxırıq, toxunmuruq", "Uşaq sığallaya bilsin deyə pişiyi qaldırmaq"], e: "Dişləmələrdə ən yüksək risk uşaqlardadır (ÜST, 2024). Nəzarət və sadə ailə qaydası hamını daha təhlükəsiz saxlayır." },
      a: 1
    },
    {
      en: { q: "Someone has just been bitten by a dog. What comes first?", o: ["Cover the wound and wait to see if it gets worse", "Wash the wound with soap and running water for 15 minutes, then seek medical care", "Only see a doctor if it bleeds a lot"], e: "This is WHO’s advice (2024): wash with soap and running water for 15 minutes, then seek medical care." },
      az: { q: "Kimisə indicə it dişləyib. İlk addım nədir?", o: ["Yaranı örtüb pisləşib-pisləşmədiyini gözləmək", "Yaranı 15 dəqiqə sabun və axar su ilə yumaq, sonra tibbi yardıma müraciət etmək", "Yalnız çox qanaxarsa həkimə getmək"], e: "Bu, ÜST-ün tövsiyəsidir (2024): 15 dəqiqə sabun və axar su ilə yuyun, sonra tibbi yardım alın." },
      a: 1
    },
    {
      en: { q: "You see someone about to throw a stone at a dog.", o: ["Shout at them and start an argument", "Calmly say: “Please don’t. Let’s give it space.”", "Look away — someone else will deal with it"], e: "A calm, non-aggressive response protects the animal without escalating the situation." },
      az: { q: "Kiminsə itə daş atmaq üzrə olduğunu görürsünüz.", o: ["Ona qışqırıb mübahisəyə başlamaq", "Sakitcə demək: “Xahiş edirəm, etmə. Gəl ona yer verək.”", "Başqa tərəfə baxmaq — kimsə məşğul olar"], e: "Sakit, aqressiv olmayan reaksiya vəziyyəti gərginləşdirmədən heyvanı qoruyur." },
      a: 1
    },
    {
      en: { q: "You notice an injured animal in a park.", o: ["Keep your distance and report it to a verified service", "Pick it up and carry it home", "Assume someone has already reported it"], e: "Handling an unfamiliar animal can be risky. A clear report to a verified service is the safest way to help." },
      az: { q: "Parkda yaralı heyvan görürsünüz.", o: ["Məsafə saxlayıb təsdiqlənmiş xidmətə xəbər vermək", "Onu götürüb evə aparmaq", "Kiminsə artıq xəbər verdiyini düşünmək"], e: "Tanımadığınız heyvanı tutmaq riskli ola bilər. Təsdiqlənmiş xidmətə aydın məlumat vermək ən təhlükəsiz yardımdır." },
      a: 0
    },
    {
      en: { q: "Life changes and you can no longer care for your pet.", o: ["Release it in a park where others will feed it", "Arrange care for it with someone who can look after it", "Leave it in a courtyard"], e: "Owned dogs are a common source of free-roaming dogs (WOAH, 2022). Arranging care keeps your promise: I will not abandon my pet." },
      az: { q: "Həyatınız dəyişib və artıq ev heyvanınıza baxa bilmirsiniz.", o: ["Başqalarının yemləyəcəyi parka buraxmaq", "Ona baxa biləcək biri ilə qayğısını təşkil etmək", "Onu bir həyətdə qoyub getmək"], e: "Sahibli itlər sərbəst gəzən itlərin yayğın mənbəyidir (WOAH, 2022). Qayğını təşkil etməklə sözünüzü tutursunuz: ev heyvanımı tərk etməyəcəyəm." },
      a: 1
    }
  ];


  /* Myths data — every explanation is grounded in WHO (2024) or WOAH (2022) as cited in the campaign plan */
  const MYTHS = [
    { t: "myth", src: "WHO, 2024",
      en: { s: "Being kind to a stray means petting it or feeding it by hand.", x: "Kindness can keep distance. WHO notes that provoked bites often follow attempts to feed or handle animals." },
      az: { s: "Sahibsiz heyvana mehriban olmaq onu sığallamaq və ya əldən yemləmək deməkdir.", x: "Mehribanlıq məsafə saxlaya bilər. ÜST qeyd edir ki, təhrik nəticəsində baş verən dişləmələr çox vaxt heyvanı yemləmək və ya tutmaq cəhdlərindən sonra olur." } },
    { t: "fact", src: "WHO, 2024",
      en: { s: "Keeping a respectful distance can be an act of kindness.", x: "WHO advises avoiding stray dogs. You never need to touch an animal to be humane — calm distance is kind, and safer for you." },
      az: { s: "Hörmətli məsafə saxlamaq mehribanlıq ola bilər.", x: "ÜST sahibsiz itlərdən uzaq durmağı tövsiyə edir. Humanist olmaq üçün heyvana toxunmaq lazım deyil — sakit məsafə həm mehribandır, həm də sizin üçün daha təhlükəsizdir." } },
    { t: "myth", src: "WOAH, 2022",
      en: { s: "Stray animals have nothing to do with pet owners.", x: "WOAH identifies owned dogs as a common source of free-roaming dogs. Responsible ownership is part of the answer." },
      az: { s: "Sahibsiz heyvanların ev heyvanı sahibləri ilə heç bir əlaqəsi yoxdur.", x: "WOAH sahibli itləri sərbəst gəzən itlərin yayğın mənbəyi kimi göstərir. Məsuliyyətli sahiblik həllin bir hissəsidir." } },
    { t: "myth", src: "WOAH, 2022",
      en: { s: "If an animal has no owner, no one is responsible for it.", x: "WOAH states that people have an ethical responsibility for dogs’ welfare, even when the dogs have no owner." },
      az: { s: "Heyvanın sahibi yoxdursa, ona görə heç kim məsuliyyət daşımır.", x: "WOAH bildirir ki, insanların itlərin rifahına görə etik məsuliyyəti var, hətta itlərin sahibi olmasa belə." } },
    { t: "fact", src: "WHO, 2024",
      en: { s: "Children are at the highest risk from dog bites.", x: "WHO reports that children are at highest risk. Keep them close and supervised around animals." },
      az: { s: "İt dişləmələrində ən yüksək risk uşaqlardadır.", x: "ÜST-ün məlumatına görə ən yüksək risk uşaqlardadır. Heyvanların yanında onları yanınızda və nəzarət altında saxlayın." } },
    { t: "myth", src: "WHO, 2024",
      en: { s: "A bite only needs attention if it looks serious.", x: "WHO advises washing a bite wound with soap and running water for 15 minutes and seeking medical care." },
      az: { s: "Dişləmə yalnız ciddi görünürsə diqqət tələb edir.", x: "ÜST dişləmə yarasını 15 dəqiqə sabun və axar su ilə yumağı və tibbi yardıma müraciət etməyi tövsiyə edir." } },
    { t: "myth", src: "WHO, 2024 · WOAH, 2022",
      en: { s: "Animal welfare and public safety are competing goals.", x: "They are connected. Calm, respectful behaviour and responsible ownership support both animals and people." },
      az: { s: "Heyvan rifahı və ictimai təhlükəsizlik bir-biri ilə rəqabət aparan məqsədlərdir.", x: "Onlar bir-biri ilə bağlıdır. Sakit, hörmətli davranış və məsuliyyətli sahiblik həm heyvanlara, həm də insanlara dəstək olur." } },
    { t: "myth", src: "Share the City with Care",
      en: { s: "If I’m afraid of animals, I can’t help.", x: "Fear is understandable. You can help without any contact: keep your distance, report animals in need and share safe advice." },
      az: { s: "Heyvanlardan qorxuramsa, kömək edə bilmərəm.", x: "Qorxu anlaşılandır. Heç bir təmas olmadan kömək edə bilərsiniz: məsafə saxlayın, yardıma ehtiyacı olan heyvanlar barədə xəbər verin və təhlükəsiz məsləhətləri paylaşın." } }
  ];


  /* =======================================================
     2. LANGUAGE ENGINE
     ======================================================= */
  const EN = {}, EN_ALT = {}, EN_PH = {};
  $$("[data-i18n]").forEach(el => { const k = el.dataset.i18n; if (!(k in EN)) EN[k] = el.innerHTML; });
  $$("[data-i18n-alt]").forEach(el => { EN_ALT[el.dataset.i18nAlt] = el.getAttribute("alt"); });
  $$("[data-i18n-ph]").forEach(el => { EN_PH[el.dataset.i18nPh] = el.getAttribute("placeholder"); });

  let lang = store.get("stc-lang", "en");
  const t = (k) => (lang === "az" && AZ[k] !== undefined ? AZ[k] : EN[k] !== undefined ? EN[k] : k);
  const ui = (k) => UI[lang][k];
  const plain = (html) => { const d = document.createElement("div"); d.innerHTML = html; return d.textContent.trim(); };

  function applyLang(next) {
    lang = next === "az" ? "az" : "en";
    store.set("stc-lang", lang);
    document.documentElement.lang = lang;
    document.title = ui("title");
    $$("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    $$("[data-i18n-alt]").forEach(el => { const k = el.dataset.i18nAlt; el.alt = lang === "az" && AZ[k] ? AZ[k] : EN_ALT[k]; });
    $$("[data-i18n-ph]").forEach(el => { const k = el.dataset.i18nPh; el.placeholder = lang === "az" && AZ[k] ? AZ[k] : EN_PH[k]; });
    $$(".lang__btn").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    const sel = $("#langSelect"); if (sel) sel.value = lang;
    renderQuiz(); renderMyth(); renderPledgeCard(); renderHoldLabel();
  }
  $$(".lang__btn").forEach(b => b.addEventListener("click", () => applyLang(b.dataset.lang)));
  $("#langSelect")?.addEventListener("change", e => applyLang(e.target.value));

  /* =======================================================
     3. UTILITIES: toast + clipboard
     ======================================================= */
  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-show"), 2800);
  }
  async function copyText(text) {
    try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; } } catch (e) { /* fall through */ }
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    ta.remove(); return ok;
  }

  /* =======================================================
     4. NAVIGATION: scroll state, progress, burger, active link
     ======================================================= */
  const nav = $("#nav"), burger = $("#burger"), links = $("#navLinks"), bar = $("#progressBar");
  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle("is-scrolled", y > 40);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    links.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  }
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  $$("a", links).forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && links.classList.contains("is-open")) { setMenu(false); burger.focus(); } });
  window.addEventListener("resize", () => { if (window.innerWidth > 1020) setMenu(false); });

  if ("IntersectionObserver" in window) {
    const navMap = new Map($$("a", links).map(a => [a.getAttribute("href").slice(1), a]));
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          $$("a", links).forEach(a => a.classList.remove("is-active"));
          const a = navMap.get(en.target.id); if (a) a.classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(s => spy.observe(s));
  }

  /* =======================================================
     5. SCROLL REVEALS
     ======================================================= */
  const revealEls = $$("[data-reveal]");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("is-in"));
  }

  /* =======================================================
     6. HERO: load animation, parallax, magnetic buttons
     ======================================================= */
  window.addEventListener("load", () => document.body.classList.add("is-loaded"));
  setTimeout(() => document.body.classList.add("is-loaded"), 1200); // in case remote images are slow

  const heroArt = $("#heroArt");
  if (heroArt && finePointer && !reduceMotion) {
    const layers = $$("[data-depth]", heroArt);
    $(".hero").addEventListener("pointermove", e => {
      const r = heroArt.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / r.width;
      const y = (e.clientY - (r.top + r.height / 2)) / r.height;
      layers.forEach(l => { const d = parseFloat(l.dataset.depth); l.style.transform = `translate(${x * d}px, ${y * d}px)`; });
    });
    $(".hero").addEventListener("pointerleave", () => layers.forEach(l => (l.style.transform = "")));
  }
  if (finePointer && !reduceMotion) {
    $$(".magnetic").forEach(btn => {
      btn.addEventListener("pointermove", e => {
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
      });
      btn.addEventListener("pointerleave", () => (btn.style.transform = ""));
    });
  }

  /* =======================================================
     7. QUIZ
     ======================================================= */
  const quizMain = $("#quizMain"), quizMeter = $("#quizMeter"), quizCount = $("#quizCount");
  const quiz = { i: 0, score: 0, picked: null, done: false };
  function renderQuiz() {
    if (!quizMain) return;
    const total = QUIZ.length;
    quizCount.textContent = ui("qScore")(quiz.score, total);
    quizMeter.style.width = `${((quiz.i + (quiz.picked !== null || quiz.done ? 1 : 0)) / total) * 100}%`;

    if (quiz.done) {
      const s = quiz.score;
      const msg = s >= 5 ? ui("qHigh") : s >= 3 ? ui("qMid") : ui("qLow");
      quizMain.innerHTML = `
        <div class="quiz__result">
          <p class="quiz__big">${s}/${total}</p>
          <p class="quiz__q">${ui("qRes")(s, total)}</p>
          <p>${msg}</p>
          <button type="button" class="btn btn--violet" id="quizRestart">${ui("qRestart")}</button>
        </div>`;
      $("#quizRestart").addEventListener("click", () => { Object.assign(quiz, { i: 0, score: 0, picked: null, done: false }); renderQuiz(); $(".quiz__opt", quizMain)?.focus(); });
      return;
    }

    const item = QUIZ[quiz.i], c = item[lang];
    const letters = ["A", "B", "C", "D"];
    let html = `<span class="quiz__step">${ui("qOf")(quiz.i + 1, total)}</span>
      <p class="quiz__q">${c.q}</p><div class="quiz__opts">`;
    c.o.forEach((opt, idx) => {
      let cls = "quiz__opt";
      if (quiz.picked !== null) { if (idx === item.a) cls += " is-correct"; else if (idx === quiz.picked) cls += " is-wrong"; }
      html += `<button type="button" class="${cls}" data-idx="${idx}" ${quiz.picked !== null ? "disabled" : ""}><b>${letters[idx]}</b><span>${opt}</span></button>`;
    });
    html += `</div>`;
    if (quiz.picked !== null) {
      const right = quiz.picked === item.a;
      html += `<div class="quiz__feedback"><strong>${right ? ui("qRight") : ui("qWrong")}</strong>${c.e}</div>
        <button type="button" class="btn btn--pink quiz__next" id="quizNext">${quiz.i === total - 1 ? ui("qFinish") : ui("qNext")}</button>`;
    }
    quizMain.innerHTML = html;

    $$(".quiz__opt", quizMain).forEach(b => b.addEventListener("click", () => {
      quiz.picked = +b.dataset.idx;
      if (quiz.picked === item.a) quiz.score++;
      renderQuiz();
      $("#quizNext")?.focus({ preventScroll: true });
    }));
    $("#quizNext")?.addEventListener("click", () => {
      if (quiz.i === total - 1) quiz.done = true; else { quiz.i++; quiz.picked = null; }
      renderQuiz();
      ($(".quiz__opt", quizMain) || $("#quizRestart"))?.focus({ preventScroll: true });
    });
  }


  /* =======================================================
     8. MYTHS VS FACTS game
     ======================================================= */
  const mCard = $("#mythCard"), mStatement = $("#mythStatement"), mCount = $("#mythCount"),
        mVerdict = $("#mythVerdict"), mExplain = $("#mythExplain"), mSource = $("#mythSource"),
        mNext = $("#mythNext"), mScore = $("#mythScore"), mDots = $("#mythDots");
  const myth = { i: 0, score: 0, answer: null, done: false };
  if (mDots) mDots.innerHTML = MYTHS.map(() => "<span></span>").join("");

  function renderMyth() {
    if (!mCard) return;
    const total = MYTHS.length;
    mScore.textContent = myth.score;
    $$("span", mDots).forEach((d, i) => {
      d.classList.toggle("is-done", i < myth.i || (i === myth.i && (myth.answer !== null || myth.done)));
      d.classList.toggle("is-current", i === myth.i && myth.answer === null && !myth.done);
    });

    const item = MYTHS[Math.min(myth.i, total - 1)];
    mCount.textContent = ui("mOf")(myth.i + 1, total);
    mStatement.textContent = item[lang].s;

    if (myth.done) {
      mVerdict.textContent = ui("mDone")(myth.score, total);
      mVerdict.className = "deck__verdict is-right";
      mExplain.textContent = ui("mDoneP");
      mSource.textContent = "WHO, 2024 · WOAH, 2022";
      mNext.textContent = ui("mAgain");
      mCard.classList.add("is-flipped");
    } else if (myth.answer !== null) {
      const right = myth.answer === item.t;
      mVerdict.textContent = right ? (item.t === "myth" ? ui("mRightMyth") : ui("mRightFact")) : (item.t === "myth" ? ui("mWrongMyth") : ui("mWrongFact"));
      mVerdict.className = "deck__verdict " + (right ? "is-right" : "is-wrong");
      mExplain.textContent = item[lang].x;
      mSource.textContent = item.src;
      mNext.textContent = myth.i === total - 1 ? ui("mFinish") : ui("mNext");
      mCard.classList.add("is-flipped");
    } else {
      mCard.classList.remove("is-flipped");
    }
    // keep hidden faces out of the tab order
    const flipped = mCard.classList.contains("is-flipped");
    $$(".deck__front button").forEach(b => (b.tabIndex = flipped ? -1 : 0));
    mNext.tabIndex = flipped ? 0 : -1;
  }
  $$("[data-answer]").forEach(b => b.addEventListener("click", () => {
    if (myth.answer !== null || myth.done) return;
    myth.answer = b.dataset.answer;
    if (myth.answer === MYTHS[myth.i].t) myth.score++;
    renderMyth();
    setTimeout(() => mNext.focus({ preventScroll: true }), reduceMotion ? 0 : 500);
  }));
  mNext?.addEventListener("click", () => {
    if (myth.done) { Object.assign(myth, { i: 0, score: 0, answer: null, done: false }); }
    else if (myth.i === MYTHS.length - 1) { myth.done = true; }
    else { myth.i++; myth.answer = null; }
    renderMyth();
    if (!myth.done) setTimeout(() => $(".deck__front button")?.focus({ preventScroll: true }), reduceMotion ? 0 : 500);
  });


  /* =======================================================
     9. PLEDGE: hold-to-sign, card, download, share
     ======================================================= */
  const holdBtn = $("#holdBtn"), holdBar = $("#holdBar"), HOLD_C = 289.03, HOLD_MS = 1500;
  let holdStart = 0, holdRaf = null, holding = false;
  let pledge = store.get("stc-last-pledge", null);
  const pledgeCountEl = $("#pledgeCount");
  if (pledgeCountEl) pledgeCountEl.textContent = store.get("stc-pledge-count", 0);

  function renderHoldLabel() {
    if (!holdBtn) return;
    $(".hold__label", holdBtn).textContent = pledge ? ui("holdDone") : t("pledge.hold");
    holdBtn.classList.toggle("is-done", !!pledge);
    holdBar.style.strokeDashoffset = pledge ? "0" : String(HOLD_C);
  }
  function holdStep(now) {
    const p = Math.min((now - holdStart) / HOLD_MS, 1);
    holdBar.style.strokeDashoffset = String(HOLD_C * (1 - p));
    if (p >= 1) { holding = false; holdBtn.classList.remove("is-holding"); signPledge(); return; }
    holdRaf = requestAnimationFrame(holdStep);
  }
  function beginHold() {
    if (holding || pledge) return;
    holding = true; holdBtn.classList.add("is-holding");
    holdBar.style.transition = "none";
    holdStart = performance.now();
    holdRaf = requestAnimationFrame(holdStep);
  }
  function cancelHold() {
    if (!holding) return;
    holding = false; cancelAnimationFrame(holdRaf); holdBtn.classList.remove("is-holding");
    holdBar.style.transition = "stroke-dashoffset .4s ease";
    holdBar.style.strokeDashoffset = String(HOLD_C);
  }
  if (holdBtn) {
    holdBtn.addEventListener("pointerdown", e => { if (e.button !== 0) return; holdBtn.setPointerCapture?.(e.pointerId); beginHold(); });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(ev => holdBtn.addEventListener(ev, cancelHold));
    holdBtn.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && !e.repeat) { e.preventDefault(); beginHold(); } });
    holdBtn.addEventListener("keyup", e => { if (e.key === "Enter" || e.key === " ") cancelHold(); });
    holdBtn.addEventListener("contextmenu", e => e.preventDefault());
  }

  function signPledge() {
    const name = $("#pledgeName").value.trim().slice(0, 40);
    const extras = $$(".checks input:checked").map(i => i.value);
    pledge = { name, extras, date: new Date().toISOString() };
    store.set("stc-last-pledge", pledge);
    const n = store.get("stc-pledge-count", 0) + 1;
    store.set("stc-pledge-count", n);
    pledgeCountEl.textContent = n;
    renderPledgeCard(); renderHoldLabel();
    toast(ui("pledgeDone"));
    confetti(holdBtn);
  }
  const AZ_MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr"];
  const EN_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function formatDate(iso) {
    const d = new Date(iso);
    return `${d.getDate()} ${(lang === "az" ? AZ_MONTHS : EN_MONTHS)[d.getMonth()]} ${d.getFullYear()}`;
  }
  function formatDateTime(d) {
    return `${formatDate(d.toISOString())}, ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }
  function renderPledgeCard() {
    const empty = $("#pcardEmpty"), full = $("#pcardFull"), actions = $("#pcardActions");
    if (!empty) return;
    if (!pledge) { empty.hidden = false; full.hidden = true; actions.hidden = true; return; }
    empty.hidden = true; full.hidden = false; actions.hidden = false;
    $("#pcardWho").textContent = pledge.name ? ui("who")(pledge.name) : ui("whoAnon");
    $("#pcardExtras").innerHTML = pledge.extras.map(x => `<li>${plain(t("pledge." + x))}</li>`).join("");
    $("#pcardDate").textContent = `${ui("signed")} · ${formatDate(pledge.date)}`;
  }

  $("#resetPledge")?.addEventListener("click", () => {
    pledge = null; store.set("stc-last-pledge", null);
    $("#pledgeName").value = ""; $$(".checks input").forEach(i => (i.checked = false));
    renderPledgeCard(); renderHoldLabel(); holdBtn.focus();
  });

  function confetti(origin) {
    if (reduceMotion || !origin) return;
    const r = origin.getBoundingClientRect();
    const colors = ["#FF7059", "#D7ED73", "#167C78", "#F8F7FF"];
    for (let i = 0; i < 28; i++) {
      const s = document.createElement("span");
      const size = 8 + Math.random() * 10;
      Object.assign(s.style, {
        position: "fixed", left: r.left + r.width / 2 + "px", top: r.top + r.height / 2 + "px",
        width: size + "px", height: size + "px", background: colors[i % 4],
        borderRadius: Math.random() > .5 ? "50%" : "4px", zIndex: 300, pointerEvents: "none"
      });
      document.body.appendChild(s);
      const a = Math.random() * Math.PI * 2, d = 80 + Math.random() * 160;
      s.animate([
        { transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d + 60}px)) rotate(${Math.random() * 540}deg) scale(.6)`, opacity: 0 }
      ], { duration: 900 + Math.random() * 500, easing: "cubic-bezier(.16,1,.3,1)" }).onfinish = () => s.remove();
    }
  }

  // Draw the pledge card onto a canvas for download / sharing
  function wrap(ctx, text, maxW) {
    const words = text.split(" "), lines = []; let line = "";
    words.forEach(w => { const test = line ? line + " " + w : w; if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test; });
    if (line) lines.push(line); return lines;
  }
  function drawCard() {
    const c = $("#pledgeCanvas"), ctx = c.getContext("2d"), W = c.width, H = c.height;
    const display = '"Bricolage Grotesque", "Arial Black", Arial, sans-serif';
    const serif = '"Fraunces", Georgia, serif';
    ctx.fillStyle = "#F8F7FF"; ctx.fillRect(0, 0, W, H);
    // coral blob
    ctx.fillStyle = "#FF78C8";
    ctx.beginPath(); ctx.moveTo(1080, 820);
    ctx.bezierCurveTo(900, 800, 700, 980, 760, 1180); ctx.bezierCurveTo(800, 1330, 980, 1380, 1080, 1350); ctx.closePath(); ctx.fill();
    // lime circle
    ctx.fillStyle = "#72D6FF"; ctx.beginPath(); ctx.arc(1010, 230, 130, 0, Math.PI * 2); ctx.fill();
    // teal band
    ctx.fillStyle = "#4935A8"; ctx.fillRect(0, 0, W, 16);
    // brand
    ctx.fillStyle = "#4935A8"; ctx.font = `800 34px ${display}`; ctx.textBaseline = "top";
    ctx.fillText("SHARE THE CITY WITH CARE", 90, 100);
    // who
    ctx.fillStyle = "#1D1640"; ctx.font = `italic 400 52px ${serif}`;
    ctx.fillText(pledge.name ? ui("who")(pledge.name) : ui("whoAnon"), 90, 380);
    // promise
    ctx.fillStyle = "#4935A8"; ctx.font = `800 128px ${display}`;
    let y = 470;
    wrap(ctx, plain(t("pledge.promise")), 860).forEach(l => { ctx.fillText(l, 90, y); y += 120; });
    // extras
    ctx.fillStyle = "#1D1640"; ctx.font = `600 32px "DM Sans", Arial, sans-serif`; y += 30;
    pledge.extras.forEach(x => {
      wrap(ctx, "✺  " + plain(t("pledge." + x)), 640).forEach(l => { ctx.fillText(l, 90, y); y += 44; });
      y += 10;
    });
    // date + hashtag
    ctx.font = `700 28px "DM Sans", Arial, sans-serif`;
    ctx.fillText(`${ui("signed").toUpperCase()} · ${formatDate(pledge.date).toUpperCase()}`, 90, 1180);
    ctx.fillText("#ShareTheCityWithCare", 90, 1225);
    return c;
  }
  $("#downloadCard")?.addEventListener("click", () => {
    if (!pledge) return;
    const url = drawCard().toDataURL("image/png");
    const a = document.createElement("a"); a.href = url; a.download = "my-pledge-share-the-city-with-care.png";
    document.body.appendChild(a); a.click(); a.remove();
    toast(ui("downloaded"));
  });
  $("#shareCard")?.addEventListener("click", async () => {
    if (!pledge) return;
    const text = ui("pledgeShare");
    try {
      const blob = await new Promise(res => drawCard().toBlob(res, "image/png"));
      const file = blob && new File([blob], "my-pledge.png", { type: "image/png" });
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text }); return; }
      if (navigator.share) { await navigator.share({ text }); return; }
    } catch (e) { if (e && e.name === "AbortError") return; }
    await copyText(text); toast(ui("copied"));
  });


  /* =======================================================
     10. INIT
     ======================================================= */
  const yearEl = $("#year"); if (yearEl) yearEl.textContent = new Date().getFullYear();
  applyLang(lang);
})();
