/* ------------------------------------------------------------------
   ALL YOUR DETAILS LIVE IN THIS ONE FILE.
   Change the text here and every page updates.
   Lines marked  // CONFIRM  are my best reading of your CV / Framer site.
------------------------------------------------------------------- */
const YT = (id) => "https://www.youtube.com/watch?v=" + id;
const A = "assets/media/";
/* full videos: local folder on this PC, the media repository once published */
const F = typeof location !== "undefined" && /github\.io$/.test(location.hostname) ? "https://yaseen2sheikh.github.io/portfolio-media/full/" : "assets/full/";
const clip = (name) => ({ video: A + name + ".mp4?v=hd", poster: A + name + ".jpg?v=hd" });

window.SITE = {
  name: { full: "Yaseen Sheikh", big: "YASEEN" },
  handle: "YASEEN2SHEIKH",
  title: "Yaseen Sheikh — Motion Designer & Director",

  location: { city: "Delhi", country: "India", tz: "Asia/Kolkata" },
  availability: ["Available all around", "Worldwide"],
  roles: ["Manager of Motion Design", "Director + toolmaker"],            // CONFIRM title
  footerRoles: ["Manager of Motion Design +", "Director + toolmaker"],

  links: {
    email: "yaseen2sheikh@gmail.com",
    instagram: "https://www.instagram.com/yaseen2sheikh",
    linkedin: "",                    // CONFIRM  paste your LinkedIn URL to show the button
    whatsapp: "",                    // e.g. "https://wa.me/91XXXXXXXXXX" (left off the public site on purpose)
    phone: "", tel: "",              // left off on purpose: a phone number in a public header collects spam
    resume: "https://drive.google.com/file/d/1xG09fqzWqD5krruvRDVqDOSknRAlr8In/view?usp=sharing",
  },

  menu: [
    { label: "Home", href: "index.html" },
    { label: "Work", href: "work.html" },
    { label: "Launches", href: "index.html#launch" },
    { label: "About", href: "index.html#about" },
    { label: "Contact", href: "contact.html" },
  ],

  /* ---------- HOME: hero ---------- */
  heroPhoto: "",   /* 1: desk photo removed */
  heroLines: [
    "I run motion at TestMu AI",
    "the films, the team,",
    "and the tooling that makes both faster.",
  ],
  tagline: "Motion that feels intentional, not decorative. Crafted with obsession.",
  heroMode: "portrait",   /* "portrait" = he stands in front of his work (matches the intro), "reel" = the showreel fills the first screen, "grid" = the grid hero */
  me: { line: "I run motion at TestMu AI: the films, the team, and the tooling that makes both faster.", hi: "Hi, I'm Yaseen", title: ["Motion Designer", "& Director"], cut: "assets/img/me-cut.webp?v=2",          // CONFIRM title
        cards: ["testmu-conference-2026", "connect-machine", "primerole", "cham-beauty", "agent-assurance-film", "embody-motion-film", "kane-ai", "agent-testing-launch", "hyperexecute-wells-fargo", "venus-launch", "kane-cli-test-inbox", "testmu-ai-rebrand-teaser", "kane-exploration-launch", "testmu-conference-2025"] },
  showreel: { src: F + "w-montage.mp4?v=4", label: "Play showreel", note: "0:29" },
  /* ---------- HOME: showreel fold ---------- */
  montage: { label: ["00", "Showreel", "2026"], video: A + "montage.mp4?v=4", poster: A + "montage.jpg?v=4", full: F + "w-montage.mp4?v=4", title: "Yaseen Sheikh: Showreel 2026", play: "Sound on", note: "0:29" },

  /* ---------- HOME: clients strip ---------- */
  intro: { label: ["01", "Clients", "Brands + products"] },
  brands: [
    { name: "TestMu AI", logo: "assets/logos/testmu.png", color: "#1c4dff", wide: true },
    { name: "KaneAI", logo: "assets/logos/kaneai.png", color: "#6a3cff" },
    { name: "HyperExecute", logo: "assets/logos/hyperexecute.png", color: "#00b37e" },
    { name: "Wells Fargo", logo: "assets/logos/wellsfargo.png", color: "#1a1a1a", wide: true },
    { name: "ConnectMachine", logo: "assets/logos/connectmachine.png", color: "#161616" },
    { name: "PrimeRole", color: "#7a5cff" },
    { name: "Cham Beauty", logo: "assets/logos/cham.png", color: "#b07a1e", wide: true },
    { name: "Good Indian", logo: "assets/logos/goodindian.png", color: "#111111" },
    { name: "Lotus Professional", logo: "assets/logos/lotus.png", color: "#2f5d50", wide: true },
    { name: "Stickyy", logo: "assets/logos/stickyy.png", color: "#1229d9", wide: true },
    { name: "Sunday Hotels", logo: "assets/logos/sunday.png", color: "#8a6a4a", wide: true },
    { name: "VCJ Jewellery", color: "#7a5a1e" },
    { name: "Wavin", color: "#005ea8" },
  ],

  /* ---------- HOME: the 20-second game before the contact section (delete this line to remove it) ---------- */
  game: { label: ["11", "Take a break", "20 seconds"], title: "Build the film", sub: "Catch every piece in 20 seconds. Move with your mouse, your finger or the arrow keys." },

  /* ---------- glass.html: the orange glass header ---------- */
  glass: { video: A + "glass.mp4", poster: A + "glass.jpg", title: ["Motion", "designer"], sub: "Motion that feels intentional, not decorative.", stat: ["7", "Years", "in", "motion"],          // CONFIRM 7+
           tile: "testmu-conference-2026", card: ["Showreel", "2026"], tag: "MOTION DESIGN" },

  /* ---------- HOME: best work first ---------- */
  portfolio: {
    label: ["02", "Selected work", "2024 – 2026"],
    title: ["Selected", "work"],
    sub: "The films I would show first. Conference anthems, product launches and brand campaigns, each built around one idea.",
    home: ["testmu-conference-2026", "connect-machine", "primerole", "cham-beauty", "agent-assurance-film", "embody-motion-film"],
  },

  /* ---------- HOME: more motion graphics ---------- */
  launch: {
    id: "launch",
    label: ["03", "Motion graphics", "Launches + product films"],
    title: ["Launch", "films"],
    sub: "Launches and product films where the product carries the story. No presenter: design, motion and sound do the talking.",
    films: ["kane-ai", "agent-testing-launch", "kane-cli-test-inbox", "kane-cli-script-sql-executor", "hyperexecute-wells-fargo", "testmu-ai-rebrand-teaser", "testmu-conference-2025", "github-copilot"],
    more: "All films",
  },

  /* ---------- HOME: AI product launches ---------- */
  launch2: {
    id: "ai",
    label: ["04", "AI product launches", "Nov – Dec 2026"],
    title: ["AI product", "launches"],
    sub: "Launch films for TestMu AI's agent products, with the people who built them on camera. I set the idea and the look for each one, directed the edit and signed off every frame.",
    films: ["agent-security-launch", "embody-runners-launch", "kane-exploration-launch", "embody-agent-cloud-launch", "venus-launch", "venus-eval-launch", "revocation-testing-launch"],
    more: "All launch films", filter: "launch",
    fact: [["10", "launches"], ["25", "days"]],          // his numbers (29 Dec)
  },

  /* ---------- HOME: Shorts strip ---------- */
  shorts: {
    label: ["05", "Shorts", "9:16"],
    title: ["Shorts,", "on repeat"],
    sub: "One idea, one look, under ninety seconds. Pick a strip to open it, then click to play the Short.",
    items: [
      { ...clip("s-appium"), title: "Appium vs Espresso", side: "Appium vs Espresso", link: F + "s-appium.mp4" },
      { ...clip("s-kanecli"), title: "Claude Code × Kane CLI", side: "Claude Code × Kane CLI", link: F + "s-kanecli.mp4" },
      { ...clip("s-strategy"), title: "Test Strategy in 60 Seconds", side: "Test Strategy", link: F + "s-strategy.mp4" },
      { ...clip("s-bdd"), title: "BDD Testing, Explained", side: "BDD Testing", link: F + "s-bdd.mp4" },
      { ...clip("s-dedup"), title: "Test Deduplication", side: "Test Deduplication", link: F + "s-dedup.mp4" },
      { ...clip("s-passfail"), title: "Pass, Fail, Unable to Verify", side: "Pass / Fail", link: F + "s-passfail.mp4" },
      { ...clip("s-agent-testing"), title: "Agent Testing Launch, 9:16", side: "Agent Testing", link: F + "s-agent-testing.mp4" },
    ],
  },

  /* ---------- HOME: brand reels ----------
     shape: "wide" (16:9) or "square" (1:1); default is a 9:16 reel.
     more: true = left off the home page (still in the 3D ring on the Work page). */
  brandReels: {
    label: ["06", "Brand campaigns", "Fashion · Beauty · Hospitality"],
    title: ["Brand", "campaigns"],
    sub: "Campaign motion for fashion, beauty, hospitality and jewellery brands. Each one plays muted here; click to watch it with sound.",
    brands: [
      {
        name: "Good Indian", note: "Velocity edits + campaign reels",
        reels: [
          { ...clip("gi-v1"), title: "Race-ready gear", full: F + "gi-v1.mp4" },
          { ...clip("gi-v2"), title: "Active wear", full: F + "gi-v2.mp4" },
          { ...clip("gi-v3"), title: "The hoodie", full: F + "gi-v3.mp4" },
          { ...clip("gi-v4"), title: "Joggers", full: F + "gi-v4.mp4" },
          { ...clip("gi-reel1"), title: "Campaign reel 01", full: F + "gi-reel1.mp4" },
          { ...clip("gi-v5"), title: "Hoodie, cut two", full: F + "gi-v5.mp4", more: true },
          { ...clip("gi-reel2"), title: "Campaign reel 02", full: F + "gi-reel2.mp4", more: true },
          { ...clip("gi-joggers"), title: "Joggers teaser", full: F + "gi-joggers.mp4", more: true },
        ],
      },
      {
        name: "Stickyy", note: "Agency showreel + social",
        reels: [
          { ...clip("st-showreel"), title: "Stickyy showreel", shape: "wide", full: F + "st-showreel.mp4" },
          { ...clip("st-agency"), title: "We are Stickyy", full: F + "st-agency.mp4" },
          { ...clip("st-talking"), title: "Get people talking", full: F + "st-talking.mp4", more: true },
          { ...clip("st-third"), title: "Agency reel 03", full: F + "st-third.mp4", more: true },
        ],
      },
      {
        name: "Sunday Hotels", note: "Launches, events + destinations",
        reels: [
          { ...clip("su-launch"), title: "Hotel launch night", full: F + "su-launch.mp4" },
          { ...clip("su-postevent"), title: "Post-event reel", full: F + "su-postevent.mp4" },
          { ...clip("su-jaipur"), title: "Colors of Jaipur", full: F + "su-jaipur.mp4" },
          { ...clip("su-stay-chd"), title: "Long staycations, Chandigarh", full: F + "su-stay-chd.mp4" },
          { ...clip("su-stay-jaipur"), title: "Long staycations, Jaipur", full: F + "su-stay-jaipur.mp4" },
          { ...clip("su-vadodara"), title: "Vadodara long weekend", full: F + "su-vadodara.mp4", more: true },
          { ...clip("su-techpanda"), title: "Tech Panda x Kenzani", full: F + "su-techpanda.mp4", more: true },
          { ...clip("su-mixology"), title: "Merch station + mixology", full: F + "su-mixology.mp4", more: true },
          { ...clip("su-daakroom"), title: "Daakroom x Sunday", full: F + "su-daakroom.mp4", more: true },
          { ...clip("su-daakroom2"), title: "Daakroom: retro mania", full: F + "su-daakroom2.mp4", more: true },
        ],
      },
      {
        name: "Lotus Professional", note: "Product teasers + posts",
        reels: [
          { ...clip("lo-1"), title: "Product film 01", full: F + "lo-1.mp4" },
          { ...clip("lo-2"), title: "Product film 02", full: F + "lo-2.mp4" },
          { ...clip("lo-teaser2"), title: "Launch teaser", full: F + "lo-teaser2.mp4" },
        ],
      },
      {
        name: "VCJ Bespoke Jewellery", note: "Collection films",
        reels: [
          { ...clip("vcj-gold"), title: "Mohenjodaro Gold Collection", shape: "wide", full: F + "vcj-gold.mp4" },
          { ...clip("vcj-empress"), title: "Exquisite Empress Diamond Collection", shape: "wide", full: F + "vcj-empress.mp4" },
        ],
      },
    ],
  },

  /* ---------- HOME: logo animation wall ---------- */
  logos: {
    label: ["07", "Logo animation", "Idents"],
    title: ["Logo", "animation"],
    sub: "The TestMu AI rebrand teaser and client logo reveals. Click one to play it full size.",
    items: [
      { ...clip("w-rebrand-teaser"), title: "TestMu AI rebrand teaser", note: "13 s", shape: "wide", full: F + "w-rebrand-teaser.mp4" },
      { ...clip("w-rebrand-vertical"), title: "TestMu AI, vertical", note: "9:16", shape: "tall", full: F + "w-rebrand-vertical.mp4" },
      { ...clip("lg-stickyy"), title: "Stickyy", note: "7 s", shape: "wide", full: F + "lg-stickyy.mp4" },
      { ...clip("lg-lotus"), title: "Lotus Professional", note: "8 s", shape: "wide", full: F + "lg-lotus.mp4" },
      { ...clip("lg-wlh"), title: "WLH", note: "7 s", shape: "tall", full: F + "lg-wlh.mp4" },
    ],
  },

  /* ---------- HOME: about ---------- */
  about: {
    label: ["08", "Who am I", "Since 2019"],
    title: ["More about", "Yaseen"],
    reel: { src: F + "about-reel.mp4", poster: A + "about-reel.jpg" },
    photos: [
      { src: "assets/img/me-portrait.jpg", cut: "assets/img/me-portrait-cut.webp", name: "Portrait", color: "#c6ff3a", word: "YASEEN", pos: "50% 30%" },
      { src: "assets/img/me-city.jpg", cut: "assets/img/me-city-cut.webp", name: "Rooftop", color: "#ffb627", word: "MOTION", pos: "50% 30%" },
      { src: "assets/img/me-poster.jpg", cut: "assets/img/me-poster-cut.webp", name: "Studio", color: "#ff4a2e", word: "FRAME", pos: "50% 45%" },
      { src: "assets/img/me-banner.jpg", name: "Desk", color: "#5b7cff", word: "DIRECT", pos: "50% 50%" },
    ],
    heading: ["I manage motion at TestMu AI.", "The films, the team, and the tooling behind both."],
    paragraphs: [
      "Seven years in motion, the last two running it as a function rather than a service. I work mostly in SaaS and tech, products where the thing you're selling is invisible and you have to invent a way to show it. Before TestMu AI (formerly LambdaTest): brand and campaign work for labels like Good Indian and Lotus Professional, and two TV commercials for Wavin.",
      "I also build the tools. After Effects plugins and a production system that lets a small team ship like a bigger one.",
    ],
  },

  /* ---------- HOME: stats ---------- */
  stats: {
    items: [
      { value: 10, suffix: "", label: "Launches in 25 days" },
      { value: 7, suffix: "+", label: "Years in motion" },          // CONFIRM  CV says 7, Framer said 6+
      { value: 28, suffix: "+", label: "Brands" },
      { value: 150, suffix: "+", label: "Presets in my AE plugin" },
    ],
  },

  /* ---------- HOME: experience ---------- */
  experience: {
    label: ["09", "Experience", "2019 – Present"],
    title: "Experience",
    items: [                                                          // CONFIRM  dates follow your CV
      {
        company: "TestMu AI (formerly LambdaTest)",
        role: "Manager of Motion Design",
        years: "2024 - Present",
        text: "Own motion across product launches, SaaS explainers and brand campaigns. Lead the motion team, and build the plugins and tooling the team runs on. Led animation for KaneAI, plus launch films for PrimeRole, HyperExecute x Wells Fargo and three TestMu Conferences.",
      },
      {
        company: "Stickyy",
        role: "Senior Motion Graphics Designer",
        years: "2022 - 2024",
        text: "Campaign motion for Good Indian, Lotus Professional and Sunday Hotels. 60+ reels, ads and posts, built from the ground up for Indian and international campaigns.",
      },
      {
        company: "GRC Communications",
        role: "Motion Graphics Designer + Editor",
        years: "2020 - 2022",
        text: "Edited and delivered commercials for 20+ national and international brands. Directed and produced two television commercials for Wavin.",
      },
      {
        company: "Dey's Photography",
        role: "Senior Video Editor",
        years: "2019 - 2020",
        text: "Managed a 7-person video team for event shoots, client reels and highlight films. 40+ projects delivered.",
      },
    ],
  },

  /* ---------- HOME: toolkit ---------- */
  tools: {
    title: "Toolkit",
    items: [
      { name: "After Effects", role: "Motion & compositing", icon: "ae" },
      { name: "Premiere Pro", role: "Editing", icon: "pr" },
      { name: "Claude Code", role: "AI assist", icon: "claude" },
      { name: "Remotion", role: "Code-driven motion", icon: "remotion" },
      { name: "Figma", role: "Storyboards & UI", icon: "figma" },
      { name: "Blender", role: "3D", icon: "blender" },
      { name: "Higgsfield", role: "AI video", icon: "higgsfield" },
      { name: "Illustrator", role: "Vector assets", icon: "ai" },
      { name: "Rive / Lottie", role: "Interactive motion", icon: "rive" },
      { name: "Midjourney", role: "AI images", icon: "midjourney" },
    ],
  },

  /* ---------- HOME: tools I built ---------- */
  built: {
    title: "Tools I built",
    items: [
      { name: "Vanq Composer", role: "After Effects + Premiere panel", tag: "Plugin", text: "150+ presets, keyframe tools, 30 builders and a sound library in one panel. Used by the motion team every day." },
      { name: "Studio production system", role: "My own tooling", tag: "System", text: "Storyboards, motion, sound and renders in one system I designed, so a round of notes takes minutes instead of days." },
      { name: "Vanq Reveal", role: "After Effects depth tool", tag: "Plugin", text: "Depth-based reveals from a single plate, with a local depth model running on the workstation." },
    ],
  },

  /* ---------- HOME: Slack wall (real messages, quoted as written) ---------- */
  slack: {
    label: ["10", "Kind words", "Slack"],
    title: "Straight from Slack",
    me: "Yaseen Sheikh",
    photos: {
      "Yaseen Sheikh": "assets/slack/U06U6NY4TPC.jpg", "Vedank Singh": "assets/slack/U06SSH189NK.jpg", "Samyak Goyal": "assets/slack/U0572AH5PAB.jpg",
      "Prabhjot Singh": "assets/slack/U08SWPKBCS1.jpg", "Manuj Goel": "assets/slack/U63ERRH2A.jpg", "Hamza": "assets/slack/U080BTQ3UGL.jpg",
      "Harshit Paul": "assets/slack/UBY1ZJEQJ.jpg", "Kavya": "assets/slack/U036M8JCF33.jpg", "Sarthak Rawat": "assets/slack/U0BPZP3328G.jpg",
      "Swapnil Biswas": "assets/slack/U02P1FS7KFZ.jpg", "Rahul Jain": "assets/slack/UBYTS7D36.jpg", "Sai Krishna": "assets/slack/U086WN4F856.jpg",
      "Srinivasan Sekar": "assets/slack/U086A450X28.jpg", "Wendy Zingher": "assets/slack/U06TKP5QFSM.jpg", "Poornima Pandey": "assets/slack/U08JMDSC924.jpg",
      "Kavita Joshi": "assets/slack/U037HUD4JQZ.jpg", "Neha Tewari": "assets/slack/U01B211TK6E.jpg", "Bhawana": "assets/slack/U05G7DBVC2E.jpg",
      "Sparsh Kesari": "assets/slack/U03MHFY73MJ.jpg",
    },
    items: [
      { topic: "TestMu Conf 2026 · Promo film", date: "22 Jun 2026", channel: "general", thread: true, replies: [
        { name: "Vedank Singh", text: "Superbly amazing video! Kudos! {me} 🚀🔥" },
        { name: "Samyak Goyal", text: "next level editing {me} ❤️‍🔥" },
        { name: "Prabhjot Singh", text: "One of the greatest video ❤️🔥 Great job {me}" },
        { name: "Manuj Goel", text: "Excellent Job {me}" },
      ] },
      { topic: "Vanq Composer · AE plugin", date: "22 Sep 2026", text: "Crazyyy 🔥 {me} thank you for the amazing tool. this will speed up our workflow ❤️", name: "Hamza", channel: "designer-enablement" },
      { topic: "Dreamforce 2026 · Booth film", date: "14 Sep 2026", text: "{me} brilliant job, thanks a lot for working on this 🙌", name: "Kavya", channel: "dreamforce-2026" },
      { topic: "Vanq Composer · AE plugin", date: "22 Sep 2026", text: "This is dope {me}!!! 🤩", name: "Harshit Paul", channel: "designer-enablement" },
      { topic: "TestMu Conf 2026 · Promo film", date: "22 Jun 2026", text: "Superb job brother {me}", name: "Poornima Pandey", channel: "general" },
      { topic: "Vanq Composer · AE plugin", date: "22 Sep 2026", channel: "designer-enablement", thread: true, replies: [
        { name: "Sarthak Rawat", text: "This is really impressive! Having all these tools combined into a single panel is going to make the workflow much faster." },
        { name: "Manuj Goel", text: "This is Superb {me}" },
        { name: "Swapnil Biswas", text: "This looks awesome {me}!" },
        { name: "Rahul Jain", text: "Well done .! {me} 🚀" },
      ] },
      { topic: "MCP explainer film", date: "14 Apr 2025", text: "{me} Thanks for pulling this awesome video at the last mile!", name: "Sai Krishna", channel: "mcp" },
      { topic: "MCP explainer film", date: "14 Apr 2025", text: "Excellent stuff as always {me}", name: "Harshit Paul", channel: "mcp" },
      { topic: "Video Agent Testing · Homepage", date: "18 Aug 2026", text: "Looks awesome {me}. Will start implementation post testmuconf.", name: "Swapnil Biswas", channel: "marketing_internal" },
      { topic: "Video Agent Testing · Homepage", date: "18 Aug 2026", text: "Looks great {me} adding voice to it will be amazing", name: "Srinivasan Sekar", channel: "marketing_internal" },
      { topic: "Customer film", date: "4 Sep 2026", text: "Thanks! Fantastic job {me}!", name: "Wendy Zingher", channel: "marketing" },
      { topic: "KaneAI launch film", date: "22 Aug 2024", text: "{me} video is 🔥", name: "Neha Tewari", channel: "general" },
      { topic: "TestMu Conf 2025 · Team film", date: "30 Apr 2025", channel: "testmuconf", thread: true, replies: [
        { name: "Poornima Pandey", text: "Superb {me} ✨" },
        { name: "Neha Tewari", text: "Good one {me} ❤️" },
        { name: "Sparsh Kesari", text: "loved it {me} ❤️" },
      ] },
      { topic: "Launch film", date: "11 Aug 2026", text: "{me} Editing 🔥", name: "Bhawana", channel: "general" },
      { topic: "TestMu Conf 2024", date: "25 Jun 2024", text: "This looks dope!! {me} 🤩", name: "Harshit Paul", channel: "general" },
      { topic: "Brand film", date: "31 Dec 2025", text: "Looks great, {me} - can go on social media too", name: "Kavya", channel: "rebranding" },
      { topic: "YouTube", date: "17 Apr 2026", text: "amazing {me} 🔥", name: "Kavita Joshi", channel: "youtube-work" },
      { topic: "YouTube", date: "3 Jun 2025", text: "{me} great work on the video, looks amazing!", name: "Kavya", channel: "video-tasks" },
      { topic: "TestMu Conf 2026 · Promo film", date: "22 Jun 2026", text: "Great job {me} 🥳", name: "Kavita Joshi", channel: "general" },
    ],
  },

  /* ---------- FOOTER call-to-action ---------- */
  cta: {
    title: ["Let's work", "together"],
    media: { image: "assets/img/me-poster.jpg", alt: "Yaseen Sheikh" },
    line: "Launch films, product films and motion systems for SaaS and tech. Mail me or message on Instagram.",
  },

  /* ---------- CONTACT page ---------- */
  contact: {
    title: "Ring a bell!",
    sub: "Reach out and let's create something amazing together.",
    formTitle: "Fill this form out",
  },

  /* ---------- WORK page filters ---------- */
  types: [
    { key: "launch", label: "Launch month" },
    { key: "film", label: "Launch + brand films" },
    { key: "long", label: "Long-form" },
    { key: "motion", label: "Product animation" },
    { key: "short", label: "Shorts" },
  ],

  /* ---------- PROJECTS ----------
     card = muted hook loop. link = the full video (a file in assets/full plays in the page; a YouTube link opens in a new tab).
     shape: "" (16:9), "tall" (9:16), "sq". */
  projects: [
    /* ===== AI-built launch films, Nov – Dec 2026 ===== */
    {
      slug: "embody-agent-cloud-launch", type: "launch", n: "03",
      title: "Embody Agent Cloud", category: "Launch film", date: "December 2026",
      subtitle: "A founder-priority launch film with the real team on camera",
      year: "2026", client: "TestMu AI", format: "16:9 · 1:42 · 4K",
      link: F + "l-embody.mp4", card: clip("l-embody"),
      sections: [
        { h: "Brief", p: "A top-priority launch film for Embody Agent Cloud, asked for by the founder, with real people from the engineering floor instead of stock or avatars." },
        { h: "Design", p: "A hard-edged system of full-screen claim cards and framed product screens. Pixel-block wipes carry every hand-over between footage and graphics, with no overshoot and no motion blur." },
        { h: "The cut", p: "Two-camera footage cut to the script, then graphics, voice clean-up, music and sound cues, finished as a 4K master." },
      ],
    },
    {
      slug: "venus-launch", type: "launch", n: "04",
      title: "Venus", category: "Launch film", date: "December 2026",
      subtitle: "A voice-model launch where the samples play on screen",
      year: "2026", client: "TestMu AI", format: "16:9 · 2:10 · 4K",
      link: F + "l-venus.mp4", card: clip("l-venus"),
      sections: [
        { h: "Brief", p: "Launch Venus, a voice model, with the team presenting it and real voice samples carrying the proof." },
        { h: "Design", p: "A heat-map halftone look in orange, magenta and blue. Karaoke lines sit over the room, and a voice orb plays the actual samples with light subtitles." },
        { h: "The family", p: "Built on the Embody system so the two launches read as one family. I tried the brand yellow first and threw it out for the heat-map look." },
      ],
    },
    {
      slug: "venus-eval-launch", type: "launch", n: "05",
      title: "Venus Eval", category: "Launch film", date: "December 2026",
      subtitle: "Built, revised and delivered on launch day",
      year: "2026", client: "TestMu AI", format: "16:9 · 1:35 · 4K",
      link: F + "l-venus-eval.mp4", card: clip("l-venus-eval"),
      sections: [
        { h: "Brief", p: "A launch film for Venus Eval, needed for a 6 pm launch the same day." },
        { h: "Design", p: "Illustrated mountain and canyon grounds instead of flat colour, each one slowly moving, with corner marks and guide lines that travel into place around the type." },
        { h: "The day", p: "Briefed in the morning, five rounds of notes in one afternoon, delivered for the 6 pm launch." },
      ],
    },
    {
      slug: "kane-exploration-launch", type: "launch", n: "02",
      title: "Kane Exploration", category: "Launch film", date: "December 2026",
      subtitle: "A 2:34 launch film with the product team on camera",
      year: "2026", client: "TestMu AI", format: "16:9 · 2:34 · 4K",
      link: F + "l-kane-exploration.mp4", card: clip("l-kane-exploration"),
      sections: [
        { h: "Brief", p: "Introduce Kane Exploration through the people who built it, and show what hours of manual clicking turn into." },
        { h: "Design", p: "A warm beige palette on photographic plates. Product screens are rebuilt in code at their real layout so they stay sharp at 4K instead of being upscaled screenshots." },
        { h: "The finish", p: "One global colour grade on the footage, music cut on the bar so its ending lands on the end card, and a 4K master." },
      ],
    },
    {
      slug: "agent-security-launch", type: "launch", n: "10",
      title: "Agent Security", category: "Launch film", date: "December 2026",
      subtitle: "One unsafe file, explained in a minute",
      year: "2026", client: "TestMu AI", format: "16:9 · 1:07",
      link: F + "l-agent-security.mp4", card: clip("l-agent-security"),
      sections: [
        { h: "Brief", p: "Launch Agent Security in about a minute: one unsafe file can hijack an AI agent, and this is how you find it before you ship." },
        { h: "Design", p: "Warm orange light around the presenter, with every headline set in the open space above his head so nothing covers his face. The scan, the exact line and the release gate are drawn as clean white cards." },
        { h: "The detail", p: "Each word arrives in the accent colour and settles to ink, timed to the voice, so the eye always knows which word is being said." },
      ],
    },
    {
      slug: "embody-runners-launch", type: "launch", n: "09",
      title: "Embody Runners", category: "Launch film", date: "December 2026",
      subtitle: "A launch film that lets the numbers do the talking",
      year: "2026", client: "TestMu AI", format: "16:9 · 1:18 · 4K",
      link: F + "l-embody-runners.mp4", card: clip("l-embody-runners"),
      sections: [
        { h: "Brief", p: "Launch Embody Runners for GitHub Actions in 78 seconds, with the team on camera and the claims shown as numbers." },
        { h: "Design", p: "A cool blue take on the Embody look. Speed and price are drawn as charts that build with the voice, and the fix, build, test loop sits on one strip so the waiting is visible at a glance." },
        { h: "The finish", p: "Clean type and soft light only behind the presenter, one camera language from the first frame to the end card, and a 4K master." },
      ],
    },
    {
      slug: "revocation-testing-launch", type: "launch", n: "08",
      title: "Revocation Testing", category: "Launch film", date: "December 2026",
      subtitle: "A talking-head launch with the diagram drawn on the frame",
      year: "2026", client: "TestMu AI", format: "16:9 · 1:22",
      link: F + "l-revocation.mp4", card: clip("l-revocation"),
      sections: [
        { h: "Brief", p: "An engineer explains Revocation Testing to camera in about 80 seconds, with burned captions." },
        { h: "Design", p: "The footage dissolves into a clean canvas for the hand-off diagram, with fewer labels per frame so busy screens never feel messy." },
        { h: "The detail", p: "The last line was garbled in the edit, so it was restored from the raw voice recording and matched by loudness." },
      ],
    },
    {
      slug: "agent-testing-launch", type: "launch", n: "01",
      title: "Agent Testing", category: "Launch film", date: "November 2026",
      subtitle: "Thirty seconds, no voice-over, one 3D world",
      year: "2026", client: "TestMu AI", format: "16:9, 9:16 + 1:1 · 0:30",
      link: F + "l-agent-testing.mp4", card: clip("l-agent-testing"),
      sections: [
        { h: "Brief", p: "A 30-second launch film for Agent Testing with no voice-over, in three aspect ratios." },
        { h: "Design", p: "Graphite on black with a single lime accent. Every scene lives in one 3D world and a camera flies through it." },
        { h: "Three formats", p: "The 9:16 and 1:1 versions are re-framed from the scene itself instead of cropped from the wide one, so nothing important is cut off." },
      ],
    },
    {
      slug: "kane-cli-test-inbox", type: "launch", n: "06",
      title: "Kane CLI: Test Inbox", category: "Launch film", date: "December 2026",
      subtitle: "A feature launch told inside the terminal",
      year: "2026", client: "TestMu AI", format: "16:9 · 0:36 · 4K",
      link: F + "l-kane-inbox.mp4", card: clip("l-kane-inbox"),
      sections: [
        { h: "Brief", p: "Show Kane CLI's Test Inbox on launch day: a sign-up flow that waits for the verification email and finishes the test." },
        { h: "Design", p: "A black terminal window on green satin. One caption per step in the left column, a blue box locked to the running step and a green flash on every pass." },
        { h: "The camera", p: "A follow-zoom camera moves the whole window with the demo, on the real 4K product recording. Delivered the same evening." },
      ],
    },
    {
      slug: "kane-cli-script-sql-executor", type: "launch", n: "07",
      title: "Kane CLI: Script + SQL Executor", category: "Launch film", date: "December 2026",
      subtitle: "The sister film, shipped the same day",
      year: "2026", client: "TestMu AI", format: "16:9 · 0:37 · 4K",
      link: F + "l-kane-executor.mp4", card: clip("l-kane-executor"),
      sections: [
        { h: "Brief", p: "The second half of the same launch: scripts and SQL running inside a Kane CLI test." },
        { h: "Design", p: "The same terminal system as Test Inbox, so the two films read as a pair." },
        { h: "A pair", p: "Both films share one design so they read as a set. Only the demo, the captions and the cues change." },
      ],
    },

    /* ===== launch + brand films ===== */
    {
      slug: "testmu-conference-2026", type: "film",
      title: "TestMu Conference 2026", category: "Launch film | Conference", date: "June 2026",
      subtitle: "The hero anthem for the world's largest virtual agentic engineering and quality conference",
      year: "2026", client: "TestMu AI", format: "16:9 · Launch film",
      link: "https://www.testmuai.com/testmuconf-2026/", card: clip("w-testmu-2026"),
      sections: [
        { h: "The three-second hook", p: "Opens in near-darkness. This is the beat that stops the scroll and earns the next 90 seconds: pacing and attention design, not surface polish." },
        { h: "Cinematic storytelling", p: "A moody, filmic sequence of a lone engineer lit by a green CRT, with kinetic type layered over it and real roles surfacing: QA Lead, Engineering Manager. Live-action editing, grade and typography in one beat." },
        { h: "Carousel gallery", p: "Dozens of speaker headshots orchestrated into a sweeping 3D arc that moves on the beat and morphs into \"4 Years\" and \"AI Agents\"." },
        { h: "Data people actually watch", p: "3 days, 80+ sessions, 75,000+ attendees and 5,000+ registrations, set as billboards inside painterly landscapes. A stat dump turned into a world you travel through." },
      ],
    },
    {
      slug: "connect-machine", type: "film",
      title: "Connect Machine", category: "Launch film | AI", date: "December 2025",
      subtitle: "A 1:26 launch film for a private AI concierge for your network. No feed, no noise.",
      year: "2025", client: "ConnectMachine", format: "16:9 + 9:16 · 1:26",
      link: F + "w-connect-machine.mp4", card: clip("w-connect-machine"),
      sections: [
        { h: "The positioning", p: "The film opens by saying what ConnectMachine isn't: no usernames, no noise, no feed. It lands on what it is: just you, and curated connection." },
        { h: "The card", p: "The digital card and wallet pass carry the product on screen, so the idea of a private network is shown rather than explained." },
        { h: "The agent", p: "A private concierge that answers in natural language. The chat sequence shows it checking availability and noting preferences." },
        { h: "The handoff", p: "From conversation to calendar: the agent requests the meeting and confirms it, closing the loop in a single beat." },
      ],
    },
    {
      slug: "kane-ai", type: "film",
      title: "KaneAI", category: "Product animation | SaaS | AI", date: "September 2024",
      subtitle: "The launch film for the world's first AI testing agent",
      year: "2024", client: "LambdaTest", format: "16:9 · Launch film",
      link: YT("jYcGcl_MGiw"), card: clip("w-kaneai"),
      sections: [
        { h: "Research", p: "I started from the founding team's product vision and the user pain points behind it: AI testing workflows, go-to-market, and how competitors told the story. The tone that came out: less jargon, more clarity." },
        { h: "Design", p: "Bold and futuristic, with vibrant gradients, clean UI mimics and modular motion sequences. The storyboard was built in modules so it could scale across product tours, social reels, landing pages and demo decks." },
        { h: "Result", p: "A flagship asset used across investor decks, outbound campaigns and events. According to the sales team, this video alone covered 60% of their explanation effort in calls." },
      ],
    },
    {
      slug: "primerole", type: "film",
      title: "PrimeRole", category: "Launch film | Business", date: "2024",
      subtitle: "A launch video that helped enterprise leads understand a sales-intelligence product",
      year: "2024", client: "PrimeRole", format: "16:9 · 1:32 · 4K",
      link: F + "w-primerole.mp4", card: clip("w-primerole"),
      sections: [
        { h: "Brief", p: "End-to-end creative direction for the launch video of PrimeRole, a sales-intelligence tool by LambdaTest." },
        { h: "Design", p: "Complex sales workflows translated into a sleek, digestible narrative that shortened demo time and gave sales teams a visual tool to open deals faster." },
        { h: "Result", p: "Repurposed across product onboarding, email campaigns and enterprise decks." },
      ],
    },
    {
      slug: "cham-beauty", type: "film",
      title: "Cham Beauty", category: "Beauty | Lifestyle", date: "2024",
      subtitle: "A luxury skincare campaign film",
      year: "2024", client: "Cham Beauty", format: "16:9 · 1:17 · 4K",
      link: F + "w-cham.mp4", card: clip("w-cham"),
      sections: [
        { h: "A luxury first impression", p: "The opening establishes Cham Beauty as a premium skincare brand in the first few seconds, with cinematic portraiture and elegant transitions." },
        { h: "Product worlds", p: "Each formulation sits in its own bespoke environment, with photoreal product renders made using generative tools in place of a conventional 3D workflow." },
        { h: "Ingredients through motion", p: "Key ingredients and skincare benefits are translated into macro visuals and fluid motion graphics, so the formulations feel tangible." },
      ],
    },
    {
      slug: "agent-assurance-film", type: "film",
      title: "Agent Assurance", category: "Product film | AI", date: "October 2026",
      subtitle: "A three-minute product film that explains a new category from zero",
      year: "2026", client: "TestMu AI", format: "16:9 · 3:17",
      link: F + "l-aa-film.mp4", card: clip("l-aa-film"),
      sections: [
        { h: "Brief", p: "Explain Agent Assurance to people who have never heard of the category: a product that checks whether an AI agent really did what it says it did." },                    // CONFIRM
        { h: "Story", p: "It opens on an agent that reports \"Complete\" while nothing actually changed, then follows the product as it reads the code, writes the scenarios, runs them and shows what it could not prove." },
        { h: "Design", p: "Plain dark product windows on quiet grounds, so the proof on screen is the loudest thing in the frame. One orange rook is the only recurring character." },
      ],
    },
    {
      slug: "embody-motion-film", type: "film",
      title: "Embody Agent Cloud, in motion", category: "Launch film | Motion graphics", date: "December 2026",
      subtitle: "The same launch, told in fifty seconds with no presenter",
      year: "2026", client: "TestMu AI", format: "16:9 · 0:50",
      link: F + "l-embody-mg.mp4", card: clip("l-embody-mg"),
      sections: [
        { h: "Brief", p: "A motion graphics cut of the Embody Agent Cloud launch, for the places where a presenter film does not fit." },                    // CONFIRM
        { h: "Design", p: "Warm coral gradients against white, one line of type at a time, and small corner markers that frame whatever matters in the shot." },
        { h: "The line", p: "\"Your agent...\" stays on screen while the ending keeps changing: starts with a single call, uses it like a person, pays by the minute." },
      ],
    },
    {
      slug: "hyperexecute-wells-fargo", type: "film",
      title: "HyperExecute × Wells Fargo", category: "Product film | Enterprise", date: "2025",
      subtitle: "A 90-second product film built around an enterprise customer",
      year: "2025", client: "LambdaTest", format: "16:9 · 1:30 · 4K",
      link: F + "w-hyper-wells.mp4", card: clip("w-hyper-wells"),
      sections: [{ h: "About", p: "A launch film for HyperExecute told through Wells Fargo's testing scale, with product UI rebuilt as clean motion sequences." }],
    },
    {
      slug: "wells-fargo-customer-film", type: "film",
      title: "Wells Fargo × LambdaTest", category: "Customer film", date: "2025",
      subtitle: "A customer story cut for enterprise marketing",
      year: "2025", client: "LambdaTest", format: "16:9 · 1:13 · 4K",
      link: F + "w-wells-customer.mp4", card: clip("w-wells-customer"),
      sections: [{ h: "About", p: "A customer film for the enterprise team: interview, product moments and branded motion in one piece." }],
    },
    {
      slug: "testmu-conference-2025", type: "film",
      title: "TestMu Conference 2025", category: "Launch film | Conference", date: "2025",
      subtitle: "The promo film for the 2025 edition",
      year: "2025", client: "LambdaTest", format: "16:9 · 1:16 · 4K",
      link: F + "w-testmu-2025.mp4", card: clip("w-testmu-2025"),
      sections: [{ h: "About", p: "The main promo for TestMu Conference 2025, built to drive registrations." }],
    },
    {
      slug: "testmu-conference-2024", type: "film",
      title: "TestMu Conference 2024", category: "Launch film | Conference", date: "June 2024",
      subtitle: "The first TestMu film I made at LambdaTest",
      year: "2024", client: "LambdaTest", format: "16:9 · 1:09",
      link: F + "w-testmu-2024.mp4", card: clip("w-testmu-2024"),
      sections: [{ h: "About", p: "The promo film for TestMu Conference 2024." }],
    },
    {
      slug: "github-copilot", type: "film",
      title: "GitHub Copilot", category: "Explainer | Tech", date: "2024",
      subtitle: "A two-minute explainer in clean product motion",
      year: "2024", client: "Independent", format: "16:9 · 2:05",
      link: F + "w-copilot.mp4", card: clip("w-copilot"),
      sections: [{ h: "About", p: "A two-minute explainer on GitHub Copilot, with the product shown through UI motion." }],
    },
    {
      slug: "testmu-ai-rebrand-teaser", type: "film",
      title: "TestMu AI Rebrand Teaser", category: "Brand film | Rebrand", date: "January 2026",
      subtitle: "Thirteen seconds to announce a new name",
      year: "2026", client: "TestMu AI", format: "16:9 + 9:16 · 0:13",
      link: F + "w-rebrand-teaser.mp4", card: clip("w-rebrand-teaser"),
      sections: [{ h: "About", p: "The teaser for the move from LambdaTest to TestMu AI." }],
    },
    {
      slug: "showreel-2025", type: "film",
      title: "Showreel 2025", category: "Showreel", date: "2025",
      subtitle: "Fifty-two seconds of the last few years",
      year: "2025", client: "Yaseen Sheikh", format: "16:9 · 0:52",
      link: F + "w-showreel.mp4", card: clip("w-showreel"),
      sections: [{ h: "About", p: "A cut of product films, brand campaigns and logo work." }],
    },

    /* ===== long-form ===== */
    {
      slug: "agentforce-salesforce-testing", type: "long",
      title: "Agentforce Salesforce Testing", category: "Long-form | Product demo", date: "October 2026",
      subtitle: "A product demo re-voiced and re-synced phrase by phrase",
      year: "2026", client: "TestMu AI", format: "16:9 · Demo",
      link: F + "g-agentforce.mp4", linkLabel: "Play the first minute", card: clip("g-agentforce"),
      sections: [{ h: "Build", p: "A new voice-over laid onto an existing demo with a phrase-locked sync script, so every click still lands on the word that describes it." }],
    },
    {
      slug: "claude-opus-explained", type: "long",
      title: "Claude Opus 5.5, Explained", category: "Long-form | Explainer", date: "September 2026",
      subtitle: "A talking-head explainer cut like a launch film",
      year: "2026", client: "TestMu AI", format: "16:9 · Explainer",
      link: F + "g-opus.mp4", linkLabel: "Play the first minute", card: clip("g-opus"),
      sections: [{ h: "Design", p: "A cream and orange design language over the presenter's footage, with a synthesised sound cue on every graphic." }],
    },
    {
      slug: "gartner-mq-leader", type: "long",
      title: "TestMu AI Named a Gartner MQ Leader", category: "Announcement | Motion pass", date: "November 2026",
      subtitle: "An animation pass on a leadership announcement",
      year: "2026", client: "TestMu AI", format: "16:9 · Announcement",
      link: F + "g-gartner.mp4", card: clip("g-gartner"),
      sections: [{ h: "Design", p: "A black and lime Leader card, a lower third, callouts and an outro where the frame shrinks into the Leaders quadrant." }],
    },

    /* ===== product animation for the website ===== */
    {
      slug: "multi-agent-platform", type: "motion", shape: "43",
      title: "Multi-Agent Platform", category: "Product animation | Website", date: "October 2026",
      subtitle: "A 60-second looping product animation for the TestMu AI homepage",
      year: "2026", client: "TestMu AI", format: "4:3 · 60 s · 60 fps",
      link: F + "m-multiagent.mp4", card: clip("m-multiagent"),
      sections: [
        { h: "Brief", p: "Show the four stages of the platform (planning, authoring, executing, analysing) as one looping animation for the TestMu AI website." },
        { h: "The look", p: "Every product screen is rebuilt and animated step by step, with a human, arced cursor leading the eye." },
      ],
    },
    {
      slug: "app-automation-hero", type: "motion",
      title: "App Automation Hero", category: "Product animation | Website", date: "November 2026",
      subtitle: "A nine-second hero loop for the App Automation page",
      year: "2026", client: "TestMu AI", format: "2:1 · 9 s",
      link: F + "m-appauto.mp4", card: clip("m-appauto"),
      sections: [{ h: "About", p: "A hero loop with real clicks and an eased camera, on a designed background." }],
    },
    {
      slug: "agent-to-agent-testing", type: "motion",
      title: "Agent to Agent Testing", category: "Product animation | Website", date: "October 2026",
      subtitle: "A product loop for the Agent Testing page",
      year: "2026", client: "TestMu AI", format: "Website loop",
      link: F + "m-a2a.mp4", card: clip("m-a2a"),
      sections: [{ h: "About", p: "A product animation for the Agent Testing page of the TestMu AI website." }],
    },
    {
      slug: "smartui-visual-testing", type: "motion",
      title: "SmartUI Visual Testing", category: "Product animation | Website", date: "October 2026",
      subtitle: "A product loop for the SmartUI page",
      year: "2026", client: "TestMu AI", format: "Website loop",
      link: F + "m-smartui.mp4", card: clip("m-smartui"),
      sections: [{ h: "About", p: "A product animation for the SmartUI page of the TestMu AI website." }],
    },

    /* ===== Shorts ===== */
    ...[
      ["appium-vs-espresso-short", "Appium vs Espresso", "s-appium", "November 2026", "Two Android testing tools, compared in under 90 seconds", "A neon studio look with two-tier captions and keywords set behind the presenter's head. No card repeats twice."],
      ["claude-code-kane-cli-short", "Claude Code × Kane CLI", "s-kanecli", "November 2026", "How a coding agent checks its own work", "A connector-rail layout that links each step to the next."],
      ["test-strategy-short", "Test Strategy in 60 Seconds", "s-strategy", "November 2026", "A listicle Short designed on top of graded footage", "The presenter's graded frame is never blurred, dimmed or cropped. Every graphic is designed on top of the full frame."],
      ["bdd-testing-short", "BDD Testing, Explained", "s-bdd", "November 2026", "Behaviour-driven development in one minute", "A lilac lobby look, with captions kept clear of the presenter's face."],
      ["test-deduplication-short", "Test Deduplication", "s-dedup", "November 2026", "Why duplicate tests cost more than they look", "The same lilac system as the BDD Short, so the two read as a series."],
      ["pass-fail-unable-to-verify-short", "Pass, Fail, Unable to Verify", "s-passfail", "September 2026", "Three test verdicts, one Short", "Type sits behind the presenter, so she stays the subject of every frame."],
    ].map(([slug, title, id, date, subtitle, design]) => ({
      slug, type: "short", shape: "tall", title, category: "Short | 9:16", date, subtitle,
      year: "2026", client: "TestMu AI", format: "9:16 · Short",
      link: F + id + ".mp4", card: clip(id),
      sections: [{ h: "Design", p: design }],
    })),
  ],
};
