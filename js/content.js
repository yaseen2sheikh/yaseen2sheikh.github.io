/* ------------------------------------------------------------------
   ALL YOUR DETAILS LIVE IN THIS ONE FILE (v2, rebuilt after the recruiter audit).
   Change the text here and every page updates.
   Lines marked  // CONFIRM  are my best reading of your CV / Framer site.
------------------------------------------------------------------- */
const YT = (id) => "https://www.youtube.com/watch?v=" + id;
const A = "assets/media/";
/* full videos: local folder on this PC, the media repository once published */
const F = typeof location !== "undefined" && /github\.io$/.test(location.hostname) ? "https://yaseen2sheikh.github.io/portfolio-media/full/" : "assets/full/";
const clip = (name) => ({ video: A + name + ".mp4", poster: A + name + ".jpg" });

window.SITE = {
  name: { full: "Yaseen Sheikh", big: "YASEEN" },
  handle: "YASEEN2SHEIKH",
  title: "Yaseen Sheikh — Motion design director for SaaS",
  role: "Manager of Motion Design, TestMu AI",                         // CONFIRM title

  location: { city: "Delhi", country: "India", tz: "Asia/Kolkata" },
  footerRoles: ["Manager of Motion Design", "TestMu AI"],

  links: {
    email: "yaseen2sheikh@gmail.com",
    instagram: "https://www.instagram.com/yaseen2sheikh",
    linkedin: "",                    // CONFIRM  paste your LinkedIn URL: recruiters look for it first
    whatsapp: "",                    // optional, e.g. "https://wa.me/91XXXXXXXXXX"
    phone: "", tel: "",
    resume: "https://drive.google.com/file/d/1xG09fqzWqD5krruvRDVqDOSknRAlr8In/view?usp=sharing",
  },

  menu: [
    { label: "Home", href: "index.html" },
    { label: "Work", href: "work.html" },
    { label: "Launches", href: "index.html#launch" },
    { label: "About", href: "index.html#about" },
    { label: "Contact", href: "contact.html" },
  ],

  /* ---------- HOME: hero (your best work plays behind this, muted) ---------- */
  hero: {
    video: A + "hero.mp4", poster: A + "hero.jpg",
    kicker: "Yaseen Sheikh · Manager of Motion Design, TestMu AI",
    lines: ["I make invisible", "products visible."],
    sub: "Launch films and product films for SaaS. Seven years of turning software you can't see into films people watch.",
  },

  /* ---------- HOME: proof line under the hero ---------- */
  proof: [
    { value: "7+", label: "Years in motion, the last two leading it at TestMu AI" },      // CONFIRM  CV says 7
    { value: "8", label: "Launch films directed and shipped in one month" },
    { value: "60%", label: "Of the sales team's explaining covered by the KaneAI film, by their own count" },
    { value: "3", label: "TestMu Conference films, three years running" },
  ],

  /* ---------- HOME: who the films were for (grouped honestly) ---------- */
  clients: {
    groups: [
      { name: "In-house at TestMu AI", items: [
        { name: "TestMu AI", logo: "assets/logos/testmu.png" },
        { name: "KaneAI", logo: "assets/logos/kaneai.png" },
        { name: "HyperExecute", logo: "assets/logos/hyperexecute.png" },
        { name: "PrimeRole" },
        { name: "Wells Fargo", logo: "assets/logos/wellsfargo.png", note: "customer film" },
      ] },
      { name: "Brand clients", items: [
        { name: "ConnectMachine", logo: "assets/logos/connectmachine.png" },
        { name: "Cham Beauty", logo: "assets/logos/cham.png" },
        { name: "Good Indian", logo: "assets/logos/goodindian.png" },
        { name: "Lotus Professional", logo: "assets/logos/lotus.png" },
        { name: "Stickyy", logo: "assets/logos/stickyy.png" },
        { name: "Sunday Hotels", logo: "assets/logos/sunday.png" },
        { name: "Wavin", note: "2 TV commercials" },
      ] },
    ],
  },

  /* ---------- HOME: selected work ---------- */
  portfolio: {
    label: ["01", "Selected work", "2024 – 2026"],
    title: ["Selected", "films"],
    sub: "Launch films and product films. The products are software, so the idea has to do the showing.",
    home: ["testmu-conference-2026", "connect-machine", "kane-ai", "primerole", "hyperexecute-wells-fargo"],
  },

  /* ---------- HOME: the launch month ---------- */
  launch: {
    label: ["02", "Launch month", "Nov – Dec 2026"],
    title: ["Eight launches,", "one month"],
    sub: "Eight product launch films in thirty days, on top of the regular Shorts and long-form queue. I set the idea and the look for each one, directed the edit and signed off every frame.",
    films: ["agent-testing-launch", "kane-exploration-launch", "embody-agent-cloud-launch", "venus-launch", "venus-eval-launch", "kane-cli-launch", "revocation-testing-launch"],
    note: "To keep that pace I built my own production system, with AI assisting on the repeat work, so the hours go into ideas and decisions. The people and the product on screen are real.",
  },

  /* ---------- HOME: Shorts (one row) ---------- */
  shorts: {
    label: ["03", "Shorts", "9:16"],
    title: ["Shorts"],
    sub: "One idea, one look, under ninety seconds. A new design for every presenter.",
    home: ["appium-vs-espresso-short", "claude-code-kane-cli-short", "test-strategy-short", "bdd-testing-short", "test-deduplication-short"],
    items: [],
  },

  /* ---------- HOME: brand work (one strip; the rest is on the Work page) ---------- */
  brandReels: {
    label: ["04", "Brand work", "Fashion, beauty, hospitality"],
    title: ["Brand", "campaigns"],
    sub: "Before SaaS: campaign motion for fashion, beauty and hospitality brands.",
    home: ["gi-v1", "gi-reel1", "su-launch", "su-jaipur", "lo-1", "st-agency"],
    brands: [
      {
        name: "Good Indian", note: "Campaign reels",
        reels: [
          { ...clip("gi-v1"), title: "Race-ready gear", full: F + "gi-v1.mp4" },
          { ...clip("gi-reel1"), title: "Campaign reel 01", full: F + "gi-reel1.mp4" },
          { ...clip("gi-v2"), title: "Active wear", full: F + "gi-v2.mp4" },
          { ...clip("gi-v3"), title: "The hoodie", full: F + "gi-v3.mp4" },
          { ...clip("gi-v4"), title: "Joggers", full: F + "gi-v4.mp4" },
          { ...clip("gi-reel2"), title: "Campaign reel 02", full: F + "gi-reel2.mp4" },
        ],
      },
      {
        name: "Sunday Hotels", note: "Launches, events + destinations",
        reels: [
          { ...clip("su-launch"), title: "Hotel launch night", full: F + "su-launch.mp4" },
          { ...clip("su-jaipur"), title: "Colors of Jaipur", full: F + "su-jaipur.mp4" },
          { ...clip("su-postevent"), title: "Post-event reel", full: F + "su-postevent.mp4" },
          { ...clip("su-stay-chd"), title: "Long staycations, Chandigarh", full: F + "su-stay-chd.mp4" },
          { ...clip("su-stay-jaipur"), title: "Long staycations, Jaipur", full: F + "su-stay-jaipur.mp4" },
          { ...clip("su-vadodara"), title: "Vadodara long weekend", full: F + "su-vadodara.mp4" },
        ],
      },
      {
        name: "Lotus Professional + Stickyy", note: "Product films + agency reel",
        reels: [
          { ...clip("lo-1"), title: "Lotus: product film 01", full: F + "lo-1.mp4" },
          { ...clip("lo-2"), title: "Lotus: product film 02", full: F + "lo-2.mp4" },
          { ...clip("lo-teaser2"), title: "Lotus: launch teaser", full: F + "lo-teaser2.mp4" },
          { ...clip("st-agency"), title: "We are Stickyy", full: F + "st-agency.mp4" },
          { ...clip("st-talking"), title: "Stickyy: get people talking", full: F + "st-talking.mp4" },
        ],
      },
    ],
  },

  /* ---------- HOME: about ---------- */
  about: {
    label: ["05", "About", "Since 2019"],
    photo: { src: "assets/img/me-portrait.jpg", alt: "Yaseen Sheikh" },
    heading: "I manage motion at TestMu AI: the films, the team, and the tooling behind both.",
    paragraphs: [
      "Seven years in motion, the last two running it as a function rather than a service. I work mostly in SaaS and tech, products where the thing you're selling is invisible and you have to invent a way to show it.",
      "Before TestMu AI (formerly LambdaTest): brand and campaign work for labels like Good Indian and Lotus Professional, and two TV commercials for Wavin.",
      "I believe motion should feel intentional, not decorative. One idea per film, and every move has a reason.",
    ],
  },

  /* ---------- HOME: experience (compact) ---------- */
  experience: {
    title: "Experience",
    items: [                                                          // CONFIRM  dates follow your CV
      { company: "TestMu AI (formerly LambdaTest)", role: "Manager of Motion Design", years: "2024 – Now", text: "Own motion across product launches, explainers and brand campaigns, and lead the motion team. KaneAI, PrimeRole, HyperExecute x Wells Fargo and three TestMu Conferences." },
      { company: "Stickyy", role: "Senior Motion Graphics Designer", years: "2022 – 2024", text: "Campaign motion for Good Indian, Lotus Professional and Sunday Hotels. 60+ reels, ads and posts." },
      { company: "GRC Communications", role: "Motion Graphics Designer + Editor", years: "2020 – 2022", text: "Commercials for 20+ national and international brands. Directed two TV commercials for Wavin." },
      { company: "Dey's Photography", role: "Senior Video Editor", years: "2019 – 2020", text: "Led a 7-person video team on event films and client reels." },
    ],
  },

  /* ---------- HOME: tools I built ---------- */
  built: {
    title: "Tools I built",
    items: [
      { name: "Vanq Composer", role: "After Effects + Premiere panel", text: "150+ presets, keyframe tools, 30 builders and a sound library in one panel. The motion team uses it every day." },
      { name: "Studio production system", role: "My own tooling", text: "Storyboards, motion, sound and renders in one system I designed, so a round of notes takes minutes instead of days." },
      { name: "Vanq Reveal", role: "After Effects depth tool", text: "Depth-based reveals from a single shot." },
    ],
  },

  /* ---------- HOME: a few words from the team (real Slack messages, quoted as written) ---------- */
  slack: {
    label: ["06", "From the team", "Slack"],
    title: "What the team said",
    me: "Yaseen Sheikh",
    photos: {
      "Prabhjot Singh": "assets/slack/U08SWPKBCS1.jpg", "Hamza": "assets/slack/U080BTQ3UGL.jpg",
      "Swapnil Biswas": "assets/slack/U02P1FS7KFZ.jpg", "Sai Krishna": "assets/slack/U086WN4F856.jpg",
      "Wendy Zingher": "assets/slack/U06TKP5QFSM.jpg",
    },
    items: [
      { topic: "TestMu Conf 2026 · Promo film", date: "22 Jun 2026", text: "One of the greatest video ❤️🔥 Great job {me}", name: "Prabhjot Singh", channel: "general" },
      { topic: "MCP explainer film", date: "14 Apr 2025", text: "{me} Thanks for pulling this awesome video at the last mile!", name: "Sai Krishna", channel: "mcp" },
      { topic: "Homepage film", date: "18 Aug 2026", text: "Looks awesome {me}. Will start implementation post testmuconf.", name: "Swapnil Biswas", channel: "marketing_internal" },
      { topic: "Vanq Composer · AE plugin", date: "22 Sep 2026", text: "{me} thank you for the amazing tool. this will speed up our workflow ❤️", name: "Hamza", channel: "designer-enablement" },
    ],
  },

  /* ---------- contact wording ---------- */
  band: { line: "Have a launch coming up?", sub: "Tell me what it is and when it ships." },
  cta: {
    title: ["Let's make", "your launch"],
    media: { image: "assets/img/me-poster.jpg", alt: "Yaseen Sheikh" },
    line: "Launch films, product films and motion systems for SaaS and tech.",
  },
  contact: {
    title: "Get in touch",
    sub: "Email is fastest. I usually reply within a day.",
    formTitle: "Or write it here",
  },

  /* ---------- WORK page filters ---------- */
  types: [
    { key: "film", label: "Launch + brand films" },
    { key: "launch", label: "Launch month" },
    { key: "motion", label: "Product animation" },
    { key: "short", label: "Shorts" },
    { key: "long", label: "Long-form" },
  ],

  /* ---------- PROJECTS ----------
     card = muted hook loop. link = the full film (a file plays in the page; a web link opens in a new tab).
     role = what you did. result = one line of outcome (optional). why = the one decision behind the film. */
  projects: [
    /* ===== selected films ===== */
    {
      slug: "testmu-conference-2026", type: "film",
      title: "TestMu Conference 2026", category: "Launch film | Conference", date: "June 2026",
      subtitle: "The hero film for the world's largest virtual agentic engineering and quality conference",
      year: "2026", client: "TestMu AI", format: "16:9 · Launch film", role: "Motion direction, design, edit",       // CONFIRM role
      proof: "Hero film for the conference",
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
      title: "Connect Machine", category: "Launch film", date: "December 2025",
      subtitle: "A 1:26 launch film for a private AI concierge for your network. No feed, no noise.",
      year: "2025", client: "ConnectMachine", format: "16:9 + 9:16 · 1:26", role: "Direction, design, animation",      // CONFIRM role
      proof: "Launch film in two formats",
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
      title: "KaneAI", category: "Launch film | SaaS", date: "September 2024",
      subtitle: "The launch film for the world's first AI testing agent",
      year: "2024", client: "LambdaTest", format: "16:9 · Launch film", role: "Animation lead, design, edit",
      proof: "Sales: it covers 60% of our explaining",
      result: "According to the sales team, this film alone covered 60% of their explanation effort in calls. It became a flagship asset across investor decks, outbound campaigns and events.",
      link: YT("jYcGcl_MGiw"), card: clip("w-kaneai"),
      sections: [
        { h: "Research", p: "I started from the founding team's product vision and the user pain points behind it: testing workflows, go-to-market, and how competitors told the story. The tone that came out: less jargon, more clarity." },
        { h: "Design", p: "Bold and futuristic, with clean UI mimics and modular motion sequences. The storyboard was built in modules so it could scale across product tours, social reels, landing pages and demo decks." },
      ],
    },
    {
      slug: "primerole", type: "film",
      title: "PrimeRole", category: "Launch film | Business", date: "2024",
      subtitle: "A launch film that helped enterprise leads understand a sales-intelligence product",
      year: "2024", client: "PrimeRole (LambdaTest)", format: "16:9 · 1:32 · 4K", role: "Creative direction, design, animation",
      proof: "Reused in onboarding, email and enterprise decks",
      result: "Repurposed across product onboarding, email campaigns and enterprise decks, and used by sales to open conversations.",
      link: F + "w-primerole.mp4", card: clip("w-primerole"),
      sections: [
        { h: "Brief", p: "End-to-end creative direction for the launch video of PrimeRole, a sales-intelligence tool." },
        { h: "Design", p: "Complex sales workflows translated into a sleek, digestible narrative that shortened demo time." },
      ],
    },
    {
      slug: "hyperexecute-wells-fargo", type: "film",
      title: "HyperExecute × Wells Fargo", category: "Product film | Enterprise", date: "2025",
      subtitle: "A 90-second product film built around an enterprise customer",
      year: "2025", client: "LambdaTest", format: "16:9 · 1:30 · 4K", role: "Direction, design, animation",          // CONFIRM role
      proof: "Enterprise product film",
      link: F + "w-hyper-wells.mp4", card: clip("w-hyper-wells"),
      sections: [{ h: "About", p: "A product film for HyperExecute told through Wells Fargo's testing scale, with product UI rebuilt as clean motion sequences." }],
    },
    {
      slug: "cham-beauty", type: "film",
      title: "Cham Beauty", category: "Beauty | Lifestyle", date: "2024",
      subtitle: "A luxury skincare campaign film",
      year: "2024", client: "Cham Beauty", format: "16:9 · 1:17 · 4K", role: "Direction, design, edit",
      link: F + "w-cham.mp4", card: clip("w-cham"),
      sections: [
        { h: "A luxury first impression", p: "The opening establishes Cham Beauty as a premium skincare brand in the first few seconds, with cinematic portraiture and elegant transitions." },
        { h: "Product worlds", p: "Each formulation sits in its own bespoke environment, with photoreal product renders made using generative tools in place of a conventional 3D pipeline." },
        { h: "Ingredients through motion", p: "Key ingredients and skincare benefits are translated into macro visuals and fluid motion, so the formulations feel tangible." },
      ],
    },
    {
      slug: "wells-fargo-customer-film", type: "film",
      title: "Wells Fargo × LambdaTest", category: "Customer film", date: "2025",
      subtitle: "A customer story cut for enterprise marketing",
      year: "2025", client: "LambdaTest", format: "16:9 · 1:13 · 4K", role: "Edit, motion design",
      link: F + "w-wells-customer.mp4", card: clip("w-wells-customer"),
      sections: [{ h: "About", p: "A customer film for the enterprise team: interview, product moments and branded motion in one piece." }],
    },
    {
      slug: "testmu-conference-2025", type: "film",
      title: "TestMu Conference 2025", category: "Launch film | Conference", date: "2025",
      subtitle: "The promo film for the 2025 edition",
      year: "2025", client: "LambdaTest", format: "16:9 · 1:16 · 4K", role: "Direction, design, edit",
      link: F + "w-testmu-2025.mp4", card: clip("w-testmu-2025"),
      sections: [{ h: "About", p: "The main promo for TestMu Conference 2025, built to drive registrations." }],
    },
    {
      slug: "testmu-ai-rebrand-teaser", type: "film",
      title: "TestMu AI Rebrand Teaser", category: "Brand film | Rebrand", date: "January 2026",
      subtitle: "Thirteen seconds to announce a new name",
      year: "2026", client: "TestMu AI", format: "16:9 + 9:16 · 0:13", role: "Design, animation",
      link: F + "w-rebrand-teaser.mp4", card: clip("w-rebrand-teaser"),
      sections: [{ h: "About", p: "The teaser for the move from LambdaTest to TestMu AI." }],
    },

    /* ===== the launch month, Nov – Dec 2026 ===== */
    {
      slug: "agent-testing-launch", type: "launch",
      title: "Agent Testing", category: "Launch film", date: "November 2026",
      subtitle: "Thirty seconds, no voice-over, one 3D world",
      why: "No voice-over, so the whole film is one camera move through a single 3D world.",
      year: "2026", client: "TestMu AI", format: "16:9, 9:16 + 1:1 · 0:30", role: "Concept, art direction, edit direction",
      link: F + "l-agent-testing.mp4", card: clip("l-agent-testing"),
      sections: [
        { h: "Brief", p: "A 30-second launch film for Agent Testing with no voice-over, in three aspect ratios." },
        { h: "The idea", p: "Without a voice, the camera has to do the explaining. Every scene lives in one 3D world and a single flight connects them, in graphite on black with one lime accent." },
        { h: "Three formats", p: "The 9:16 and 1:1 versions are re-framed from the scene itself rather than cropped from the wide one, so nothing important is ever cut off." },
      ],
    },
    {
      slug: "kane-exploration-launch", type: "launch",
      title: "Kane Exploration", category: "Launch film", date: "December 2026",
      subtitle: "A 2:34 launch film with the product team on camera",
      why: "The people who built it tell the story. The product stays sharp enough to read at 4K.",
      year: "2026", client: "TestMu AI", format: "16:9 · 2:34 · 4K", role: "Direction, colour grade, edit direction",
      link: F + "l-kane-exploration.mp4", card: clip("l-kane-exploration"),
      sections: [
        { h: "Brief", p: "Introduce Kane Exploration through the people who built it, and show what hours of manual clicking turn into." },
        { h: "The look", p: "A warm beige palette on photographic plates, with a single global grade on the footage. No masks, no vignette." },
        { h: "The product", p: "Product screens are rebuilt at their real layout so they stay sharp at 4K instead of being upscaled screenshots. The music is cut on the bar so its ending lands on the end card." },
      ],
    },
    {
      slug: "embody-agent-cloud-launch", type: "launch",
      title: "Embody Agent Cloud", category: "Launch film", date: "December 2026",
      subtitle: "A founder-priority launch film with the real team on camera",
      why: "Real engineers, hard cuts and full-screen claims. No decoration.",
      year: "2026", client: "TestMu AI", format: "16:9 · 1:42 · 4K", role: "Direction, art direction, edit direction",
      link: F + "l-embody.mp4", card: clip("l-embody"),
      sections: [
        { h: "Brief", p: "A top-priority launch film for Embody Agent Cloud, asked for by the founder, with real people from the engineering floor instead of stock or avatars." },
        { h: "The look", p: "A hard-edged system of full-screen claim cards and framed product screens. Pixel-block wipes carry every hand-over between footage and graphics, with no overshoot and no motion blur." },
        { h: "The cut", p: "Two-camera footage cut to the script, then graphics, voice clean-up, music and sound cues, finished as a 4K master." },
      ],
    },
    {
      slug: "venus-launch", type: "launch",
      title: "Venus", category: "Launch film", date: "December 2026",
      subtitle: "A voice-model launch where the samples play on screen",
      why: "You can't see a voice model, so the voice itself becomes the picture.",
      year: "2026", client: "TestMu AI", format: "16:9 · 2:10 · 4K", role: "Direction, art direction, edit",
      link: F + "l-venus.mp4", card: clip("l-venus"),
      sections: [
        { h: "Brief", p: "Launch Venus, a voice model, with the team presenting it and real voice samples carrying the proof." },
        { h: "The look", p: "A heat-map halftone in orange, magenta and blue. I tried the brand yellow first and threw it out. A voice orb plays the actual samples with light subtitles." },
        { h: "The family", p: "Built on the Embody system so the two launches read as one family." },
      ],
    },
    {
      slug: "venus-eval-launch", type: "launch",
      title: "Venus Eval", category: "Launch film", date: "December 2026",
      subtitle: "Briefed, revised and delivered on launch day",
      why: "Illustrated landscapes instead of flat colour. Five rounds of notes, delivered the same day.",
      year: "2026", client: "TestMu AI", format: "16:9 · 1:35 · 4K", role: "Direction, art direction, edit direction",
      result: "Delivered for a 6 pm launch the same day, after five review rounds in one afternoon.",
      link: F + "l-venus-eval.mp4", card: clip("l-venus-eval"),
      sections: [
        { h: "Brief", p: "A launch film for Venus Eval, needed for a 6 pm launch the same day." },
        { h: "The look", p: "Illustrated mountain and canyon grounds instead of flat colour, each one slowly moving, with corner marks and guide lines that travel into place around the type." },
      ],
    },
    {
      slug: "kane-cli-launch", type: "launch",
      title: "Kane CLI: Test Inbox + Script/SQL Executor", short: "Kane CLI", category: "Launch films | Paired release", date: "December 2026",
      subtitle: "Two feature launches, shipped as a pair on the same evening",
      why: "Two features, two films, one paired release, told entirely inside the terminal.",
      year: "2026", client: "TestMu AI", format: "16:9 · 2 films · 0:36 + 0:37 · 4K", role: "Direction, art direction, edit direction",
      link: F + "l-kane-inbox.mp4", card: clip("l-kane-inbox"),
      extra: [{ label: "Play the second film: Script + SQL Executor", link: F + "l-kane-executor.mp4" }],
      sections: [
        { h: "Brief", p: "Two Kane CLI features on launch day: a sign-up flow that waits for the verification email, and scripts and SQL running inside a test." },
        { h: "The look", p: "A black terminal window on green satin. One caption per step in the left column, a blue box locked to the running step and a green flash on every pass." },
        { h: "A pair", p: "Both films share one design so they read as a set. Only the demo, the captions and the cues change." },
      ],
    },
    {
      slug: "revocation-testing-launch", type: "launch",
      title: "Revocation Testing", category: "Launch film", date: "December 2026",
      subtitle: "A talking-head launch with the diagram drawn on the frame",
      why: "One engineer to camera. The diagram draws itself on the frame as she explains it.",
      year: "2026", client: "TestMu AI", format: "16:9 · 1:22", role: "Direction, art direction, edit direction",
      link: F + "l-revocation.mp4", card: clip("l-revocation"),
      sections: [
        { h: "Brief", p: "An engineer explains Revocation Testing to camera in about 80 seconds, with burned captions." },
        { h: "The look", p: "The footage dissolves into a clean canvas for the hand-off diagram, with fewer labels per frame so busy screens never feel messy." },
      ],
    },

    /* ===== product animation for the website ===== */
    {
      slug: "multi-agent-platform", type: "motion", shape: "43",
      title: "Multi-Agent Platform", category: "Product animation | Website", date: "October 2026",
      subtitle: "A 60-second looping product animation for the TestMu AI homepage",
      year: "2026", client: "TestMu AI", format: "4:3 · 60 s · 60 fps", role: "Direction, design",
      link: F + "m-multiagent.mp4", card: clip("m-multiagent"),
      sections: [
        { h: "Brief", p: "Show the four stages of the platform (planning, authoring, executing, analysing) as one looping animation for the website." },
        { h: "The look", p: "Every product screen is rebuilt and animated step by step, with a human, arced cursor leading the eye." },
      ],
    },
    {
      slug: "app-automation-hero", type: "motion",
      title: "App Automation Hero", category: "Product animation | Website", date: "November 2026",
      subtitle: "A nine-second hero loop for the App Automation page",
      year: "2026", client: "TestMu AI", format: "2:1 · 9 s", role: "Direction, design",
      link: F + "m-appauto.mp4", card: clip("m-appauto"),
      sections: [{ h: "About", p: "A hero loop with real clicks and an eased camera, on a designed background." }],
    },
    {
      slug: "agent-to-agent-testing", type: "motion",
      title: "Agent to Agent Testing", category: "Product animation | Website", date: "October 2026",
      subtitle: "A product loop for the Agent Testing page",
      year: "2026", client: "TestMu AI", format: "Website loop", role: "Direction, design",
      link: F + "m-a2a.mp4", card: clip("m-a2a"),
      sections: [{ h: "About", p: "A product animation for the Agent Testing page of the TestMu AI website." }],
    },
    {
      slug: "smartui-visual-testing", type: "motion",
      title: "SmartUI Visual Testing", category: "Product animation | Website", date: "October 2026",
      subtitle: "A product loop for the SmartUI page",
      year: "2026", client: "TestMu AI", format: "Website loop", role: "Direction, design",
      link: F + "m-smartui.mp4", card: clip("m-smartui"),
      sections: [{ h: "About", p: "A product animation for the SmartUI page of the TestMu AI website." }],
    },

    /* ===== Shorts ===== */
    ...[
      ["appium-vs-espresso-short", "Appium vs Espresso", "s-appium", "November 2026", "Two Android testing tools, compared in under 90 seconds", "A neon studio look with two-tier captions and keywords set behind the presenter's head. No card repeats twice."],
      ["claude-code-kane-cli-short", "Claude Code × Kane CLI", "s-kanecli", "November 2026", "How a coding agent checks its own work", "A connector-rail layout that links each step to the next."],
      ["test-strategy-short", "Test Strategy in 60 Seconds", "s-strategy", "November 2026", "A listicle Short designed on top of graded footage", "The presenter's graded frame is never blurred, dimmed or cropped. Every graphic is designed on top of the full frame."],
      ["bdd-testing-short", "BDD Testing, Explained", "s-bdd", "November 2026", "Behaviour-driven development in one minute", "A lilac look, with captions kept clear of the presenter's face."],
      ["test-deduplication-short", "Test Deduplication", "s-dedup", "November 2026", "Why duplicate tests cost more than they look", "The same lilac system as the BDD Short, so the two read as a series."],
      ["pass-fail-unable-to-verify-short", "Pass, Fail, Unable to Verify", "s-passfail", "September 2026", "Three test verdicts, one Short", "Type sits behind the presenter, so she stays the subject of every frame."],
    ].map(([slug, title, id, date, subtitle, design]) => ({
      slug, type: "short", shape: "tall", title, category: "Short | 9:16", date, subtitle,
      year: "2026", client: "TestMu AI", format: "9:16 · Short", role: "Design direction, edit",
      link: F + id + ".mp4", card: clip(id),
      sections: [{ h: "Design", p: design }],
    })),

    /* ===== long-form ===== */
    {
      slug: "claude-opus-explained", type: "long",
      title: "Claude Opus 5.5, Explained", category: "Long-form | Explainer", date: "September 2026",
      subtitle: "A talking-head explainer cut like a launch film",
      year: "2026", client: "TestMu AI", format: "16:9 · Explainer", role: "Design direction, edit",
      link: F + "g-opus.mp4", linkLabel: "Play the first minute", card: clip("g-opus"),
      sections: [{ h: "Design", p: "A cream and orange design language over the presenter's footage, with a sound cue on every graphic." }],
    },
    {
      slug: "gartner-mq-leader", type: "long",
      title: "TestMu AI Named a Gartner MQ Leader", category: "Announcement | Motion pass", date: "November 2026",
      subtitle: "A motion pass on a leadership announcement",
      year: "2026", client: "TestMu AI", format: "16:9 · Announcement", role: "Motion design",
      link: F + "g-gartner.mp4", card: clip("g-gartner"),
      sections: [{ h: "Design", p: "A black and lime Leader card, a lower third, callouts and an outro where the frame shrinks into the Leaders quadrant." }],
    },
  ],
};

/* the footer image trail reads shorts.items */
window.SITE.shorts.items = window.SITE.shorts.home.map((s) => {
  const p = window.SITE.projects.find((x) => x.slug === s);
  return { ...p.card, title: p.title, side: p.title, link: p.link };
});
