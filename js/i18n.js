"use strict";

/**
 * Tamil / English switch for the school's own fixed text. Posts written by the
 * admin stay in whatever language they were written in.
 */
(() => {
  const TA = {
    "School Information Portal": "பாடசாலைத் தகவல் தளம்",
    "Welcome to the digital portal of Vavuniya Vipulanantha College.": "வவுனியா விபுலாநந்தா கல்லூரியின் இணையத்தளத்துக்கு வரவேற்கிறோம்.",
    "Vavuniya Vipulanantha College": "வவுனியா விபுலாநந்தா கல்லூரி",
    "Home": "முகப்பு",
    "About": "எம்மைப் பற்றி",
    "News & Updates": "செய்திகள்",
    "News": "செய்திகள்",
    "Achievements": "சாதனைகள்",
    "Gallery": "படங்கள்",
    "Academics": "கல்வி",
    "Contact": "தொடர்பு",
    "Subscribe": "அறிவிப்புகள்",
    "Admin": "நிர்வாகி",
    "Official Notices": "அதிகாரப்பூர்வ அறிவித்தல்கள்",
    "Provincial 1AB Tamil Medium School": "மாகாண 1AB தமிழ்மொழிப் பாடசாலை",
    "Learning Today.": "இன்று கற்போம்.",
    "Leading Tomorrow.": "நாளை வழிநடத்துவோம்.",
    "Empowering students through knowledge, discipline, culture, innovation and excellence from Grade 1 to Grade 13.": "தரம் 1 முதல் 13 வரை அறிவு, ஒழுக்கம், பண்பாடு, புத்தாக்கம், சிறப்பு ஆகியவற்றால் மாணவர்களை வலுப்படுத்துகிறோம்.",
    "Latest News & Notices": "புதிய செய்திகள்",
    "Discover Our School": "எமது பாடசாலை",
    "Established": "ஆரம்பம்",
    "Grade Range": "தரங்கள்",
    "School Category": "பாடசாலை வகை",
    "Teaching Medium": "போதனா மொழி",
    "Tamil": "தமிழ்",
    "Information": "தகவல்",
    "School Notices": "பாடசாலை அறிவித்தல்கள்",
    "View important notices and announcements.": "முக்கிய அறிவித்தல்களைப் பார்க்க.",
    "Activities": "செயற்பாடுகள்",
    "Events": "நிகழ்வுகள்",
    "Explore upcoming programmes and ceremonies.": "வரவிருக்கும் நிகழ்ச்சிகளும் விழாக்களும்.",
    "Opportunities": "வாய்ப்புகள்",
    "Competitions": "போட்டிகள்",
    "Find competition and registration details.": "போட்டி, பதிவு விவரங்கள்.",
    "School Life": "பாடசாலை வாழ்க்கை",
    "Photo Gallery": "புகைப்படங்கள்",
    "View school activities and achievements.": "பாடசாலைச் செயற்பாடுகளைப் பார்க்க.",
    "Principal’s Office": "அதிபர் அலுவலகம்",
    "Official Announcements": "அதிகாரப்பூர்வ அறிவித்தல்கள்",
    "View all official notices": "எல்லா அறிவித்தல்களும்",
    "Celebrating VVC Excellence": "எமது சிறப்பு",
    "Achievement Wall": "சாதனைச் சுவர்",
    "Explore all achievements": "எல்லாச் சாதனைகளும்",
    "No active official announcements at this time.": "தற்போது அறிவித்தல்கள் எதுவும் இல்லை.",
    "No official notices have been published.": "அறிவித்தல்கள் எதுவும் வெளியிடப்படவில்லை.",
    "Achievement celebrations published by the school will appear here.": "பாடசாலை வெளியிடும் சாதனைகள் இங்கே தெரியும்.",
    "No achievements match this filter yet.": "இந்தப் பிரிவில் சாதனைகள் இன்னும் இல்லை.",
    "About Our College": "எமது கல்லூரி",
    "A Proud Centre of Tamil Education in Vavuniya": "வவுனியாவில் தமிழ்க் கல்வியின் பெருமைமிகு நிலையம்",
    "Vipulanantha College is a provincial 1AB Tamil-medium mixed school situated in Pandarikulam, Vavuniya, Northern Province, Sri Lanka.": "விபுலாநந்தா கல்லூரி இலங்கையின் வடமாகாணத்தில், வவுனியா பண்டாரிக்குளத்தில் அமைந்துள்ள மாகாண 1AB தமிழ்மொழிக் கலவன் பாடசாலை.",
    "The college provides education from Grade 1 to Grade 13 and supports students through primary, secondary, G.C.E. Ordinary Level and G.C.E. Advanced Level education.": "தரம் 1 முதல் 13 வரை ஆரம்பக் கல்வி, இடைநிலைக் கல்வி, க.பொ.த சாதாரண தரம், உயர்தரம் ஆகியவை இங்கு கற்பிக்கப்படுகின்றன.",
    "Our school community promotes academic achievement, leadership, cultural identity, discipline, sports, technology and responsible citizenship.": "கல்விச் சாதனை, தலைமைத்துவம், பண்பாட்டு அடையாளம், ஒழுக்கம், விளையாட்டு, தொழில்நுட்பம், பொறுப்புள்ள குடியுரிமை ஆகியவற்றை எமது பாடசாலைச் சமூகம் வளர்க்கிறது.",
    "Years of Educational Service": "வருடக் கல்விச் சேவை",
    "Knowledge": "அறிவு",
    "Learning with purpose and intellectual curiosity.": "நோக்கத்துடனும் ஆர்வத்துடனும் கற்றல்.",
    "Discipline": "ஒழுக்கம்",
    "Building responsibility, respect and character.": "பொறுப்பு, மரியாதை, நற்பண்பு.",
    "Excellence": "சிறப்பு",
    "Encouraging every student to reach their potential.": "ஒவ்வொரு மாணவரின் திறனையும் வெளிக்கொணர்தல்.",
    "Unity": "ஒற்றுமை",
    "Growing together as one strong school community.": "ஒரே சமூகமாக இணைந்து வளர்தல்.",
    "Message from the School": "பாடசாலையின் செய்தி",
    "Education is not only the acquisition of knowledge. It is the development of discipline, character, responsibility and the confidence to serve society.": "கல்வி என்பது அறிவைப் பெறுவது மட்டுமல்ல. ஒழுக்கம், நற்பண்பு, பொறுப்பு, சமூகத்துக்குச் சேவை செய்யும் தன்னம்பிக்கை ஆகியவற்றை வளர்ப்பதாகும்.",
    "We welcome students, parents, teachers, alumni and the wider community to our official digital information portal.": "மாணவர்கள், பெற்றோர், ஆசிரியர்கள், பழைய மாணவர்கள், சமூகத்தினர் அனைவரையும் வரவேற்கிறோம்.",
    "School Administration": "பாடசாலை நிர்வாகம்",
    "Information Centre": "தகவல் நிலையம்",
    "Latest School Updates": "புதிய செய்திகள்",
    "Notices, events, competitions and invitations published by the school administration.": "பாடசாலை நிர்வாகம் வெளியிடும் அறிவித்தல்கள், நிகழ்வுகள், போட்டிகள், அழைப்பிதழ்கள்.",
    "All Updates": "அனைத்தும்",
    "Notices": "அறிவித்தல்கள்",
    "Invitations": "அழைப்பிதழ்கள்",
    "No updates available": "செய்திகள் எதுவும் இல்லை",
    "New information published by the school will appear here.": "பாடசாலை வெளியிடும் புதிய தகவல்கள் இங்கே தெரியும்.",
    "Academic Journey": "கல்விப் பயணம்",
    "Education from Grade 1 to Grade 13": "தரம் 1 முதல் 13 வரை கல்வி",
    "Supporting every stage of a student's academic and personal development.": "மாணவரின் கல்வி, ஆளுமை வளர்ச்சியின் ஒவ்வொரு கட்டத்திலும் துணை.",
    "Primary Education": "ஆரம்பக் கல்வி",
    "Grades 1–5": "தரம் 1–5",
    "Strong foundations in language, mathematics, environmental studies, creativity and personal development.": "மொழி, கணிதம், சுற்றாடல், படைப்பாற்றல், ஆளுமை ஆகியவற்றில் உறுதியான அடித்தளம்.",
    "Junior Secondary": "கனிஷ்ட இடைநிலை",
    "Grades 6–9": "தரம் 6–9",
    "Broad subject learning that develops analytical ability, communication, teamwork and digital skills.": "பகுப்பாய்வு, தொடர்பாடல், குழுப்பணி, கணினித் திறன்களை வளர்க்கும் பரந்த கல்வி.",
    "G.C.E. Ordinary Level": "க.பொ.த சாதாரண தரம்",
    "Grades 10–11": "தரம் 10–11",
    "Structured academic preparation for national examinations and future educational pathways.": "தேசியப் பரீட்சைகளுக்கும் மேற்படிப்புக்கும் திட்டமிட்ட தயார்படுத்தல்.",
    "G.C.E. Advanced Level": "க.பொ.த உயர்தரம்",
    "Grades 12–13": "தரம் 12–13",
    "Advanced learning pathways supporting university, professional and vocational opportunities.": "பல்கலைக்கழகம், தொழில்சார் வாய்ப்புகளுக்கான உயர்கல்விப் பாதைகள்.",
    "Memories and Achievements": "நினைவுகளும் சாதனைகளும்",
    "School Gallery": "பாடசாலைப் படத்தொகுப்பு",
    "Explore the activities, achievements and memorable moments of our school community.": "எமது பாடசாலையின் செயற்பாடுகளும் மறக்கமுடியாத தருணங்களும்.",
    "View All Photos": "எல்லாப் படங்களும்",
    "No photos available": "படங்கள் எதுவும் இல்லை",
    "Gallery photos published by the school will appear here.": "பாடசாலை வெளியிடும் படங்கள் இங்கே தெரியும்.",
    "Contact Information": "தொடர்பு விவரங்கள்",
    "Connect with Our School": "எம்மைத் தொடர்பு கொள்ள",
    "Contact the school office for admissions, notices, meetings and general enquiries.": "அனுமதி, அறிவித்தல்கள், கூட்டங்கள், பொது விசாரணைகளுக்கு பாடசாலை அலுவலகத்தைத் தொடர்பு கொள்ளுங்கள்.",
    "School Address": "முகவரி",
    "Telephone": "தொலைபேசி",
    "Education Administration": "கல்வி நிர்வாகம்",
    "School Office": "பாடசாலை அலுவலகம்",
    "Monday–Friday, School Hours": "திங்கள்–வெள்ளி, பாடசாலை நேரம்",
    "Quick Links": "விரைவு இணைப்புகள்",
    "About the School": "பாடசாலை பற்றி",
    "Academic Sections": "கல்விப் பிரிவுகள்",
    "Current notices": "நடப்பு அறிவித்தல்கள்",
    "No active notices match this category.": "இந்தப் பிரிவில் அறிவித்தல்கள் இல்லை.",
    "Return to school website": "முகப்புக்குத் திரும்ப",
    "Student Success": "மாணவர் வெற்றி",
    "Celebration Wall": "கொண்டாட்டச் சுவர்",
    "Featured Honour": "சிறப்புக் கௌரவம்",
    "Achievement of the Month": "மாதத்தின் சாதனை"
  };

  const root = document.documentElement;
  const originals = new WeakMap();
  const clean = (value) => value.replace(/\s+/g, " ").trim();
  let tamil = false;
  try { tamil = localStorage.getItem("vvcLang") === "ta"; } catch { /* Private browsing: stay in English. */ }

  function apply(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const parent = node.parentElement;
      if (!parent || parent.closest("script, style, .lang-toggle")) return;
      if (tamil) {
        const match = TA[clean(node.data)];
        if (!match) return;
        originals.set(node, node.data);
        const [, before, after] = node.data.match(/^(\s*)[\s\S]*?(\s*)$/);
        node.data = before + match + after;
      } else if (originals.has(node)) {
        node.data = originals.get(node);
        originals.delete(node);
      }
      return;
    }
    node.childNodes.forEach(apply);
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = "lang-toggle";

  function render() {
    root.lang = tamil ? "ta" : "en";
    button.textContent = tamil ? "English" : "தமிழ்";
    button.setAttribute("aria-label", tamil ? "Switch to English" : "தமிழுக்கு மாற்ற");
    apply(document.body);
  }

  button.addEventListener("click", () => {
    tamil = !tamil;
    try { localStorage.setItem("vvcLang", tamil ? "ta" : "en"); } catch { /* The choice lasts for this page only. */ }
    render();
  });

  // The thin top bar has room to spare; pages without one use the header.
  const bar = document.querySelector(".announcement-right") || document.querySelector(".site-header .container");
  if (bar) bar.append(button);
  render();

  // Lists and empty states are drawn later, so translate them as they arrive.
  new MutationObserver((changes) => {
    if (tamil) changes.forEach((change) => change.addedNodes.forEach(apply));
  }).observe(document.body, { childList: true, subtree: true });
})();
