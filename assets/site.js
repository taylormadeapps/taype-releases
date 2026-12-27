const PUBLIC_SITE_URL = "https://taype.ruminantaudioworks.com";
const DOCS_BASE_URL = "https://ruminant-audio-works.gitbook.io/taype/";
const DOWNLOAD_URL = "https://github.com/taylormadeapps/taype-releases/releases/download/v1.6.3/Taype-1.6.3.pkg";
const BETA_PROGRAMME_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdcIUQBf7p4VecwyEkBmjmVXXXwR09o0xaJLR3r03aqI7KZVg/viewform";
const PLATFORM_INTEREST_URL = "/other-platforms/";
const RAW_ABOUT_URL = "https://www.ruminantaudioworks.com/";
const AFFILIATE_REF_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;

const localeAliasMap = {
    "ar": "ar",
    "en": "en-gb",
    "en-gb": "en-gb",
    "en-us": "en-gb",
    "ko": "ko-kr",
    "ko-kr": "ko-kr",
    "zh": "zh-cn",
    "zh-cn": "zh-cn",
    "zh-hans": "zh-cn",
    "ja": "ja-jp",
    "ja-jp": "ja-jp",
    "fr": "fr-fr",
    "fr-fr": "fr-fr",
    "de": "de-de",
    "de-de": "de-de",
    "es": "es-es",
    "es-es": "es-es",
    "is": "is-is",
    "is-is": "is-is",
    "nl": "nl-nl",
    "nl-nl": "nl-nl",
    "it": "it-it",
    "it-it": "it-it",
    "pl": "pl-pl",
    "pl-pl": "pl-pl",
    "uk": "uk-ua",
    "uk-ua": "uk-ua",
    "el": "el-gr",
    "el-gr": "el-gr"
};

const docsLocales = new Set([
    "de-de",
    "el-gr",
    "en-gb",
    "es-es",
    "fr-fr",
    "is-is",
    "it-it",
    "ja-jp",
    "nl-nl",
    "pl-pl",
    "uk-ua",
]);

const locales = {
    "en-gb": {
        lang: "en-GB",
        fontMode: "sans",
        quoteOpen: "\u201c",
        quoteClose: "\u201d",
        title: "TayPE – Features, Pricing and Download for Mac",
        metaDescription: "Explore TayPE’s tape-style recording, analogue-inspired mixer and non-linear editing. See pricing, licensing and the macOS download.",
        ogTitle: "TayPE – Features, Pricing and Download",
        ogDescription: "Explore TayPE’s tape-style recording, analogue-inspired mixer and non-linear editing. See pricing, licensing and the macOS download.",
        text: {
            "lang-switch-label": "Language",
            "lang-switch-go": "Go",
            "skip-link": "Skip to content",
            "nav-features": "Features",
            "nav-docs": "Docs",
            "nav-community": "Community",
            "nav-saying": "Testimonials",
            "nav-made-in-taype": "Made in Taype",
            "nav-pricing": "Buy",
            "sale-name": "January sale",
            "sale-saving": "25% off",
            "sale-use": "Use code",
            "sale-buy": "Buy Now",
            "nav-download-link": "Download",
            "nav-account-label": "My account",
            "hero-descriptor": "Multitrack tape DAW for macOS",
            "hero-tagline-text": "Get back to the flow,\nwith a different kind of DAW",
            "hero-manifesto-heading": "Old Skool, New Tricks",
            "hero-manifesto-copy-1": "TayPE is a tape DAW that takes the familiar language of the analogue recording studio and rebuilds it for a digital world. The critical engineering decisions have been made ahead of time, so things sound alive straight out of the box. You can focus on making the record, not spelunking through panels and menus. Use TayPE alongside your existing DAW, or make the whole record here.",
            "hero-manifesto-copy-2": "TayPE takes an audio-first approach to software and hardware instruments, with the MIDI embedded in the audio clip, always close at hand should a quick do-over be required. And it’s designed to connect openly with other intelligent tools, rather than attempting to replace the human element.",
            "hero-cta": "Let's Roll",
            "download-no-card": "No card or email signup required.",
            "email-hero-link": "On your phone? Email yourself the download link.",
            "email-download-summary": "On your phone? Email yourself the download link.",
            "email-hero-privacy": "RAW will not store your email address or add you to a mailing list.",
            "email-download-privacy": "RAW will not store your email address or add you to a mailing list.",
            "hero-platform": "macOS Monterey+ \u00b7 Apple Silicon Native + Intel \u00b7 VST3 host",
            "tone-heading": "Tone Architecture",
            "tone-intro-1": "TayPE isn't a flat digital mixer. Every channel can run through a modelled preamp stage - real hardware character captured by Neural Amp Modeler and applied at the source. On the mix bus, a modelled summing engine adds console-style saturation, cohesion, and drive.",
            "tone-intro-2": "Console emulation runs directly in TayPE’s audio engine at ultra-low latency. Plug-ins are optional, and your favourites are welcome.",
            "safety-heading": "A session you can trust",
            "safety-intro": "Think of a session where you lost track of time. You trusted the room and the gear, and all your attention went into what you were making. Flow comes easier when you feel that safe.",
            // Quotes an error message from older versions of Pro Tools.
            "safety-sandbox-heading": "An unexpected error occurred",
            // “Russian roulette” is an idiom for a dangerous gamble: every load is a risk.
            // “Crashes out” is deliberately colloquial here and means the plug-in crashes.
            // “Spamming you with a zillion shiny features” is deliberately colloquial for piling on features; “zillion” is playful exaggeration for a huge number. “At breakneck speed” means dangerously fast. “Day in, day out” means every day, consistently.
            "safety-sandbox-lead": "The room’s booked. The players are on the clock. Loading the third-party plug-in that worked fine yesterday can feel like playing Russian roulette. Not with TayPE. TayPE runs VST3 plug-ins in a separate sandbox. If one crashes out, your session stays open. Whilst other DAWs focus on spamming you with a zillion shiny features at breakneck speed, we focus on building a tool you can trust day in, day out.",
            "safety-sandbox-testing": "Our release testing draws on a suite of around 6,000 automated tests. We record into reels, save and reopen sessions, and deliberately crash plug-ins to make sure TayPE stays open. When we fix a reported bug, we add a test to keep it dead.",
            "safety-reel-heading": "Give ⌘S a better job",
            "safety-reel-copy": "TayPE autosaves your reel as you work, so you can give the five-minute ⌘S reflex a rest. Hit ⌘S when you’ve got a mix worth coming back to. That marks a checkpoint in the Reel Browser, where you can take the mix in a new direction and keep both versions in the same reel.",
            "screenshots-reel-browser-heading": "The Reel Browser",
            "safety-reel-image-link": "View the full-size Reel Browser screenshot",
            "tone-kicker": "Craft first. Tone at the core.",
            "philosophy-heading": "Make the Record",
            "philosophy-copy-1": "Taylor's Performance Environment exists to help you make the record, not drown in endless options. A fully featured multitrack tape DAW with the soul of a tape machine.\nBuilt around the flow and feel of a great mixing console.\nFewer modes, fewer menus, more music.",
            "screenshots-tape-heading": "The Tape",
            "screenshots-heading": "The Mixing Console",
            "screenshots-arranger-heading": "The Arranger",
            "arranger-flow-heading": "Built for finishing records, not just sketching ideas",
            "arranger-flow-copy-1": "TayPE’s arranger is deliberately lean, but it’s not a toy. Edit audio directly on the timeline with the speed and precision demanded by professional recording workflows, without getting buried under windows, dialogs and endless configuration. The focus is on finishing records, not managing software.",
            "arranger-flow-copy-2": "Record software instruments as audio while keeping the original MIDI performance attached underneath. Change notes, timing or instrumentation later if you need to. Commit to sound without committing forever.",
            "arranger-flow-copy-3": "If Melodyne is installed, pitch editing is available wherever you need it. Open any clip and start working - no dedicated tracks, plugin management or setup ritual. TayPE also includes the “Industry Standard” keybinding profile for producers whose wetware is already mapped to Pro Tools, helping experienced hands feel at home from day one.",
            "arranger-flow-kicker": "Capture the sound that inspired the take.",
            "screenshots-laforge-heading": "LaForgé",
            "finish-heading": "Finish Without Leaving the Flow",
            "finish-kicker": "Look. Listen. Adjust. Finish.",
            "finish-copy": "LaForgé is a finishing room and a window onto your mix. The last mile is where many records stall. As loudness comes up and the finish line approaches, stressed mixes begin to reveal themselves. LaForgé helps you reveal what is really there, stay connected to the music, and make the final decisions that turn a mix into a record.",
            "a11y-heading": "Craft First, Accessible by Design",
            "pricing-heading": "Pricing",
            "affiliate-consent-title": "Support the person who sent you",
            "affiliate-consent-copy": "May we save this referral code in a cookie for 90 days? If you buy TayPE, we’ll send the code to Moonbase so the person who sent you here can earn a commission. Your price stays the same.",
            "affiliate-consent-details": "How affiliate tracking works",
            "affiliate-consent-allow": "Allow referral tracking",
            "affiliate-consent-decline": "Continue without tracking",
            "affiliate-consent-error": "Referral tracking could not be enabled. You can continue without it.",
            "price-personal-try-first": "Be sure to download and try before you buy.",
            "price-commercial-try-first": "Be sure to download and try before you buy.",
            "demo-heading": "Here's the deal.",
            "demo-trust-1": "No subscriptions",
            "demo-trust-2": "No online activation",
            "demo-trust-3": "No phone home",
            "demo-trust-4": "Nothing locks your sessions",
            "demo-connector": "Try TayPE properly. If it becomes part of how you make music, buy a perpetual licence. That keeps TayPE breaking new ground, and bugs squashed.",
            "price-personal-title": "Personal",
            "moonbase-currency": "Payment currency",
            "moonbase-buy": "Buy for {price}",
            "moonbase-view": "View {currency} price",
            "moonbase-unavailable": "See checkout",
            "commercial-upgrade-owner": "Already own Personal?",
            "commercial-upgrade": "Upgrade to Commercial — 50% off",
            "commercial-upgrade-note": "Sign in at checkout with your Moonbase account and check the discount before paying.",
            "commercial-upgrade-legacy": "Purchased through Lemon Squeezy?",
            "commercial-upgrade-contact": "Contact me to upgrade",
            "moonbase-accessibility-note": "If the price is out of reach or you’d like to pay another way, drop me a line.",
            "price-personal-note": "one-time purchase",
            "price-personal-feature-1": "Full application, all features",
            "price-personal-feature-2": "2 major versions (Eras) of included updates",
            "price-personal-feature-3": "Non-commercial use, including non-monetised publishing",
            "price-personal-feature-4": "Unrestricted use of TayPE's stock plug-ins in other DAWs",
            "price-commercial-title": "Commercial",
            "price-commercial-note": "one-time purchase",
            "price-commercial-feature-1": "Full application, all features",
            "price-commercial-feature-2": "2 major versions (Eras) of included updates",
            "price-commercial-feature-3": "Commercial publishing, monetised releases, client work",
            "price-commercial-feature-4": "Unrestricted use of TayPE's stock plug-ins in other DAWs",
            "education-heading": "Education",
            "education-copy": "Free for students. DM us for a discount code.",
            "education-instagram": "Instagram \u2192",
            "education-reddit": "Reddit \u2192",
            "accessibility-note": "Drop me a line if our prices are out of reach, you’d like to discuss another way to pay, or you want to upgrade from Personal to Commercial.",
            "pricing-cadence-note": "Major versions (Eras) are typically released at a yearly cadence.\n\nThe latest Era receives new features. The previous Era stays in Long Term Support (LTS), with maintenance and bug-fix releases.\n\nYour licence includes the current Era and the next, usually giving you 2 years of feature updates and 3 years of maintenance coverage.\n\nExisting users receive a significant discount on an optional paid upgrade from any previous version.",
            "pricing-ownership-note": "Your licensed Eras remain yours. They do not stop working when support coverage ends.",
            "tape-sessions-heading": "Tape Sessions",
            "tape-sessions-load": "Load playlist",
            "tape-sessions-notice": "Loading the playlist connects to YouTube. Google may use cookies and browser storage when you use the player.",
            "tape-sessions-youtube": "Watch on YouTube →",

            "download-heading": "Let's Roll",
            "download-copy": "Try TayPE with every feature from day one. After 30 days, TayPE stays fully functional and regularly reminds you to buy a licence.",
            "download-macos-status": "Available now",
            "download-macos-title": "macOS",
            "download-apply": "Download now",
            "download-release-notes": "Release notes",
            "download-linux-status": "Interest list open",
            "download-linux-title": "Linux",
            "download-linux-copy": "Register interest for Linux.",
            "download-linux-apply": "Register interest",
            "download-windows-status": "Interest list open",
            "download-windows-title": "Windows",
            "download-windows-copy": "Register interest for Windows.",
            "download-windows-apply": "Register interest",
            "community-heading": "Community & Support",
            "saying-heading": "Testimonials",
            "saying-trustpilot": "Read reviews on Trustpilot",
            "saying-quote": "\u201cWhen I don\u2019t feel like using a DAW, I use Taype.\u201d",
            "saying-name": "Charles Goodan",
            "saying-credits-label": "Credits",
            "saying-credits": "Santana, Dust Brothers, The Rolling Stones, Beck, Fight Club, Hanson, Linkin Park, Morphine, Scissors for Lefty, Harper Simon, Garfunkel and Oates",
            "saying-credit": "Grammy, Album of the Year \u2014 Supernatural by Santana, Producer",
            "community-card-1-title": "Knowledge Base",
            "community-card-1-body": "User guide and reference documentation. Everything you need to get started and go deep.",
            "community-card-1-link": "Read the Fine Manual \u2192",
            "community-card-1-pdf": "Download the PDF \u2192",
            "community-card-2-title": "Beta Programme",
            "community-card-2-body": "Get early builds and release candidates before the public download moves.",
            "community-card-2-link": "Join the beta programme \u2192",
            "community-card-3-title": "Get in Touch",
            "community-card-3-body": "Bug to report, question, or just want to say hi? Drop us a line \u2014 anonymous is fine, but leave your email if you'd like a reply.",
            "community-card-3-link": "Get in touch \u2192",
            "community-card-4-title": "Follow Along",
            "community-card-4-body": "Development updates, studio sessions, and behind-the-scenes from Ruminant Audio Works.",
            "community-card-4-instagram": "Instagram \u2192",
            "community-card-4-youtube": "YouTube \u2192",
            "community-card-4-reddit": "Reddit \u2192",
            "community-card-4-discord": "Discord \u2192",
            "community-card-4-bluesky": "Bluesky \u2192",
            "footer-docs": "Docs",
            "footer-affiliates": "Affiliates",
            "footer-terms": "T&Cs",
            "footer-privacy": "Privacy",
            "footer-site-data": "Cookie Policy",
            "footer-copy": "\u00a9 2026 Ruminant Audio Works. TayPE is a product of Ruminant Audio Works Ltd. Company No. 16978494. Registered in England and Wales."
        },
        html: {
            "a11y-copy": "<strong>Craft requires access.</strong> <strong>Accessibility is not a feature. It's a foundation.</strong> Because the interface must meet musicians where they are. TayPE targets WCAG 2.2 AA throughout. High-contrast mode with 15:1+ text ratios. Every state is conveyed with shape and icon, never colour alone. Keyboard shortcuts for every action. For non-visual workflows, MCP through Claude or Codex is the primary interface - voice control included. Native screen reader support planned for version 2.",
        },
        attrs: {
            "nav-account": { title: "Opens in a new tab" },
            "nav-logo": { alt: "TayPE logo" },
            "hero-logo": { alt: "TayPE tape-reel logo" },
            "screenshot-tape": { alt: "TayPE tape machine - reel-to-reel tape transport above multitrack mixer channels" },
            "screenshot-1": { alt: "TayPE mixer - multi-track channel strips with modelled preamps, EQ, compressor, inserts, and faders" },
            "screenshot-2": { alt: "TayPE arranger - clips arranged across tracks with track headers and transport controls" },
            "screenshot-laforge": { alt: "TayPE LaForgé mastering view - limiter, loudness statistics, loudness graph, stereo tools, mixer channels, and master bus" },
            "safety-reel-image": { alt: "Late Checkout in the TayPE Reel Browser. Three paths lead from Full-band mix to Client playback, Vocal up and Stripped-back mix. The stripped-back version ends at final final final client mix v6 – rev 1." },
            "made-in-taype-cover": { alt: "Cover of INstruMENTALITY Vol. 1 by The Rugged" },
            "saying-photo": { alt: "Charles Goodan" }
        },
        gregisms: [
            "You will own everything and be happy",
            "Commit to the take",
            "Stop tweaking. Start finishing",
            "The red light is your friend",
            "If it sounds good, it could be good. Go have a cup of tea and circle back",
            "Print it. Move on",
            "Feel is not a plugin parameter",
            "The best compressor is commitment",
            "The song doesn't care about your signal chain",
            "Stop soloing. Start listening",
            "don't listen with your eyes",
            "A great song recorded badly beats a bad song recorded perfectly",
            "The mute button is the most powerful tool in your rack",
            "Bounce it. Name it. Forget about it",
            "If you can't hear it in mono, it doesn't exist",
            "Nobody ever danced to a phase correlation meter",
            "Presence over polish",
            "The record button is not a suggestion",
            "You're not mixing. You're avoiding finishing",
            "Ship the rough mix",
            "Three mics and a good room beat thirty-two plugins",
            "Archive is not procrastination. It's a decision",
            "The best EQ is arrangement",
            "Your reference track is lying to you. Trust your ears",
            "Less tracks, more truth",
            "The click track doesn't make the groove. The drummer does",
            "If it needs more than three plugins, the source is wrong",
            "Make the record",
            "ease off that trigger finger tiger and go make the gorram record",
            "Does it make the record?",
            "It's the knobs you don't twist",
            "Mono is the new Stereo",
            "Snakeoil?",
            "Keep Pushing!",
            "Let's get into it",
            "Let's get started",
            "Now with added screws and rust",
            "Doing Marvellously Well",
            "where you going with that stem splitter? that's my kick drum",
            "just one more wafer thin plugin",
            "the absolute gamechanging cheat code that pros don't want you to know",
            "premium plan now includes legit organic mojo from a dubious provenance",
            "4 plugins max or the source is wrong",
            "exposure is what finished Captain Oates",
            "now with 260% more cowbell",
            "this goes to eleven",
            "have a good time all the time",
            "the review said this mix was a triumph of mediocrity",
            "at a quantum level analog is just digital",
            "now with added Love Supreme",
            "John Coltrane",
            "always 24 hours from tulsa",
            "160% more justified and ancient",
            "90% less conversation, 95% more action",
            "the dawless DAW",
            "momma said there would be days like these",
            "your fader is the best plugin",
            "somewhere in this code is a tiny henge",
            "jog on!",
            "RRP Six Quintillion Dollars",
            "Pairs well with tea and biscuits",
            "Fame is just a ton of people knowing you exist, now make that record",
            "Releasing the Pressure since '95",
            "honestly, I'd tell you if this was a paid promo",
            "E.T might phone home - TayPE won't",
            "A change is gonna come",
            "Flooping the pig since '76",
            "now loading your unfinished biz",
            "Plugmaxxing is so taxing",
            "Host of the Low Stakes Studio Olympics 5 years running",
            "Find out who you are and do it on purpose",
            "It costs a lot of CPU to sound this cheap",
            "Three mics and the truth",
            "Takes are cheap, like tears in rain",
            "Straight outta Plumpton",
            "get out of your own way and make the thing"
        ]
    },
    "ja-jp": {
        lang: "ja-JP",
        fontMode: "cjk",
        quoteOpen: "\u300c",
        quoteClose: "\u300d",
        title: "TayPE - 昔ながらの流儀、新しいワザ",
        metaDescription: "TayPEは、ソフトと戦うのではなくレコードを完成させたいミュージシャンのためのマルチトラックDAW。WCAG 2.2 AA目標。MCPネイティブ - Claude または Codex（音声含む）が主要な非視覚インターフェース。macOS対応。",
        ogTitle: "TayPE - レコードを作れ",
        ogDescription: "制作のフローを取り戻す。ひと味違うDAWとともに",
        text: {
            "lang-switch-label": "言語",
            "lang-switch-go": "移動",
            "skip-link": "本文へスキップ",
            "nav-features": "機能",
            "nav-docs": "ドキュメント",
            "nav-community": "コミュニティ",
            "nav-saying": "ユーザーの声",
            "nav-made-in-taype": "Made in Taype",
            "nav-pricing": "購入",
            "sale-name": "1月セール",
            "sale-saving": "25%オフ",
            "sale-use": "クーポンコード",
            "sale-buy": "今すぐ購入",
            "nav-download-link": "ダウンロード",
            "nav-account-label": "マイアカウント",
            "hero-descriptor": "macOS 向けマルチトラック DAW",
            "hero-tagline-text": "制作のフローを取り戻す。\nひと味違うDAWとともに",
            "hero-manifesto-heading": "昔ながらの流儀、新しいワザ",
            "hero-manifesto-copy-1": "DAWのTayPEは、アナログのレコーディングスタジオでおなじみの言葉を受け継ぎ、デジタルの世界に向けて組み直します。重要なエンジニアリング上の判断はあらかじめ済ませてあるので、使い始めたその瞬間から生き生きとした音が鳴ります。パネルやメニューの奥を探し回ることなく、レコード作りに集中できます。 TayPE を今お使いの DAW と併用しても、ここでレコード全体を仕上げてもかまいません。",
            "hero-manifesto-copy-2": "TayPEはソフトウェア音源にもハードウェア音源にも、オーディオを中心としたアプローチを取ります。MIDIはオーディオクリップに埋め込まれているので、さっとやり直したいときもすぐ手に取れます。そして、人間の役割を置き換えようとするのではなく、ほかのインテリジェントなツールと開かれた形でつながるよう設計されています。",
            "hero-cta": "さあ始めよう",
            "hero-platform": "macOS Monterey+ \u00b7 Apple Silicon ネイティブ + Intel \u00b7 VST3 ホスト",
            "tone-heading": "トーンアーキテクチャ",
            "tone-intro-1": "TayPEはのっぺりしたデジタルミキサーではない。各チャンネルはモデル化されたプリアンプ段を通せる - Neural Amp Modelerで捉えた本物のハードウェアの個性をソースに適用。ミックスバスでは、モデル化されたサミングエンジンがコンソール風のサチュレーション、まとまり、ドライブを加える。",
            "tone-intro-2": "コンソールエミュレーションはTayPEのオーディオエンジンで直接動作し、超低レイテンシーを実現します。プラグインは任意で、お気に入りも自由に使えます。",
            "tone-kicker": "クラフト優先。音色は中核に。",
            "philosophy-heading": "レコードを作れ",
            "philosophy-copy-1": "Taylor's Performance Environment は、無限の選択肢に溺れるためではなく、レコードを作るためにあります。テープマシンの魂を持った、フル機能のマルチトラック DAW。\n優れたミキシングコンソールの流れと感触を中心に設計されています。\n少ないモード、少ないメニュー、もっと音楽を。",
            "screenshots-tape-heading": "The Tape",
            "screenshots-heading": "ミキシングコンソール",
            "screenshots-arranger-heading": "The Arranger",
            "arranger-flow-heading": "アイデアのスケッチだけでなく、レコードを仕上げるために",
            "arranger-flow-copy-1": "TayPEのアレンジャーは意図的にリーンですが、おもちゃではありません。プロフェッショナルな録音ワークフローが求める速度と精度で、タイムライン上のオーディオを直接編集でき、ウィンドウやダイアログ、終わりのない設定に埋もれません。焦点はソフトウェアの管理ではなく、レコードを仕上げることです。",
            "arranger-flow-copy-2": "ソフトウェア音源をオーディオとして録音しながら、元のMIDI演奏を下に付けたままにできます。必要ならあとからノート、タイミング、音源を変えられます。音にはコミットする。でも永遠に縛られない。",
            "arranger-flow-copy-3": "Melodyneがインストールされていれば、必要な場所でピッチ編集が使えます。任意のクリップを開いて作業開始 - 専用トラックも、プラグイン管理も、準備儀式も不要。TayPEには、Pro Toolsに手癖がすでに結び付いているプロデューサー向けの「Industry Standard」キー割り当てプロファイルも含まれ、経験豊かな手が初日からなじみやすくなります。",
            "arranger-flow-kicker": "そのテイクを生んだ音を捕まえる。",
            "screenshots-laforge-heading": "LaForgé",
            "finish-heading": "流れを止めずに仕上げる",
            "finish-kicker": "見る。聴く。整える。仕上げる。",
            "finish-copy": "LaForgé は、仕上げの部屋であり、ミックスを見通す窓です。最後の一歩で、多くのレコードは止まってしまいます。ラウドネスが上がり、ゴールが近づくにつれて、ストレスを受けたミックスは本当の姿を見せ始めます。LaForgé は、そこに本当にあるものを明らかにし、音楽とのつながりを保ち、ミックスをレコードに変える最後の判断を下す助けになります。",
            "a11y-heading": "クラフト優先。設計段階からアクセシブル。",
            "pricing-heading": "価格",
            "affiliate-consent-title": "紹介してくれた人を応援する",
            "affiliate-consent-copy": "紹介コードを Cookie に90日間保存してもよろしいですか？ TayPE を購入すると、紹介者が報酬を受け取れるようにコードを Moonbase に送信します。購入価格は変わりません。",
            "affiliate-consent-details": "アフィリエイト追跡の仕組み",
            "affiliate-consent-allow": "紹介の追跡を許可",
            "affiliate-consent-decline": "追跡せずに続ける",
            "affiliate-consent-error": "紹介の追跡を有効にできませんでした。追跡なしでそのまま続けられます。",
            "price-personal-try-first": "購入前にTayPEをダウンロードして試す。",
            "price-commercial-try-first": "購入前にTayPEをダウンロードして試す。",
            "demo-heading": "話はこうだ。",
            "demo-trust-1": "サブスクなし",
            "demo-trust-2": "オンライン認証なし",
            "demo-trust-3": "Phone Homeなし",
            "demo-trust-4": "セッションはロックされない",
            "demo-connector": "TayPE をしっかり試してほしい。音楽づくりの一部になったら、永続ライセンスを購入してほしい。それで TayPE は新しい道を切り開き、バグも潰せる。",
            "price-personal-title": "個人",
            "moonbase-currency": "支払い通貨",
            "moonbase-buy": "{price} で購入",
            "moonbase-view": "{currency} の価格を見る",
            "moonbase-unavailable": "決済画面で確認",
            "commercial-upgrade-owner": "個人ライセンスをお持ちですか？",
            "commercial-upgrade": "商用ライセンスに50%オフでアップグレード",
            "commercial-upgrade-note": "購入手続きで個人ライセンスを購入したときのMoonbaseアカウントにログインし、お支払い前に割引をご確認ください。",
            "commercial-upgrade-legacy": "Lemon Squeezyで購入された方は、",
            "commercial-upgrade-contact": "アップグレードについてメールでご相談ください。",
            "moonbase-accessibility-note": "価格やお支払い方法についてのご相談は、メールでご連絡ください。",
            "price-personal-note": "買い切り",
            "price-personal-feature-1": "フルアプリケーション、全機能込み",
            "price-personal-feature-2": "2 つのメジャーバージョン（Eras）のアップデート込み",
            "price-personal-feature-3": "非商用利用（収益化しない公開を含む）",
            "price-personal-feature-4": "他の DAW で TayPE の Stock プラグインを無制限に使用",
            "price-commercial-title": "商用",
            "price-commercial-note": "買い切り",
            "price-commercial-feature-1": "フルアプリケーション、全機能込み",
            "price-commercial-feature-2": "2 つのメジャーバージョン（Eras）のアップデート込み",
            "price-commercial-feature-3": "商用公開、収益化したリリース、クライアントワーク",
            "price-commercial-feature-4": "他の DAW で TayPE の Stock プラグインを無制限に使用",
            "education-heading": "教育",
            "education-copy": "学生と教育機関は無償です。割引コードが必要なら DM をください。",
            "education-instagram": "Instagram \u2192",
            "education-reddit": "Reddit \u2192",
            "accessibility-note": "価格が予算に合わない方、別のお支払い方法について相談したい方、個人ライセンスから商用ライセンスへアップグレードしたい方は、お気軽にご連絡ください。",
            "pricing-cadence-note": "メジャーバージョン（Eras）は通常、年1回のペースでリリースされます。\n\n最新の Era には新機能が追加されます。ひとつ前の Era は Long Term Support (LTS) として、メンテナンスとバグ修正リリースを継続します。\n\nライセンスには現在の Era と次の Era が含まれ、通常は2年分の機能アップデートと3年分のメンテナンス範囲になります。\n\n既存ユーザーは、どの旧バージョンからでも、希望に応じて有料でアップグレードする際に大幅な割引を受けられます。",
            "pricing-ownership-note": "ライセンス済みの Era はあなたのものとして残ります。サポート期間が終了しても動作しなくなることはありません。",
            "tape-sessions-heading": "Tape Sessions",
            "tape-sessions-load": "再生リストを読み込む",
            "tape-sessions-notice": "再生リストを読み込むと YouTube に接続します。プレーヤーの使用時に Google が Cookie やブラウザのストレージを使用する場合があります。",
            "tape-sessions-youtube": "YouTubeで見る →",

            "download-heading": "さあ始めよう",
            "download-copy": "初日から TayPE のすべての機能を試せます。30 日後もすべての機能を利用でき、定期的にライセンス購入のリマインダーが表示されます。",
            "download-apply": "今すぐダウンロード",
            "download-release-notes": "リリースノート",
            "community-heading": "コミュニティとサポート",
            "saying-heading": "ユーザーの声",
            "saying-trustpilot": "Trustpilot でレビューを読む",
            "community-card-1-title": "ナレッジベース",
            "community-card-1-body": "ユーザーガイドとリファレンス。始めるときにも、深掘りするときにも必要なものを揃えています。",
            "community-card-1-link": "ドキュメントを読む \u2192",
            "community-card-1-pdf": "PDFをダウンロード（英語） \u2192",
            "community-card-2-title": "ベータプログラム",
            "community-card-2-body": "公開ダウンロードに出る前の早期ビルドとリリース候補を入手できます。",
            "community-card-2-link": "ベータプログラムに参加 \u2192",
            "community-card-3-title": "お問い合わせ",
            "community-card-3-body": "バグ、質問、ただの挨拶でも気軽にどうぞ - 匿名でも大丈夫、返信が欲しければメールアドレスを残して。",
            "community-card-3-link": "お問い合わせ \u2192",
            "community-card-4-title": "進捗を追う",
            "community-card-4-body": "開発アップデート、スタジオセッション、Ruminant Audio Works の舞台裏を載せています。",
            "community-card-4-instagram": "Instagram \u2192",
            "community-card-4-youtube": "YouTube \u2192",
            "community-card-4-reddit": "Reddit \u2192",
            "community-card-4-discord": "Discord \u2192",
            "community-card-4-bluesky": "Bluesky \u2192",
            "footer-docs": "ドキュメント",
            "footer-affiliates": "アフィリエイト",
            "footer-terms": "T&Cs",
            "footer-privacy": "プライバシー",
            "footer-site-data": "Cookie ポリシー",
            "footer-copy": "\u00a9 2026 Ruminant Audio Works. TayPE は Ruminant Audio Works Ltd. のプロダクトです。 Company No. 16978494. Registered in England and Wales."
        },
        html: {
            "a11y-copy": "<strong>クラフトにはアクセスが要る。</strong> <strong>アクセシビリティは機能ではない。土台だ。</strong>インターフェースはミュージシャンの居場所まで届かなければならないから。TayPEは全体でWCAG 2.2 AAを目指す。コントラスト比15:1+のハイコントラストモード。すべての状態は形とアイコンで伝え、色だけに頼らない。すべての操作にキーボードショートカット。視覚に頼らないワークフローでは、ClaudeまたはCodex経由のMCPが主要インターフェース - 音声コントロール対応。ネイティブのスクリーンリーダー対応はバージョン2で追加予定です。",
        },
        attrs: {
            "nav-account": { title: "新しいタブで開きます" },
            "nav-logo": { alt: "TayPE ロゴ" },
            "hero-logo": { alt: "TayPE テープリールロゴ" },
            "screenshot-tape": { alt: "TayPE tape machine - reel-to-reel tape transport above multitrack mixer channels" },
            "screenshot-1": { alt: "TayPE mixer - multi-track channel strips with modelled preamps, EQ, compressor, inserts, and faders" },
            "screenshot-2": { alt: "TayPE arranger - clips arranged across tracks with track headers and transport controls" },
            "screenshot-laforge": { alt: "TayPE LaForgé mastering view - limiter, loudness statistics, loudness graph, stereo tools, mixer channels, and master bus" },
        },
        gregisms: [
            "すべてを所有し 幸せになろう",
            "そのテイクに腹をくくれ",
            "いじるのはやめろ。終わらせろ",
            "赤いランプは味方だ",
            "良く聴こえるなら たぶん良い。お茶でも飲んで戻ってこい",
            "プリントしろ。次へ進め",
            "ノリはプラグインのパラメータじゃない",
            "最高のコンプレッサーは腹をくくること",
            "曲はお前のシグナルチェーンなんて気にしていない",
            "ソロをやめろ。聴け",
            "目で聴くな",
            "ひどく録った名曲は 完璧に録った駄曲に勝つ",
            "ミュートボタンはラック最強の道具だ",
            "バウンスしろ。名前を付けろ。忘れろ",
            "モノで聴こえないなら 存在していない",
            "位相相関メーターで踊ったやつはいない",
            "磨きより存在感",
            "録音ボタンは提案じゃない",
            "お前はミックスしてるんじゃない。終わらせるのを避けてるだけだ",
            "ラフミックスを出せ",
            "マイク3本と良い部屋は プラグイン32個に勝つ",
            "アーカイブは先延ばしじゃない。決断だ",
            "最高のEQはアレンジだ",
            "リファレンストラックはお前に嘘をつく。耳を信じろ",
            "トラックは少なく 真実は多く",
            "クリックはグルーヴを作らない。ドラマーが作る",
            "プラグインが3つ以上必要なら ソースが間違っている",
            "レコードを作れ",
            "ブラウザを閉じろ、その機材を買うな、レコードを仕上げろ",
            "それでレコードになるか？",
            "回さないノブこそ大事だ",
            "モノは新しいステレオだ",
            "まやかし？",
            "押し続けろ！",
            "さあやろう",
            "さあ始めよう",
            "さらにネジとサビを増量",
            "実にすばらしくやれている",
            "そのステムスプリッターでどこ行くんだ？ それは俺のキックだ",
            "もうひとつだけ極薄プラグインを足せば完璧になる",
            "プロが知られたくない究極のゲームチェンジャー・チートコード",
            "プレミアムプランに怪しい出所からのガチのオーガニックmojoが含まれるようになりました",
            "プラグインは4つまで。それ以上ならソースが悪い",
            "キャプテン・オーツを終わらせたのは露出だ",
            "さらに260%多いカウベル",
            "こいつは11まである",
            "いつでも最高に楽しめ",
            "レビューには このミックスは凡庸さの勝利だと書かれていた",
            "量子レベルではアナログもただのデジタルだ",
            "さらにLove Supremeを増量",
            "John Coltrane",
            "いつだってタルサまで24時間",
            "160%増しのJustified and Ancient",
            "会話90%減、アクション95%増",
            "DAWレスなDAW",
            "ママはこういう日もあるって言ってた",
            "フェーダーが最高のプラグインだ",
            "このコードのどこかに小さなヘンジがある",
            "あっち行け！",
            "希望小売価格 6,000,000,000,000,000,000ドル",
            "お茶とビスケットとの相性抜群",
            "名声とはただ大勢の人がお前の存在を知ること、さあレコードを作れ",
            "ドロップを感じろ",
            "プレッシャーを解き放て",
            "正直に言うよ、これがステマだったら教えるって",
            "E.T might phone home - TayPE won't",
            "変化はやってくる",
            "Flooping the pig since '76",
            "now loading your unfinished biz",
            "プラグマキシングは疲れる",
            "自分が何者かを見つけて、それを意図してやれ",
            "こんなに安っぽく鳴らすのにCPUを食いすぎだ",
            "マイク3本と真実",
            "テイクは安い、まるで雨の中の涙みたいに",
            "Plumpton直送",
            "自分で自分の邪魔をするな、作れ"
        ]
    },
    "fr-fr": {
        lang: "fr-FR",
        fontMode: "sans",
        quoteOpen: "\u00ab\u00a0",
        quoteClose: "\u00a0\u00bb",
        title: "TayPE - Vieille école, nouvelles astuces",
        metaDescription: "TayPE est une DAW multipiste pour musiciens qui veulent finir des disques, pas se battre avec le logiciel. Objectif WCAG 2.2 AA. MCP natif - Claude ou Codex (avec voix) est l’interface non visuelle principale. macOS.",
        ogTitle: "TayPE - Fais le disque",
        ogDescription: "Retrouve ton élan, avec un DAW d’un autre genre",
        text: {
            "lang-switch-label": "Langue",
            "lang-switch-go": "Aller",
            "skip-link": "Aller au contenu",
            "nav-features": "Fonctions",
            "nav-docs": "Docs",
            "nav-community": "Communauté",
            "nav-saying": "Témoignages",
            "nav-made-in-taype": "Made in Taype",
            "nav-pricing": "Acheter",
            "sale-name": "Soldes de janvier",
            "sale-saving": "−25 %",
            "sale-use": "Avec le code",
            "sale-buy": "Acheter",
            "nav-download-link": "Télécharger",
            "nav-account-label": "Mon compte",
            "hero-descriptor": "DAW multipiste pour macOS",
            "hero-tagline-text": "Retrouve ton élan,\navec un DAW d’un autre genre",
            "hero-manifesto-heading": "Vieille école, nouvelles astuces",
            "hero-manifesto-copy-1": "Le DAW TayPE reprend le langage familier du studio d’enregistrement analogique et le reconstruit pour un monde numérique. Les décisions d’ingénierie essentielles ont été prises en amont, pour que le son soit vivant dès la première utilisation. Vous pouvez vous concentrer sur le disque, sans explorer les profondeurs des panneaux et des menus. Utilisez TayPE aux côtés de votre DAW actuelle, ou réalisez tout le disque ici.",
            "hero-manifesto-copy-2": "TayPE adopte une approche centrée sur l’audio pour les instruments logiciels et matériels, avec le MIDI intégré au clip audio, toujours à portée de main si une reprise rapide s’impose. Et il est conçu pour se connecter ouvertement à d’autres outils intelligents, plutôt que de tenter de remplacer l’élément humain.",
            "hero-cta": "C'est parti",
            "hero-platform": "macOS Monterey+ \u00b7 Natif Apple Silicon + Intel \u00b7 Hôte VST3",
            "tone-heading": "Architecture du son",
            "tone-intro-1": "TayPE n’est pas une console numérique plate. Chaque canal peut passer par un étage de préampli modélisé - du caractère matériel réel capturé par Neural Amp Modeler et appliqué à la source. Sur le bus de mix, un moteur de sommation modélisé ajoute saturation, cohésion et drive à la console.",
            "tone-intro-2": "L’émulation de console tourne directement dans le moteur audio de TayPE avec une latence ultra-faible. Les plug-ins sont facultatifs, et tes préférés sont les bienvenus.",
            "tone-kicker": "Le geste d'abord. Le son au centre.",
            "philosophy-heading": "Fais le disque",
            "philosophy-copy-1": "Taylor's Performance Environment existe pour vous aider à faire le disque, pas à vous noyer dans des options sans fin. Une DAW multipiste complète avec l'âme d'un magnétophone.\nConçue autour du flux et de la sensation d'une grande console de mixage.\nMoins de modes, moins de menus, plus de musique.",
            "screenshots-tape-heading": "The Tape",
            "screenshots-heading": "La console de mixage",
            "screenshots-arranger-heading": "The Arranger",
            "arranger-flow-heading": "Conçu pour finir des disques, pas seulement esquisser des idées",
            "arranger-flow-copy-1": "L’arrangeur de TayPE est volontairement épuré, mais ce n’est pas un jouet. Éditez l’audio directement sur la timeline avec la vitesse et la précision exigées par les workflows d’enregistrement professionnels, sans vous retrouver enseveli sous des fenêtres, des dialogues et une configuration sans fin. L’objectif est de finir des disques, pas de gérer du logiciel.",
            "arranger-flow-copy-2": "Enregistrez les instruments logiciels en audio tout en gardant la performance MIDI d’origine attachée en dessous. Changez les notes, le timing ou l’instrumentation plus tard si nécessaire. Engagez-vous sur le son sans vous enfermer pour toujours.",
            "arranger-flow-copy-3": "Si Melodyne est installé, l’édition de hauteur est disponible partout où vous en avez besoin. Ouvrez n’importe quel clip et commencez à travailler - pas de pistes dédiées, de gestion de plugins ou de rituel de configuration. TayPE inclut aussi le profil de raccourcis « Industry Standard » pour les producteurs dont le wetware est déjà mappé sur Pro Tools, aidant les mains expérimentées à se sentir chez elles dès le premier jour.",
            "arranger-flow-kicker": "Capturez le son qui a inspiré la prise.",
            "screenshots-laforge-heading": "LaForgé",
            "finish-heading": "Finir sans quitter le flux",
            "finish-kicker": "Regarder. Écouter. Ajuster. Finir.",
            "finish-copy": "LaForgé est une salle de finition et une fenêtre ouverte sur votre mix. Le dernier kilomètre est l’endroit où beaucoup de disques s’arrêtent. Quand le niveau monte et que la ligne d’arrivée approche, les mixes sous tension commencent à se révéler. LaForgé vous aide à révéler ce qui est vraiment là, à rester connecté à la musique et à prendre les décisions finales qui transforment un mix en disque.",
            "a11y-heading": "Le geste d'abord. Accessible dès la conception.",
            "pricing-heading": "Tarifs",
            "affiliate-consent-title": "Soutenir la personne qui vous a envoyé ici",
            "affiliate-consent-copy": "Pouvons-nous conserver ce code de parrainage dans un cookie pendant 90 jours ? Si vous achetez TayPE, nous transmettrons le code à Moonbase pour que la personne qui vous a recommandé TayPE puisse toucher une commission. Le prix reste le même.",
            "affiliate-consent-details": "Fonctionnement du suivi d’affiliation",
            "affiliate-consent-allow": "Autoriser le suivi d’affiliation",
            "affiliate-consent-decline": "Continuer sans suivi",
            "affiliate-consent-error": "Le suivi d’affiliation n’a pas pu être activé. Vous pouvez continuer sans suivi.",
            "price-personal-try-first": "Téléchargez TayPE et essayez-le avant d’acheter.",
            "price-commercial-try-first": "Téléchargez TayPE et essayez-le avant d’acheter.",
            "demo-heading": "Voilà le deal.",
            "demo-trust-1": "Pas d'abonnement",
            "demo-trust-2": "Pas d'activation en ligne",
            "demo-trust-3": "Pas de phone home",
            "demo-trust-4": "Rien ne verrouille vos sessions",
            "demo-connector": "Essayez TayPE pour de vrai. S'il devient votre façon de faire de la musique, achetez une licence perpétuelle. C'est ce qui permet à TayPE d'avancer et aux bugs de tomber.",
            "price-personal-title": "Personnel",
            "moonbase-currency": "Devise de paiement",
            "moonbase-buy": "Acheter à {price}",
            "moonbase-view": "Voir le prix en {currency}",
            "moonbase-unavailable": "Voir le prix à la caisse",
            "commercial-upgrade-owner": "Vous avez déjà la licence personnelle ?",
            "commercial-upgrade": "Passez à la licence commerciale à −50 %",
            "commercial-upgrade-note": "Connectez-vous au compte Moonbase utilisé pour votre achat et vérifiez la remise avant de payer.",
            "commercial-upgrade-legacy": "Vous avez acheté votre licence sur Lemon Squeezy ?",
            "commercial-upgrade-contact": "Écrivez-moi pour changer de licence.",
            "moonbase-accessibility-note": "Si le prix dépasse votre budget ou si vous souhaitez payer autrement, écrivez-moi.",
            "price-personal-note": "achat unique",
            "price-personal-feature-1": "Application complète, toutes les fonctions",
            "price-personal-feature-2": "2 versions majeures (Eras) de mises à jour incluses",
            "price-personal-feature-3": "Usage non commercial, publication sans monétisation comprise",
            "price-personal-feature-4": "Utilisation sans restriction des plugins stock de TayPE dans d’autres DAW",
            "price-commercial-title": "Commercial",
            "price-commercial-note": "achat unique",
            "price-commercial-feature-1": "Application complète, toutes les fonctions",
            "price-commercial-feature-2": "2 versions majeures (Eras) de mises à jour incluses",
            "price-commercial-feature-3": "Publication commerciale, sorties monétisées et travaux clients",
            "price-commercial-feature-4": "Utilisation sans restriction des plugins stock de TayPE dans d’autres DAW",
            "education-heading": "\u00c9ducation",
            "education-copy": "Gratuit pour les étudiant·es et les enseignant·es. Envoyez-nous un message pour un code de réduction.",
            "education-instagram": "Instagram \u2192",
            "education-reddit": "Reddit \u2192",
            "accessibility-note": "Écrivez-moi si nos tarifs sont hors de votre portée, si vous souhaitez discuter d’un autre mode de paiement ou si vous souhaitez passer de Personnel à Commercial.",
            "pricing-cadence-note": "Les versions majeures (Eras) sont généralement publiées à cadence annuelle.\n\nLa dernière Era reçoit de nouvelles fonctionnalités. L’Era précédente reste en Long Term Support (LTS), avec des versions de maintenance et de correction de bugs.\n\nVotre licence inclut l’Era actuelle et la suivante, ce qui donne généralement 2 ans de mises à jour de fonctionnalités et 3 ans de couverture de maintenance.\n\nLes utilisateurs actuels bénéficient d’une remise importante s’ils choisissent une mise à niveau payante depuis une version antérieure, quelle qu’elle soit.",
            "pricing-ownership-note": "Vos Eras sous licence restent à vous. Elles ne cessent pas de fonctionner quand la période de support prend fin.",
            "tape-sessions-heading": "Sessions Tape",
            "tape-sessions-load": "Charger la playlist",
            "tape-sessions-notice": "Le chargement de la playlist établit une connexion à YouTube. Google peut utiliser des cookies et le stockage du navigateur lorsque vous utilisez le lecteur.",
            "tape-sessions-youtube": "Regarder sur YouTube →",

            "download-heading": "C'est parti",
            "download-copy": "Essayez toutes les fonctionnalités de TayPE dès le premier jour. Après 30 jours, TayPE reste entièrement fonctionnel et vous rappelle régulièrement d’acheter une licence.",
            "download-apply": "Télécharger maintenant",
            "download-release-notes": "Notes de version",
            "community-heading": "Communauté et support",
            "saying-heading": "Témoignages",
            "saying-trustpilot": "Lire les avis sur Trustpilot",
            "community-card-1-title": "Base de connaissances",
            "community-card-1-body": "Guide utilisateur et documentation de référence. Tout ce qu'il faut pour démarrer et aller plus loin.",
            "community-card-1-link": "Lire le vrai manuel \u2192",
            "community-card-1-pdf": "Télécharger le PDF (en anglais) \u2192",
            "community-card-2-title": "Programme bêta",
            "community-card-2-body": "Accès aux builds précoces et release candidates avant le téléchargement public.",
            "community-card-2-link": "Rejoindre le programme bêta \u2192",
            "community-card-3-title": "Nous contacter",
            "community-card-3-body": "Un bug, une question, ou juste envie de dire bonjour ? Écrivez-nous - anonyme c'est très bien, mais laissez votre e-mail si vous voulez une réponse.",
            "community-card-3-link": "Nous contacter \u2192",
            "community-card-4-title": "Suivre le projet",
            "community-card-4-body": "Mises à jour du développement, sessions studio et coulisses de Ruminant Audio Works.",
            "community-card-4-instagram": "Instagram \u2192",
            "community-card-4-youtube": "YouTube \u2192",
            "community-card-4-reddit": "Reddit \u2192",
            "community-card-4-discord": "Discord \u2192",
            "community-card-4-bluesky": "Bluesky \u2192",
            "footer-docs": "Docs",
            "footer-affiliates": "Affiliation",
            "footer-terms": "T&Cs",
            "footer-privacy": "Confidentialité",
            "footer-site-data": "Politique cookies",
            "footer-copy": "\u00a9 2026 Ruminant Audio Works. TayPE est un produit de Ruminant Audio Works Ltd. Company No. 16978494. Registered in England and Wales."
        },
        html: {
            "a11y-copy": "<strong>L’artisanat demande l’accès.</strong> <strong>L’accessibilité n’est pas une fonctionnalité. C’est une fondation.</strong> Parce que l’interface doit rejoindre les musiciens là où ils sont. TayPE vise WCAG 2.2 AA partout. Mode haut contraste avec ratios texte 15:1+. Chaque état est transmis par forme et icône, jamais par la couleur seule. Raccourcis clavier pour chaque action. Pour les flux non visuels, MCP via Claude ou Codex est l’interface principale - contrôle vocal inclus. La prise en charge native des lecteurs d’écran est prévue pour la version 2.",
        },
        attrs: {
            "nav-account": { title: "S’ouvre dans un nouvel onglet" },
            "nav-logo": { alt: "Logo TayPE" },
            "hero-logo": { alt: "Logo bobine TayPE" },
            "screenshot-tape": { alt: "TayPE tape machine - reel-to-reel tape transport above multitrack mixer channels" },
            "screenshot-1": { alt: "TayPE mixer - multi-track channel strips with modelled preamps, EQ, compressor, inserts, and faders" },
            "screenshot-2": { alt: "TayPE arranger - clips arranged across tracks with track headers and transport controls" },
            "screenshot-laforge": { alt: "TayPE LaForgé mastering view - limiter, loudness statistics, loudness graph, stereo tools, mixer channels, and master bus" },
        },
        gregisms: [
            "Vous posséderez tout et vous serez heureux",
            "Engage-toi dans la prise",
            "Arrête de trifouiller. Commence à finir",
            "Le voyant rouge est ton ami",
            "Si ça sonne bien, c'est peut-être bien. Va te faire une tasse de thé et reviens-y",
            "Imprime-le. Passe à la suite",
            "Le feeling n'est pas un paramètre de plugin",
            "Le meilleur compresseur, c'est l'engagement",
            "La chanson se fout de ta chaîne du signal",
            "Arrête d'écouter en solo. Commence à écouter",
            "n'écoute pas avec tes yeux",
            "Une grande chanson mal enregistrée bat une mauvaise chanson enregistrée parfaitement",
            "Le bouton mute est l'outil le plus puissant de ton rack",
            "Exporte-la. Nomme-la. Oublie-la",
            "Si tu ne l'entends pas en mono, ça n'existe pas",
            "Personne n'a jamais dansé sur un corrélateur de phase",
            "La présence avant le vernis",
            "Le bouton d'enregistrement n'est pas une suggestion",
            "Tu ne mixes pas. Tu évites de finir",
            "Sors le rough mix",
            "Trois micros et une bonne pièce valent mieux que trente-deux plugins",
            "Archiver, ce n'est pas procrastiner. C'est décider",
            "Le meilleur EQ, c'est l'arrangement",
            "Ta piste de référence te ment. Fais confiance à tes oreilles",
            "Moins de pistes, plus de vérité",
            "Le clic ne fait pas le groove. Le batteur, si",
            "S'il faut plus de trois plugins, la source est mauvaise",
            "Fais le disque",
            "ferme le navigateur, ne 'passe pas à l'achat' de ce matos et finis le disque",
            "Est-ce que ça fait le disque ?",
            "Ce sont les boutons que tu ne tournes pas",
            "Le mono, c'est la nouvelle stéréo",
            "Huile de serpent ?",
            "Continue d'avancer !",
            "On s'y met",
            "On commence",
            "Maintenant avec plus de vis et de rouille",
            "On s'en sort merveilleusement bien",
            "Où tu vas avec ce séparateur de stems ? C'est ma grosse caisse",
            "Juste encore un plugin tout petit et après j'arrête",
            "le code triche ultime que les pros ne veulent pas que tu connaisses",
            "le plan premium inclut désormais du mojo bio certifié issu d'une provenance douteuse",
            "4 plugins max ou la source est mauvaise",
            "L'exposition, c'est ce qui a eu raison du capitaine Oates",
            "maintenant avec 260 % de cowbell en plus",
            "celui-là va jusqu'à onze",
            "Amuse-toi tout le temps",
            "La critique disait que ce mix était un triomphe de médiocrité",
            "Au niveau quantique, l'analogique n'est que du numérique",
            "Maintenant avec plus de Love Supreme",
            "John Coltrane",
            "Toujours à 24 heures de Tulsa",
            "160 % de plus, plus Justified and Ancient",
            "90 % moins de conversation, 95 % plus d'action",
            "La DAW sans DAW",
            "maman disait qu'il y aurait des jours comme ça",
            "ton fader est le meilleur plugin",
            "quelque part dans ce code se cache un petit henge",
            "dégage !",
            "Prix public Six Quintillions de Dollars",
            "Se marie bien avec du thé et des biscuits",
            "La célébrité c'est juste beaucoup, beaucoup de gens qui savent que tu existes, maintenant fais ce disque",
            "sens le drop",
            "relâche la pression",
            "honnêtement, je te le dirais si c'était une promo payée",
            "E.T might phone home - TayPE won't",
            "Un changement va venir",
            "Flooping the pig since '76",
            "now loading your unfinished biz",
            "Le plugmaxxing, c’est exténuant",
            "Découvre qui tu es et fais-le délibérément",
            "Ça coûte beaucoup de CPU de sonner aussi cheap",
            "Trois micros et la vérité",
            "Les prises ne coûtent pas cher, comme des larmes dans la pluie",
            "Tout droit sorti de Plumpton",
            "Arrête de te barrer la route et fais la chose"
        ]
    },
    "de-de": {
        lang: "de-DE",
        fontMode: "sans",
        quoteOpen: "\u201e",
        quoteClose: "\u201c",
        title: "TayPE - Alte Schule, neue Tricks",
        metaDescription: "TayPE ist eine Multitrack-DAW für Musiker, die Platten fertig machen wollen, nicht gegen Software kämpfen. Ziel: WCAG 2.2 AA. MCP-nativ - Claude oder Codex (mit Sprachsteuerung) ist das primäre nicht-visuelle Interface. macOS.",
        ogTitle: "TayPE - Mach die Platte",
        ogDescription: "Finde zurück in den Flow, mit einer DAW der anderen Art",
        text: {
            "lang-switch-label": "Sprache",
            "lang-switch-go": "Los",
            "skip-link": "Zum Inhalt springen",
            "nav-features": "Funktionen",
            "nav-docs": "Docs",
            "nav-community": "Community",
            "nav-saying": "Stimmen zu TayPE",
            "nav-made-in-taype": "Made in Taype",
            "nav-pricing": "Kaufen",
            "sale-name": "Januarangebot",
            "sale-saving": "25 % Rabatt",
            "sale-use": "Mit dem Code",
            "sale-buy": "Jetzt kaufen",
            "nav-download-link": "Herunterladen",
            "nav-account-label": "Mein Konto",
            "hero-descriptor": "Multitrack-DAW für macOS",
            "hero-tagline-text": "Finde zurück in den Flow,\nmit einer DAW der anderen Art",
            "hero-manifesto-heading": "Alte Schule, neue Tricks",
            "hero-manifesto-copy-1": "Die DAW TayPE nimmt die vertraute Sprache des analogen Aufnahmestudios und baut sie für eine digitale Welt neu auf. Die entscheidenden technischen Entscheidungen sind bereits getroffen, damit es von Anfang an lebendig klingt. Du kannst dich darauf konzentrieren, die Platte zu machen, statt dich durch die Tiefen von Bedienfeldern und Menüs zu wühlen. Nutze TayPE neben deiner bisherigen DAW, oder mache die ganze Platte hier.",
            "hero-manifesto-copy-2": "TayPE verfolgt bei Software- und Hardware-Instrumenten einen Audio-first-Ansatz: Das MIDI bleibt im Audioclip eingebettet und jederzeit griffbereit, wenn etwas schnell neu eingespielt werden soll. Und TayPE ist dafür gemacht, sich offen mit anderen intelligenten Tools zu verbinden, statt zu versuchen, den menschlichen Faktor zu ersetzen.",
            "hero-cta": "Los geht's",
            "hero-platform": "macOS Monterey+ \u00b7 Nativ für Apple Silicon + Intel \u00b7 VST3-Host",
            "tone-heading": "Klangarchitektur",
            "tone-intro-1": "TayPE ist kein flacher Digitalmixer. Jeder Kanal kann durch eine modellierte Preamp-Stufe laufen - echter Hardware-Charakter, mit dem Neural Amp Modeler erfasst und direkt an der Quelle angewendet. Auf dem Mix-Bus liefert eine modellierte Summing-Engine konsolentypische Sättigung, Zusammenhalt und Druck.",
            "tone-intro-2": "Die Konsolenemulation läuft direkt in TayPEs Audio-Engine mit extrem niedriger Latenz. Plug-ins sind optional, und deine Favoriten sind willkommen.",
            "tone-kicker": "Handwerk zuerst. Klang im Kern.",
            "philosophy-heading": "Mach die Platte",
            "philosophy-copy-1": "Taylor's Performance Environment ist dafür da, dir beim Machen der Platte zu helfen, nicht beim Ertrinken in endlosen Optionen. Eine voll ausgestattete Multitrack-DAW mit der Seele einer Bandmaschine.\nGebaut um den Ablauf und das Gefühl eines großartigen Mischpults.\nWeniger Modi, weniger Menüs, mehr Musik.",
            "screenshots-tape-heading": "The Tape",
            "screenshots-heading": "Die Mischkonsole",
            "screenshots-arranger-heading": "The Arranger",
            "arranger-flow-heading": "Gebaut, um Platten fertigzustellen, nicht nur Ideen zu skizzieren",
            "arranger-flow-copy-1": "Der Arranger von TayPE ist bewusst schlank, aber kein Spielzeug. Bearbeite Audio direkt auf der Timeline mit der Geschwindigkeit und Präzision, die professionelle Aufnahme-Workflows verlangen, ohne unter Fenstern, Dialogen und endloser Konfiguration begraben zu werden. Der Fokus liegt darauf, Platten fertigzustellen, nicht Software zu verwalten.",
            "arranger-flow-copy-2": "Nimm Software-Instrumente als Audio auf und behalte die ursprüngliche MIDI-Performance darunter angeheftet. Ändere Noten, Timing oder Instrumentierung später, wenn du es brauchst. Leg dich auf den Sound fest, ohne dich für immer festzulegen.",
            "arranger-flow-copy-3": "Wenn Melodyne installiert ist, ist Pitch-Editing verfügbar, wo du es brauchst. Öffne einen Clip und fang an zu arbeiten - keine dedizierten Spuren, kein Plugin-Management, kein Einrichtungsritual. TayPE enthält außerdem das Tastaturprofil „Industry Standard“ für Produzenten, deren Wetware bereits auf Pro Tools gemappt ist, damit erfahrene Hände sich vom ersten Tag an zuhause fühlen.",
            "arranger-flow-kicker": "Fange den Sound ein, der den Take inspiriert hat.",
            "screenshots-laforge-heading": "LaForgé",
            "finish-heading": "Fertig werden, ohne den Flow zu verlassen",
            "finish-kicker": "Schauen. Hören. Anpassen. Fertigstellen.",
            "finish-copy": "LaForgé ist ein Finishing-Raum und ein Fenster auf deinen Mix. Auf der letzten Meile bleiben viele Platten stecken. Wenn die Lautheit steigt und die Ziellinie näher rückt, zeigen belastete Mixe, was wirklich in ihnen steckt. LaForgé hilft dir, sichtbar zu machen, was wirklich da ist, mit der Musik verbunden zu bleiben und die letzten Entscheidungen zu treffen, die aus einem Mix eine Platte machen.",
            "a11y-heading": "Handwerk zuerst. Barrierefrei von Anfang an.",
            "pricing-heading": "Preise",
            "affiliate-consent-title": "Unterstütze die Person, die dich hierher geschickt hat",
            "affiliate-consent-copy": "Dürfen wir diesen Empfehlungscode 90 Tage lang in einem Cookie speichern? Beim Kauf von TayPE senden wir den Code an Moonbase, damit die Person, die dir TayPE empfohlen hat, eine Provision erhalten kann. Dein Preis bleibt gleich.",
            "affiliate-consent-details": "So funktioniert Affiliate-Tracking",
            "affiliate-consent-allow": "Empfehlungs-Tracking erlauben",
            "affiliate-consent-decline": "Ohne Tracking fortfahren",
            "affiliate-consent-error": "Das Empfehlungs-Tracking konnte nicht aktiviert werden. Du kannst ohne Tracking fortfahren.",
            "price-personal-try-first": "TayPE herunterladen und vor dem Kauf testen.",
            "price-commercial-try-first": "TayPE herunterladen und vor dem Kauf testen.",
            "demo-heading": "So läuft’s.",
            "demo-trust-1": "Keine Abos",
            "demo-trust-2": "Keine Online-Aktivierung",
            "demo-trust-3": "Kein Phone Home",
            "demo-trust-4": "Nichts sperrt deine Sessions",
            "demo-connector": "Teste TayPE richtig. Wenn es Teil deiner Art wird, Musik zu machen, kauf eine unbefristete Lizenz. Damit bricht TayPE neue Bahnen, und Bugs werden erschlagen.",
            "price-personal-title": "Privat",
            "moonbase-currency": "Zahlungswährung",
            "moonbase-buy": "Für {price} kaufen",
            "moonbase-view": "Preis in {currency} ansehen",
            "moonbase-unavailable": "Preis an der Kasse",
            "commercial-upgrade-owner": "Du hast schon eine Privatlizenz?",
            "commercial-upgrade": "Mit 50 % Rabatt zur gewerblichen Lizenz",
            "commercial-upgrade-note": "Melde dich an der Kasse mit deinem Moonbase-Konto an und prüfe vor dem Bezahlen, ob der Rabatt abgezogen wurde.",
            "commercial-upgrade-legacy": "Über Lemon Squeezy gekauft?",
            "commercial-upgrade-contact": "Schreib mir für das Upgrade.",
            "moonbase-accessibility-note": "Wenn der Preis zu hoch ist oder du anders bezahlen möchtest, schreib mir.",
            "price-personal-note": "Einmalkauf",
            "price-personal-feature-1": "Vollständige Anwendung, alle Funktionen",
            "price-personal-feature-2": "2 Hauptversionen (Eras) mit enthaltenen Updates",
            "price-personal-feature-3": "Nichtkommerzielle Nutzung, auch nicht monetarisierte Veröffentlichungen",
            "price-personal-feature-4": "Uneingeschränkte Nutzung der Stock-Plugins von TayPE in anderen DAWs",
            "price-commercial-title": "Gewerblich",
            "price-commercial-note": "Einmalkauf",
            "price-commercial-feature-1": "Vollständige Anwendung, alle Funktionen",
            "price-commercial-feature-2": "2 Hauptversionen (Eras) mit enthaltenen Updates",
            "price-commercial-feature-3": "Kommerzielle Veröffentlichungen, monetarisierte Releases und Kundenarbeit",
            "price-commercial-feature-4": "Uneingeschränkte Nutzung der Stock-Plugins von TayPE in anderen DAWs",
            "education-heading": "Bildung",
            "education-copy": "Kostenlos für Studierende und Lehrende. Schreib uns für einen Rabattcode.",
            "education-instagram": "Instagram \u2192",
            "education-reddit": "Reddit \u2192",
            "accessibility-note": "Schreib mir, wenn unsere Preise dein Budget übersteigen, du über eine andere Zahlungsart sprechen oder von Privat auf Gewerblich wechseln möchtest.",
            "pricing-cadence-note": "Major-Versionen (Eras) erscheinen typischerweise in einem jährlichen Rhythmus.\n\nDie neueste Era erhält neue Funktionen. Die vorherige Era bleibt im Long Term Support (LTS), mit Wartungs- und Fehlerbehebungs-Releases.\n\nDeine Lizenz umfasst die aktuelle Era und die nächste, normalerweise also 2 Jahre Funktionsupdates und 3 Jahre Wartungsabdeckung.\n\nWenn du dich für ein kostenpflichtiges Upgrade entscheidest, erhältst du als bestehender Nutzer einen deutlichen Rabatt, egal von welcher früheren Version du wechselst.",
            "pricing-ownership-note": "Deine lizenzierten Eras bleiben deine. Sie funktionieren weiter, auch wenn der Supportzeitraum endet.",
            "tape-sessions-heading": "Tape Sessions",
            "tape-sessions-load": "Playlist laden",
            "tape-sessions-notice": "Beim Laden der Playlist wird eine Verbindung zu YouTube hergestellt. Google kann Cookies und Browserspeicher verwenden, wenn du den Player nutzt.",
            "tape-sessions-youtube": "Auf YouTube ansehen →",

            "download-heading": "Los geht's",
            "download-copy": "Teste TayPE vom ersten Tag an mit allen Funktionen. Nach 30 Tagen bleibt TayPE voll funktionsfähig und erinnert dich regelmäßig daran, eine Lizenz zu kaufen.",
            "download-apply": "Jetzt herunterladen",
            "download-release-notes": "Versionshinweise",
            "community-heading": "Community & Support",
            "saying-heading": "Stimmen zu TayPE",
            "saying-trustpilot": "Bewertungen auf Trustpilot lesen",
            "community-card-1-title": "Wissensbasis",
            "community-card-1-body": "Benutzerhandbuch und Referenzdokumentation. Alles, was du zum Einstieg und für den Tiefgang brauchst.",
            "community-card-1-link": "Das Handbuch lesen \u2192",
            "community-card-1-pdf": "PDF herunterladen (auf Englisch) \u2192",
            "community-card-2-title": "Beta-Programm",
            "community-card-2-body": "Frühe Builds und Release Candidates, bevor der öffentliche Download wechselt.",
            "community-card-2-link": "Am Beta-Programm teilnehmen \u2192",
            "community-card-3-title": "Kontakt aufnehmen",
            "community-card-3-body": "Bug, Frage, oder einfach Hallo sagen? Schreib uns - anonym ist okay, aber lass deine E-Mail da, wenn du eine Antwort möchtest.",
            "community-card-3-link": "Kontakt aufnehmen \u2192",
            "community-card-4-title": "Mitverfolgen",
            "community-card-4-body": "Entwicklungs-Updates, Studiosessions und Blicke hinter die Kulissen bei Ruminant Audio Works.",
            "community-card-4-instagram": "Instagram \u2192",
            "community-card-4-youtube": "YouTube \u2192",
            "community-card-4-reddit": "Reddit \u2192",
            "community-card-4-discord": "Discord \u2192",
            "community-card-4-bluesky": "Bluesky \u2192",
            "footer-docs": "Docs",
            "footer-affiliates": "Partnerprogramm",
            "footer-terms": "T&Cs",
            "footer-privacy": "Datenschutz",
            "footer-site-data": "Cookie-Richtlinie",
            "footer-copy": "\u00a9 2026 Ruminant Audio Works. TayPE ist ein Produkt von Ruminant Audio Works Ltd. Company No. 16978494. Registered in England and Wales."
        },
        html: {
            "a11y-copy": "<strong>Handwerk braucht Zugang.</strong> <strong>Barrierefreiheit ist kein Feature. Sie ist ein Fundament.</strong> Denn die Oberfläche muss Musikerinnen und Musiker dort abholen, wo sie sind. TayPE strebt durchgängig WCAG 2.2 AA an. Hochkontrast-Modus mit 15:1+ Textverhältnis. Jeder Zustand wird über Form und Icon vermittelt, nie nur über Farbe. Tastenkürzel für jede Aktion. Für nicht-visuelle Workflows ist MCP über Claude oder Codex das primäre Interface - Sprachsteuerung inklusive. Native Screenreader-Unterstützung ist für Version 2 geplant.",
        },
        attrs: {
            "nav-account": { title: "Öffnet sich in einem neuen Tab" },
            "nav-logo": { alt: "TayPE-Logo" },
            "hero-logo": { alt: "TayPE-Spulenlogo" },
            "screenshot-tape": { alt: "TayPE tape machine - reel-to-reel tape transport above multitrack mixer channels" },
            "screenshot-1": { alt: "TayPE mixer - multi-track channel strips with modelled preamps, EQ, compressor, inserts, and faders" },
            "screenshot-2": { alt: "TayPE arranger - clips arranged across tracks with track headers and transport controls" },
            "screenshot-laforge": { alt: "TayPE LaForgé mastering view - limiter, loudness statistics, loudness graph, stereo tools, mixer channels, and master bus" },
        },
        gregisms: [
            "Du wirst alles besitzen und glücklich sein",
            "Leg dich auf den Take fest",
            "Hör auf zu schrauben. Fang an fertig zu werden",
            "Das rote Licht ist dein Freund",
            "Wenn es gut klingt, könnte es gut sein. Mach dir einen Tee und komm noch mal darauf zurück",
            "Druck es raus. Weitergehen",
            "Gefühl ist kein Plugin-Parameter",
            "Der beste Kompressor ist Commitment",
            "Dem Song ist deine Signalkette egal",
            "Hör auf mit Solo. Fang an zuzuhören",
            "hör nicht mit den Augen",
            "Ein großartiger Song, schlecht aufgenommen, schlägt einen schlechten Song, perfekt aufgenommen",
            "Der Mute-Schalter ist das mächtigste Werkzeug in deinem Rack",
            "Bounce es. Benenn es. Vergiss es",
            "Wenn du es in Mono nicht hörst, existiert es nicht",
            "Zu einem Phasenkorrelationsmesser hat noch nie jemand getanzt",
            "Präsenz vor Politur",
            "Die Aufnahmetaste ist kein Vorschlag",
            "Du mischst nicht. Du weichst dem Fertigwerden aus",
            "Schick den Rough Mix raus",
            "Drei Mikros und ein guter Raum schlagen zweiunddreißig Plugins",
            "Archivieren ist keine Prokrastination. Es ist eine Entscheidung",
            "Das beste EQ ist das Arrangement",
            "Dein Referenztrack belügt dich. Vertraue deinen Ohren",
            "Weniger Spuren, mehr Wahrheit",
            "Der Klick macht nicht den Groove. Das macht der Drummer",
            "Wenn es mehr als drei Plugins braucht, ist die Quelle falsch",
            "Mach die Platte",
            "Mach den Browser zu, kauf den Kram nicht und mach die Platte fertig",
            "Macht es die Platte?",
            "Es sind die Regler, die du nicht drehst",
            "Mono ist das neue Stereo",
            "Schlangenöl?",
            "Weiterdrücken!",
            "Lass uns loslegen",
            "Lass uns anfangen",
            "Jetzt mit extra Schrauben und Rost",
            "Läuft ganz wunderbar",
            "Wo willst du mit dem Stem-Splitter hin? Das ist meine Kickdrum",
            "Nur noch ein hauchdünnes Plugin, dann bin ich gut",
            "der absolute Gamechanger-Cheatcode, von dem die Profis nicht wollen, dass du ihn kennst",
            "Premium-Abo enthält jetzt legit Bio-Mojo aus zweifelhafter Herkunft",
            "4 Plugins max, sonst stimmt die Quelle nicht",
            "Die Witterung hat Captain Oates erledigt",
            "jetzt mit 260 % mehr Cowbell",
            "der geht bis elf",
            "Hab die ganze Zeit eine gute Zeit",
            "Die Kritik sagte, dieser Mix sei ein Triumph der Mittelmäßigkeit",
            "Auf Quantenebene ist analog einfach digital",
            "Jetzt mit extra Love Supreme",
            "John Coltrane",
            "Immer 24 Stunden von Tulsa entfernt",
            "160 % mehr Justified and Ancient",
            "90 % weniger Gerede, 95 % mehr Action",
            "Die DAWlose DAW",
            "Mama hat gesagt, es würde solche Tage geben",
            "dein Fader ist das beste Plugin",
            "irgendwo in diesem Code steckt ein kleiner Steinkreis",
            "hau ab!",
            "UVP Sechs Trillionen Dollar",
            "Passt gut zu Tee und Keksen",
            "Ruhm bedeutet einfach, dass viele, viele Leute wissen, dass es dich gibt, jetzt mach die Platte",
            "spür den Drop",
            "lass den Druck los",
            "ehrlich, ich würde es dir sagen, wenn das bezahlte Werbung wäre",
            "E.T might phone home - TayPE won't",
            "Eine Veränderung wird kommen",
            "Flooping the pig since '76",
            "now loading your unfinished biz",
            "Plugmaxxing ist so anstrengend",
            "Finde heraus, wer du bist, und mach es mit Absicht",
            "Es kostet verdammt viel CPU, so billig zu klingen",
            "Drei Mikrofone und die Wahrheit",
            "Takes sind billig, wie Tränen im Regen",
            "Direkt aus Plumpton",
            "Steh dir nicht selbst im Weg und mach das Ding"
        ]
    },
    "es-es": {
        lang: "es-ES",
        fontMode: "sans",
        quoteOpen: "\u00ab",
        quoteClose: "\u00bb",
        title: "TayPE - Vieja escuela, nuevos trucos",
        metaDescription: "TayPE es una DAW multipista para músicos que quieren terminar discos, no pelear con el software. Objetivo: WCAG 2.2 AA. Nativo MCP - Claude o Codex (con voz) es la interfaz no visual principal. macOS.",
        ogTitle: "TayPE - Haz el disco",
        ogDescription: "Recupera el ritmo creativo, con un DAW diferente",
        text: {
            "lang-switch-label": "Idioma",
            "lang-switch-go": "Ir",
            "skip-link": "Saltar al contenido",
            "nav-features": "Funciones",
            "nav-docs": "Docs",
            "nav-community": "Comunidad",
            "nav-saying": "Testimonios",
            "nav-made-in-taype": "Made in Taype",
            "nav-pricing": "Comprar",
            "sale-name": "Rebajas de enero",
            "sale-saving": "25 % de descuento",
            "sale-use": "Usa el código",
            "sale-buy": "Comprar ahora",
            "nav-download-link": "Descargar",
            "nav-account-label": "Mi cuenta",
            "hero-descriptor": "DAW multipista para macOS",
            "hero-tagline-text": "Recupera el ritmo creativo,\ncon un DAW diferente",
            "hero-manifesto-heading": "Vieja escuela, nuevos trucos",
            "hero-manifesto-copy-1": "El DAW TayPE toma el lenguaje familiar del estudio de grabación analógico y lo reconstruye para un mundo digital. Las decisiones técnicas fundamentales ya están tomadas, para que todo suene vivo desde el primer momento. Puedes concentrarte en hacer el disco, sin explorar las profundidades de paneles y menús. Usa TayPE junto a tu DAW habitual, o haz todo el disco aquí.",
            "hero-manifesto-copy-2": "TayPE da prioridad al audio al trabajar con instrumentos de software y hardware, con el MIDI integrado en el clip de audio, siempre a mano si hace falta repetir algo rápidamente. Y está diseñado para conectarse abiertamente con otras herramientas inteligentes, en lugar de intentar sustituir el elemento humano.",
            "hero-cta": "A grabar",
            "hero-platform": "macOS Monterey+ \u00b7 Nativo en Apple Silicon + Intel \u00b7 Host VST3",
            "tone-heading": "Arquitectura de tono",
            "tone-intro-1": "TayPE no es un mezclador digital plano. Cada canal puede pasar por una etapa de preamplificador modelada - carácter de hardware real capturado por Neural Amp Modeler y aplicado en la fuente. En el bus de mezcla, un motor de sumas modelado añade saturación, cohesión y empuje al estilo de consola.",
            "tone-intro-2": "La emulación de consola funciona directamente en el motor de audio de TayPE con latencia ultrabaja. Los plug-ins son opcionales y puedes añadir tus favoritos.",
            "tone-kicker": "Primero el oficio. El tono en el centro.",
            "philosophy-heading": "Haz el disco",
            "philosophy-copy-1": "Taylor's Performance Environment existe para ayudarte a hacer el disco, no a ahogarte en opciones infinitas. Una DAW multipista con todas las funciones y alma de grabadora de cinta.\nConstruida alrededor del flujo y la sensación de una gran consola de mezclas.\nMenos modos, menos menús, más música.",
            "screenshots-tape-heading": "The Tape",
            "screenshots-heading": "La consola de mezclas",
            "screenshots-arranger-heading": "The Arranger",
            "arranger-flow-heading": "Hecho para terminar discos, no solo bosquejar ideas",
            "arranger-flow-copy-1": "El arranger de TayPE es deliberadamente ligero, pero no es un juguete. Edita audio directamente en la línea de tiempo con la velocidad y precisión que exigen los flujos de grabación profesionales, sin quedar enterrado bajo ventanas, diálogos y configuración interminable. El foco está en terminar discos, no en administrar software.",
            "arranger-flow-copy-2": "Graba instrumentos software como audio manteniendo la interpretación MIDI original adjunta debajo. Cambia notas, timing o instrumentación más tarde si lo necesitas. Comprométete con el sonido sin comprometerte para siempre.",
            "arranger-flow-copy-3": "Si Melodyne está instalado, la edición de afinación está disponible donde la necesites. Abre cualquier clip y empieza a trabajar - sin pistas dedicadas, gestión de plugins ni ritual de configuración. TayPE también incluye el perfil de atajos «Industry Standard» para productores cuyo wetware ya está mapeado a Pro Tools, ayudando a que las manos expertas se sientan en casa desde el primer día.",
            "arranger-flow-kicker": "Captura el sonido que inspiró la toma.",
            "screenshots-laforge-heading": "LaForgé",
            "finish-heading": "Termina sin salir del flujo",
            "finish-kicker": "Mira. Escucha. Ajusta. Termina.",
            "finish-copy": "LaForgé es una sala de acabado y una ventana a tu mezcla. La última milla es donde muchos discos se atascan. A medida que sube la sonoridad y se acerca la meta, las mezclas sometidas a presión empiezan a revelar lo que realmente hay. LaForgé te ayuda a descubrir lo que está ahí de verdad, seguir conectado con la música y tomar las decisiones finales que convierten una mezcla en un disco.",
            "a11y-heading": "Primero el oficio. Accesible desde el diseño.",
            "pricing-heading": "Precios",
            "affiliate-consent-title": "Apoya a quien te envió aquí",
            "affiliate-consent-copy": "¿Podemos guardar este código de recomendación en una cookie durante 90 días? Si compras TayPE, enviaremos el código a Moonbase para que la persona que te lo recomendó pueda recibir una comisión. El precio no cambia.",
            "affiliate-consent-details": "Cómo funciona el seguimiento de afiliados",
            "affiliate-consent-allow": "Permitir seguimiento de afiliado",
            "affiliate-consent-decline": "Continuar sin seguimiento",
            "affiliate-consent-error": "No se pudo activar el seguimiento de afiliado. Puedes continuar sin él.",
            "price-personal-try-first": "Descarga TayPE y pruébalo antes de comprar.",
            "price-commercial-try-first": "Descarga TayPE y pruébalo antes de comprar.",
            "demo-heading": "El trato es así.",
            "demo-trust-1": "Sin suscripciones",
            "demo-trust-2": "Sin activación online",
            "demo-trust-3": "Sin phone home",
            "demo-trust-4": "Nada bloquea tus sesiones",
            "demo-connector": "Prueba TayPE a fondo. Si se convierte en parte de tu forma de hacer música, compra una licencia perpetua. Así TayPE sigue abriendo camino y aplastando bugs.",
            "price-personal-title": "Personal",
            "moonbase-currency": "Moneda de pago",
            "moonbase-buy": "Comprar por {price}",
            "moonbase-view": "Ver precio en {currency}",
            "moonbase-unavailable": "Ver al pagar",
            "commercial-upgrade-owner": "¿Ya tienes la licencia personal?",
            "commercial-upgrade": "Pasa a la licencia comercial con un 50 % de descuento",
            "commercial-upgrade-note": "Inicia sesión con tu cuenta de Moonbase al tramitar el pedido y comprueba el descuento antes de pagar.",
            "commercial-upgrade-legacy": "¿Compraste en Lemon Squeezy?",
            "commercial-upgrade-contact": "Escríbeme para cambiar de licencia.",
            "moonbase-accessibility-note": "Si el precio se sale de tu presupuesto o prefieres pagar de otra forma, escríbeme.",
            "price-personal-note": "pago único",
            "price-personal-feature-1": "Aplicación completa, todas las funciones",
            "price-personal-feature-2": "2 versiones mayores (Eras) de actualizaciones incluidas",
            "price-personal-feature-3": "Uso no comercial, incluida la publicación sin monetización",
            "price-personal-feature-4": "Uso sin restricciones de los plugins stock de TayPE en otros DAW",
            "price-commercial-title": "Comercial",
            "price-commercial-note": "pago único",
            "price-commercial-feature-1": "Aplicación completa, todas las funciones",
            "price-commercial-feature-2": "2 versiones mayores (Eras) de actualizaciones incluidas",
            "price-commercial-feature-3": "Publicación comercial, lanzamientos monetizados y trabajo para clientes",
            "price-commercial-feature-4": "Uso sin restricciones de los plugins stock de TayPE en otros DAW",
            "education-heading": "Educación",
            "education-copy": "Gratis para estudiantes y docentes. Escríbenos para conseguir un código de descuento.",
            "education-instagram": "Instagram \u2192",
            "education-reddit": "Reddit \u2192",
            "accessibility-note": "Escríbeme si nuestros precios quedan fuera de tu alcance, si quieres hablar de otra forma de pago o si quieres pasar de Personal a Comercial.",
            "pricing-cadence-note": "Las versiones mayores (Eras) se publican normalmente con cadencia anual.\n\nLa Era más reciente recibe funciones nuevas. La Era anterior permanece en Long Term Support (LTS), con versiones de mantenimiento y corrección de bugs.\n\nTu licencia incluye la Era actual y la siguiente, normalmente 2 años de actualizaciones de funciones y 3 años de cobertura de mantenimiento.\n\nLos usuarios actuales reciben un descuento importante si optan por una actualización de pago desde cualquier versión anterior.",
            "pricing-ownership-note": "Tus Eras con licencia siguen siendo tuyas. No dejan de funcionar cuando termina la cobertura de soporte.",
            "tape-sessions-heading": "Sesiones Tape",
            "tape-sessions-load": "Cargar la lista de reproducción",
            "tape-sessions-notice": "Al cargar la lista de reproducción, se establece una conexión con YouTube. Google puede usar cookies y el almacenamiento del navegador cuando utilizas el reproductor.",
            "tape-sessions-youtube": "Ver en YouTube →",

            "download-heading": "A grabar",
            "download-copy": "Prueba todas las funciones de TayPE desde el primer día. Pasados 30 días, TayPE sigue funcionando con todas sus funciones y te recuerda regularmente que compres una licencia.",
            "download-apply": "Descargar ahora",
            "download-release-notes": "Notas de la versión",
            "community-heading": "Comunidad y soporte",
            "saying-heading": "Testimonios",
            "saying-trustpilot": "Leer opiniones en Trustpilot",
            "community-card-1-title": "Base de conocimiento",
            "community-card-1-body": "Guía de usuario y documentación de referencia. Todo lo que necesitas para empezar y profundizar.",
            "community-card-1-link": "Leer el manual de verdad \u2192",
            "community-card-1-pdf": "Descargar el PDF (en inglés) \u2192",
            "community-card-2-title": "Programa beta",
            "community-card-2-body": "Builds tempranas y release candidates antes de que cambie la descarga pública.",
            "community-card-2-link": "Unirse al programa beta \u2192",
            "community-card-3-title": "Contacta con nosotros",
            "community-card-3-body": "¿Un bug, una pregunta, o solo quieres saludar? Escríbenos - anónimo está bien, pero deja tu correo si quieres respuesta.",
            "community-card-3-link": "Contactar \u2192",
            "community-card-4-title": "Seguir el proyecto",
            "community-card-4-body": "Actualizaciones de desarrollo, sesiones de estudio y detrás de cámaras de Ruminant Audio Works.",
            "community-card-4-instagram": "Instagram \u2192",
            "community-card-4-youtube": "YouTube \u2192",
            "community-card-4-reddit": "Reddit \u2192",
            "community-card-4-discord": "Discord \u2192",
            "community-card-4-bluesky": "Bluesky \u2192",
            "footer-docs": "Docs",
            "footer-affiliates": "Afiliados",
            "footer-terms": "T&Cs",
            "footer-privacy": "Privacidad",
            "footer-site-data": "Política de cookies",
            "footer-copy": "\u00a9 2026 Ruminant Audio Works. TayPE es un producto de Ruminant Audio Works Ltd. Company No. 16978494. Registered in England and Wales."
        },
        html: {
            "a11y-copy": "<strong>El oficio requiere acceso.</strong> <strong>La accesibilidad no es una función. Es un cimiento.</strong> Porque la interfaz debe encontrarse con los músicos donde están. TayPE apunta a WCAG 2.2 AA en todo. Modo de alto contraste con ratios de texto 15:1+. Cada estado se transmite con forma e icono, nunca solo con color. Atajos de teclado para cada acción. Para flujos no visuales, MCP a través de Claude o Codex es la interfaz principal - control por voz incluido. La compatibilidad nativa con lectores de pantalla está prevista para la versión 2.",
        },
        attrs: {
            "nav-account": { title: "Se abre en una pestaña nueva" },
            "nav-logo": { alt: "Logo de TayPE" },
            "hero-logo": { alt: "Logo de carrete de TayPE" },
            "screenshot-tape": { alt: "TayPE tape machine - reel-to-reel tape transport above multitrack mixer channels" },
            "screenshot-1": { alt: "TayPE mixer - multi-track channel strips with modelled preamps, EQ, compressor, inserts, and faders" },
            "screenshot-2": { alt: "TayPE arranger - clips arranged across tracks with track headers and transport controls" },
            "screenshot-laforge": { alt: "TayPE LaForgé mastering view - limiter, loudness statistics, loudness graph, stereo tools, mixer channels, and master bus" },
        },
        gregisms: [
            "Lo tendrás todo y serás feliz",
            "Comprométete con la toma",
            "Deja de retocar. Empieza a terminar",
            "La luz roja es tu amiga",
            "Si suena bien, puede que esté bien. Ve a tomarte un té y vuelve luego",
            "Imprímelo. Sigue adelante",
            "El feeling no es un parámetro de plugin",
            "El mejor compresor es el compromiso",
            "A la canción le da igual tu cadena de señal",
            "Deja de poner solo. Empieza a escuchar",
            "no escuches con los ojos",
            "Una gran canción mal grabada le gana a una mala canción grabada perfectamente",
            "El botón de mute es la herramienta más potente de tu rack",
            "Rebótalo. Nómbralo. Olvídalo",
            "Si no lo oyes en mono, no existe",
            "Nadie ha bailado jamás con un medidor de correlación de fase",
            "Presencia antes que pulido",
            "El botón de grabar no es una sugerencia",
            "No estás mezclando. Estás evitando terminar",
            "Saca la mezcla preliminar",
            "Tres micros y una buena sala valen más que treinta y dos plugins",
            "Archivar no es procrastinar. Es decidir",
            "El mejor EQ es el arreglo",
            "Tu pista de referencia te está mintiendo. Confía en tus oídos",
            "Menos pistas, más verdad",
            "El clic no hace el groove. Lo hace el batería",
            "Si necesita más de tres plugins, la fuente está mal",
            "Haz el disco",
            "cierra el navegador, no 'le des al gatillo' con ese equipo y termina el disco",
            "¿Hace el disco?",
            "Son los mandos que no tocas",
            "El mono es el nuevo estéreo",
            "¿Aceite de serpiente?",
            "¡Sigue empujando!",
            "Vamos a ello",
            "Vamos a empezar",
            "Ahora con más tornillos y óxido",
            "Va de maravilla",
            "¿Adónde vas con ese separador de stems? Ese es mi bombo",
            "Solo un plugin más, finito como una oblea, y ya estaré bien",
            "el truco definitivo que los pros no quieren que conozcas",
            "el plan premium ahora incluye mojo orgánico legítimo de una procedencia dudosa",
            "4 plugins máximo o la fuente está mal",
            "La exposición fue lo que acabó con el capitán Oates",
            "ahora con 260% más cowbell",
            "este llega hasta once",
            "Pásalo bien todo el tiempo",
            "La reseña dijo que esta mezcla era un triunfo de la mediocridad",
            "A nivel cuántico lo analógico no es más que digital",
            "Ahora con más Love Supreme",
            "John Coltrane",
            "Siempre a 24 horas de Tulsa",
            "160 % más justificado y antiguo",
            "90 % menos conversación, 95 % más acción",
            "La DAW sin DAW",
            "mamá dijo que habría días así",
            "tu fader es el mejor plugin",
            "en algún lugar de este código hay un pequeño henge",
            "¡largo de aquí!",
            "PVP Seis Trillones de Dólares",
            "Marida bien con tés y galletas",
            "La fama es simplemente que mucha, mucha gente sepa que existes, ahora haz ese disco",
            "siente el drop",
            "libera la presión",
            "en serio, te lo diría si esto fuera una promo pagada",
            "E.T might phone home - TayPE won't",
            "Un cambio va a llegar",
            "Flooping the pig since '76",
            "now loading your unfinished biz",
            "El plugmaxxing agota tanto",
            "Averigua quién eres y hazlo a propósito",
            "Cuesta mucha CPU sonar así de barato",
            "Tres micros y la verdad",
            "Las tomas son baratas, como lágrimas en la lluvia",
            "Directo desde Plumpton",
            "Quítate de tu propio camino y haz la cosa"
        ]
    },
    "is-is": {
        lang: "is-IS",
        fontMode: "sans",
        quoteOpen: "\u201e",
        quoteClose: "\u201c",
        title: "TayPE - Gamli skólinn, ný brögð",
        metaDescription: "TayPE er fjölrásar DAW fyrir tónlistarmenn sem vilja klára plötur, ekki berjast við hugbúnað. Markmið WCAG 2.2 AA. MCP-innfæddur - Claude eða Codex (með röddu) er aðalviðmót án sjónar. macOS.",
        ogTitle: "TayPE - Gerðu plötuna",
        ogDescription: "Finndu flæðið aftur, með annars konar DAW",
        text: {
            "lang-switch-label": "Tungumál",
            "lang-switch-go": "Áfram",
            "skip-link": "Fara í efni",
            "nav-features": "Eiginleikar",
            "nav-docs": "Skjöl",
            "nav-community": "Samfélag",
            "nav-saying": "Umsagnir",
            "nav-made-in-taype": "Made in Taype",
            "nav-pricing": "Kaupa",
            "sale-name": "Janúarútsala",
            "sale-saving": "25% afsláttur",
            "sale-use": "Notaðu kóðann",
            "sale-buy": "Kaupa núna",
            "nav-download-link": "Sækja",
            "nav-account-label": "Minn aðgangur",
            "hero-descriptor": "Fjölrása DAW fyrir macOS",
            "hero-tagline-text": "Finndu flæðið aftur,\nmeð annars konar DAW",
            "hero-manifesto-heading": "Gamli skólinn, ný brögð",
            "hero-manifesto-copy-1": "TayPE tekur kunnuglegt tungumál hliðræna upptökuversins og endurbyggir það fyrir stafrænan heim. Mikilvægu tæknilegu ákvarðanirnar hafa þegar verið teknar, svo hljóðið lifnar við strax frá byrjun. Þú getur einbeitt þér að því að gera plötuna í stað þess að kafa um stjórnborð og valmyndir. Notaðu TayPE samhliða DAW-forritinu þínu, eða gerðu alla plötuna hér.",
            "hero-manifesto-copy-2": "TayPE setur hljóðið í fyrsta sæti þegar unnið er með hugbúnaðarhljóðfæri og vélbúnaðarhljóðfæri. MIDI er innbyggt í hljóðbútinn og alltaf við höndina ef endurtaka þarf eitthvað í flýti. Og TayPE er hannað til að tengjast öðrum snjöllum verkfærum á opinn hátt, í stað þess að reyna að koma í stað mannlega þáttarins.",
            "hero-cta": "Til verks",
            "hero-platform": "macOS Monterey+ \u00b7 Innbyggt fyrir Apple Silicon + Intel \u00b7 VST3 hýsing",
            "tone-heading": "Hljóðarkitektúr",
            "tone-intro-1": "TayPE er ekki flatur stafrænn hljóðblandari. Hver rás getur farið í gegnum líkanaðan formagnara-stig - raunverulegur vélbúnaðarkarakter, fanginn af Neural Amp Modeler og lagður á við upptökurás. Á blöndunarbusinum bætir líkönuð summuvél við konsólkaraktermettun, samheldni og drifkraft.",
            "tone-intro-2": "Konsólhermunin keyrir beint í hljóðvél TayPE með afar lítilli töf. Viðbætur eru valfrjálsar og þú getur notað þær sem þér líkar best.",
            "tone-kicker": "Handverkið fyrst. Hljóðið í kjarnanum.",
            "philosophy-heading": "Gerðu plötuna",
            "philosophy-copy-1": "Taylor's Performance Environment er til að hjálpa þér að gera plötuna, ekki sökkva í endalausa valkosti. Fjölrása DAW með fullri virkni og sál segulbandstækis.\nByggð í kringum flæði og tilfinningu frábærs hljóðblöndunarborðs.\nFærri hamir, færri valmyndir, meiri tónlist.",
            "screenshots-tape-heading": "The Tape",
            "screenshots-heading": "Mixunarborðið",
            "screenshots-arranger-heading": "The Arranger",
            "arranger-flow-heading": "Byggt til að klára plötur, ekki bara skissa hugmyndir",
            "arranger-flow-copy-1": "Arranger TayPE er meðvitað einfaldur, en hann er ekki leikfang. Breyttu hljóði beint á tímalínunni með þeim hraða og nákvæmni sem fagleg upptökuvinnuflæði krefjast, án þess að týnast í gluggum, samtölum og endalausum stillingum. Áherslan er á að klára plötur, ekki stjórna hugbúnaði.",
            "arranger-flow-copy-2": "Taktu hugbúnaðarhljóðfæri upp sem hljóð og haltu upprunalega MIDI-flutningnum tengdum undir. Breyttu nótum, tímasetningu eða hljóðfærum síðar ef þú þarft. Skuldbittu þig við hljóðið án þess að skuldbinda þig að eilífu.",
            "arranger-flow-copy-3": "Ef Melodyne er uppsett er tónhæðarvinnsla tiltæk hvar sem þú þarft á henni að halda. Opnaðu hvaða klippu sem er og byrjaðu að vinna - engar sérstakar rásir, engin viðbótastjórnun eða uppsetningarathöfn. TayPE inniheldur líka „Industry Standard“ flýtilyklasniðið fyrir pródúsenta sem hafa þegar kortlagt wetware sitt yfir á Pro Tools, sem hjálpar vönum höndum að líða heima frá fyrsta degi.",
            "arranger-flow-kicker": "Fangaðu hljóðið sem kveikti tökuna.",
            "screenshots-laforge-heading": "LaForgé",
            "finish-heading": "Klára án þess að rjúfa flæðið",
            "finish-kicker": "Sjáðu. Hlustaðu. Stilltu. Kláraðu.",
            "finish-copy": "LaForgé er lokavinnsluherbergi og gluggi inn í mixið þitt. Síðasti spölurinn er þar sem margar plötur stöðvast. Þegar hljóðstyrkurinn hækkar og marklínan nálgast fara mix undir álagi að sýna hvað er raunverulega þar. LaForgé hjálpar þér að afhjúpa það sem er raunverulega til staðar, halda tengingu við tónlistina og taka síðustu ákvarðanirnar sem breyta mixi í plötu.",
            "a11y-heading": "Handverkið fyrst. Aðgengilegt frá upphafi.",
            "pricing-heading": "Verð",
            "affiliate-consent-title": "Styðja þann sem vísaði þér hingað",
            "affiliate-consent-copy": "Megum við vista þennan tilvísunarkóða í vafraköku í 90 daga? Ef þú kaupir TayPE sendum við kóðann til Moonbase svo sá sem vísaði þér hingað geti fengið þóknun. Verðið helst óbreytt.",
            "affiliate-consent-details": "Hvernig tilvísunarrakning virkar",
            "affiliate-consent-allow": "Leyfa tilvísunarrakningu",
            "affiliate-consent-decline": "Halda áfram án rakningar",
            "affiliate-consent-error": "Ekki tókst að kveikja á tilvísunarrakningu. Þú getur haldið áfram án hennar.",
            "price-personal-try-first": "Sæktu TayPE og prófaðu áður en þú kaupir.",
            "price-commercial-try-first": "Sæktu TayPE og prófaðu áður en þú kaupir.",
            "demo-heading": "Hér er samningurinn.",
            "demo-trust-1": "Engar áskriftir",
            "demo-trust-2": "Engin virkjun á netinu",
            "demo-trust-3": "Ekkert phone home",
            "demo-trust-4": "Ekkert læsir setunum þínum",
            "demo-connector": "Prófaðu TayPE almennilega. Ef það verður hluti af því hvernig þú gerir tónlist, keyptu varanlegt leyfi. Það heldur TayPE að ryðja brautir og kremja villur.",
            "price-personal-title": "Einstaklingar",
            "moonbase-currency": "Gjaldmiðill",
            "moonbase-buy": "Kaupa á {price}",
            "moonbase-view": "Sjá verð í {currency}",
            "moonbase-unavailable": "Sjá verð við greiðslu",
            "commercial-upgrade-owner": "Ertu nú þegar með einstaklingsleyfi?",
            "commercial-upgrade": "Uppfærðu í atvinnuleyfi með 50% afslætti",
            "commercial-upgrade-note": "Skráðu þig inn á Moonbase-reikninginn þinn við greiðslu og athugaðu hvort afslátturinn hafi verið dreginn frá áður en þú borgar.",
            "commercial-upgrade-legacy": "Keyptirðu í gegnum Lemon Squeezy?",
            "commercial-upgrade-contact": "Sendu mér línu til að uppfæra leyfið.",
            "moonbase-accessibility-note": "Ef verðið er of hátt eða þú vilt greiða með öðrum hætti skaltu hafa samband.",
            "price-personal-note": "eitt skipti",
            "price-personal-feature-1": "Fullt forrit, allir eiginleikar",
            "price-personal-feature-2": "2 aðalútgáfur (Eras) með inniföldum uppfærslum",
            "price-personal-feature-3": "Notkun í óviðskiptalegum tilgangi, þar á meðal útgáfa án tekjuöflunar",
            "price-personal-feature-4": "Ótakmörkuð notkun staðlaðra tengiforrita TayPE í öðrum DAW-forritum",
            "price-commercial-title": "Atvinnuleyfi",
            "price-commercial-note": "eitt skipti",
            "price-commercial-feature-1": "Fullt forrit, allir eiginleikar",
            "price-commercial-feature-2": "2 aðalútgáfur (Eras) með inniföldum uppfærslum",
            "price-commercial-feature-3": "Útgáfa í viðskiptalegum tilgangi, tekjuöflun og vinna fyrir viðskiptavini",
            "price-commercial-feature-4": "Ótakmörkuð notkun staðlaðra tengiforrita TayPE í öðrum DAW-forritum",
            "education-heading": "Menntun",
            "education-copy": "Ókeypis fyrir nemendur og kennara. Sendu okkur skilaboð fyrir afsláttarkóða.",
            "education-instagram": "Instagram \u2192",
            "education-reddit": "Reddit \u2192",
            "accessibility-note": "Sendu mér línu ef þú hefur ekki efni á verðinu okkar, vilt ræða aðra greiðsluleið eða vilt uppfæra úr einstaklingsleyfi í atvinnuleyfi.",
            "pricing-cadence-note": "Stórar útgáfur (Eras) koma venjulega út með árlegri tíðni.\n\nNýjasta Era fær nýja eiginleika. Fyrri Era helst í Long Term Support (LTS), með viðhalds- og villuleiðréttingum.\n\nLeyfið þitt innifelur núverandi Era og þá næstu, yfirleitt 2 ár af eiginleikauppfærslum og 3 ár af viðhaldsumfjöllun.\n\nNúverandi notendur fá verulegan afslátt ef þeir kjósa að kaupa uppfærslu úr hvaða fyrri útgáfu sem er.",
            "pricing-ownership-note": "Útgáfurnar sem leyfið þitt nær yfir eru áfram þínar. Þær hætta ekki að virka þegar stuðningstímabilinu lýkur.",
            "tape-sessions-heading": "Tape Sessions",
            "tape-sessions-load": "Hlaða spilunarlista",
            "tape-sessions-notice": "Þegar þú hleður spilunarlistanum tengist vafrinn YouTube. Google kann að nota vafrakökur og geymslu vafrans þegar þú notar spilarann.",
            "tape-sessions-youtube": "Horfa á YouTube →",

            "download-heading": "Til verks",
            "download-copy": "Prófaðu alla eiginleika TayPE frá fyrsta degi. Eftir 30 daga heldur TayPE fullri virkni og minnir þig reglulega á að kaupa leyfi.",
            "download-apply": "Sækja núna",
            "download-release-notes": "Útgáfuupplýsingar",
            "community-heading": "Samfélag og stuðningur",
            "saying-heading": "Umsagnir",
            "saying-trustpilot": "Lesa umsagnir á Trustpilot",
            "community-card-1-title": "Þekkingargrunnur",
            "community-card-1-body": "Notendahandbók og tilvísunarskjöl. Allt sem þú þarft til að byrja og kafa dýpra.",
            "community-card-1-link": "Lesa handbókina \u2192",
            "community-card-1-pdf": "Sækja PDF (á ensku) \u2192",
            "community-card-2-title": "Betaforrit",
            "community-card-2-body": "Fáðu snemmútgáfur og útgáfukandidata áður en opinbera niðurhalið færist.",
            "community-card-2-link": "Taka þátt í betaforritinu \u2192",
            "community-card-3-title": "Hafðu samband",
            "community-card-3-body": "Villa, spurning, eða bara til að heilsa? Sendu okkur línu - nafnlaust er fínt, en skildu eftir netfangið þitt ef þú vilt svar.",
            "community-card-3-link": "Haf\u00f0u samband \u2192",
            "community-card-4-title": "Fylgjast með",
            "community-card-4-body": "Þróunaruppfærslur, stúdíólotur og bak við tjöldin hjá Ruminant Audio Works.",
            "community-card-4-instagram": "Instagram \u2192",
            "community-card-4-youtube": "YouTube \u2192",
            "community-card-4-reddit": "Reddit \u2192",
            "community-card-4-discord": "Discord \u2192",
            "community-card-4-bluesky": "Bluesky \u2192",
            "footer-docs": "Skjöl",
            "footer-affiliates": "Samstarf",
            "footer-terms": "T&Cs",
            "footer-privacy": "Persónuvernd",
            "footer-site-data": "Vefkökustefna",
            "footer-copy": "\u00a9 2026 Ruminant Audio Works. TayPE er vara frá Ruminant Audio Works Ltd. Company No. 16978494. Registered in England and Wales."
        },
        html: {
            "a11y-copy": "<strong>Iðn krefst aðgengis.</strong> <strong>Aðgengi er ekki eiginleiki. Það er grunnur.</strong>Því viðmótið verður að mæta tónlistarmönnum þar sem þeir eru. TayPE stefnir á WCAG 2.2 AA út um allt. Háskerpustilling með textahlutföll 15:1+. Hvert ástand er flutt með lögun og táknum, aldrei aðeins með lit. Lyklaborðstýra fyrir hverja aðgerð. Fyrir vinnuflæði án sjónar er MCP í gegnum Claude eða Codex aðalviðmótið - raddstýring innifalin. Innbyggður stuðningur við skjálesara er áætlaður í útgáfu 2.",
        },
        attrs: {
            "nav-account": { title: "Opnast í nýjum flipa" },
            "nav-logo": { alt: "TayPE merki" },
            "hero-logo": { alt: "TayPE spólu-merki" },
            "screenshot-tape": { alt: "TayPE tape machine - reel-to-reel tape transport above multitrack mixer channels" },
            "screenshot-1": { alt: "TayPE mixer - multi-track channel strips with modelled preamps, EQ, compressor, inserts, and faders" },
            "screenshot-2": { alt: "TayPE arranger - clips arranged across tracks with track headers and transport controls" },
            "screenshot-laforge": { alt: "TayPE LaForgé mastering view - limiter, loudness statistics, loudness graph, stereo tools, mixer channels, and master bus" },
        },
        gregisms: [
            "Þú munt eiga allt og vera sáttur",
            "Leggðu þig við tökuna",
            "Hættu að fikta. Byrjaðu að klára",
            "Rauða ljósið er vinur þinn",
            "Ef það hljómar vel gæti það verið gott. Fáðu þér tebolla og komdu svo aftur að þessu",
            "Prentaðu það. Haltu áfram",
            "Tilfinning er ekki plugin-breyta",
            "Besti compressorinn er skuldbinding",
            "Laginu er alveg sama um signal chain-ið þitt",
            "Hættu að solo-a. Byrjaðu að hlusta",
            "ekki hlusta með augunum",
            "Frábært lag tekið illa vinnur slakt lag tekið fullkomlega",
            "Mute-hnappurinn er öflugasta tólið í rekkanum þínum",
            "Bounce-aðu það. Nefndu það. Gleymdu því",
            "Ef þú heyrir það ekki í mono, þá er það ekki til",
            "Enginn hefur nokkru sinni dansað við phase correlation meter",
            "Nærvera fram yfir gljáa",
            "Record-hnappurinn er ekki tillaga",
            "Þú ert ekki að mixa. Þú ert að forðast að klára",
            "Sendu út rough mixið",
            "Þrír míkar og gott herbergi vinna þrjátíu og tvö plugin",
            "Archive er ekki frestun. Það er ákvörðun",
            "Besta EQ-ið er útsetningin",
            "Reference trackið þitt lýgur að þér. Treystu eyrunum þínum",
            "Færri spor, meiri sannleikur",
            "Klikkið býr ekki til groove-ið. Trommarinn gerir það",
            "Ef það þarf meira en þrjú plugin er upptakan röng",
            "Gerðu plötuna",
            "lokaðu vafranum, 'sláðu ekki til' með þessum gír og kláraðu plötuna",
            "Gerir þetta plötuna?",
            "Það eru hnapparnir sem þú snýrð ekki",
            "Mono er hið nýja stereo",
            "Snákaolía?",
            "Haltu áfram að ýta!",
            "Byrjum á þessu",
            "Byrjum",
            "Nú með fleiri skrúfum og ryði",
            "Gengur alveg prýðilega",
            "Hvert ertu að fara með þennan stem splitter? Þetta er bassatromman mín",
            "Bara eitt örþunnt plugin enn og þá verð ég góður",
            "algjör leikbreytandi svindlkóðinn sem proffarnir vilja ekki að þú vitir af",
            "premium áskriftin inniheldur nú legit lífrænt mojo frá vafasömum uppruna",
            "4 plugin í hámarki eða uppruninn er rangur",
            "Veðráttan var það sem endaði Captain Oates",
            "nú með 260% meiri kúabjöllu",
            "þessi fer upp í ellefu",
            "Skemmtu þér vel allan tímann",
            "Gagnrýnin sagði að þetta mix væri sigurför miðlungsmennskunnar",
            "Á skammtastigi er analog bara digital",
            "Nú með meira Love Supreme",
            "John Coltrane",
            "Alltaf 24 klukkustundum frá Tulsa",
            "160% meira réttlætt og fornt",
            "90% minna spjall, 95% meiri hasar",
            "Dawlausa DAW-in",
            "mamma sagði að það yrðu svona dagar",
            "faderinn þinn er besta pluginið",
            "einhvers staðar í þessum kóða er lítil henge",
            "stökk af!",
            "Leiðbeinandi verð Sex Kvintillión Dollara",
            "Fer vel með te og smákökur",
            "Frægð er bara margir, margir sem vita að þú ert til, gerðu nú plötuna",
            "finndu droppið",
            "slepptu þrýstingnum",
            "í alvöru, ég myndi segja þér ef þetta væri greidd auglýsing",
            "E.T might phone home - TayPE won't",
            "Breyting er á leiðinni",
            "Flooping the pig since '76",
            "now loading your unfinished biz",
            "Plugmaxxing er svo þreytandi",
            "Finndu út hver þú ert og gerðu það af ásetningi",
            "Það kostar fullt af CPU að hljóma svona ódýrt",
            "Þrír míkar og sannleikurinn",
            "Tökur eru ódýrar, eins og tár í rigningunni",
            "Beint frá Plumpton",
            "Farðu úr eigin leið og kláraðu hlutinn"
        ]
    },
    "nl-nl": {
        lang: "nl-NL",
        fontMode: "sans",
        quoteOpen: "\u201c",
        quoteClose: "\u201d",
        title: "TayPE - Oude school, nieuwe trucs",
        metaDescription: "TayPE is een multitrack-DAW voor muzikanten die platen willen afmaken, niet vechten met software. Mikken op WCAG 2.2 AA. MCP-native - Claude of Codex (met spraak) is de primaire niet-visuele interface. macOS.",
        ogTitle: "TayPE - Maak het record",
        ogDescription: "Vind je flow terug, met een ander soort DAW",
        text: {
            "lang-switch-label": "Taal",
            "lang-switch-go": "Ga",
            "skip-link": "Naar de inhoud",
            "nav-features": "Functies",
            "nav-docs": "Docs",
            "nav-community": "Gemeenschap",
            "nav-saying": "Ervaringen",
            "nav-made-in-taype": "Made in Taype",
            "nav-pricing": "Koop",
            "sale-name": "Januariactie",
            "sale-saving": "25% korting",
            "sale-use": "Met de code",
            "sale-buy": "Nu kopen",
            "nav-download-link": "Download",
            "nav-account-label": "Mijn account",
            "hero-descriptor": "Multitrack DAW voor macOS",
            "hero-tagline-text": "Vind je flow terug,\nmet een ander soort DAW",
            "hero-manifesto-heading": "Oude school, nieuwe trucs",
            "hero-manifesto-copy-1": "De DAW TayPE neemt de vertrouwde taal van de analoge opnamestudio en bouwt die opnieuw op voor een digitale wereld. De cruciale technische beslissingen zijn al genomen, zodat alles meteen levendig klinkt. Je kunt je richten op het maken van de plaat, zonder door de krochten van panelen en menu’s te struinen. Gebruik TayPE naast je bestaande DAW, of maak de hele plaat hier.",
            "hero-manifesto-copy-2": "TayPE kiest voor een audio-first-aanpak voor software- en hardware-instrumenten, met de MIDI ingebed in de audioclip, altijd binnen handbereik als er snel iets over moet. En TayPE is ontworpen om open verbinding te maken met andere intelligente tools, in plaats van te proberen het menselijke element te vervangen.",
            "hero-cta": "Laten we beginnen",
            "hero-platform": "macOS Monterey+ \u00b7 Native voor Apple Silicon + Intel \u00b7 VST3-host",
            "tone-heading": "Toonarchitectuur",
            "tone-intro-1": "TayPE is geen platte digitale mixer. Elk kanaal kan door een gemodelleerde preamp-trap lopen - echt hardware-karakter, gevangen door Neural Amp Modeler en toegepast bij de bron. Op de mix-bus voegt een gemodelleerde sumengine consoletypische saturatie, samenhang en drive toe.",
            "tone-intro-2": "De console-emulatie draait rechtstreeks in de audio-engine van TayPE met ultralage latency. Plug-ins zijn optioneel en je favorieten zijn welkom.",
            "tone-kicker": "Ambacht eerst. Toon in het hart.",
            "philosophy-heading": "Maak het record",
            "philosophy-copy-1": "Taylor's Performance Environment helpt je de plaat te maken, niet te verdrinken in eindeloze opties. Een volwaardige multitrack-DAW met het hart van een bandapparaat.\nGebouwd rond de flow en het gevoel van een geweldige mengtafel.\nMinder modi, minder menu's, meer muziek.",
            "screenshots-tape-heading": "The Tape",
            "screenshots-heading": "De mengconsole",
            "screenshots-arranger-heading": "The Arranger",
            "arranger-flow-heading": "Gebouwd om platen af te maken, niet alleen ideeën te schetsen",
            "arranger-flow-copy-1": "De arranger van TayPE is bewust lean, maar het is geen speelgoed. Bewerk audio direct op de tijdlijn met de snelheid en precisie die professionele opnameworkflows vragen, zonder begraven te raken onder vensters, dialogen en eindeloze configuratie. De focus ligt op platen afmaken, niet op software beheren.",
            "arranger-flow-copy-2": "Neem software-instrumenten op als audio terwijl de originele MIDI-performance eronder gekoppeld blijft. Verander later noten, timing of instrumentatie als dat nodig is. Commit aan het geluid zonder je voor altijd vast te leggen.",
            "arranger-flow-copy-3": "Als Melodyne is geïnstalleerd, is pitchbewerking beschikbaar waar je die nodig hebt. Open elke clip en begin te werken - geen speciale tracks, pluginbeheer of setup-ritueel. TayPE bevat ook het toetsprofiel “Industry Standard” voor producers wier wetware al aan Pro Tools is gekoppeld, waardoor ervaren handen zich vanaf dag één thuis voelen.",
            "arranger-flow-kicker": "Leg het geluid vast dat de take inspireerde.",
            "screenshots-laforge-heading": "LaForgé",
            "finish-heading": "Afronden zonder uit de flow te stappen",
            "finish-kicker": "Kijk. Luister. Stel bij. Maak af.",
            "finish-copy": "LaForgé is een afwerkingsruimte en een venster op je mix. De laatste meters zijn waar veel platen vastlopen. Terwijl de loudness omhoog komt en de finish nadert, beginnen gespannen mixen zichzelf te verraden. LaForgé helpt je te onthullen wat er echt zit, verbonden te blijven met de muziek en de laatste beslissingen te nemen die een mix in een plaat veranderen.",
            "a11y-heading": "Ambacht eerst. Toegankelijk door ontwerp.",
            "pricing-heading": "Prijzen",
            "affiliate-consent-title": "Steun degene die je hierheen stuurde",
            "affiliate-consent-copy": "Mogen we deze verwijzingscode 90 dagen in een cookie bewaren? Als je TayPE koopt, sturen we de code naar Moonbase zodat degene die je hierheen verwees een commissie kan krijgen. De prijs blijft gelijk.",
            "affiliate-consent-details": "Hoe affiliatetracking werkt",
            "affiliate-consent-allow": "Affiliatetracking toestaan",
            "affiliate-consent-decline": "Doorgaan zonder tracking",
            "affiliate-consent-error": "Affiliatetracking kon niet worden ingeschakeld. Je kunt zonder tracking doorgaan.",
            "price-personal-try-first": "Download TayPE en probeer het voordat je koopt.",
            "price-commercial-try-first": "Download TayPE en probeer het voordat je koopt.",
            "demo-heading": "Zo zit het.",
            "demo-trust-1": "Geen abonnementen",
            "demo-trust-2": "Geen online activering",
            "demo-trust-3": "Geen phone home",
            "demo-trust-4": "Niets vergrendelt je sessies",
            "demo-connector": "Probeer TayPE goed. Als het onderdeel wordt van hoe je muziek maakt, koop dan een eeuwigdurende licentie. Dat houdt TayPE vernieuwend en bugs platgelegd.",
            "price-personal-title": "Persoonlijk",
            "moonbase-currency": "Betaalvaluta",
            "moonbase-buy": "Koop voor {price}",
            "moonbase-view": "Prijs in {currency} bekijken",
            "moonbase-unavailable": "Zie afrekenen",
            "commercial-upgrade-owner": "Heb je al een persoonlijke licentie?",
            "commercial-upgrade": "Stap met 50% korting over op een commerciële licentie",
            "commercial-upgrade-note": "Log bij het afrekenen in met je Moonbase-account en controleer de korting voordat je betaalt.",
            "commercial-upgrade-legacy": "Gekocht via Lemon Squeezy?",
            "commercial-upgrade-contact": "Mail me voor de upgrade.",
            "moonbase-accessibility-note": "Stuur me een bericht als de prijs te hoog is of je op een andere manier wilt betalen.",
            "price-personal-note": "eenmalige aankoop",
            "price-personal-feature-1": "Volledige toepassing, alle functies",
            "price-personal-feature-2": "2 grote versies (Era's) met inbegrepen updates",
            "price-personal-feature-3": "Niet-commercieel gebruik, inclusief publicatie zonder inkomsten",
            "price-personal-feature-4": "Onbeperkt gebruik van de stock-plugins van TayPE in andere DAW's",
            "price-commercial-title": "Commercieel",
            "price-commercial-note": "eenmalige aankoop",
            "price-commercial-feature-1": "Volledige toepassing, alle functies",
            "price-commercial-feature-2": "2 grote versies (Era's) met inbegrepen updates",
            "price-commercial-feature-3": "Commerciële publicatie, releases met inkomsten en klantwerk",
            "price-commercial-feature-4": "Onbeperkt gebruik van de stock-plugins van TayPE in andere DAW's",
            "education-heading": "Onderwijs",
            "education-copy": "Gratis voor studenten. Stuur ons een DM voor een kortingscode.",
            "education-instagram": "Instagram \u2192",
            "education-reddit": "Reddit \u2192",
            "accessibility-note": "Stuur me een bericht als onze prijzen buiten je budget vallen, je een andere betaalmethode wilt bespreken of je van Persoonlijk naar Commercieel wilt upgraden.",
            "pricing-cadence-note": "Major-versies (Era's) komen doorgaans uit in een jaarlijks ritme.\n\nDe nieuwste Era krijgt nieuwe functies. De vorige Era blijft in Long Term Support (LTS), met onderhouds- en bugfix-releases.\n\nJe licentie bevat de huidige Era en de volgende, meestal goed voor 2 jaar functie-updates en 3 jaar onderhoudsdekking.\n\nBestaande gebruikers krijgen een flinke korting als ze kiezen voor een betaalde upgrade vanaf een eerdere versie, welke dat ook is.",
            "pricing-ownership-note": "Je gelicentieerde Eras blijven van jou. Ze stoppen niet met werken wanneer de ondersteuningsperiode eindigt.",
            "tape-sessions-heading": "Tape Sessions",
            "tape-sessions-load": "Afspeellijst laden",
            "tape-sessions-notice": "Als je de afspeellijst laadt, maakt je browser verbinding met YouTube. Google kan cookies en browseropslag gebruiken wanneer je de speler gebruikt.",
            "tape-sessions-youtube": "Bekijk op YouTube →",

            "download-heading": "Laten we beginnen",
            "download-copy": "Probeer alle functies van TayPE vanaf dag één. Na 30 dagen blijft TayPE volledig functioneel en krijg je regelmatig een herinnering om een licentie te kopen.",
            "download-apply": "Nu downloaden",
            "download-release-notes": "Releaseopmerkingen",
            "community-heading": "Gemeenschap en ondersteuning",
            "saying-heading": "Ervaringen",
            "saying-trustpilot": "Lees reviews op Trustpilot",
            "community-card-1-title": "Kennisbank",
            "community-card-1-body": "Gebruikershandleiding en referentiedocumentatie. Alles wat je nodig hebt om aan de slag te gaan en diep in te duiken.",
            "community-card-1-link": "Lees de handleiding \u2192",
            "community-card-1-pdf": "Download de pdf (Engels) \u2192",
            "community-card-2-title": "Betaprogramma",
            "community-card-2-body": "Krijg vroege builds en release candidates voordat de publieke download wisselt.",
            "community-card-2-link": "Doe mee aan het betaprogramma \u2192",
            "community-card-3-title": "Neem contact op",
            "community-card-3-body": "Bug, vraag, of gewoon even hallo zeggen? Stuur ons een berichtje - anoniem is prima, maar laat je e-mail achter als je een reactie wilt.",
            "community-card-3-link": "Neem contact op \u2192",
            "community-card-4-title": "Volgen",
            "community-card-4-body": "Ontwikkelingsupdates, studiosessies en achter de schermen van Ruminant Audio Works.",
            "community-card-4-instagram": "Instagram \u2192",
            "community-card-4-youtube": "YouTube \u2192",
            "community-card-4-reddit": "Reddit \u2192",
            "community-card-4-discord": "Discord \u2192",
            "community-card-4-bluesky": "Bluesky \u2192",
            "footer-docs": "Docs",
            "footer-affiliates": "Affiliates",
            "footer-terms": "T&Cs",
            "footer-privacy": "Privacy",
            "footer-site-data": "Cookiebeleid",
            "footer-copy": "\u00a9 2026 Ruminant Audio Works. TayPE is een product van Ruminant Audio Works Ltd. Company No. 16978494. Registered in England and Wales."
        },
        html: {
            "a11y-copy": "<strong>Vakmanschap vraagt toegang.</strong> <strong>Toegankelijkheid is geen feature. Het is een fundament.</strong> Want de interface moet muzikanten ontmoeten waar ze zijn. TayPE mikt overal op WCAG 2.2 AA. Hoogcontrastmodus met tekstratio’s van 15:1+. Elke status wordt overgebracht met vorm en icoon, nooit alleen met kleur. Toetsenbordkortere voor elke handeling. Voor niet-visuele workflows is MCP via Claude of Codex de primaire interface - spraakbediening inbegrepen. Ingebouwde ondersteuning voor schermlezers staat gepland voor versie 2.",
        },
        attrs: {
            "nav-account": { title: "Opent in een nieuw tabblad" },
            "nav-logo": { alt: "TayPE-logo" },
            "hero-logo": { alt: "TayPE spoelenlogo" },
            "screenshot-tape": { alt: "TayPE tape machine - reel-to-reel tape transport above multitrack mixer channels" },
            "screenshot-1": { alt: "TayPE mixer - multi-track channel strips with modelled preamps, EQ, compressor, inserts, and faders" },
            "screenshot-2": { alt: "TayPE arranger - clips arranged across tracks with track headers and transport controls" },
            "screenshot-laforge": { alt: "TayPE LaForgé mastering view - limiter, loudness statistics, loudness graph, stereo tools, mixer channels, and master bus" },
        },
        gregisms: [
            "Je zult alles bezitten en gelukkig zijn",
            "Commit je aan de take",
            "Stop met knobben draaien. Begin met afmaken",
            "Het rode lampje is je vriend",
            "Klinkt het goed, dan kan het goed zijn. Even thee en dan teruglezen",
            "Mixdown maken. Doorgaan",
            "Feel is geen plugin parameter",
            "De beste compressor is vastberadenheid",
            "Het nummer zit niet op je signaalpad",
            "Stop met soloen. Begin met luisteren",
            "Niet met je ogen luisteren",
            "Een goed nummer slecht opgenomen slaat een slecht nummer perfect opgenomen",
            "De mute knop is het machtigste gereedschap in je rack",
            "Bounce het. Noem het. Vergeet het",
            "Kun je het in mono niet horen, bestaat het niet",
            "Niemand danst op een phase correlation meter",
            "Presence boven glans",
            "De record knop is geen suggestie",
            "Je bent niet aan het mixen. Je bent aan het vermijden om af te maken",
            "Stuur het grove mixdown",
            "Drie mics en een goede ruimte slaat tweeëndertig plugins",
            "Archiveren is geen uitstel. Het is een besluit",
            "De beste EQ is arrangementen",
            "Je referentie-track liegt tegen je. Vertrouw je oren",
            "Minder tracks, meer waarheid",
            "De metronoom maakt de groove niet. De drummer doet het",
            "Nodig je meer dan drie plugins, dan klopt de bron niet",
            "Maak het nummer",
            "Stop met dat jeukende vingertje en maak verdomme het nummer",
            "Helpt het het nummer maken?",
            "Het zijn de knobs die je níet draait",
            "Mono is de nieuwe Stereo",
            "Slangengif?",
            "Doorgaan!",
            "Laten we erin duiken",
            "Laten we beginnen",
            "Nu met extra schroeven en roest",
            "Gaat voorspoedig",
            "Waar ga je heen met die stem splitter? Dat is mijn kickdrum",
            "Nog maar één minuscuul plugintje",
            "De absolute game-changing hack die pro's niet willen dat je weet",
            "Premium plan bevat nu echte organische mojo van dubieuze herkomst",
            "Maximaal 4 plugins, anders klopt de bron niet",
            "Exposure is wat Captain Oates opbrak",
            "Nu met 260% meer cowbell",
            "Dit gaat tot elf",
            "Veel plezier, altijd",
            "De review zei dat deze mix een triomf van middelmatigheid was",
            "Op kwantumniveau is analoog gewoon digitaal",
            "Nu met extra Love Supreme",
            "John Coltrane",
            "Altijd 24 uur uit Tulsa",
            "160% meer justified and ancient",
            "90% minder geklets, 95% meer actie",
            "De pluginloze DAW",
            "Mama zei dat er dagen zoals deze zouden komen",
            "Je fader is de beste plugin",
            "Ergens in deze code zit een klein stonehenge",
            "Rot op!",
            "UVP Zes Miljoen Miljard Dollar",
            "Gaat prima met thee en koekjes",
            "Roem is gewoon veel mensen die weten dat je bestaat, nu het nummer maken",
            "Druk aflaten sinds '95",
            "Eerlijk, ik zou het je zeggen als dit betaalde promotie was",
            "E.T. belt misschien naar huis - TayPE doet het niet",
            "Een verandering komt eraan",
            "Sinds '76 varkens aan het flouwen",
            "Nu je onafgemaakte werk inladen",
            "Plugmaxxing is zo vermoeiend",
            "Gastheer van de Low Stakes Studio Olympics al 5 jaar op rij",
            "Ontdek wie je bent en doe het met opzet",
            "Het kost veel CPU om zo goedkoop te klinken",
            "Drie mics en de waarheid",
            "Takes zijn goedkoop, als tranen in de regen",
            "Straight outta Plumpton",
            "Kom uit je eigen weg en maak het ding"
        ]
    },
    "it-it": {
        lang: "it-IT",
        fontMode: "sans",
        quoteOpen: "\u00ab",
        quoteClose: "\u00bb",
        title: "TayPE - Vecchia scuola, nuovi trucchi",
        metaDescription: "TayPE è una DAW multitraccia per musicisti che vogliono finire dischi, non combattere il software. Obiettivo WCAG 2.2 AA. Nativo MCP - Claude o Codex (con voce) è l’interfaccia non visiva principale. macOS.",
        ogTitle: "TayPE - Fai il disco",
        ogDescription: "Ritrova il tuo flusso creativo, con una DAW diversa",
        text: {
            "lang-switch-label": "Lingua",
            "lang-switch-go": "Vai",
            "skip-link": "Vai al contenuto",
            "nav-features": "Funzioni",
            "nav-docs": "Docs",
            "nav-community": "Comunità",
            "nav-saying": "Testimonianze",
            "nav-made-in-taype": "Made in Taype",
            "nav-pricing": "Acquista",
            "sale-name": "Saldi di gennaio",
            "sale-saving": "25% di sconto",
            "sale-use": "Usa il codice",
            "sale-buy": "Acquista ora",
            "nav-download-link": "Scarica",
            "nav-account-label": "Il mio account",
            "hero-descriptor": "DAW multitraccia per macOS",
            "hero-tagline-text": "Ritrova il tuo flusso creativo,\ncon una DAW diversa",
            "hero-manifesto-heading": "Vecchia scuola, nuovi trucchi",
            "hero-manifesto-copy-1": "La DAW TayPE prende il linguaggio familiare dello studio di registrazione analogico e lo ricostruisce per un mondo digitale. Le decisioni tecniche cruciali sono già state prese, così il suono è vivo fin dal primo utilizzo. Puoi concentrarti sul fare il disco, senza avventurarti nei meandri di pannelli e menu. Usa TayPE accanto alla tua DAW abituale, oppure realizza qui l’intero disco.",
            "hero-manifesto-copy-2": "TayPE adotta un approccio che mette l’audio al primo posto per gli strumenti software e hardware, con il MIDI incorporato nella clip audio, sempre a portata di mano se serve rifare qualcosa al volo. Ed è progettato per collegarsi apertamente ad altri strumenti intelligenti, invece di tentare di sostituire l’elemento umano.",
            "hero-cta": "Si parte",
            "hero-platform": "macOS Monterey+ \u00b7 Apple Silicon nativo + Intel \u00b7 Host VST3",
            "tone-heading": "Architettura del tono",
            "tone-intro-1": "TayPE non è un mixer digitale piatto. Ogni canale può passare attraverso uno stadio preamp modellato - carattere hardware reale catturato da Neural Amp Modeler e applicato alla sorgente. Sul mix bus, un motore di somma modellato aggiunge saturazione, coesione e spinta da console.",
            "tone-intro-2": "L’emulazione della console gira direttamente nel motore audio di TayPE a latenza bassissima. I plug-in sono facoltativi e puoi usare i tuoi preferiti.",
            "tone-kicker": "Mestiere prima. Tono al centro.",
            "philosophy-heading": "Fai il disco",
            "philosophy-copy-1": "Taylor's Performance Environment esiste per aiutarti a fare il disco, non per annegare in opzioni infinite. Una DAW multitraccia completa con l'anima di un registratore.\nCostruita attorno al flusso e alla sensazione di una grande console di mixaggio.\nMeno modalità, meno menu, più musica.",
            "screenshots-tape-heading": "The Tape",
            "screenshots-heading": "La console di missaggio",
            "screenshots-arranger-heading": "The Arranger",
            "arranger-flow-heading": "Costruito per finire dischi, non solo abbozzare idee",
            "arranger-flow-copy-1": "L’arranger di TayPE è volutamente snello, ma non è un giocattolo. Modifica l’audio direttamente sulla timeline con la velocità e la precisione richieste dai workflow di registrazione professionali, senza finire sepolto sotto finestre, dialoghi e configurazioni infinite. Il focus è finire dischi, non gestire software.",
            "arranger-flow-copy-2": "Registra gli strumenti software come audio mantenendo la performance MIDI originale collegata sotto. Cambia note, timing o strumentazione più tardi se serve. Impegnati sul suono senza impegnarti per sempre.",
            "arranger-flow-copy-3": "Se Melodyne è installato, l’editing dell’intonazione è disponibile ovunque serva. Apri qualunque clip e inizia a lavorare - niente tracce dedicate, gestione plugin o rituale di setup. TayPE include anche il profilo di scorciatoie “Industry Standard” per producer il cui wetware è già mappato su Pro Tools, aiutando mani esperte a sentirsi a casa fin dal primo giorno.",
            "arranger-flow-kicker": "Cattura il suono che ha ispirato la take.",
            "screenshots-laforge-heading": "LaForgé",
            "finish-heading": "Finisci senza uscire dal flusso",
            "finish-kicker": "Guarda. Ascolta. Regola. Finisci.",
            "finish-copy": "LaForgé è una stanza di finitura e una finestra sul tuo mix. L’ultimo tratto è dove molti dischi si fermano. Quando la loudness sale e il traguardo si avvicina, i mix sotto stress iniziano a rivelarsi. LaForgé ti aiuta a mostrare ciò che c’è davvero, restare connesso alla musica e prendere le decisioni finali che trasformano un mix in un disco.",
            "a11y-heading": "Mestiere prima. Accessibile fin dalla progettazione.",
            "pricing-heading": "Prezzi",
            "affiliate-consent-title": "Sostieni chi ti ha inviato qui",
            "affiliate-consent-copy": "Possiamo salvare questo codice di affiliazione in un cookie per 90 giorni? Se acquisti TayPE, invieremo il codice a Moonbase perché chi ti ha consigliato TayPE possa ricevere una commissione. Il prezzo non cambia.",
            "affiliate-consent-details": "Come funziona il tracciamento affiliati",
            "affiliate-consent-allow": "Consenti il tracciamento affiliati",
            "affiliate-consent-decline": "Continua senza tracciamento",
            "affiliate-consent-error": "Impossibile attivare il tracciamento affiliati. Puoi continuare senza.",
            "price-personal-try-first": "Scarica TayPE e provalo prima di acquistare.",
            "price-commercial-try-first": "Scarica TayPE e provalo prima di acquistare.",
            "demo-heading": "Ecco il patto.",
            "demo-trust-1": "Niente abbonamenti",
            "demo-trust-2": "Nessuna attivazione online",
            "demo-trust-3": "Niente phone home",
            "demo-trust-4": "Niente blocca le tue sessioni",
            "demo-connector": "Prova TayPE sul serio. Se diventa parte del tuo modo di fare musica, acquista una licenza perpetua. È questo che fa avanzare TayPE e schiaccia i bug.",
            "price-personal-title": "Personale",
            "moonbase-currency": "Valuta di pagamento",
            "moonbase-buy": "Acquista per {price}",
            "moonbase-view": "Vedi prezzo in {currency}",
            "moonbase-unavailable": "Vedi alla cassa",
            "commercial-upgrade-owner": "Hai già la licenza personale?",
            "commercial-upgrade": "Passa alla licenza commerciale con il 50% di sconto",
            "commercial-upgrade-note": "Accedi al tuo account Moonbase al momento del pagamento e verifica lo sconto prima di pagare.",
            "commercial-upgrade-legacy": "Hai acquistato tramite Lemon Squeezy?",
            "commercial-upgrade-contact": "Scrivimi per cambiare licenza.",
            "moonbase-accessibility-note": "Se il prezzo supera il tuo budget o preferisci un altro metodo di pagamento, scrivimi.",
            "price-personal-note": "acquisto una tantum",
            "price-personal-feature-1": "Applicazione completa, tutte le funzioni",
            "price-personal-feature-2": "2 versioni principali (Eras) di aggiornamenti inclusi",
            "price-personal-feature-3": "Uso non commerciale, inclusa la pubblicazione senza monetizzazione",
            "price-personal-feature-4": "Uso senza restrizioni dei plugin stock di TayPE in altre DAW",
            "price-commercial-title": "Commerciale",
            "price-commercial-note": "acquisto una tantum",
            "price-commercial-feature-1": "Applicazione completa, tutte le funzioni",
            "price-commercial-feature-2": "2 versioni principali (Eras) di aggiornamenti inclusi",
            "price-commercial-feature-3": "Pubblicazione commerciale, uscite monetizzate e lavori per clienti",
            "price-commercial-feature-4": "Uso senza restrizioni dei plugin stock di TayPE in altre DAW",
            "education-heading": "Istruzione",
            "education-copy": "Gratuito per studenti. Inviaci un DM per un codice sconto.",
            "education-instagram": "Instagram \u2192",
            "education-reddit": "Reddit \u2192",
            "accessibility-note": "Scrivimi se i nostri prezzi sono fuori dalla tua portata, se vuoi parlare di un altro modo di pagare o se vuoi passare da Personale a Commerciale.",
            "pricing-cadence-note": "Le versioni principali (Eras) escono tipicamente con cadenza annuale.\n\nL’Era più recente riceve nuove funzionalità. L’Era precedente resta in Long Term Support (LTS), con rilasci di manutenzione e correzione bug.\n\nLa licenza include l’Era corrente e quella successiva, di solito 2 anni di aggiornamenti funzionali e 3 anni di copertura di manutenzione.\n\nGli utenti esistenti che scelgono un aggiornamento a pagamento ricevono uno sconto significativo, qualunque sia la versione precedente.",
            "pricing-ownership-note": "Le Eras incluse nella tua licenza restano tue. Non smettono di funzionare quando termina la copertura di supporto.",
            "tape-sessions-heading": "Sessioni Tape",
            "tape-sessions-load": "Carica la playlist",
            "tape-sessions-notice": "Il caricamento della playlist avvia una connessione a YouTube. Google può usare cookie e memoria del browser quando usi il lettore.",
            "tape-sessions-youtube": "Guarda su YouTube →",

            "download-heading": "Si parte",
            "download-copy": "Prova tutte le funzioni di TayPE fin dal primo giorno. Dopo 30 giorni, TayPE rimane completamente funzionale e regolarmente ti ricorda di acquistare una licenza.",
            "download-apply": "Scarica ora",
            "download-release-notes": "Note di rilascio",
            "community-heading": "Comunità e supporto",
            "saying-heading": "Testimonianze",
            "saying-trustpilot": "Leggi le recensioni su Trustpilot",
            "community-card-1-title": "Base di conoscenza",
            "community-card-1-body": "Guida utente e documentazione di riferimento. Tutto ciò di cui hai bisogno per iniziare e approfondire.",
            "community-card-1-link": "Leggi il manuale \u2192",
            "community-card-1-pdf": "Scarica il PDF (in inglese) \u2192",
            "community-card-2-title": "Programma beta",
            "community-card-2-body": "Build anticipate e release candidate prima che cambi il download pubblico.",
            "community-card-2-link": "Partecipa al programma beta \u2192",
            "community-card-3-title": "Contattaci",
            "community-card-3-body": "Un bug, una domanda, o solo per salutare? Scrivici - anonimo va benissimo, ma lascia la tua email se vuoi una risposta.",
            "community-card-3-link": "Contattaci \u2192",
            "community-card-4-title": "Segui",
            "community-card-4-body": "Aggiornamenti di sviluppo, sessioni di studio e dietro le quinte di Ruminant Audio Works.",
            "community-card-4-instagram": "Instagram \u2192",
            "community-card-4-youtube": "YouTube \u2192",
            "community-card-4-reddit": "Reddit \u2192",
            "community-card-4-discord": "Discord \u2192",
            "community-card-4-bluesky": "Bluesky \u2192",
            "footer-docs": "Docs",
            "footer-affiliates": "Affiliati",
            "footer-terms": "T&Cs",
            "footer-privacy": "Privacy",
            "footer-site-data": "Informativa cookie",
            "footer-copy": "\u00a9 2026 Ruminant Audio Works. TayPE è un prodotto di Ruminant Audio Works Ltd. Company No. 16978494. Registered in England and Wales."
        },
        html: {
            "a11y-copy": "<strong>L’artigianato richiede accesso.</strong> <strong>L’accessibilità non è una funzionalità. È una fondazione.</strong> Perché l’interfaccia deve andare incontro ai musicisti dove sono. TayPE punta a WCAG 2.2 AA ovunque. Modalità alto contrasto con rapporti testo 15:1+. Ogni stato è espresso con forma e icona, mai solo con il colore. Scorciatoie da tastiera per ogni azione. Per i flussi non visivi, MCP tramite Claude o Codex è l’interfaccia principale - controllo vocale incluso. Il supporto nativo per gli screen reader è previsto per la versione 2.",
        },
        attrs: {
            "nav-account": { title: "Si apre in una nuova scheda" },
            "nav-logo": { alt: "Logo TayPE" },
            "hero-logo": { alt: "Logo bobina TayPE" },
            "screenshot-tape": { alt: "TayPE tape machine - reel-to-reel tape transport above multitrack mixer channels" },
            "screenshot-1": { alt: "TayPE mixer - multi-track channel strips with modelled preamps, EQ, compressor, inserts, and faders" },
            "screenshot-2": { alt: "TayPE arranger - clips arranged across tracks with track headers and transport controls" },
            "screenshot-laforge": { alt: "TayPE LaForgé mastering view - limiter, loudness statistics, loudness graph, stereo tools, mixer channels, and master bus" },
        },
        gregisms: [
            "Possiederai tutto e sarai felice",
            "Compromettiti con la take",
            "Smetti di girare manopole. Inizia a finire",
            "La spia rossa è tua amica",
            "Se suona bene, potrebbe essere buono. Vai a prenderti un caffè e riconsideralo",
            "Renderizzalo. Vai avanti",
            "Il feel non è un parametro plugin",
            "Il miglior compressore è la determinazione",
            "La canzone non sa del tuo signal chain",
            "Smetti di soloare. Inizia ad ascoltare",
            "Non ascoltare con gli occhi",
            "Una grande canzone registrata male batte una brutta canzone registrata perfetta",
            "Il mute è lo strumento più potente del tuo rack",
            "Rimanda. Nominalo. Dimenticalo",
            "Se non lo senti in mono, non esiste",
            "Nessuno ha mai ballato su un metro di correlazione di fase",
            "Presenza sulla perfezione",
            "Il pulsante record non è una suggerimento",
            "Non stai mixando. Stai evitando di finire",
            "Spedisci il rough mix",
            "Tre microfoni e una buona stanza battono trentadue plugin",
            "L'archivio non è procrastinazione. È una decisione",
            "Il miglior EQ è l'arrangiamento",
            "La tua traccia di riferimento ti sta mentendo. Fidati delle tue orecchie",
            "Meno tracce, più verità",
            "Il metronomo non crea il groove. Lo fa il batterista",
            "Se ti servono più di tre plugin, la sorgente è sbagliata",
            "Registra il brano",
            "Togli quel dito nervoso dal trigger e registra il benedetto brano",
            "Registra il brano?",
            "Sono le manopole che non giri",
            "Mono è il nuovo Stereo",
            "Olio di serpente?",
            "Continua a spingere!",
            "Entriamo in tema",
            "Iniziamo",
            "Ora con viti e ruggine extra",
            "Procede meravigliosamente",
            "Dove stai andando con quello stem splitter? È il mio kick drum",
            "Ancora un piccolissimo plugin",
            "L'assoluto cambio di gioco che i pro non vogliono che tu sappia",
            "Il piano premium include ora autentica mojo organica da fonte dubbia",
            "Massimo 4 plugin o la sorgente è sbagliata",
            "L'esposizione ha finito il Capitano Oates",
            "Ora con il 260% di cowbell in più",
            "Questo sale a undici",
            "Divertiti tutto il tempo",
            "La recensione ha detto che questo mix era un trionfo della mediocrità",
            "A livello quantico l'analogico è solo digitale",
            "Ora con Love Supreme in più",
            "John Coltrane",
            "Sempre a 24 ore da Tulsa",
            "160% più justified and ancient",
            "90% meno conversazione, 95% più azione",
            "La DAW senza plugin",
            "Mamma ha detto che ci sarebbero stati giorni così",
            "Il tuo fader è il miglior plugin",
            "Da qualche parte in questo codice c'è un piccolo henge",
            "Vattene!",
            "PVP Sei Quintilioni di Dollari",
            "Si abbina bene a tè e biscotti",
            "La fama è solo un mucchio di gente che sa che esisti, ora registra il brano",
            "Rilasciando la pressione dal '95",
            "Onestamente, te lo direi se fosse una promo pagata",
            "E.T. potrebbe chiamare casa - TayPE no",
            "Un cambiamento arriverà",
            "Maialini floppati dal '76",
            "Ora caricamento dei tuoi affari non finiti",
            "Plugmaxxing è così stressante",
            "Ospite delle Low Stakes Studio Olympics per 5 anni consecutivi",
            "Scopri chi sei e fallo di proposito",
            "Costa molto CPU per suonare così economico",
            "Tre microfoni e la verità",
            "Le take sono economiche, come lacrime nella pioggia",
            "Straight outta Plumpton",
            "Esci da te stesso e registra il coso"
        ]
    },
    "pl-pl": {
        lang: "pl-PL",
        fontMode: "sans",
        quoteOpen: "\u201e",
        quoteClose: "\u201d",
        title: "TayPE - Stara szkoła, nowe sztuczki",
        metaDescription: "TayPE to wielośladowa DAW dla muzyków, którzy chcą kończyć płyty, a nie walczyć z oprogramowaniem. Cel: WCAG 2.2 AA. Natywne MCP - Claude lub Codex (z głosem) to główny niewizualny interfejs. macOS.",
        ogTitle: "TayPE - Stwórz rekord",
        ogDescription: "Wróć do rytmu pracy, z DAW innego rodzaju",
        text: {
            "lang-switch-label": "Język",
            "lang-switch-go": "Przejdź",
            "skip-link": "Przejdź do treści",
            "nav-features": "Funkcje",
            "nav-docs": "Docs",
            "nav-community": "Społeczność",
            "nav-saying": "Opinie",
            "nav-made-in-taype": "Made in Taype",
            "nav-pricing": "Kup",
            "sale-name": "Styczniowa wyprzedaż",
            "sale-saving": "25% zniżki",
            "sale-use": "Użyj kodu",
            "sale-buy": "Kup teraz",
            "nav-download-link": "Pobierz",
            "nav-account-label": "Moje konto",
            "hero-descriptor": "Wielościeżkowy DAW dla macOS",
            "hero-tagline-text": "Wróć do rytmu pracy,\nz DAW innego rodzaju",
            "hero-manifesto-heading": "Stara szkoła, nowe sztuczki",
            "hero-manifesto-copy-1": "DAW TayPE bierze znajomy język analogowego studia nagraniowego i buduje go od nowa dla cyfrowego świata. Kluczowe decyzje techniczne zostały już podjęte, dzięki czemu dźwięk od razu tętni życiem. Możesz skupić się na tworzeniu płyty, zamiast przekopywać się przez zakamarki paneli i menu. Używaj TayPE obok dotychczasowego DAW albo stwórz tutaj całą płytę.",
            "hero-manifesto-copy-2": "TayPE stawia audio na pierwszym miejscu w pracy z instrumentami programowymi i sprzętowymi. MIDI jest osadzone w klipie audio i zawsze pozostaje pod ręką, gdy trzeba coś szybko nagrać ponownie. TayPE zaprojektowano też do otwartej współpracy z innymi inteligentnymi narzędziami, zamiast do zastępowania czynnika ludzkiego.",
            "hero-cta": "Zaczynamy",
            "hero-platform": "macOS Monterey+ \u00b7 Apple Silicon Native + Intel \u00b7 Host VST3",
            "tone-heading": "Architektura dźwięku",
            "tone-intro-1": "TayPE to nie płaski cyfrowy mikser. Każdy kanał może przejść przez modelowany stopień przedwzmacniacza - prawdziwy charakter sprzętu uchwycony przez Neural Amp Modeler i nałożony u źródła. Na szynie miksu modelowany silnik sumowania dodaje konsolowe nasycenie, spójność i napęd.",
            "tone-intro-2": "Emulacja konsolety działa bezpośrednio w silniku audio TayPE z ultraniskim opóźnieniem. Wtyczki są opcjonalne i możesz używać swoich ulubionych.",
            "tone-kicker": "Rzemiosło przed wszystkim. Dźwięk w centrum.",
            "philosophy-heading": "Stwórz rekord",
            "philosophy-copy-1": "Taylor's Performance Environment istnieje, aby pomóc ci zrobić płytę, a nie tonąć w nieskończonych opcjach. Pełnoprawny wielościeżkowy DAW z duszą magnetofonu.\nZbudowany wokół płynności i odczuć świetnej konsoli mikserskiej.\nMniej trybów, mniej menu, więcej muzyki.",
            "screenshots-tape-heading": "The Tape",
            "screenshots-heading": "Konsoleta mikserska",
            "screenshots-arranger-heading": "The Arranger",
            "arranger-flow-heading": "Zbudowany do kończenia płyt, nie tylko szkicowania pomysłów",
            "arranger-flow-copy-1": "Aranżer TayPE jest celowo prosty, ale to nie zabawka. Edytuj audio bezpośrednio na osi czasu z szybkością i precyzją wymaganą przez profesjonalne workflow nagraniowe, bez zasypywania oknami, dialogami i niekończącą się konfiguracją. Chodzi o kończenie płyt, nie zarządzanie softwarem.",
            "arranger-flow-copy-2": "Nagrywaj instrumenty programowe jako audio, zachowując oryginalne wykonanie MIDI pod spodem. W razie potrzeby później zmień nuty, timing lub instrumentację. Zobowiąż się do brzmienia, nie zobowiązując się na zawsze.",
            "arranger-flow-copy-3": "Jeśli Melodyne jest zainstalowany, edycja wysokości dźwięku jest dostępna tam, gdzie jej potrzebujesz. Otwórz dowolny klip i zacznij pracować - bez dedykowanych ścieżek, zarządzania pluginami czy rytuału konfiguracji. TayPE zawiera też profil skrótów „Industry Standard” dla producentów, których wetware jest już zmapowane na Pro Tools, pomagając doświadczonym dłoniom poczuć się jak u siebie od pierwszego dnia.",
            "arranger-flow-kicker": "Uchwyć brzmienie, które zainspirowało take.",
            "screenshots-laforge-heading": "LaForgé",
            "finish-heading": "Dokończ bez wychodzenia z flow",
            "finish-kicker": "Patrz. Słuchaj. Popraw. Dokończ.",
            "finish-copy": "LaForgé to pokój wykończeniowy i okno na twój miks. Ostatni odcinek to miejsce, w którym wiele płyt grzęźnie. Gdy głośność rośnie, a meta się zbliża, przeciążone miksy zaczynają ujawniać, co naprawdę w nich jest. LaForgé pomaga odsłonić to, co naprawdę tam jest, pozostać połączonym z muzyką i podjąć ostatnie decyzje, które zamieniają miks w płytę.",
            "a11y-heading": "Rzemiosło przed wszystkim. Dostępne od projektowania.",
            "pricing-heading": "Ceny",
            "affiliate-consent-title": "Wesprzyj osobę, która Cię tu skierowała",
            "affiliate-consent-copy": "Czy możemy zapisać ten kod polecający w pliku cookie na 90 dni? Jeśli kupisz TayPE, wyślemy kod do Moonbase, aby osoba, która poleciła Ci TayPE, mogła otrzymać prowizję. Cena się nie zmieni.",
            "affiliate-consent-details": "Jak działa śledzenie partnerskie",
            "affiliate-consent-allow": "Zezwól na śledzenie polecenia",
            "affiliate-consent-decline": "Kontynuuj bez śledzenia",
            "affiliate-consent-error": "Nie udało się włączyć śledzenia polecenia. Możesz kontynuować bez niego.",
            "price-personal-try-first": "Pobierz TayPE i wypróbuj go przed zakupem.",
            "price-commercial-try-first": "Pobierz TayPE i wypróbuj go przed zakupem.",
            "demo-heading": "Sprawa wygląda tak.",
            "demo-trust-1": "Bez subskrypcji",
            "demo-trust-2": "Bez aktywacji online",
            "demo-trust-3": "Bez phone home",
            "demo-trust-4": "Nic nie blokuje twoich sesji",
            "demo-connector": "Wypróbuj TayPE porządnie. Jeśli stanie się częścią tego, jak robisz muzykę, kup licencję wieczystą. To pozwala TayPE przecierać nowe szlaki i gnieść bugi.",
            "price-personal-title": "Osobisty",
            "moonbase-currency": "Waluta płatności",
            "moonbase-buy": "Kup za {price}",
            "moonbase-view": "Zobacz cenę w {currency}",
            "moonbase-unavailable": "Cena w kasie",
            "commercial-upgrade-owner": "Masz już licencję osobistą?",
            "commercial-upgrade": "Przejdź na licencję komercyjną z rabatem 50%",
            "commercial-upgrade-note": "Zaloguj się na swoje konto Moonbase przy składaniu zamówienia i sprawdź rabat przed zapłatą.",
            "commercial-upgrade-legacy": "Licencja kupiona przez Lemon Squeezy?",
            "commercial-upgrade-contact": "Napisz do mnie, aby zmienić licencję.",
            "moonbase-accessibility-note": "Jeśli cena jest za wysoka lub chcesz zapłacić w inny sposób, napisz do mnie.",
            "price-personal-note": "jednorazowy zakup",
            "price-personal-feature-1": "Pełna aplikacja, wszystkie funkcje",
            "price-personal-feature-2": "2 główne wersje (Eras) z aktualizacjami w cenie",
            "price-personal-feature-3": "Użytek niekomercyjny, w tym publikowanie bez monetyzacji",
            "price-personal-feature-4": "Nieograniczone użycie wtyczek stock TayPE w innych DAW",
            "price-commercial-title": "Komercyjny",
            "price-commercial-note": "jednorazowy zakup",
            "price-commercial-feature-1": "Pełna aplikacja, wszystkie funkcje",
            "price-commercial-feature-2": "2 główne wersje (Eras) z aktualizacjami w cenie",
            "price-commercial-feature-3": "Publikacje komercyjne, wydania z monetyzacją i praca dla klientów",
            "price-commercial-feature-4": "Nieograniczone użycie wtyczek stock TayPE w innych DAW",
            "education-heading": "Edukacja",
            "education-copy": "Bezpłatnie dla studentów. Wyślij nam DM, aby uzyskać kod rabatowy.",
            "education-instagram": "Instagram \u2192",
            "education-reddit": "Reddit \u2192",
            "accessibility-note": "Napisz do mnie, jeśli nasze ceny przekraczają Twój budżet, chcesz porozmawiać o innej formie płatności lub chcesz przejść z licencji Osobistej na Komercyjną.",
            "pricing-cadence-note": "Wersje główne (Eras) ukazują się zwykle w rocznej kadencji.\n\nNajnowsza Era otrzymuje nowe funkcje. Poprzednia Era pozostaje w Long Term Support (LTS), z wydaniami konserwacyjnymi i poprawkami błędów.\n\nLicencja obejmuje bieżącą Erę i następną, zwykle dając 2 lata aktualizacji funkcji i 3 lata utrzymania.\n\nObecni użytkownicy, którzy zdecydują się na płatną aktualizację, otrzymają znaczną zniżkę niezależnie od tego, z której wcześniejszej wersji przechodzą.",
            "pricing-ownership-note": "Ery objęte twoją licencją pozostają twoje. Nie przestają działać po zakończeniu okresu wsparcia.",
            "tape-sessions-heading": "Sesje Tape",
            "tape-sessions-load": "Wczytaj playlistę",
            "tape-sessions-notice": "Wczytanie playlisty łączy Cię z YouTube. Podczas korzystania z odtwarzacza Google może używać plików cookie i pamięci przeglądarki.",
            "tape-sessions-youtube": "Obejrzyj na YouTube →",

            "download-heading": "Zaczynamy",
            "download-copy": "Wypróbuj wszystkie funkcje TayPE od pierwszego dnia. Po 30 dniach TayPE nadal działa w pełni i regularnie przypomina o zakupie licencji.",
            "download-apply": "Pobierz teraz",
            "download-release-notes": "Informacje o wydaniu",
            "community-heading": "Społeczność i wsparcie",
            "saying-heading": "Opinie",
            "saying-trustpilot": "Przeczytaj opinie na Trustpilot",
            "community-card-1-title": "Baza wiedzy",
            "community-card-1-body": "Przewodnik użytkownika i dokumentacja referencyjna. Wszystko, czego potrzebujesz, aby zacząć i zagłębiać się.",
            "community-card-1-link": "Przeczytaj instrukcję \u2192",
            "community-card-1-pdf": "Pobierz PDF (po angielsku) \u2192",
            "community-card-2-title": "Program beta",
            "community-card-2-body": "Wczesne buildy i release candidates zanim zmieni się publiczny download.",
            "community-card-2-link": "Dołącz do programu beta \u2192",
            "community-card-3-title": "Skontaktuj się",
            "community-card-3-body": "Błąd, pytanie, czy po prostu chcesz się przywitać? Napisz do nas - anonimowo też jest ok, ale zostaw e-mail, jeśli chcesz odpowiedź.",
            "community-card-3-link": "Skontaktuj się \u2192",
            "community-card-4-title": "Śledzenie postępu",
            "community-card-4-body": "Aktualizacje programistyczne, sesje studyjne i kulisy Ruminant Audio Works.",
            "community-card-4-instagram": "Instagram \u2192",
            "community-card-4-youtube": "YouTube \u2192",
            "community-card-4-reddit": "Reddit \u2192",
            "community-card-4-discord": "Discord \u2192",
            "community-card-4-bluesky": "Bluesky \u2192",
            "footer-docs": "Docs",
            "footer-affiliates": "Program partnerski",
            "footer-terms": "T&Cs",
            "footer-privacy": "Prywatność",
            "footer-site-data": "Polityka cookies",
            "footer-copy": "\u00a9 2026 Ruminant Audio Works. TayPE jest produktem Ruminant Audio Works Ltd. Company No. 16978494. Registered in England and Wales."
        },
        html: {
            "a11y-copy": "<strong>Rzemiosło wymaga dostępu.</strong> <strong>Dostępność nie jest funkcją. Jest fundamentem.</strong>Bo interfejs musi spotkać muzyków tam, gdzie są. TayPE celuje w WCAG 2.2 AA wszędzie. Tryb wysokiego kontrastu z proporcjami tekstu 15:1+. Każdy stan jest przekazywany kształtem i ikoną, nigdy samym kolorem. Skróty klawiszowe dla każdej akcji. Dla przepływów niewizualnych, MCP przez Claude lub Codex jest głównym interfejsem - sterowanie głosem włącznie. Natywna obsługa czytników ekranu jest planowana w wersji 2.",
        },
        attrs: {
            "nav-account": { title: "Otwiera się w nowej karcie" },
            "nav-logo": { alt: "Logo TayPE" },
            "hero-logo": { alt: "Logo szpuli TayPE" },
            "screenshot-tape": { alt: "TayPE tape machine - reel-to-reel tape transport above multitrack mixer channels" },
            "screenshot-1": { alt: "TayPE mixer - multi-track channel strips with modelled preamps, EQ, compressor, inserts, and faders" },
            "screenshot-2": { alt: "TayPE arranger - clips arranged across tracks with track headers and transport controls" },
            "screenshot-laforge": { alt: "TayPE LaForgé mastering view - limiter, loudness statistics, loudness graph, stereo tools, mixer channels, and master bus" },
        },
        gregisms: [
            "Będziesz posiadać wszystko i być szczęśliwy",
            "Oddaj się nagrywanemu take'owi",
            "Przestań manipulować. Zacznij kończyć",
            "Czerwona lampka to twój przyjaciel",
            "Jeśli brzmi dobrze, może być dobre. Pójść na herbatę i powrócić do tego",
            "Wyeksportuj. Idź dalej",
            "Feel to nie parametr plugina",
            "Najlepszy kompresor to determinacja",
            "Piosenka nie wie nic o twojej ścieżce sygnału",
            "Przestań solować. Zacznij słuchać",
            "Nie słuchaj uszami",
            "Świetna piosenka źle nagrana bije złą piosenkę doskonale nagrana",
            "Przycisk mute to najpotężniejsze narzędzie w twojej półce",
            "Eksportuj. Nazwij. Zapomnij",
            "Jeśli nie słyszysz tego w mono, nie istnieje",
            "Nikt nigdy nie tańczył na metrze korelacji fazy",
            "Obecność ponad perfekcję",
            "Przycisk nagrywania to nie sugestia",
            "Nie mixujesz. Unikasz skończenia",
            "Wyślij rough mix",
            "Trzy mikrofony i dobry pokój bija trzydzieści dwa pluginy",
            "Archiwum to nie procrastynacja. To decyzja",
            "Najlepszy EQ to aranżacja",
            "Twój referencyjny utwór cię kłamie. Ufaj swoim uszom",
            "Mniej ścieżek, więcej prawdy",
            "Metronom nie tworzy groove'u. Robi to perkusjonista",
            "Jeśli potrzebujesz więcej niż trzy pluginy, źródło jest złe",
            "Nagraj utwór",
            "Zdejmij ten drżący palec ze spustu i nagraj ten skład",
            "Nagraj utwór?",
            "To są pokrętła, które nie kręcisz",
            "Mono to nowe Stereo",
            "Tran węża?",
            "Ciągnij dalej!",
            "Zagazujmy się",
            "Zacznijmy",
            "Teraz z dodatkowymi śrubami i rdzą",
            "Idzie zadziwiająco dobrze",
            "Gdzie jedziesz z tym stem splitterem? To mój kick drum",
            "Jeszcze jeden mikroskopijny plugin",
            "Absolutny game-changer, którego pro nie chcą żebyś wiedział",
            "Plan premium zawiera teraz autentyczną organiczną mojo z wątpliwego źródła",
            "Maksymalnie 4 pluginy lub źródło jest złe",
            "Ekspozycja dobrze się skończyła dla Kapitana Oatesa",
            "Teraz z 260% więcej cowbelliem",
            "To idzie do jedenastu",
            "Dobrze się baw cały czas",
            "Recenzja powiedziała że ten mix to triumf przeciętności",
            "Na poziomie kwantowym analog to po prostu cyfra",
            "Teraz z dodatkowo Love Supreme",
            "John Coltrane",
            "Zawsze 24 godziny od Tulsy",
            "160% bardziej justified and ancient",
            "90% mniej rozmów, 95% więcej akcji",
            "DAW bez pluginów",
            "Mama mówiła że będą takie dni",
            "Twój fader to najlepszy plugin",
            "Gdzieś w tym kodzie jest mały henge",
            "Spadaj!",
            "Cena detaliczna Sześć Biliardów Dolarów",
            "Idealnie do herbaty i ciasteczek",
            "Sława to po prostu mnóstwo ludzi wiedzących że istniejesz, teraz nagraj utwór",
            "Wypuszczając napięcie od '95",
            "Szczerze, powiedziałbym ci gdyby to była płatna promo",
            "E.T. może dzwonić do domu - TayPE nie",
            "Zmiana przyjdzie",
            "Flipując świnki od '76",
            "Ładowanie niedokończonych spraw",
            "Plugmaxxing jest takie wyczerpujące",
            "Gospodarz Low Stakes Studio Olympics przez 5 lat z rzędu",
            "Odkryj kim jesteś i rób to celowo",
            "To kosztuje sporo CPU aby brzmieć tak tanio",
            "Trzy mikrofony i prawda",
            "Take'i są tanie, jak łzy w deszczu",
            "Straight outta Plumpton",
            "Wyjdź z siebie i nagraj tę rzecz"
        ]
    },
    "uk-ua": {
        lang: "uk-UA",
        fontMode: "sans",
        quoteOpen: "\u00ab",
        quoteClose: "\u00bb",
        title: "TayPE - Стара школа, нові прийоми",
        metaDescription: "TayPE - це багатодоріжкова DAW для музикантів, які хочуть закінчувати платівки, а не воювати з програмою. Ціль WCAG 2.2 AA. MCP-нативно - Claude або Codex (з голосом) є основним невізуальним інтерфейсом. macOS.",
        ogTitle: "TayPE - Зробити запис",
        ogDescription: "Повернися у творчий потік з DAW іншого типу",
        text: {
            "lang-switch-label": "Мова",
            "lang-switch-go": "Перейти",
            "skip-link": "Перейти до вмісту",
            "nav-features": "Функції",
            "nav-docs": "Docs",
            "nav-community": "Спільнота",
            "nav-saying": "Відгуки",
            "nav-made-in-taype": "Made in Taype",
            "nav-pricing": "Купити",
            "sale-name": "Січневий розпродаж",
            "sale-saving": "Знижка 25%",
            "sale-use": "Введіть код",
            "sale-buy": "Купити зараз",
            "nav-download-link": "Завантажити",
            "nav-account-label": "Мій обліковий запис",
            "hero-descriptor": "Багатодоріжковий DAW для macOS",
            "hero-tagline-text": "Повернися у творчий потік\nз DAW іншого типу",
            "hero-manifesto-heading": "Стара школа, нові прийоми",
            "hero-manifesto-copy-1": "DAW TayPE бере знайому мову аналогової студії звукозапису й перебудовує її для цифрового світу. Ключові технічні рішення вже прийняті заздалегідь, тож звук оживає із самого початку. Ви можете зосередитися на створенні запису, а не блукати нетрями панелей і меню. Використовуйте TayPE разом зі своєю звичною DAW або створіть тут увесь альбом.",
            "hero-manifesto-copy-2": "TayPE ставить аудіо на перше місце в роботі з програмними й апаратними інструментами. MIDI вбудовано в аудіокліп, тож воно завжди під рукою, якщо потрібно швидко щось перезаписати. А ще TayPE створено для відкритої взаємодії з іншими інтелектуальними інструментами, а не для спроб замінити людський елемент.",
            "hero-cta": "Поїхали",
            "hero-platform": "macOS Monterey+ \u00b7 Apple Silicon Native + Intel \u00b7 VST3 хост",
            "tone-heading": "Архітектура тону",
            "tone-intro-1": "TayPE - це не плаский цифровий мікшер. Кожен канал може пройти через змодельований передпідсилювач - справжній характер обладнання, схоплений Neural Amp Modeler і застосований на джерелі. На мікс-шині змодельований двигун сумування додає консольну сатурацію, цілісність і драйв.",
            "tone-intro-2": "Емуляція консолі працює безпосередньо в аудіорушії TayPE з наднизькою затримкою. Плагіни необов’язкові, тож можете додавати свої улюблені.",
            "tone-kicker": "Ремесло спочатку. Тон у центрі.",
            "philosophy-heading": "Зробити запис",
            "philosophy-copy-1": "Taylor's Performance Environment існує, щоб допомогти вам зробити запис, а не потонути в безкінечних опціях. Повнофункціональна багатодоріжкова DAW з душею магнітофона.\nПобудований навколо потоку й відчуття чудової мікшерної консолі.\nМенше режимів, менше меню, більше музики.",
            "screenshots-tape-heading": "The Tape",
            "screenshots-heading": "Мікшерна консоль",
            "screenshots-arranger-heading": "The Arranger",
            "arranger-flow-heading": "Створено для завершення записів, а не лише для ескізів ідей",
            "arranger-flow-copy-1": "Аранжувальник TayPE навмисно лаконічний, але це не іграшка. Редагуйте аудіо прямо на таймлайні зі швидкістю та точністю, яких вимагають професійні recording workflow, без занурення у вікна, діалоги й нескінченні налаштування. Фокус - завершувати записи, а не керувати софтом.",
            "arranger-flow-copy-2": "Записуйте програмні інструменти як аудіо, зберігаючи оригінальне MIDI-виконання прикріпленим під ним. За потреби змініть ноти, таймінг або інструментування пізніше. Фіксуйте звук, не фіксуючи себе назавжди.",
            "arranger-flow-copy-3": "Якщо Melodyne встановлено, редагування висоти тону доступне там, де потрібне. Відкрийте будь-який кліп і починайте працювати - без спеціальних доріжок, керування плагінами чи ритуалу налаштування. TayPE також містить профіль гарячих клавіш «Industry Standard» для продюсерів, чий wetware вже зіставлений із Pro Tools, допомагаючи досвідченим рукам почуватися як удома з першого дня.",
            "arranger-flow-kicker": "Захопіть звук, який надихнув тейк.",
            "screenshots-laforge-heading": "LaForgé",
            "finish-heading": "Завершуйте, не виходячи з потоку",
            "finish-kicker": "Дивіться. Слухайте. Налаштовуйте. Завершуйте.",
            "finish-copy": "LaForgé - це кімната фінального доведення і вікно у ваш мікс. Саме на останньому відрізку багато записів зупиняються. Коли гучність зростає, а фініш наближається, напружені мікси починають показувати, що в них справді є. LaForgé допомагає відкрити те, що справді там є, залишатися пов’язаними з музикою і прийняти фінальні рішення, які перетворюють мікс на запис.",
            "a11y-heading": "Ремесло спочатку. Доступний за дизайном.",
            "pricing-heading": "Ціни",
            "affiliate-consent-title": "Підтримайте того, хто привів вас сюди",
            "affiliate-consent-copy": "Можна зберегти цей реферальний код у файлі cookie на 90 днів? Якщо ви придбаєте TayPE, ми надішлемо код до Moonbase, щоб людина, яка порадила вам TayPE, могла отримати комісію. Ціна не зміниться.",
            "affiliate-consent-details": "Як працює партнерське відстеження",
            "affiliate-consent-allow": "Дозволити відстеження рекомендації",
            "affiliate-consent-decline": "Продовжити без відстеження",
            "affiliate-consent-error": "Не вдалося увімкнути партнерське відстеження. Ви можете продовжити без нього.",
            "price-personal-try-first": "Завантажте TayPE і спробуйте перед купівлею.",
            "price-commercial-try-first": "Завантажте TayPE і спробуйте перед купівлею.",
            "demo-heading": "Угода така.",
            "demo-trust-1": "Без підписок",
            "demo-trust-2": "Без онлайн-активації",
            "demo-trust-3": "Без phone home",
            "demo-trust-4": "Ніщо не блокує ваші сеанси",
            "demo-connector": "Спробуйте TayPE як слід. Якщо він стане частиною того, як ви робите музику, купіть безстрокову ліцензію. Саме це тримає TayPE у русі вперед і чавить баги.",
            "price-personal-title": "Особистий",
            "moonbase-currency": "Валюта оплати",
            "moonbase-buy": "Купити за {price}",
            "moonbase-view": "Ціна в {currency}",
            "moonbase-unavailable": "Ціна при оплаті",
            "commercial-upgrade-owner": "Уже маєте особисту ліцензію?",
            "commercial-upgrade": "Перейдіть на комерційну ліцензію зі знижкою 50%",
            "commercial-upgrade-note": "Під час оформлення замовлення увійдіть у свій обліковий запис Moonbase і перевірте знижку перед оплатою.",
            "commercial-upgrade-legacy": "Купували через Lemon Squeezy?",
            "commercial-upgrade-contact": "Напишіть мені, щоб змінити ліцензію.",
            "moonbase-accessibility-note": "Якщо ціна зависока або ви хочете сплатити іншим способом, напишіть мені.",
            "price-personal-note": "одноразова покупка",
            "price-personal-feature-1": "Повна програма, всі функції",
            "price-personal-feature-2": "2 основні версії (Eras) з включеними оновленнями",
            "price-personal-feature-3": "Некомерційне використання, зокрема публікації без монетизації",
            "price-personal-feature-4": "Необмежене використання стокових плагінів TayPE в інших DAW",
            "price-commercial-title": "Комерційний",
            "price-commercial-note": "одноразова покупка",
            "price-commercial-feature-1": "Повна програма, всі функції",
            "price-commercial-feature-2": "2 основні версії (Eras) з включеними оновленнями",
            "price-commercial-feature-3": "Комерційні публікації, монетизовані релізи та робота для клієнтів",
            "price-commercial-feature-4": "Необмежене використання стокових плагінів TayPE в інших DAW",
            "education-heading": "Освіта",
            "education-copy": "Безпечно для студентів. Надішліть нам DM для кодексу дисконту.",
            "education-instagram": "Instagram \u2192",
            "education-reddit": "Reddit \u2192",
            "accessibility-note": "Напишіть мені, якщо наші ціни вам не по кишені, ви хочете обговорити інший спосіб оплати або перейти з Особистої ліцензії на Комерційну.",
            "pricing-cadence-note": "Основні версії (Eras) зазвичай виходять із річною періодичністю.\n\nНайновіша Era отримує нові функції. Попередня Era залишається в Long Term Support (LTS), з релізами обслуговування та виправлення помилок.\n\nЛіцензія включає поточну Era і наступну, зазвичай даючи 2 роки функціональних оновлень і 3 роки обслуговування.\n\nЯкщо ви вже користуєтеся TayPE і вирішите придбати оновлення, ви отримаєте значну знижку незалежно від того, з якої попередньої версії переходите.",
            "pricing-ownership-note": "Ери, включені до вашої ліцензії, залишаються вашими. Вони не припиняють працювати після завершення періоду підтримки.",
            "tape-sessions-heading": "Tape Sessions",
            "tape-sessions-load": "Завантажити список відтворення",
            "tape-sessions-notice": "Під час завантаження списку відтворення браузер з’єднується з YouTube. Google може використовувати файли cookie та сховище браузера під час роботи з програвачем.",
            "tape-sessions-youtube": "Дивитися на YouTube →",

            "download-heading": "Поїхали",
            "download-copy": "Спробуйте всі функції TayPE з першого дня. Через 30 днів TayPE і далі працює з усіма функціями й регулярно нагадує придбати ліцензію.",
            "download-apply": "Завантажити зараз",
            "download-release-notes": "Примітки до випуску",
            "community-heading": "Спільнота та підтримка",
            "saying-heading": "Відгуки",
            "saying-trustpilot": "Читати відгуки на Trustpilot",
            "community-card-1-title": "База знань",
            "community-card-1-body": "Посібник користувача та довідкова документація. Все, що вам потрібно, щоб почати та поглибити.",
            "community-card-1-link": "Прочитайте посібник \u2192",
            "community-card-1-pdf": "Завантажити PDF (англійською) \u2192",
            "community-card-2-title": "Бета-програма",
            "community-card-2-body": "Ранні збірки та release candidates до зміни публічного завантаження.",
            "community-card-2-link": "Приєднатися до бета-програми \u2192",
            "community-card-3-title": "Зв'язатися",
            "community-card-3-body": "Помилка, питання чи просто хочеш привітатися? Напиши нам - анонімно теж нормально, але залиш свою електронну пошту, якщо хочеш відповідь.",
            "community-card-3-link": "Зв'язатися \u2192",
            "community-card-4-title": "Стежити",
            "community-card-4-body": "Оновлення розробки, студійні сеанси та закулісся Ruminant Audio Works.",
            "community-card-4-instagram": "Instagram \u2192",
            "community-card-4-youtube": "YouTube \u2192",
            "community-card-4-reddit": "Reddit \u2192",
            "community-card-4-discord": "Discord \u2192",
            "community-card-4-bluesky": "Bluesky \u2192",
            "footer-docs": "Docs",
            "footer-affiliates": "Партнерська програма",
            "footer-terms": "T&Cs",
            "footer-privacy": "Конфіденційність",
            "footer-site-data": "Політика cookies",
            "footer-copy": "\u00a9 2026 Ruminant Audio Works. TayPE - це продукт Ruminant Audio Works Ltd. Company No. 16978494. Registered in England and Wales."
        },
        html: {
            "a11y-copy": "<strong>Ремесло потребує доступу.</strong> <strong>Доступність - не функція. Це фундамент.</strong>Бо інтерфейс має зустрічати музикантів там, де вони є. TayPE цілиться в WCAG 2.2 AA усюди. Режим високого контрасту з співвідношенням тексту 15:1+. Кожен стан передається формою та іконкою, ніколи лише кольором. Гарячі клавіші для кожної дії. Для невізуальних робочих процесів MCP через Claude чи Codex є основним інтерфейсом - голосове керування включено. Вбудовану підтримку програм зчитування з екрана заплановано для версії 2.",
        },
        attrs: {
            "nav-account": { title: "Відкривається в новій вкладці" },
            "nav-logo": { alt: "Логотип TayPE" },
            "hero-logo": { alt: "Логотип котушки TayPE" },
            "screenshot-tape": { alt: "TayPE tape machine - reel-to-reel tape transport above multitrack mixer channels" },
            "screenshot-1": { alt: "TayPE mixer - multi-track channel strips with modelled preamps, EQ, compressor, inserts, and faders" },
            "screenshot-2": { alt: "TayPE arranger - clips arranged across tracks with track headers and transport controls" },
            "screenshot-laforge": { alt: "TayPE LaForgé mastering view - limiter, loudness statistics, loudness graph, stereo tools, mixer channels, and master bus" },
        },
        gregisms: [
            "Ти матимеш все й будеш щасливим",
            "Віддайся тейку",
            "Припини крутити ручки. Почни завершувати",
            "Червоне світло - твій друг",
            "Якщо звучить добре, то може бути добрим. Пов чай та повернись до цього",
            "Експортуй. Іди далі",
            "Feel - це не параметр плагіна",
            "Найкращий компресор - це рішучість",
            "Пісня нічого не знає про твій сигнальний ланцюг",
            "Припини соло. Почни слухати",
            "Не слухай очима",
            "Чудова пісня, погано записана, краща за погану пісню ідеально записану",
            "Кнопка mute - найпотужніший інструмент у твойому рекові",
            "Експортуй. Назви. Забудь",
            "Якщо не чуєш монозвуку, то це не існує",
            "Ніхто ніколи не танцював під метром кореляції фази",
            "Присутність над лиском",
            "Кнопка запису - це не пропозиція",
            "Ти не мікшуєш. Ти уникаєш завершення",
            "Випусти грубий мікс",
            "Три мікрофони та гарна кімната краще за тридцять два плагіни",
            "Архів - це не прокрастинація. Це рішення",
            "Найкращий EQ - це аранжування",
            "Твоя референтна композиція тебе обманює. Вір своїм вухам",
            "Менше доріжок, більше правди",
            "Метроном не робить groove. Робить це барабанщик",
            "Якщо потрібно більше ніж три плагіни, то джерело неправильне",
            "Запиши композицію",
            "Припини тремтіти і запиши проклятущу композицію",
            "Запиши композицію?",
            "Це ручки, які ти не крутиш",
            "Моно - це новий Стерео",
            "Змійиний жир?",
            "Продовжуй давати газ!",
            "Давай розберемось",
            "Почнемо",
            "Тепер з додатковими гвинтами й іржею",
            "Йде чудово",
            "Куди ти йдеш зі своїм stem splitterом? Це мій kick drum",
            "Ще один крихітний плагін",
            "Абсолютний лайфхак, який профі не хочуть щоб ти знав",
            "Преміум-план тепер включає справжній органічний mojo сумнівного походження",
            "Максимум 4 плагіни, інакше джерело неправильне",
            "Експозиція вийшла боком капітану Оатсу",
            "Тепер з 260% більшим cowbell-ом",
            "Це йде до одинадцяти",
            "Веселись весь час",
            "Рецензія сказала, що цей мікс - тріумф посередності",
            "На квантовому рівні аналог - це просто цифра",
            "Тепер з додатковою Love Supreme",
            "John Coltrane",
            "Завжди за 24 години від Tulsa",
            "160% більше justified and ancient",
            "На 90% менше розговорів, на 95% більше дій",
            "DAW без плагінів",
            "Мама казала що будуть такі дні",
            "Твій fader - найкращий плагін",
            "Десь у цьому коді сховано маленьке henге",
            "Іди звідси!",
            "РРЦ Шість Квінтильйонів Доларів",
            "Гарно поєднується з чаєм та печивом",
            "Слава - це просто купа людей що знають про твоє існування, тепер запиши композицію",
            "Скидаючи напругу з '95-го",
            "Щиро, я б тобі сказав якби це була платна реклама",
            "E.T. може телефонувати додому - TayPE ні",
            "Зміна прийде",
            "Флопаємо поросят з '76-го",
            "Завантажується твоя незавершена робота",
            "Plugmaxxing так виснажує",
            "Хост Low Stakes Studio Olympics уже 5 років поспіль",
            "Дізнайся хто ти й робиш це навмисне",
            "Багато CPU щоб звучати так дешево",
            "Три мікрофони і правда",
            "Тейки дешеві, як сльози в дощі",
            "Straight outta Plumpton",
            "Вийди зі своєї дороги й запиши цю річ"
        ]
    },
    "el-gr": {
        lang: "el-GR",
        fontMode: "sans",
        quoteOpen: "\u00ab",
        quoteClose: "\u00bb",
        title: "TayPE - Παλιά σχολή, νέα κόλπα",
        metaDescription: "Το TayPE είναι ένα multitrack DAW για μουσικούς που θέλουν να ολοκληρώσουν δίσκους, όχι να παλεύουν με λογισμικό. Στόχος WCAG 2.2 AA. MCP-native - Claude ή Codex (με φωνή) είναι το κύριο μη-οπτικό περιβάλλον. macOS.",
        ogTitle: "TayPE - Κάντε το δίσκο",
        ogDescription: "Ξαναβρές τη ροή σου, με ένα διαφορετικό DAW",
        text: {
            "lang-switch-label": "Γλώσσα",
            "lang-switch-go": "Πάμε",
            "skip-link": "Μετάβαση στο περιεχόμενο",
            "nav-features": "Χαρακτηριστικά",
            "nav-docs": "Docs",
            "nav-community": "Κοινότητα",
            "nav-saying": "Μαρτυρίες",
            "nav-made-in-taype": "Made in Taype",
            "nav-pricing": "Αγορά",
            "sale-name": "Εκπτώσεις Ιανουαρίου",
            "sale-saving": "Έκπτωση 25%",
            "sale-use": "Με τον κωδικό",
            "sale-buy": "Αγορά τώρα",
            "nav-download-link": "Λήψη",
            "nav-account-label": "Ο λογαριασμός μου",
            "hero-descriptor": "Πολυτροχικό DAW για macOS",
            "hero-tagline-text": "Ξαναβρές τη ροή σου,\nμε ένα διαφορετικό DAW",
            "hero-manifesto-heading": "Παλιά σχολή, νέα κόλπα",
            "hero-manifesto-copy-1": "Το DAW TayPE παίρνει την οικεία γλώσσα του αναλογικού στούντιο ηχογράφησης και την ξαναχτίζει για έναν ψηφιακό κόσμο. Οι κρίσιμες τεχνικές αποφάσεις έχουν ληφθεί εκ των προτέρων, ώστε ο ήχος να είναι ζωντανός από την πρώτη στιγμή. Μπορείτε να επικεντρωθείτε στη δημιουργία του δίσκου, αντί να εξερευνάτε τα βάθη των πάνελ και των μενού. Χρησιμοποιήστε το TayPE μαζί με την υπάρχουσα DAW σας ή φτιάξτε εδώ ολόκληρο τον δίσκο.",
            "hero-manifesto-copy-2": "Το TayPE δίνει προτεραιότητα στον ήχο τόσο για τα εικονικά όσο και για τα φυσικά όργανα, με το MIDI ενσωματωμένο στο κλιπ ήχου και πάντα διαθέσιμο, αν χρειαστεί να ξαναγράψετε κάτι στα γρήγορα. Και έχει σχεδιαστεί για να συνδέεται ανοιχτά με άλλα ευφυή εργαλεία, αντί να επιχειρεί να αντικαταστήσει τον ανθρώπινο παράγοντα.",
            "hero-cta": "Ξεκινάμε",
            "hero-platform": "macOS Monterey+ \u00b7 Apple Silicon Native + Intel \u00b7 VST3 host",
            "tone-heading": "Αρχιτεκτονική τόνου",
            "tone-intro-1": "Το TayPE δεν είναι ένας επίπεδος ψηφιακός μίκτης. Κάθε κανάλι μπορεί να περάσει από μοντελοποιημένο στάδιο preamp - πραγματικός χαρακτήρας hardware που καταγράφηκε με τον Neural Amp Modeler και εφαρμόζεται στην πηγή. Στο mix bus, μια μοντελοποιημένη μηχανή summing προσθέτει κορεσμό, συνοχή και ώθηση τύπου κονσόλας.",
            "tone-intro-2": "Η εξομοίωση κονσόλας τρέχει απευθείας στη μηχανή ήχου του TayPE με εξαιρετικά χαμηλή καθυστέρηση. Τα plug-in είναι προαιρετικά και μπορείς να χρησιμοποιήσεις τα αγαπημένα σου.",
            "tone-kicker": "Τέχνη πρώτα. Τόνος στο κέντρο.",
            "philosophy-heading": "Κάντε το δίσκο",
            "philosophy-copy-1": "Το Taylor's Performance Environment υπάρχει για να σας βοηθήσει να φτιάξετε τον δίσκο, όχι να πνιγείτε σε ατελείωτες επιλογές. Ένα πλήρως εξοπλισμένο πολυτροχικό DAW με την ψυχή μιας ταινιογραφικής μηχανής.\nΧτισμένο γύρω από τη ροή και την αίσθηση μιας σπουδαίας κονσόλας μίξης.\nΛιγότερες λειτουργίες, λιγότερα μενού, περισσότερη μουσική.",
            "screenshots-tape-heading": "The Tape",
            "screenshots-heading": "Η κονσόλα μίξης",
            "screenshots-arranger-heading": "The Arranger",
            "arranger-flow-heading": "Φτιαγμένο για να τελειώνεις δίσκους, όχι απλώς να σκιαγραφείς ιδέες",
            "arranger-flow-copy-1": "Ο arranger του TayPE είναι σκόπιμα λιτός, αλλά δεν είναι παιχνίδι. Επεξεργαστείτε audio απευθείας στο timeline με την ταχύτητα και ακρίβεια που απαιτούν τα επαγγελματικά recording workflows, χωρίς να θαφτείτε κάτω από παράθυρα, διαλόγους και ατελείωτες ρυθμίσεις. Η εστίαση είναι να τελειώνεις δίσκους, όχι να διαχειρίζεσαι software.",
            "arranger-flow-copy-2": "Ηχογραφήστε software instruments ως audio κρατώντας την αρχική MIDI εκτέλεση συνδεδεμένη από κάτω. Αλλάξτε νότες, timing ή instrumentation αργότερα αν χρειάζεται. Δεσμευτείτε στον ήχο χωρίς να δεσμευτείτε για πάντα.",
            "arranger-flow-copy-3": "Αν το Melodyne είναι εγκατεστημένο, η επεξεργασία pitch είναι διαθέσιμη όπου τη χρειάζεστε. Ανοίξτε οποιοδήποτε clip και αρχίστε να δουλεύετε - χωρίς dedicated tracks, διαχείριση plugin ή τελετουργία setup. Το TayPE περιλαμβάνει επίσης το προφίλ συντομεύσεων «Industry Standard» για παραγωγούς των οποίων το wetware είναι ήδη χαρτογραφημένο στο Pro Tools, βοηθώντας τα έμπειρα χέρια να νιώσουν σαν στο σπίτι τους από την πρώτη μέρα.",
            "arranger-flow-kicker": "Πιάσε τον ήχο που ενέπνευσε το take.",
            "screenshots-laforge-heading": "LaForgé",
            "finish-heading": "Τελείωσε χωρίς να βγεις από τη ροή",
            "finish-kicker": "Κοίτα. Άκου. Ρύθμισε. Τελείωσε.",
            "finish-copy": "Το LaForgé είναι ένας χώρος τελειώματος και ένα παράθυρο στο mix σου. Το τελευταίο χιλιόμετρο είναι εκεί όπου πολλοί δίσκοι κολλάνε. Καθώς η ένταση ανεβαίνει και η γραμμή τερματισμού πλησιάζει, τα πιεσμένα mix αρχίζουν να αποκαλύπτουν τι υπάρχει πραγματικά. Το LaForgé σε βοηθά να φανερώσεις αυτό που είναι πραγματικά εκεί, να μείνεις συνδεδεμένος με τη μουσική και να πάρεις τις τελικές αποφάσεις που μετατρέπουν ένα mix σε δίσκο.",
            "a11y-heading": "Τέχνη πρώτα. Προσβάσιμο από το σχεδιασμό.",
            "pricing-heading": "Τιμολόγηση",
            "affiliate-consent-title": "Υποστηρίξτε το άτομο που σας έστειλε εδώ",
            "affiliate-consent-copy": "Μπορούμε να αποθηκεύσουμε αυτόν τον κωδικό παραπομπής σε cookie για 90 ημέρες; Αν αγοράσετε το TayPE, θα στείλουμε τον κωδικό στη Moonbase ώστε το άτομο που σας το πρότεινε να μπορεί να λάβει προμήθεια. Η τιμή παραμένει ίδια.",
            "affiliate-consent-details": "Πώς λειτουργεί η παρακολούθηση συνεργατών",
            "affiliate-consent-allow": "Να επιτρέπεται η παρακολούθηση",
            "affiliate-consent-decline": "Συνέχεια χωρίς παρακολούθηση",
            "affiliate-consent-error": "Δεν ήταν δυνατή η ενεργοποίηση της παρακολούθησης συνεργάτη. Μπορείτε να συνεχίσετε χωρίς αυτήν.",
            "price-personal-try-first": "Κατέβασε το TayPE και δοκίμασέ το πριν αγοράσεις.",
            "price-commercial-try-first": "Κατέβασε το TayPE και δοκίμασέ το πριν αγοράσεις.",
            "demo-heading": "Αυτή είναι η συμφωνία.",
            "demo-trust-1": "Χωρίς συνδρομές",
            "demo-trust-2": "Χωρίς ενεργοποίηση μέσω διαδικτύου",
            "demo-trust-3": "Χωρίς phone home",
            "demo-trust-4": "Τίποτα δεν κλειδώνει τις συνεδρίες σου",
            "demo-connector": "Δοκίμασε σωστά το TayPE. Αν γίνει κομμάτι του τρόπου που φτιάχνεις μουσική, αγόρασε μια διηνεκή άδεια. Αυτό κρατάει το TayPE να ανοίγει νέους δρόμους και τα bugs να σπάνε.",
            "price-personal-title": "Προσωπικό",
            "moonbase-currency": "Νόμισμα πληρωμής",
            "moonbase-buy": "Αγορά με {price}",
            "moonbase-view": "Τιμή σε {currency}",
            "moonbase-unavailable": "Τιμή στο ταμείο",
            "commercial-upgrade-owner": "Έχετε ήδη προσωπική άδεια;",
            "commercial-upgrade": "Αναβάθμιση σε εμπορική άδεια με έκπτωση 50%",
            "commercial-upgrade-note": "Συνδεθείτε στον λογαριασμό σας στο Moonbase κατά την ολοκλήρωση της αγοράς και ελέγξτε την έκπτωση πριν πληρώσετε.",
            "commercial-upgrade-legacy": "Αγοράσατε μέσω Lemon Squeezy;",
            "commercial-upgrade-contact": "Γράψτε μου για την αναβάθμιση.",
            "moonbase-accessibility-note": "Αν η τιμή ξεπερνά τον προϋπολογισμό σας ή θέλετε να πληρώσετε με άλλο τρόπο, γράψτε μου.",
            "price-personal-note": "αγορά μιας φοράς",
            "price-personal-feature-1": "Πλήρη εφαρμογή, όλα τα χαρακτηριστικά",
            "price-personal-feature-2": "2 κύριες εκδόσεις (Eras) με συμπεριλαμβανόμενες ενημερώσεις",
            "price-personal-feature-3": "Μη εμπορική χρήση, με δημοσίευση χωρίς έσοδα",
            "price-personal-feature-4": "Απεριόριστη χρήση των stock plugin του TayPE σε άλλα DAW",
            "price-commercial-title": "Εμπορική",
            "price-commercial-note": "αγορά μιας φοράς",
            "price-commercial-feature-1": "Πλήρη εφαρμογή, όλα τα χαρακτηριστικά",
            "price-commercial-feature-2": "2 κύριες εκδόσεις (Eras) με συμπεριλαμβανόμενες ενημερώσεις",
            "price-commercial-feature-3": "Εμπορικές δημοσιεύσεις, κυκλοφορίες με έσοδα και εργασία για πελάτες",
            "price-commercial-feature-4": "Απεριόριστη χρήση των stock plugin του TayPE σε άλλα DAW",
            "education-heading": "Εκπαίδευση",
            "education-copy": "Δωρεάν για φοιτητές. Στείλτε μας ένα DM για κωδικό έκπτωσης.",
            "education-instagram": "Instagram \u2192",
            "education-reddit": "Reddit \u2192",
            "accessibility-note": "Γράψτε μου αν οι τιμές μας ξεπερνούν τον προϋπολογισμό σας, αν θέλετε να συζητήσουμε έναν άλλο τρόπο πληρωμής ή αν θέλετε να αναβαθμίσετε από Προσωπικό σε Εμπορικό.",
            "pricing-cadence-note": "Οι κύριες εκδόσεις (Eras) κυκλοφορούν συνήθως με ετήσια συχνότητα.\n\nΗ νεότερη Era λαμβάνει νέες λειτουργίες. Η προηγούμενη Era παραμένει σε Long Term Support (LTS), με εκδόσεις συντήρησης και διορθώσεων σφαλμάτων.\n\nΗ άδειά σας περιλαμβάνει την τρέχουσα Era και την επόμενη, συνήθως δίνοντας 2 χρόνια ενημερώσεων λειτουργιών και 3 χρόνια κάλυψης συντήρησης.\n\nΟι υπάρχοντες χρήστες έχουν σημαντική έκπτωση αν επιλέξουν αναβάθμιση επί πληρωμή από οποιαδήποτε προηγούμενη έκδοση.",
            "pricing-ownership-note": "Οι Eras που καλύπτει η άδειά σου παραμένουν δικές σου. Δεν σταματούν να λειτουργούν όταν λήγει η περίοδος υποστήριξης.",
            "tape-sessions-heading": "Tape Sessions",
            "tape-sessions-load": "Φόρτωση λίστας αναπαραγωγής",
            "tape-sessions-notice": "Η φόρτωση της λίστας αναπαραγωγής συνδέει το πρόγραμμα περιήγησης με το YouTube. Η Google ενδέχεται να χρησιμοποιεί cookie και τον χώρο αποθήκευσης του προγράμματος περιήγησης όταν χρησιμοποιείς το πρόγραμμα αναπαραγωγής.",
            "tape-sessions-youtube": "Δείτε στο YouTube →",

            "download-heading": "Ξεκινάμε",
            "download-copy": "Δοκίμασε όλες τις λειτουργίες του TayPE από την πρώτη μέρα. Μετά από 30 ημέρες, το TayPE παραμένει πλήρως λειτουργικό και σου υπενθυμίζει τακτικά να αγοράσεις άδεια.",
            "download-apply": "Λήψη τώρα",
            "download-release-notes": "Σημειώσεις έκδοσης",
            "community-heading": "Κοινότητα & Υποστήριξη",
            "saying-heading": "Μαρτυρίες",
            "saying-trustpilot": "Διαβάστε κριτικές στο Trustpilot",
            "community-card-1-title": "Βάση γνώσης",
            "community-card-1-body": "Εγχειρίδιο χρήστη και τεκμηρίωση αναφοράς. Όλα όσα χρειάζεστε για να ξεκινήσετε και να εμβαθύνετε.",
            "community-card-1-link": "Διαβάστε το εγχειρίδιο \u2192",
            "community-card-1-pdf": "Λήψη PDF (στα αγγλικά) \u2192",
            "community-card-2-title": "Πρόγραμμα beta",
            "community-card-2-body": "Πρώιμα builds και release candidates πριν αλλάξει το δημόσιο download.",
            "community-card-2-link": "Μπείτε στο πρόγραμμα beta \u2192",
            "community-card-3-title": "Επικοινωνία",
            "community-card-3-body": "Σφάλμα, ερώτηση, ή απλώς θες να πεις γεια; Γράψε μας - ανώνυμα μια χαρά, αλλά άφησε το email σου αν θες απάντηση.",
            "community-card-3-link": "Επικοινωνία \u2192",
            "community-card-4-title": "Ακολουθήστε μας",
            "community-card-4-body": "Ενημερώσεις ανάπτυξης, συνεδρίες στούντιο και κάτω από τα παρασκήνια του Ruminant Audio Works.",
            "community-card-4-instagram": "Instagram \u2192",
            "community-card-4-youtube": "YouTube \u2192",
            "community-card-4-reddit": "Reddit \u2192",
            "community-card-4-discord": "Discord \u2192",
            "community-card-4-bluesky": "Bluesky \u2192",
            "footer-docs": "Docs",
            "footer-affiliates": "Συνεργάτες",
            "footer-terms": "T&Cs",
            "footer-privacy": "Απόρρητο",
            "footer-site-data": "Πολιτική cookies",
            "footer-copy": "\u00a9 2026 Ruminant Audio Works. Το TayPE είναι προϊόν του Ruminant Audio Works Ltd. Company No. 16978494. Registered in England and Wales."
        },
        html: {
        "a11y-copy": "<strong>Η τέχνη απαιτεί πρόσβαση.</strong> <strong>Η προσβασιμότητα δεν είναι λειτουργία. Είναι θεμέλιο.</strong>Γιατί το περιβάλλον πρέπει να συναντά τους μουσικούς εκεί που είναι. Το TayPE στοχεύει WCAG 2.2 AA σε όλα. Λειτουργία υψηλής αντίθεσης με αναλογίες κειμένου 15:1+. Κάθε κατάσταση μεταδίδεται με σχήμα και εικονίδιο, ποτέ μόνο με χρώμα. Συντομεύσεις πληκτρολογίου για κάθε ενέργεια. Για μη-οπτικές ροές εργασίας, το MCP μέσω Claude ή Codex είναι το κύριο περιβάλλον - με έλεγχο φωνής. Η εγγενής υποστήριξη αναγνωστών οθόνης έχει προγραμματιστεί για την έκδοση 2.",
        },
        attrs: {
            "nav-account": { title: "Ανοίγει σε νέα καρτέλα" },
            "nav-logo": { alt: "Λογότυπο TayPE" },
            "hero-logo": { alt: "Λογότυπο κηنούλα TayPE" },
            "screenshot-tape": { alt: "TayPE tape machine - reel-to-reel tape transport above multitrack mixer channels" },
            "screenshot-1": { alt: "TayPE mixer - multi-track channel strips with modelled preamps, EQ, compressor, inserts, and faders" },
            "screenshot-2": { alt: "TayPE arranger - clips arranged across tracks with track headers and transport controls" },
            "screenshot-laforge": { alt: "TayPE LaForgé mastering view - limiter, loudness statistics, loudness graph, stereo tools, mixer channels, and master bus" },
        },
        gregisms: [
            "Θα κατέχεις τα πάντα και θα είσαι ευτυχής",
            "Δεσμέψου στο take",
            "Σταμάτησε να στρίβεις κουμπιά. Ξεκίνησε να τελειώνεις",
            "Το κόκκινο φως είναι ο φίλος σου",
            "Αν ακούγεται καλά, μπορεί να είναι καλό. Πάρε ένα καφέ και γύρνα",
            "Εξαγωγή. Συνέχισε",
            "Το feel δεν είναι παράμετρος plugin",
            "Ο καλύτερος compressor είναι η απόφαση",
            "Το κομμάτι δεν νοιάζεται για το signal chain σου",
            "Σταμάτησε το solo. Ξεκίνησε να ακούς",
            "Μην ακούς με τα μάτια",
            "Ένα υπέροχο κομμάτι κακώς ηχογραφημένο νικά ένα κακό κομμάτι τέλεια ηχογραφημένο",
            "Το κουμπί mute είναι το πιο ισχυρό εργαλείο στο ράφι σου",
            "Εξαγωγή. Ονόμασε. Ξέχασε",
            "Αν δεν το ακούς σε mono, δεν υπάρχει",
            "Κανείς ποτέ δεν χόρεψε σε ένα μέτρο phase correlation",
            "Παρουσία πάνω από γυαλάδα",
            "Το κουμπί record δεν είναι υπόδειξη",
            "Δεν κάνεις mix. Αποφεύγεις να τελειώσεις",
            "Στείλε το rough mix",
            "Τρία μικρόφωνα και ένα καλό δωμάτιο καλύτερα από τριάντα δύο plugins",
            "Το αρχείο δεν είναι αναβολή. Είναι απόφαση",
            "Το καλύτερο EQ είναι η διευθέτηση",
            "Το reference track σου σε ψεύδεται. Δες τα αυτιά σου",
            "Λιγότερες διαδρομές, περισσότερη αλήθεια",
            "Το click δεν δημιουργεί το groove. Το κάνει ο τυμπανιστής",
            "Αν χρειάζεσαι περισσότερα από τρία plugins, η πηγή είναι λάθος",
            "Γράψε το κομμάτι",
            "Σταμάτησε το τρέμουλο και γράψε το μαλακό κομμάτι",
            "Γράψε το κομμάτι;",
            "Είναι τα κουμπιά που δεν στρίβεις",
            "Mono είναι το νέο Stereo",
            "Φίδι λάδι;",
            "Δώσε γάζι!",
            "Ας το δούμε",
            "Ας ξεκινήσουμε",
            "Τώρα με επιπλέον βίδες και σκουριά",
            "Πάει υπέροχα",
            "Που πηγαίνεις με αυτό το stem splitter; Αυτό είναι ο kick drum μου",
            "Ακόμα ένα ασχήμαστο plugin",
            "Το απόλυτο life hack που οι pros δεν θέλουν να ξέρεις",
            "Το premium plan τώρα περιλαμβάνει αυθεντικό organic mojo από αμφίβολη προέλευση",
            "Μέγιστο 4 plugins ή η πηγή είναι λάθος",
            "Η έκθεση είναι αυτό που κατέστρεψε τον Captain Oates",
            "Τώρα με 260% περισσότερο cowbell",
            "Αυτό πάει ως το ένδεκα",
            "Διασκέδασε όλη την ώρα",
            "Η κριτική είπε ότι αυτό το mix ήταν ένας θρίαμβος της μετριότητας",
            "Σε κβαντικό επίπεδο το αναλογικό είναι απλώς ψηφιακό",
            "Τώρα με επιπλέον Love Supreme",
            "John Coltrane",
            "Πάντα 24 ώρες από Tulsa",
            "160% περισσότερο justified and ancient",
            "90% λιγότερη κουβέντα, 95% περισσότερη δράση",
            "Η DAW χωρίς plugins",
            "Μαμά είπε ότι θα υπήρχαν τέτοιες μέρες",
            "Ο fader σου είναι το καλύτερο plugin",
            "Κάπου σε αυτόν τον κώδικα υπάρχει ένα μικρό henge",
            "Χάσου!",
            "ΣΕΤ Έξι Χιλιάδες Δισεκατομμύρια Δολάρια",
            "Ταιριάζει καλά με τσάι και μπισκότα",
            "Η φήμη είναι απλώς ένα σωρό άνθρωποι που γνωρίζουν ότι υπάρχεις, τώρα γράψε το κομμάτι",
            "Απελευθερώνοντας την πίεση από το '95",
            "Ειλικρινά, θα σου το έλεγα αν ήταν πληρωμένη διαφήμιση",
            "Το E.T. ίσως να τηλεφωνήσει στο σπίτι - το TayPE δεν θα",
            "Μια αλλαγή θα έρθει",
            "Flop pigs από το '76",
            "Φορτώνονται τα ανολοκλήρωτα πράγματα σου",
            "Το Plugmaxxing είναι τόσο κουραστικό",
            "Ο αρχηγός των Low Stakes Studio Olympics 5 χρόνια στη σειρά",
            "Ανακάλυψε ποιος είσαι και κάντο σκόπιμα",
            "Κοστίζει πολλή CPU για να ακούγεται τόσο φτηνό",
            "Τρία μικρόφωνα και η αλήθεια",
            "Τα takes είναι φτηνά, σαν δάκρυα στη βροχή",
            "Straight outta Plumpton",
            "Βγες από τον δρόμο σου και γράψε το πράγμα"
        ]
    }
};

function defineSiteLocale(key, localeData) {
    const source = locales["en-gb"];
    locales[key] = {
        ...source,
        ...localeData,
        text: { ...source.text, ...localeData.text },
        html: { ...source.html, ...(localeData.html || {}) },
        attrs: { ...source.attrs, ...(localeData.attrs || {}) },
        gregisms: localeData.gregisms || source.gregisms,
    };
}

defineSiteLocale("ar", {
    lang: "ar",
    dir: "rtl",
    fontMode: "arabic",
    quoteOpen: "«",
    quoteClose: "»",
    title: "TayPE - روح المدرسة القديمة، حيل جديدة",
    metaDescription: "TayPE منصة DAW متعددة المسارات لنظام macOS، صُممت للموسيقيين الذين يريدون إنهاء التسجيلات لا مصارعة البرامج. تستهدف WCAG 2.2 AA، وتدعم MCP أصلاً عبر Claude أو Codex بما في ذلك الصوت.",
    ogTitle: "TayPE - اصنع التسجيل",
    ogDescription: "استعد انسيابك الإبداعي، مع DAW من نوع مختلف",
    text: {
        "lang-switch-label": "اللغة",
        "lang-switch-go": "انتقال",
        "skip-link": "انتقل إلى المحتوى",
        "nav-features": "الميزات",
        "nav-docs": "الدليل",
        "nav-community": "المجتمع",
        "nav-saying": "آراء المستخدمين",
        "nav-made-in-taype": "Made in Taype",
        "nav-pricing": "شراء",
        "sale-name": "تخفيضات يناير",
        "sale-saving": "خصم ٢٥٪",
        "sale-use": "استخدم الرمز",
        "sale-buy": "اشترِ الآن",
        "nav-download-link": "تنزيل",
        "nav-account-label": "حسابي",
        "hero-descriptor": "DAW متعدد المسارات لنظام macOS",
        "hero-tagline-text": "استعد انسيابك الإبداعي،\nمع DAW من نوع مختلف",
        "hero-manifesto-heading": "روح المدرسة القديمة، حيل جديدة",
        "hero-manifesto-copy-1": "يأخذ برنامج DAW TayPE اللغة المألوفة لاستوديو التسجيل التناظري ويعيد بناءها لعالم رقمي. لقد اتُخذت القرارات الهندسية الحاسمة مسبقاً، ليكون الصوت نابضاً بالحياة من أول استخدام. يمكنك التركيز على صنع التسجيل، بدلاً من التنقيب في أعماق اللوحات والقوائم. استخدم TayPE إلى جانب برنامج DAW الحالي لديك، أو أنجز التسجيل كاملاً هنا.",
        "hero-manifesto-copy-2": "يعطي TayPE الأولوية للصوت عند العمل مع الآلات البرمجية والمادية، مع تضمين بيانات MIDI في المقطع الصوتي لتبقى دائماً في متناول اليد إذا احتجت إلى إعادة التسجيل بسرعة. وقد صُمم ليتصل بانفتاح مع أدوات ذكية أخرى، بدلاً من محاولة أن يحل محل العنصر البشري.",
        "hero-cta": "لنبدأ التسجيل",
        "hero-platform": "macOS Monterey+ · Apple Silicon أصلي + Intel · مضيف VST3",
        "tone-heading": "معمارية الصوت",
        "tone-intro-1": "TayPE ليس ميكسرًا رقميًا مسطحًا. يمكن لكل قناة أن تمر عبر مرحلة preamp مُنمذجة - شخصية عتاد حقيقي التقطها Neural Amp Modeler وتُطبَّق من المصدر. وعلى ناقل المكس، يضيف محرك جمع مُنمذج تشبعًا وتماسكًا ودفعًا بروح الكونسول.",
        "tone-intro-2": "تعمل محاكاة الكونسول مباشرةً في محرك الصوت في TayPE بزمن تأخير فائق الانخفاض. الإضافات اختيارية، ويمكنك استخدام إضافاتك المفضلة.",
        "tone-kicker": "الحرفة أولاً. النبرة في القلب.",
        "philosophy-heading": "اصنع التسجيل",
        "philosophy-copy-1": "Taylor's Performance Environment موجود ليساعدك على صنع التسجيل، لا الغرق في خيارات لا تنتهي. DAW متعدد المسارات متكامل الميزات بروح آلة الشريط.\nمبني حول تدفق وإحساس كونسول مزج عظيم.\nأوضاع أقل، قوائم أقل، موسيقى أكثر.",
        "screenshots-tape-heading": "الشريط",
        "screenshots-heading": "كونسول المزج",
        "screenshots-arranger-heading": "الموزّع",
        "arranger-flow-heading": "مبني لإنهاء التسجيلات، لا لمجرد رسم الأفكار",
        "arranger-flow-copy-1": "موزّع TayPE مقصود أن يكون رشيقًا، لكنه ليس لعبة. حرّر الصوت مباشرة على الخط الزمني بسرعة ودقة تناسب سير عمل التسجيل الاحترافي، من دون أن تُدفن تحت النوافذ والحوارات والإعدادات اللانهائية. التركيز على إنهاء التسجيلات، لا إدارة البرنامج.",
        "arranger-flow-copy-2": "سجّل آلات البرمجيات كصوت مع إبقاء أداء MIDI الأصلي متصلاً تحته. غيّر النغمات أو التوقيت أو الآلة لاحقًا إذا احتجت. التزم بالصوت من دون أن تغلق الباب إلى الأبد.",
        "arranger-flow-copy-3": "إذا كان Melodyne مثبتًا، يصبح تحرير الطبقة متاحًا حيث تحتاجه. افتح أي مقطع وابدأ العمل - بلا مسارات مخصصة، ولا إدارة إضافات، ولا طقس إعداد. يتضمن TayPE أيضًا ملف مفاتيح “Industry Standard” للمنتجين الذين حفظت أيديهم Pro Tools بالفعل، حتى يشعر أصحاب الخبرة أنهم في بيتهم من اليوم الأول.",
        "arranger-flow-kicker": "التقط الصوت الذي ألهم الأداء.",
        "screenshots-laforge-heading": "LaForgé",
        "finish-heading": "أنهِ العمل من دون كسر التدفق",
        "finish-kicker": "انظر. اسمع. عدّل. أنهِ.",
        "finish-copy": "LaForgé غرفة إنهاء ونافذة على المكس. الميل الأخير هو المكان الذي تتعطل فيه تسجيلات كثيرة. عندما يرتفع الصوت ويقترب خط النهاية، تبدأ المكسات المجهدة بكشف حقيقتها. يساعدك LaForgé على رؤية ما هو موجود فعلاً، والبقاء متصلاً بالموسيقى، واتخاذ القرارات الأخيرة التي تحول المكس إلى تسجيل.",
        "a11y-heading": "الحرفة أولاً. إتاحة مدمجة في التصميم.",
        "pricing-heading": "الأسعار",
        "affiliate-consent-title": "ادعم الشخص الذي أرسلك إلينا",
        "affiliate-consent-copy": "هل تسمح لنا بحفظ رمز الإحالة هذا في ملف تعريف ارتباط لمدة 90 يومًا؟ إذا اشتريت TayPE، فسنرسل الرمز إلى Moonbase حتى يتمكن من أحالك إلينا من الحصول على عمولة. لن يتغير السعر.",
        "affiliate-consent-details": "كيف يعمل تتبع الإحالات",
        "affiliate-consent-allow": "السماح بتتبع الإحالة",
        "affiliate-consent-decline": "المتابعة من دون تتبع",
        "affiliate-consent-error": "تعذّر تفعيل تتبع الإحالة. يمكنك المتابعة من دونه.",
        "price-personal-try-first": "حمّل وجرّب قبل أن تشتري.",
        "price-commercial-try-first": "حمّل وجرّب قبل أن تشتري.",
        "demo-heading": "إليك الاتفاق.",
        "demo-trust-1": "لا اشتراكات",
        "demo-trust-2": "لا تفعيل عبر الإنترنت",
        "demo-trust-3": "لا اتصال بالبيت",
        "demo-trust-4": "لا شيء يقفل جلساتك",
        "demo-connector": "جرّب TayPE كما يجب. إذا أصبح جزءاً من طريقتك في صنع الموسيقى، فاشترِ رخصة دائمة. هذا ما يبقي TayPE يفتح أرضاً جديدة، ويسحق العلل.",
        "price-personal-title": "شخصية",
        "moonbase-currency": "عملة الدفع",
        "moonbase-buy": "شراء مقابل ⁦{price}⁩",
        "moonbase-view": "عرض السعر بعملة ⁦{currency}⁩",
        "moonbase-unavailable": "السعر عند الدفع",
        "commercial-upgrade-owner": "هل لديك رخصة شخصية بالفعل؟",
        "commercial-upgrade": "رقِّ إلى رخصة تجارية بخصم 50%",
        "commercial-upgrade-note": "سجّل الدخول إلى حسابك في Moonbase عند إتمام الشراء وتأكّد من تطبيق الخصم قبل الدفع.",
        "commercial-upgrade-legacy": "هل اشتريت الرخصة عبر Lemon Squeezy؟",
        "commercial-upgrade-contact": "راسلني لترقية رخصتك.",
        "moonbase-accessibility-note": "إذا كان السعر مرتفعًا عليك أو رغبت في الدفع بطريقة أخرى، فراسلني.",
        "price-personal-note": "شراء لمرة واحدة",
        "price-personal-feature-1": "التطبيق الكامل، كل الميزات",
        "price-personal-feature-2": "تحديثات مضمّنة لنسختين رئيسيتين (Eras)",
        "price-personal-feature-3": "استخدام غير تجاري، بما في ذلك النشر دون تحقيق دخل",
        "price-personal-feature-4": "استخدام غير مقيد لإضافات TayPE الأساسية في برامج DAW الأخرى",
        "price-commercial-title": "تجارية",
        "price-commercial-note": "شراء لمرة واحدة",
        "price-commercial-feature-1": "التطبيق الكامل، كل الميزات",
        "price-commercial-feature-2": "تحديثات مضمّنة لنسختين رئيسيتين (Eras)",
        "price-commercial-feature-3": "النشر التجاري والإصدارات التي تحقق دخلاً وأعمال العملاء",
        "price-commercial-feature-4": "استخدام غير مقيد لإضافات TayPE الأساسية في برامج DAW الأخرى",
        "education-heading": "التعليم",
        "education-copy": "مجاني للطلاب. راسلنا للحصول على رمز خصم.",
        "education-instagram": "Instagram ←",
        "education-reddit": "Reddit ←",
        "accessibility-note": "راسلني إذا كانت أسعارنا خارج ميزانيتك، أو إذا أردت مناقشة طريقة دفع أخرى أو الترقية من الرخصة الشخصية إلى الرخصة التجارية.",
        "pricing-cadence-note": "تُصدر النسخ الرئيسية (Eras) عادة بإيقاع سنوي.\n\nتحصل أحدث Era على الميزات الجديدة. وتبقى Era السابقة في دعم طويل الأمد (LTS)، مع إصدارات صيانة وإصلاحات.\n\nتشمل رخصتك Era الحالية والتالية، ما يمنحك عادة عامين من تحديثات الميزات وثلاثة أعوام من تغطية الصيانة.\n\nيحصل المستخدمون الحاليون على خصم كبير إذا اختاروا الترقية المدفوعة من أي إصدار سابق.",
        "pricing-ownership-note": "تبقى Eras المرخّصة ملكك. لا تتوقف عن العمل عند انتهاء تغطية الدعم.",
        "tape-sessions-heading": "جلسات الشريط",
        "tape-sessions-load": "تحميل قائمة التشغيل",
        "tape-sessions-notice": "عند تحميل قائمة التشغيل يتصل المتصفح بـ YouTube. قد تستخدم Google ملفات تعريف الارتباط ومساحة تخزين المتصفح عند استخدام المشغّل.",
        "tape-sessions-youtube": "شاهد على YouTube ←",
        "download-heading": "لنبدأ التسجيل",
        "download-copy": "جرّب كل ميزات TayPE من اليوم الأول. بعد 30 يوماً، يظل TayPE بكامل ميزاته ويذكّرك بانتظام بشراء ترخيص.",
        "download-macos-status": "متاح الآن",
        "download-macos-title": "macOS",
        "download-apply": "حمّل الآن",
        "download-release-notes": "ملاحظات الإصدار",
        "download-linux-status": "قائمة الاهتمام مفتوحة",
        "download-linux-title": "Linux",
        "download-linux-copy": "سجّل اهتمامك بإصدار Linux.",
        "download-linux-apply": "سجّل اهتمامك",
        "download-windows-status": "قائمة الاهتمام مفتوحة",
        "download-windows-title": "Windows",
        "download-windows-copy": "سجّل اهتمامك بإصدار Windows.",
        "download-windows-apply": "سجّل اهتمامك",
        "community-heading": "المجتمع والدعم",
        "saying-heading": "آراء المستخدمين",
        "saying-trustpilot": "اقرأ المراجعات على Trustpilot",
        "community-card-1-title": "قاعدة المعرفة",
        "community-card-1-body": "دليل المستخدم ووثائق المرجع. كل ما تحتاجه لتبدأ وتتعمق.",
        "community-card-1-link": "اقرأ الدليل ←",
        "community-card-1-pdf": "تنزيل ملف PDF (بالإنجليزية) ←",
        "community-card-2-title": "برنامج البيتا",
        "community-card-2-body": "احصل على الإصدارات المبكرة ومرشحات الإصدار قبل انتقال التنزيل العام.",
        "community-card-2-link": "انضم إلى برنامج البيتا ←",
        "community-card-3-title": "تواصل معنا",
        "community-card-3-body": "لديك علة للإبلاغ عنها، سؤال، أو تريد فقط أن تقول مرحبًا؟ أرسل لنا رسالة - المجهولية مقبولة، واترك بريدك إذا أردت ردًا.",
        "community-card-3-link": "تواصل معنا ←",
        "community-card-4-title": "تابعنا",
        "community-card-4-body": "تحديثات التطوير، جلسات الاستوديو، وما وراء الكواليس من Ruminant Audio Works.",
        "community-card-4-instagram": "Instagram ←",
        "community-card-4-youtube": "YouTube ←",
        "community-card-4-reddit": "Reddit ←",
        "community-card-4-discord": "Discord ←",
        "community-card-4-bluesky": "Bluesky ←",
        "footer-docs": "الدليل",
        "footer-affiliates": "الشركاء",
        "footer-terms": "الشروط",
        "footer-privacy": "الخصوصية",
        "footer-site-data": "سياسة ملفات تعريف الارتباط",
        "footer-copy": "© 2026 Ruminant Audio Works. TayPE منتج من Ruminant Audio Works Ltd. رقم الشركة 16978494. مسجلة في إنجلترا وويلز."
    },
    html: {
        "a11y-copy": "<strong>الحرفة تحتاج إلى وصول.</strong> <strong>الإتاحة ليست ميزة. إنها أساس.</strong> لأن الواجهة يجب أن تلتقي بالموسيقيين حيث هم. يستهدف TayPE معيار WCAG 2.2 AA في كل مكان. وضع تباين عالٍ بنِسَب نص 15:1 أو أعلى. كل حالة تُعرض بالشكل والأيقونة، لا باللون وحده. اختصارات لوحة مفاتيح لكل إجراء. وللسير غير المرئي، MCP عبر Claude أو Codex هو الواجهة الأساسية - والتحكم الصوتي مشمول. من المخطط إضافة الدعم المدمج لقارئات الشاشة في الإصدار 2.",
    },
    attrs: {
        "nav-account": { title: "يفتح في علامة تبويب جديدة" },
        "nav-logo": { alt: "شعار TayPE" },
        "hero-logo": { alt: "شعار TayPE على شكل بكرة شريط" },
        "screenshot-tape": { alt: "آلة شريط TayPE - نقل شريط بكرة إلى بكرة فوق قنوات ميكسر متعددة المسارات" },
        "screenshot-1": { alt: "ميكسر TayPE - شرائط قنوات متعددة مع preamps مُنمذجة وEQ وضاغط وإدخالات وفيدرات" },
        "screenshot-2": { alt: "موزّع TayPE - مقاطع مرتبة عبر المسارات مع رؤوس مسارات وتحكمات النقل" },
        "screenshot-laforge": { alt: "منظور TayPE LaForgé للماسترنغ - محدد، إحصاءات علو الصوت، رسم العلو، أدوات ستيريو، قنوات ميكسر وناقل رئيسي" },
    },
    gregisms: [
        "امتلك كل شيء وكن سعيدًا",
        "التزم باللقطة",
        "توقف عن العبث. ابدأ بالإنهاء",
        "الضوء الأحمر صديقك",
        "إذا بدا جيدًا، فقد يكون جيدًا. اصنع كوب شاي ثم عد إليه",
        "اطبعه. واصل",
        "الإحساس ليس معاملًا في إضافة",
        "أفضل ضاغط هو الالتزام",
        "الأغنية لا تهتم بسلسلة الإشارة",
        "توقف عن السولو. ابدأ بالاستماع",
        "لا تستمع بعينيك",
        "تسجيل عظيم بشكل خشن يهزم أغنية ضعيفة مسجلة بإتقان",
        "زر الكتم أقوى أداة في الراك",
        "اعمل Bounce. سمّه. انسَه",
        "إن لم تسمعه في المونو، فهو غير موجود",
        "الحضور قبل الصقل",
        "زر التسجيل ليس اقتراحًا",
        "أنت لا تمزج. أنت تتجنب الإنهاء",
        "أرسل المكس الخشن",
        "ثلاثة ميكروفونات وغرفة جيدة تهزم اثنين وثلاثين إضافة",
        "الأرشفة ليست تسويفًا. إنها قرار",
        "أفضل EQ هو التوزيع",
        "مسارك المرجعي يكذب عليك. ثق بأذنيك",
        "مسارات أقل، حقيقة أكثر",
        "إن احتاج أكثر من ثلاث إضافات، فالمصدر هو المشكلة",
        "اصنع التسجيل"
    ]
});

defineSiteLocale("zh-cn", {
    lang: "zh-CN",
    fontMode: "cjk",
    quoteOpen: "“",
    quoteClose: "”",
    title: "TayPE - 老派风范，新鲜招数",
    metaDescription: "TayPE 是面向 macOS 的多轨 DAW，为想完成唱片而不是和软件较劲的音乐人而建。目标 WCAG 2.2 AA。原生支持 MCP，通过 Claude 或 Codex（含语音）提供主要非视觉界面。",
    ogTitle: "TayPE - 把唱片做完",
    ogDescription: "找回创作心流，用一款不一样的 DAW",
    text: {
        "lang-switch-label": "语言",
        "lang-switch-go": "前往",
        "skip-link": "跳到主要内容",
        "nav-features": "功能",
        "nav-docs": "文档",
        "nav-community": "社区",
        "nav-saying": "用户评价",
        "nav-made-in-taype": "Made in Taype",
        "nav-pricing": "购买",
        "sale-name": "一月特惠",
        "sale-saving": "七五折",
        "sale-use": "优惠码",
        "sale-buy": "立即购买",
        "nav-download-link": "下载",
        "nav-account-label": "我的账户",
        "hero-descriptor": "适用于 macOS 的多轨 DAW",
        "hero-tagline-text": "找回创作心流，\n用一款不一样的 DAW",
        "hero-manifesto-heading": "老派风范，新鲜招数",
        "hero-manifesto-copy-1": "DAW TayPE 沿用模拟录音棚里熟悉的语言，并为数字世界重新构建它。关键的工程决策已预先完成，让声音从一开始就充满活力。你可以专注于完成唱片，而不必在面板和菜单的深处四处摸索。 将 TayPE 与你现有的 DAW 一起使用，或在这里完成整张唱片。",
        "hero-manifesto-copy-2": "TayPE 以音频为先来处理软件和硬件乐器，将 MIDI 嵌入音频片段，始终触手可及，方便随时快速重录。它也被设计为与其他智能工具开放连接，而不是试图取代人的作用。",
        "hero-cta": "开始录吧",
        "hero-platform": "macOS Monterey+ · Apple Silicon 原生 + Intel · VST3 宿主",
        "tone-heading": "音色架构",
        "tone-intro-1": "TayPE 不是一台扁平的数字调音台。每个通道都可以经过建模的 preamp 级 - 用 Neural Amp Modeler 捕捉真实硬件的性格，并在声源处应用。在混音总线上，建模的 summing 引擎带来类似控制台的饱和、凝聚力和驱动力。",
        "tone-intro-2": "调音台模拟直接在 TayPE 的音频引擎中运行，延迟极低。插件按需使用，欢迎加入你喜欢的插件。",
        "tone-kicker": "先做作品。音色在核心。",
        "philosophy-heading": "把唱片做完",
        "philosophy-copy-1": "Taylor's Performance Environment 存在的目的，是帮你把唱片做完，而不是淹没在无穷选项里。一个功能齐全、拥有磁带机灵魂的多轨 DAW。\n围绕优秀调音台的流程和手感构建。\n更少模式，更少菜单，更多音乐。",
        "screenshots-tape-heading": "磁带机",
        "screenshots-heading": "混音控制台",
        "screenshots-arranger-heading": "编排器",
        "arranger-flow-heading": "为完成唱片而建，不只是草拟想法",
        "arranger-flow-copy-1": "TayPE 的编排器刻意保持精简，但它不是玩具。你可以直接在时间线上编辑音频，具备专业录音工作流需要的速度和精度，同时不被窗口、对话框和无尽配置埋住。重点是完成唱片，不是管理软件。",
        "arranger-flow-copy-2": "把软件乐器录成音频，同时把原始 MIDI 演奏保留在下面。之后需要时仍可改音符、时值或乐器。对声音作出承诺，但不把未来锁死。",
        "arranger-flow-copy-3": "如果安装了 Melodyne，任何需要的地方都可以做音高编辑。打开任意片段就能开工 - 不需要专用轨道、插件管理或设置仪式。TayPE 还包含 “Industry Standard” 键位配置，给肌肉记忆已经映射到 Pro Tools 的制作人，让老手从第一天就能上手。",
        "arranger-flow-kicker": "捕捉激发这次演奏的声音。",
        "screenshots-laforge-heading": "LaForgé",
        "finish-heading": "不离开状态，也能收尾",
        "finish-kicker": "看。听。调整。完成。",
        "finish-copy": "LaForgé 是一个收尾房间，也是通向你混音的一扇窗。很多唱片都卡在最后一英里。响度上来、终点逼近时，吃紧的混音会开始暴露真正的问题。LaForgé 帮你看清那里到底有什么，保持和音乐的连接，并做出把混音变成唱片的最后决定。",
        "a11y-heading": "先做作品。生来可访问。",
        "pricing-heading": "价格",
        "affiliate-consent-title": "支持推荐你来的人",
        "affiliate-consent-copy": "可以将此推荐码保存在 Cookie 中 90 天吗？如果你购买 TayPE，我们会将推荐码发送给 Moonbase，让推荐人有机会获得佣金。你支付的价格不会改变。",
        "affiliate-consent-details": "联盟推广跟踪如何运作",
        "affiliate-consent-allow": "允许推荐跟踪",
        "affiliate-consent-decline": "不跟踪并继续",
        "affiliate-consent-error": "无法启用推荐跟踪。你仍可在不跟踪的情况下继续。",
        "price-personal-try-first": "购买前请先下载试用。",
        "price-commercial-try-first": "购买前请先下载试用。",
        "demo-heading": "规则很简单。",
        "demo-trust-1": "没有订阅",
        "demo-trust-2": "无需在线激活",
        "demo-trust-3": "不回传数据",
        "demo-trust-4": "会话永不锁定",
        "demo-connector": "认真试用 TayPE。如果它成为你做音乐的一部分，请购买永久许可证。这让 TayPE 不断开拓新路，也让 bug 被消灭。",
        "price-personal-title": "个人",
        "moonbase-currency": "支付货币",
        "moonbase-buy": "以 {price} 购买",
        "moonbase-view": "查看 {currency} 价格",
        "moonbase-unavailable": "结账时查看",
        "commercial-upgrade-owner": "已有个人许可证？",
        "commercial-upgrade": "升级到商业许可证，立享 50% 折扣",
        "commercial-upgrade-note": "结账时登录购买个人许可证时使用的 Moonbase 账号，付款前请确认折扣已生效。",
        "commercial-upgrade-legacy": "通过 Lemon Squeezy 购买的？",
        "commercial-upgrade-contact": "请发邮件联系我升级。",
        "moonbase-accessibility-note": "如果价格超出预算，或者你想用其他方式付款，请给我发邮件。",
        "price-personal-note": "一次性购买",
        "price-personal-feature-1": "完整应用，全部功能",
        "price-personal-feature-2": "包含 2 个大版本（Eras）的更新",
        "price-personal-feature-3": "非商业用途，包括不进行变现的公开发布",
        "price-personal-feature-4": "在其他 DAW 中不受限制地使用 TayPE 原厂插件",
        "price-commercial-title": "商业",
        "price-commercial-note": "一次性购买",
        "price-commercial-feature-1": "完整应用，全部功能",
        "price-commercial-feature-2": "包含 2 个大版本（Eras）的更新",
        "price-commercial-feature-3": "商业发布、变现发行和客户工作",
        "price-commercial-feature-4": "在其他 DAW 中不受限制地使用 TayPE 原厂插件",
        "education-heading": "教育",
        "education-copy": "学生免费。私信我们获取折扣码。",
        "education-instagram": "Instagram →",
        "education-reddit": "Reddit →",
        "accessibility-note": "如果我们的价格超出你的预算、你想商量其他付款方式，或想从个人许可证升级到商业许可证，请联系我。",
        "pricing-cadence-note": "大版本（Eras）通常按年度节奏发布。\n\n最新 Era 获得新功能。上一代 Era 进入长期支持（LTS），提供维护和 bug 修复版本。\n\n你的许可证包含当前 Era 和下一代，通常意味着 2 年功能更新和 3 年维护覆盖。\n\n现有用户如选择付费升级，无论从哪个旧版本升级，都可享受大幅折扣。",
        "pricing-ownership-note": "你已授权的 Eras 永远属于你。支持覆盖结束后，它们也不会停止工作。",
        "tape-sessions-heading": "Tape Sessions",
        "tape-sessions-load": "加载播放列表",
        "tape-sessions-notice": "加载播放列表会连接到 YouTube。使用播放器时，Google 可能会使用 Cookie 和浏览器存储。",
        "tape-sessions-youtube": "在 YouTube 观看 →",
        "download-heading": "开始录吧",
        "download-copy": "从第一天起即可试用 TayPE 的所有功能。30 天后，TayPE 仍可使用全部功能，并会定期提醒你购买许可证。",
        "download-macos-status": "现已可用",
        "download-macos-title": "macOS",
        "download-apply": "立即下载",
        "download-release-notes": "发行说明",
        "download-linux-status": "兴趣名单已开放",
        "download-linux-title": "Linux",
        "download-linux-copy": "登记对 Linux 版的兴趣。",
        "download-linux-apply": "登记兴趣",
        "download-windows-status": "兴趣名单已开放",
        "download-windows-title": "Windows",
        "download-windows-copy": "登记对 Windows 版的兴趣。",
        "download-windows-apply": "登记兴趣",
        "community-heading": "社区与支持",
        "saying-heading": "用户评价",
        "saying-trustpilot": "在 Trustpilot 上阅读评价",
        "community-card-1-title": "知识库",
        "community-card-1-body": "用户指南和参考文档。从入门到深入所需的一切。",
        "community-card-1-link": "阅读手册 →",
        "community-card-1-pdf": "下载 PDF（英文） →",
        "community-card-2-title": "Beta 计划",
        "community-card-2-body": "在公开下载更新前，获取早期构建和发布候选版。",
        "community-card-2-link": "加入 beta 计划 →",
        "community-card-3-title": "联系我们",
        "community-card-3-body": "有 bug 要报告、问题要问，或者只是想打个招呼？给我们留言 - 匿名也可以，如果想收到回复请留下邮箱。",
        "community-card-3-link": "联系我们 →",
        "community-card-4-title": "关注进展",
        "community-card-4-body": "来自 Ruminant Audio Works 的开发动态、录音室会话和幕后内容。",
        "community-card-4-instagram": "Instagram →",
        "community-card-4-youtube": "YouTube →",
        "community-card-4-reddit": "Reddit →",
        "community-card-4-discord": "Discord →",
        "community-card-4-bluesky": "Bluesky →",
        "footer-docs": "文档",
        "footer-affiliates": "联盟推广",
        "footer-terms": "条款",
        "footer-privacy": "隐私",
        "footer-site-data": "Cookie 政策",
        "footer-copy": "© 2026 Ruminant Audio Works。TayPE 是 Ruminant Audio Works Ltd. 的产品。公司编号 16978494。注册于英格兰和威尔士。"
    },
    html: {
        "a11y-copy": "<strong>创作需要可访问。</strong> <strong>可访问性不是一个功能，而是基础。</strong> 因为界面必须在音乐人所在的地方与他们相遇。TayPE 全面以 WCAG 2.2 AA 为目标。高对比模式提供 15:1+ 文本比例。每一种状态都用形状和图标表达，从不只靠颜色。每个操作都有键盘快捷键。对于非视觉工作流，MCP 通过 Claude 或 Codex 是主要界面 - 包括语音控制。原生屏幕阅读器支持计划在版本 2 中推出。",
    },
    attrs: {
        "nav-account": { title: "在新标签页中打开" },
        "nav-logo": { alt: "TayPE 标志" },
        "hero-logo": { alt: "TayPE 磁带盘标志" },
        "screenshot-tape": { alt: "TayPE 磁带机 - 多轨混音通道上方的开盘磁带传输" },
        "screenshot-1": { alt: "TayPE 混音器 - 带建模 preamp、EQ、压缩器、插入和推子的多轨通道条" },
        "screenshot-2": { alt: "TayPE 编排器 - 片段排列在多个轨道上，包含轨道头和走带控制" },
        "screenshot-laforge": { alt: "TayPE LaForgé 母带视图 - 限幅器、响度统计、响度图、立体声工具、混音通道和主总线" },
    },
    gregisms: [
        "你会拥有一切，并且开心",
        "对这条 take 作出承诺",
        "别再微调了。开始完成",
        "红灯是你的朋友",
        "如果听起来好，也许就是真的好。去泡杯茶再回来",
        "打印它。继续走",
        "感觉不是插件参数",
        "最好的压缩器是承诺",
        "歌曲不关心你的信号链",
        "别再 solo 了。开始听",
        "不要用眼睛听",
        "一首好歌录得粗糙，也胜过烂歌录得完美",
        "静音键是你机架里最强大的工具",
        "Bounce 它。命名它。忘掉它",
        "如果在 mono 里听不见，它就不存在",
        "存在感先于抛光",
        "录音键不是建议",
        "你不是在混音。你是在躲避完成",
        "发布粗混",
        "三支麦和好房间胜过三十二个插件",
        "Archive 不是拖延。它是决定",
        "最好的 EQ 是编曲",
        "你的参考曲在骗你。相信耳朵",
        "轨道更少，真相更多",
        "超过三个插件还救不了，问题在源头",
        "把唱片做完"
    ]
});

defineSiteLocale("ko-kr", {
    lang: "ko-KR",
    fontMode: "cjk",
    quoteOpen: "“",
    quoteClose: "”",
    title: "TayPE - 옛 감성, 새로운 기법",
    metaDescription: "TayPE는 소프트웨어와 싸우는 대신 음반을 완성하고 싶은 음악가를 위한 macOS 멀티트랙 DAW입니다. WCAG 2.2 AA를 목표로 하며, Claude 또는 Codex(음성 포함)를 통한 MCP를 기본 비시각 인터페이스로 지원합니다.",
    ogTitle: "TayPE - 음반을 완성하세요",
    ogDescription: "다시 창작에 몰입하세요. 다른 방식의 DAW와 함께",
    text: {
        "lang-switch-label": "언어",
        "lang-switch-go": "이동",
        "skip-link": "본문으로 건너뛰기",
        "nav-features": "기능",
        "nav-docs": "문서",
        "nav-community": "커뮤니티",
        "nav-saying": "사용자 후기",
        "nav-made-in-taype": "Made in Taype",
        "nav-pricing": "구매",
        "sale-name": "1월 세일",
        "sale-saving": "25% 할인",
        "sale-use": "할인 코드",
        "sale-buy": "지금 구매",
        "nav-download-link": "다운로드",
        "nav-account-label": "내 계정",
        "hero-descriptor": "macOS용 멀티트랙 DAW",
        "hero-tagline-text": "다시 창작에 몰입하세요.\n다른 방식의 DAW와 함께",
        "hero-manifesto-heading": "옛 감성, 새로운 기법",
        "hero-manifesto-copy-1": "DAW TayPE는 아날로그 녹음 스튜디오의 익숙한 언어를 가져와 디지털 세계에 맞게 다시 구축합니다. 중요한 엔지니어링 결정은 미리 내려져 있으므로, 처음부터 생생한 사운드를 들을 수 있습니다. 패널과 메뉴 깊숙한 곳을 헤매는 대신 음반을 만드는 데 집중할 수 있습니다. TayPE를 기존 DAW와 함께 사용하거나, 여기서 레코드 전체를 완성하세요.",
        "hero-manifesto-copy-2": "TayPE는 소프트웨어와 하드웨어 악기 모두에 오디오를 우선하는 접근 방식을 적용합니다. MIDI는 오디오 클립 안에 내장되어 있어 빠르게 다시 녹음해야 할 때 언제든 꺼내 쓸 수 있습니다. 또한 인간적인 요소를 대체하려 하기보다 다른 지능형 도구와 열린 방식으로 연결되도록 설계되었습니다.",
        "hero-cta": "녹음 시작",
        "hero-platform": "macOS Monterey+ · Apple Silicon 네이티브 + Intel · VST3 호스트",
        "tone-heading": "톤 아키텍처",
        "tone-intro-1": "TayPE는 납작한 디지털 믹서가 아닙니다. 각 채널은 모델링된 preamp 단을 통과할 수 있습니다 - Neural Amp Modeler로 캡처한 실제 하드웨어의 성격을 소스에 적용합니다. 믹스 버스에서는 모델링된 summing 엔진이 콘솔 같은 새츄레이션, 응집력, 드라이브를 더합니다.",
        "tone-intro-2": "콘솔 에뮬레이션은 TayPE 오디오 엔진에서 직접 작동하며 지연 시간이 매우 짧습니다. 플러그인은 선택 사항이며 즐겨 쓰는 플러그인도 사용할 수 있습니다.",
        "tone-kicker": "작업이 먼저. 톤은 중심에.",
        "philosophy-heading": "음반을 완성하세요",
        "philosophy-copy-1": "Taylor's Performance Environment는 끝없는 선택지에 빠지는 대신 음반을 만들도록 돕기 위해 존재합니다. 테이프 머신의 영혼을 지닌, 모든 기능을 갖춘 멀티트랙 DAW.\n훌륭한 믹싱 콘솔의 흐름과 감각을 중심으로 만들었습니다.\n모드는 줄이고, 메뉴는 줄이고, 음악은 더 많이.",
        "screenshots-tape-heading": "테이프",
        "screenshots-heading": "믹싱 콘솔",
        "screenshots-arranger-heading": "어레인저",
        "arranger-flow-heading": "아이디어 스케치가 아니라 음반 완성을 위해 설계",
        "arranger-flow-copy-1": "TayPE의 어레인저는 의도적으로 간결하지만 장난감은 아닙니다. 전문 녹음 워크플로가 요구하는 속도와 정밀도로 타임라인에서 오디오를 직접 편집하세요. 창, 대화상자, 끝없는 설정에 묻히지 않습니다. 초점은 소프트웨어 관리가 아니라 음반 완성입니다.",
        "arranger-flow-copy-2": "소프트웨어 악기를 오디오로 녹음하면서 원래 MIDI 연주는 아래에 붙여 둡니다. 나중에 필요하면 음, 타이밍, 악기를 바꿀 수 있습니다. 소리에 전념하되 영원히 갇히지는 않습니다.",
        "arranger-flow-copy-3": "Melodyne이 설치되어 있으면 필요한 곳 어디서나 피치 편집을 할 수 있습니다. 아무 클립이나 열고 바로 작업하세요 - 전용 트랙, 플러그인 관리, 설정 의식이 필요 없습니다. TayPE에는 손이 이미 Pro Tools에 맞춰진 프로듀서를 위한 “Industry Standard” 키 바인딩 프로필도 포함되어 있어, 숙련된 사용자가 첫날부터 편안하게 느낄 수 있습니다.",
        "arranger-flow-kicker": "그 테이크에 영감을 준 소리를 붙잡으세요.",
        "screenshots-laforge-heading": "LaForgé",
        "finish-heading": "흐름을 끊지 않고 마무리",
        "finish-kicker": "보고. 듣고. 조정하고. 완성.",
        "finish-copy": "LaForgé는 마무리 공간이자 믹스를 들여다보는 창입니다. 많은 음반이 마지막 구간에서 멈춥니다. 라우드니스가 올라가고 결승선이 가까워질수록, 압박받는 믹스는 실제 모습을 드러내기 시작합니다. LaForgé는 무엇이 진짜로 있는지 드러내고, 음악과의 연결을 유지하며, 믹스를 음반으로 바꾸는 마지막 결정을 돕습니다.",
        "a11y-heading": "작업이 먼저. 접근성은 설계부터.",
        "pricing-heading": "가격",
        "affiliate-consent-title": "나를 이곳으로 안내한 사람을 지원하기",
        "affiliate-consent-copy": "이 추천 코드를 쿠키에 90일 동안 저장해도 될까요? TayPE를 구매하면 추천인이 수수료를 받을 수 있도록 코드를 Moonbase에 보냅니다. 구매 가격은 그대로입니다.",
        "affiliate-consent-details": "제휴 추적 작동 방식",
        "affiliate-consent-allow": "추천 추적 허용",
        "affiliate-consent-decline": "추적 없이 계속",
        "affiliate-consent-error": "추천 추적을 활성화하지 못했습니다. 추적 없이 계속할 수 있습니다.",
        "price-personal-try-first": "구매 전에 꼭 다운로드해서 사용해 보세요.",
        "price-commercial-try-first": "구매 전에 꼭 다운로드해서 사용해 보세요.",
        "demo-heading": "조건은 이렇습니다.",
        "demo-trust-1": "구독 없음",
        "demo-trust-2": "온라인 인증 없음",
        "demo-trust-3": "Phone Home 없음",
        "demo-trust-4": "세션이 잠기지 않음",
        "demo-connector": "TayPE를 제대로 써 보세요. 음악을 만드는 방식의 일부가 되었다면 영구 라이선스를 구매하세요. 그것이 TayPE가 계속 새 길을 내고 버그를 잡게 해 줍니다.",
        "price-personal-title": "개인",
        "moonbase-currency": "결제 통화",
        "moonbase-buy": "{price}에 구매",
        "moonbase-view": "{currency} 가격 보기",
        "moonbase-unavailable": "결제 시 확인",
        "commercial-upgrade-owner": "이미 개인용 라이선스가 있으신가요?",
        "commercial-upgrade": "50% 할인받고 상업용 라이선스로 업그레이드",
        "commercial-upgrade-note": "결제 시 개인용 라이선스를 구매한 Moonbase 계정으로 로그인하고 결제 전에 할인이 적용됐는지 확인하세요.",
        "commercial-upgrade-legacy": "Lemon Squeezy에서 구매하셨나요?",
        "commercial-upgrade-contact": "업그레이드는 이메일로 문의해 주세요.",
        "moonbase-accessibility-note": "가격이 부담되거나 다른 방법으로 결제하고 싶다면 이메일을 보내 주세요.",
        "price-personal-note": "일회성 구매",
        "price-personal-feature-1": "전체 애플리케이션, 모든 기능",
        "price-personal-feature-2": "2개의 주요 버전(Eras) 업데이트 포함",
        "price-personal-feature-3": "비상업적 사용, 수익화하지 않는 공개 포함",
        "price-personal-feature-4": "다른 DAW에서 TayPE 스톡 플러그인 무제한 사용",
        "price-commercial-title": "상업용",
        "price-commercial-note": "일회성 구매",
        "price-commercial-feature-1": "전체 애플리케이션, 모든 기능",
        "price-commercial-feature-2": "2개의 주요 버전(Eras) 업데이트 포함",
        "price-commercial-feature-3": "상업적 공개, 수익화한 발매 및 클라이언트 작업",
        "price-commercial-feature-4": "다른 DAW에서 TayPE 스톡 플러그인 무제한 사용",
        "education-heading": "교육",
        "education-copy": "학생은 무료입니다. 할인 코드는 DM으로 문의하세요.",
        "education-instagram": "Instagram →",
        "education-reddit": "Reddit →",
        "accessibility-note": "가격이 부담되거나, 다른 결제 방법을 상의하고 싶거나, 개인 라이선스에서 상업용 라이선스로 업그레이드하고 싶다면 연락 주세요.",
        "pricing-cadence-note": "주요 버전(Eras)은 보통 1년 주기로 출시됩니다.\n\n최신 Era는 새 기능을 받습니다. 이전 Era는 장기 지원(LTS)에 남아 유지보수와 버그 수정 릴리스를 받습니다.\n\n라이선스에는 현재 Era와 다음 Era가 포함되어, 보통 2년의 기능 업데이트와 3년의 유지보수 보장을 제공합니다.\n\n기존 사용자가 유료 업그레이드를 선택하면 이전에 사용하던 버전에 관계없이 큰 할인을 받을 수 있습니다.",
        "pricing-ownership-note": "라이선스를 받은 Eras는 계속 당신의 것입니다. 지원 기간이 끝나도 작동을 멈추지 않습니다.",
        "tape-sessions-heading": "Tape Sessions",
        "tape-sessions-load": "재생목록 불러오기",
        "tape-sessions-notice": "재생목록을 불러오면 YouTube에 연결됩니다. 플레이어를 사용하면 Google이 쿠키와 브라우저 저장소를 사용할 수 있습니다.",
        "tape-sessions-youtube": "YouTube에서 보기 →",
        "download-heading": "녹음 시작",
        "download-copy": "첫날부터 TayPE의 모든 기능을 사용해 보세요. 30일 후에도 모든 기능을 계속 사용할 수 있으며 정기적으로 라이선스 구매 알림이 표시됩니다。",
        "download-macos-status": "지금 이용 가능",
        "download-macos-title": "macOS",
        "download-apply": "지금 다운로드",
        "download-release-notes": "릴리스 노트",
        "download-linux-status": "관심 목록 접수 중",
        "download-linux-title": "Linux",
        "download-linux-copy": "Linux 버전에 관심을 등록하세요.",
        "download-linux-apply": "관심 등록",
        "download-windows-status": "관심 목록 접수 중",
        "download-windows-title": "Windows",
        "download-windows-copy": "Windows 버전에 관심을 등록하세요.",
        "download-windows-apply": "관심 등록",
        "community-heading": "커뮤니티 및 지원",
        "saying-heading": "사용자 후기",
        "saying-trustpilot": "Trustpilot에서 리뷰 읽기",
        "community-card-1-title": "지식 베이스",
        "community-card-1-body": "사용자 가이드와 참고 문서. 시작하고 깊이 들어가는 데 필요한 모든 것.",
        "community-card-1-link": "매뉴얼 읽기 →",
        "community-card-1-pdf": "PDF 다운로드(영어) →",
        "community-card-2-title": "베타 프로그램",
        "community-card-2-body": "공개 다운로드가 바뀌기 전에 초기 빌드와 릴리스 후보를 받아보세요.",
        "community-card-2-link": "베타 프로그램 참여 →",
        "community-card-3-title": "연락하기",
        "community-card-3-body": "보고할 버그, 질문, 아니면 그냥 인사하고 싶나요? 메시지를 보내 주세요 - 익명도 괜찮고, 답장을 원하면 이메일을 남겨 주세요.",
        "community-card-3-link": "연락하기 →",
        "community-card-4-title": "소식 따라가기",
        "community-card-4-body": "Ruminant Audio Works의 개발 업데이트, 스튜디오 세션, 비하인드 스토리.",
        "community-card-4-instagram": "Instagram →",
        "community-card-4-youtube": "YouTube →",
        "community-card-4-reddit": "Reddit →",
        "community-card-4-discord": "Discord →",
        "community-card-4-bluesky": "Bluesky →",
        "footer-docs": "문서",
        "footer-affiliates": "제휴 프로그램",
        "footer-terms": "약관",
        "footer-privacy": "개인정보",
        "footer-site-data": "쿠키 정책",
        "footer-copy": "© 2026 Ruminant Audio Works. TayPE는 Ruminant Audio Works Ltd.의 제품입니다. 회사 번호 16978494. 잉글랜드와 웨일스에 등록."
    },
    html: {
        "a11y-copy": "<strong>작업에는 접근이 필요합니다.</strong> <strong>접근성은 기능이 아니라 기반입니다.</strong> 인터페이스는 음악가가 있는 자리에서 만나야 하기 때문입니다. TayPE는 전체적으로 WCAG 2.2 AA를 목표로 합니다. 15:1+ 텍스트 대비를 갖춘 고대비 모드. 모든 상태는 색만이 아니라 모양과 아이콘으로 전달됩니다. 모든 작업에 키보드 단축키가 있습니다. 비시각 워크플로에서는 Claude 또는 Codex를 통한 MCP가 기본 인터페이스입니다 - 음성 제어 포함. 네이티브 스크린 리더 지원은 버전 2에서 제공할 예정입니다.",
    },
    attrs: {
        "nav-account": { title: "새 탭에서 열립니다" },
        "nav-logo": { alt: "TayPE 로고" },
        "hero-logo": { alt: "TayPE 테이프 릴 로고" },
        "screenshot-tape": { alt: "TayPE 테이프 머신 - 멀티트랙 믹서 채널 위의 릴투릴 테이프 트랜스포트" },
        "screenshot-1": { alt: "TayPE 믹서 - 모델링 preamp, EQ, 컴프레서, 인서트, 페이더가 있는 멀티트랙 채널 스트립" },
        "screenshot-2": { alt: "TayPE 어레인저 - 트랙 헤더와 트랜스포트 컨트롤이 있는 여러 트랙의 클립 배열" },
        "screenshot-laforge": { alt: "TayPE LaForgé 마스터링 뷰 - 리미터, 라우드니스 통계, 라우드니스 그래프, 스테레오 도구, 믹서 채널, 마스터 버스" },
    },
    gregisms: [
        "모든 것을 소유하고 행복해지세요",
        "그 테이크에 전념하세요",
        "그만 만지고. 이제 완성하세요",
        "빨간 불은 친구입니다",
        "좋게 들리면 좋을 수도 있습니다. 차 한 잔 마시고 다시 들어보세요",
        "프린트하세요. 넘어가세요",
        "느낌은 플러그인 파라미터가 아닙니다",
        "최고의 컴프레서는 결심입니다",
        "노래는 당신의 시그널 체인을 신경 쓰지 않습니다",
        "솔로를 멈추고 듣기 시작하세요",
        "눈으로 듣지 마세요",
        "대충 녹음한 좋은 곡은 완벽하게 녹음한 나쁜 곡을 이깁니다",
        "뮤트 버튼은 랙에서 가장 강력한 도구입니다",
        "Bounce 하세요. 이름 붙이세요. 잊으세요",
        "mono에서 들리지 않으면 존재하지 않습니다",
        "존재감이 polish보다 먼저입니다",
        "녹음 버튼은 제안이 아닙니다",
        "당신은 믹싱 중이 아닙니다. 완성을 피하는 중입니다",
        "러프 믹스를 내보내세요",
        "마이크 세 개와 좋은 방은 플러그인 서른두 개를 이깁니다",
        "Archive는 미루기가 아닙니다. 결정입니다",
        "최고의 EQ는 편곡입니다",
        "레퍼런스 트랙은 거짓말합니다. 귀를 믿으세요",
        "트랙은 적게, 진실은 많이",
        "플러그인이 세 개 넘게 필요하면 소스가 문제입니다",
        "음반을 완성하세요"
    ]
});

const gregismEl = document.getElementById("gregism");
const langSelect = document.getElementById("lang-select");
const langSwitchForm = document.getElementById("lang-switch");
const canonicalLink = document.getElementById("canonical-link");
const metaDescription = document.getElementById("meta-description");
const metaOgTitle = document.getElementById("meta-og-title");
const metaOgDescription = document.getElementById("meta-og-description");
const metaOgUrl = document.getElementById("meta-og-url");
const affiliateConsent = document.getElementById("affiliate-consent");
const affiliateConsentAllow = document.getElementById("affiliate-consent-allow");
const affiliateConsentDecline = document.getElementById("affiliate-consent-decline");
const affiliateConsentStatus = document.getElementById("affiliate-consent-status");
const docEl = document.documentElement;
const navEl = document.querySelector("nav");
const anchorSettleDelays = [0, 120, 360, 900, 1600];

let currentLocale = "en-gb";
let currentLocaleData = locales["en-gb"];
let currentGregisms = currentLocaleData.gregisms;
let gregismIndex = 0;
let activeAnchorHash = null;
let activeAnchorUntil = 0;
let affiliateConsentStatusKey = null;
let pendingReferralDestination = null;

function pickRandomGregismIndex(previousIndex = -1) {
    const count = currentGregisms.length;
    if (count <= 1) return 0;

    let nextIndex = Math.floor(Math.random() * count);
    if (nextIndex === previousIndex) {
        nextIndex = (nextIndex + 1 + Math.floor(Math.random() * (count - 1))) % count;
    }

    return nextIndex;
}

function normalizeLocale(value) {
    if (!value) return null;
    const normalised = String(value).trim().toLowerCase().replace(/_/g, "-");
    if (localeAliasMap[normalised]) return localeAliasMap[normalised];

    const base = normalised.split("-")[0];
    return localeAliasMap[base] || null;
}

function detectBrowserLocale() {
    const candidates = Array.isArray(window.navigator.languages) && window.navigator.languages.length
        ? window.navigator.languages
        : [window.navigator.language];

    for (const candidate of candidates) {
        const locale = normalizeLocale(candidate);
        if (locale) return locale;
    }

    return null;
}

function readLocalePreference() {
    try {
        return normalizeLocale(window.localStorage.getItem("taype-site-lang"));
    } catch (error) {
        return null;
    }
}

function writeLocalePreference(locale) {
    try {
        window.localStorage.setItem("taype-site-lang", locale);
    } catch (error) {
        // Ignore storage failures in restrictive browsing modes.
    }
}

function isEnglishProductPath(pathname) {
    return pathname === "/product/" || pathname === "/product" || pathname === "/product/index.html";
}

function getPathLocale(pathname) {
    const segments = pathname.split("/").filter(Boolean);
    if (!segments.length) return null;
    return normalizeLocale(segments[0]);
}

function getSitePath(locale) {
    return locale === "en-gb" ? "/product/" : `/${locale}/`;
}

function getSiteUrl(locale) {
    return `${PUBLIC_SITE_URL}${getSitePath(locale)}`;
}

function getDocsUrl(locale) {
    const docsLocale = docsLocales.has(locale) ? locale : "en-gb";
    return `${DOCS_BASE_URL}${docsLocale}/`;
}

function updateAnchorOffset() {
    const navHeight = navEl ? navEl.getBoundingClientRect().height : 56;
    const offset = Math.ceil(navHeight + 24);
    docEl.style.setProperty("--nav-anchor-offset", `${offset}px`);
    return offset;
}

function getHashTarget(hash) {
    if (!hash || hash === "#") return null;

    const rawId = hash.slice(1);
    if (!rawId) return null;

    try {
        return document.getElementById(decodeURIComponent(rawId));
    } catch (error) {
        return document.getElementById(rawId);
    }
}

function scrollInstantlyTo(top) {
    const previousScrollBehavior = docEl.style.scrollBehavior;
    docEl.style.scrollBehavior = "auto";
    window.scrollTo({ top, behavior: "auto" });
    docEl.style.scrollBehavior = previousScrollBehavior;
}

function scrollToHashTarget(hash, behavior = "auto") {
    const target = getHashTarget(hash);
    if (!target) return false;

    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - updateAnchorOffset());
    if (behavior === "auto") scrollInstantlyTo(top);
    else window.scrollTo({ top, behavior });

    return true;
}

function settleHashScroll(hash, behavior = "auto") {
    if (!getHashTarget(hash)) return;

    activeAnchorHash = hash;
    activeAnchorUntil = window.performance.now() + 2500;

    anchorSettleDelays.forEach((delay, index) => {
        window.setTimeout(() => {
            if (activeAnchorHash !== hash || window.performance.now() > activeAnchorUntil) return;
            scrollToHashTarget(hash, index === 0 ? behavior : "auto");
        }, delay);
    });
}

function settleActiveHashScroll() {
    if (!activeAnchorHash || window.performance.now() > activeAnchorUntil) return;
    scrollToHashTarget(activeAnchorHash, "auto");
}

function handleHashAnchorClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    const link = target ? target.closest('a[href^="#"]') : null;
    if (!link) return;

    const hash = link.getAttribute("href");
    const hashTarget = getHashTarget(hash);
    if (!hashTarget) return;

    event.preventDefault();

    // Cancelling the click also cancels the browser moving keyboard focus to the
    // target, so move it here. The skip link and section links then work by keyboard.
    if (!hashTarget.matches("a[href], button, input, select, textarea, [tabindex]")) {
        hashTarget.setAttribute("tabindex", "-1");
    }
    hashTarget.focus({ preventScroll: true });

    if (window.location.hash !== hash) {
        window.history.pushState({}, "", `${window.location.pathname}${window.location.search}${hash}`);
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    settleHashScroll(hash, prefersReducedMotion ? "auto" : "smooth");
}

function getLocaleNavigationSearch() {
    const search = new URLSearchParams();
    const incoming = new URL(window.location.href).searchParams;
    const refs = incoming.getAll("ref");
    if (refs.length === 1 && AFFILIATE_REF_PATTERN.test(refs[0])) search.set("ref", refs[0]);
    if (incoming.get("utm_source") === "download_email") {
        // Keep email attribution through the product's locale redirect. Its
        // analytics owner validates values before sending anything to GA.
        for (const field of ["utm_source", "utm_medium", "utm_campaign", "utm_content"])
            for (const value of incoming.getAll(field)) search.append(field, value);
    }
    return search.size ? `?${search}` : "";
}

function navigateToLocale(locale, options = {}) {
    const legacy = new URL(location.href).searchParams.has("aff");
    const hash = pendingReferralDestination || (legacy ? "#pricing" : window.location.hash);
    const target = `${getSitePath(locale)}${getLocaleNavigationSearch()}${hash}`;
    if (options.replace) window.location.replace(target);
    else window.location.assign(target);
}

function setAffiliateConsentStatus(statusKey = null) {
    affiliateConsentStatusKey = statusKey;
    if (affiliateConsentStatus) {
        affiliateConsentStatus.textContent = statusKey
            ? currentLocaleData.text[statusKey] || ""
            : "";
    }
}

function hideAffiliateConsent() {
    if (affiliateConsent) affiliateConsent.hidden = true;
    setAffiliateConsentStatus();
    window.requestAnimationFrame(updateAnchorOffset);
}

function showAffiliateConsent(statusKey = null) {
    if (!affiliateConsent) return;

    affiliateConsent.hidden = false;
    setAffiliateConsentStatus(statusKey);
    window.requestAnimationFrame(() => {
        updateAnchorOffset();
        settleHashScroll("#pricing", "auto");
    });
}

// Set the copy before the deferred checkout script captures button labels.
function localiseMoonbasePricing(pricing) {
    const text = currentLocaleData.text;
    pricing.querySelector(".checkout-currencies")?.setAttribute("aria-label", text["moonbase-currency"]);
    for (const card of pricing.querySelectorAll("[data-checkout-product]")) {
        const actions = card.querySelector(".checkout-actions");
        const price = card.querySelector("[data-checkout-price]");
        if (!actions || !price) continue;
        actions.dataset.buy = text["moonbase-buy"];
        price.dataset.unavailable = text["moonbase-unavailable"];
        if (currentLocale !== "en-gb") price.dataset.launch = "{standard} → {price}";
        for (const link of actions.querySelectorAll("a[href]")) {
            const currency = new URL(link.href).searchParams.get("currency");
            if (currency === "EUR" || currency === "USD")
                link.textContent = text["moonbase-view"].replace("{currency}", currency);
        }
    }
}

// Moonbase checks ownership after sign-in. The upgrade uses the same checkout
// as a new Commercial purchase. Never put a discount or account claim in a URL.
function initCommercialUpgrade(pricing) {
    const section = pricing.querySelector("[data-commercial-upgrade]");
    const upgrade = section?.querySelector("#commercial-upgrade");
    if (!upgrade) return;
    const actions = upgrade.closest("[data-checkout-product]")?.querySelector(".checkout-actions");
    if (!actions) return;
    const manualNote = pricing.querySelector("#accessibility-note");
    const pricingNote = pricing.querySelector("#moonbase-accessibility-note");
    function sync() {
        const selected = actions.querySelectorAll("a[href]:not([hidden])");
        const url = selected.length === 1 ? new URL(selected[0].href) : null;
        const ready = url?.origin === "https://ruminantaudioworks.moonbase.sh" &&
            url.pathname === "/buy/taype-1-commercial" &&
            ["EUR", "USD"].includes(url.searchParams.get("currency"));
        if (ready) upgrade.href = url.href;
        else upgrade.removeAttribute("href");
        section.hidden = !ready;
        // Keep the email upgrade route if the currency selector cannot initialise.
        if (manualNote && pricingNote) {
            manualNote.hidden = ready;
            pricingNote.hidden = !ready;
        }
    }
    // Currency selection changes visibility. Referral consent changes the URL.
    new MutationObserver(sync).observe(actions, {
        subtree: true, childList: true, attributeFilter: ["hidden", "href"],
    });
    sync();
}

// Use the Harmonculus ?ref / UTM convention. TayPE has a separate, host-only
// consent cookie and two offers. Never infer permission from another product.
function initMoonbaseReferral(pricing) {
    const cookie = "__Host-raw_taype_ref";
    const lifetime = 90 * 24 * 60 * 60;
    function isTaypeOffer(link) {
        const url = new URL(link.href);
        return url.origin === "https://ruminantaudioworks.moonbase.sh" &&
            /^\/buy\/taype-1-(personal|commercial)$/.test(url.pathname);
    }
    const links = [...pricing.querySelectorAll(".checkout-actions a[href]")].filter(isTaypeOffer);
    const address = new URL(location.href);
    const refs = address.searchParams.getAll("ref");
    const incoming = refs.length === 1 && AFFILIATE_REF_PATTERN.test(refs[0]) ? refs[0] : null;
    const legacy = address.searchParams.has("aff");
    const destination = address.hash || "#pricing";

    function cleanAddress(hash) {
        const url = new URL(location.href);
        url.searchParams.delete("ref");
        url.searchParams.delete("aff");
        url.hash = hash;
        history.replaceState(history.state, "", url.pathname + url.search + url.hash);
    }

    function storedCode() {
        try {
            const entry = document.cookie.split(/;\s*/).find(item => item.startsWith(cookie + "="));
            const value = entry?.slice(cookie.length + 1);
            return value && AFFILIATE_REF_PATTERN.test(value) ? value : null;
        } catch {
            return null;
        }
    }

    function remember() {
        try {
            document.cookie = `${cookie}=${incoming}; Path=/; Secure; SameSite=Lax; Max-Age=${lifetime}`;
            return storedCode() === incoming;
        } catch {
            return false;
        }
    }

    function refreshLinks() {
        const code = storedCode();
        for (const link of links) {
            if (!isTaypeOffer(link)) continue;
            const url = new URL(link.href);
            if (code) {
                url.searchParams.set("utm_source", code);
                url.searchParams.set("utm_medium", "affiliate");
            } else if (url.searchParams.get("utm_medium") === "affiliate") {
                url.searchParams.delete("utm_source");
                url.searchParams.delete("utm_medium");
            }
            if (link.href !== url.href) link.href = url.href;
        }
    }

    // Recheck when returning from site-data, including restored and open tabs.
    window.cookieStore?.addEventListener("change", refreshLinks);
    window.addEventListener("pageshow", refreshLinks);
    window.addEventListener("focus", refreshLinks);
    document.addEventListener("visibilitychange", refreshLinks);
    for (const event of ["click", "auxclick", "contextmenu"]) {
        pricing.addEventListener(event, refreshLinks, true);
    }

    if (!incoming || !links.length) {
        if (refs.length || legacy) cleanAddress(legacy ? "#pricing" : address.hash);
        refreshLinks();
        return;
    }
    if (storedCode() && remember()) {
        cleanAddress(destination);
        refreshLinks();
        return;
    }

    const copy = document.getElementById("affiliate-consent-copy");
    const details = document.getElementById("affiliate-consent-details");
    if (!affiliateConsent || !affiliateConsentAllow || !affiliateConsentDecline || !copy || !details) {
        cleanAddress(destination);
        console.error("Missing TayPE referral consent controls");
        return;
    }
    // Keep ref through an explicit language switch while the choice is pending.
    pendingReferralDestination = destination;
    address.searchParams.delete("aff");
    history.replaceState(history.state, "", address.pathname + address.search + "#pricing");
    function finish() {
        pendingReferralDestination = null;
        hideAffiliateConsent();
        cleanAddress(destination);
        refreshLinks();
        const target = getHashTarget(destination) || pricing;
        if (!target.hasAttribute("tabindex") && target.tabIndex < 0) target.tabIndex = -1;
        target.focus({ preventScroll: true });
        settleHashScroll("#" + target.id, "auto");
    }
    affiliateConsentAllow.addEventListener("click", () => {
        if (!remember()) {
            setAffiliateConsentStatus("affiliate-consent-error");
            return;
        }
        finish();
    });
    affiliateConsentDecline.addEventListener("click", finish);
    showAffiliateConsent();
}

function initAffiliateReferral() {
    const pricing = document.getElementById("pricing");
    if (!pricing?.querySelector("[data-checkout-product]")) return;
    localiseMoonbasePricing(pricing);
    initCommercialUpgrade(pricing);
    initMoonbaseReferral(pricing);
}

function updateDocsLinks(locale) {
    const docsUrl = getDocsUrl(locale);
    document.querySelectorAll("[data-docs-link]").forEach((node) => {
        node.setAttribute("href", docsUrl);
    });
}

function showGregism() {
    if (!gregismEl || !currentGregisms.length) return;
    gregismEl.textContent = `${currentLocaleData.quoteOpen}${currentGregisms[gregismIndex]}${currentLocaleData.quoteClose}`;
}

function applyPricingEraLinks() {
    ["price-personal-feature-2", "price-commercial-feature-2"].forEach((id) => {
        const node = document.getElementById(id);
        const text = currentLocaleData.text[id];
        if (!node || !text) return;

        const match = text.match(/(\(Eras\)|（Eras）|\(Era's\))/);
        if (!match || match.index === undefined) return;

        const before = text.slice(0, match.index);
        const after = text.slice(match.index + match[0].length);
        const link = document.createElement("a");
        link.href = "#pricing-cadence-note";
        link.className = "era-link";
        link.textContent = match[0];

        node.textContent = "";
        node.append(document.createTextNode(before), link, document.createTextNode(after));
    });
}

function linkCompanyReferences() {
    const companyLinks = {
        "community-card-4-body": RAW_ABOUT_URL,
        "footer-copy": `${RAW_ABOUT_URL}#company-details`,
    };
    Object.entries(companyLinks).forEach(([id, href]) => {
        const node = document.getElementById(id);
        if (!node) return;

        const text = node.textContent || "";
        const companyName = "Ruminant Audio Works";
        const firstIndex = text.indexOf(companyName);
        if (firstIndex === -1) return;

        const fragment = document.createDocumentFragment();
        let cursor = 0;
        let index = firstIndex;

        while (index !== -1) {
            if (index > cursor) {
                fragment.append(document.createTextNode(text.slice(cursor, index)));
            }

            const link = document.createElement("a");
            link.href = href;
            link.textContent = companyName;
            fragment.append(link);

            cursor = index + companyName.length;
            index = text.indexOf(companyName, cursor);
        }

        if (cursor < text.length) {
            fragment.append(document.createTextNode(text.slice(cursor)));
        }

        node.textContent = "";
        node.append(fragment);
    });
}

function updateDownloadLinks() {
    const installer = document.getElementById("download-apply");
    if (installer) installer.href = DOWNLOAD_URL;

    const release = new URL(DOWNLOAD_URL);
    const match = release.pathname.match(/^(.*\/releases)\/download\/(v(\d+\.\d+\.\d+))\/Taype-\3\.pkg$/);
    if (!match) return;

    const version = document.getElementById("download-version");
    if (version) {
        version.textContent = match[2];
        version.hidden = false;
    }

    const notes = document.getElementById("download-release-notes");
    if (notes) notes.href = `${release.origin}${match[1]}/tag/${match[2]}`;
}

function applyLocale(localeKey) {
    currentLocale = locales[localeKey] ? localeKey : "en-gb";
    currentLocaleData = locales[currentLocale];
    currentGregisms = currentLocaleData.gregisms;
    gregismIndex = pickRandomGregismIndex(gregismIndex);

    docEl.lang = currentLocaleData.lang;
    docEl.dir = currentLocaleData.dir || "ltr";
    docEl.dataset.fontMode = currentLocaleData.fontMode;
    docEl.dataset.siteLocale = currentLocale;
    document.title = currentLocaleData.title;

    if (metaDescription) metaDescription.setAttribute("content", currentLocaleData.metaDescription);
    if (metaOgTitle) metaOgTitle.setAttribute("content", currentLocaleData.ogTitle);
    if (metaOgDescription) metaOgDescription.setAttribute("content", currentLocaleData.ogDescription);
    if (metaOgUrl) metaOgUrl.setAttribute("content", getSiteUrl(currentLocale));
    if (canonicalLink) canonicalLink.setAttribute("href", getSiteUrl(currentLocale));

    Object.entries(currentLocaleData.text).forEach(([id, value]) => {
        const node = document.getElementById(id);
        if (node) node.textContent = value;
    });

    setAffiliateConsentStatus(affiliateConsentStatusKey);
    applyPricingEraLinks();

    Object.entries(currentLocaleData.html || {}).forEach(([id, value]) => {
        const node = document.getElementById(id);
        if (node) node.innerHTML = value;
    });

    Object.entries(currentLocaleData.attrs || {}).forEach(([id, values]) => {
        const node = document.getElementById(id);
        if (!node) return;
        Object.entries(values).forEach(([attr, value]) => {
            node.setAttribute(attr, value);
        });
    });

    if (langSelect) {
        langSelect.value = currentLocale;
        langSelect.setAttribute("aria-label", currentLocaleData.text["lang-switch-label"] || "Language");
    }

    const navHome = document.getElementById("nav-home");
    if (navHome) navHome.setAttribute("href", getSitePath(currentLocale));

    updateDownloadLinks();

    document.querySelectorAll("[data-platform-interest-link]").forEach((link) => {
        link.setAttribute("href", PLATFORM_INTEREST_URL);
    });

    const betaProgrammeLink = document.getElementById("community-card-2-link");
    if (betaProgrammeLink) betaProgrammeLink.setAttribute("href", BETA_PROGRAMME_URL);

    linkCompanyReferences();
    updateDocsLinks(currentLocale);
    showGregism();
    window.requestAnimationFrame(updateAnchorOffset);
}

function initSite() {
    const url = new URL(window.location.href);
    const pathLocale = getPathLocale(url.pathname);
    const requestedLocale = pathLocale ? null : normalizeLocale(url.searchParams.get("lang"));
    const storedLocale = readLocalePreference();
    const browserLocale = detectBrowserLocale();

    if (pathLocale) {
        applyLocale(pathLocale);
        return false;
    }

    if (requestedLocale) {
        writeLocalePreference(requestedLocale);
        if (requestedLocale === "en-gb" && isEnglishProductPath(url.pathname)) {
            applyLocale("en-gb");
            url.searchParams.delete("lang");
            const remainingSearch = url.searchParams.toString();
            if (window.location.search !== (remainingSearch ? `?${remainingSearch}` : "")) {
                window.history.replaceState(
                    {},
                    "",
                    `${getSitePath("en-gb")}${remainingSearch ? `?${remainingSearch}` : ""}${window.location.hash || ""}`,
                );
            }
            return false;
        }

        navigateToLocale(requestedLocale, { replace: true });
        return true;
    }

    if (isEnglishProductPath(url.pathname)) {
        const preferredLocale = storedLocale || browserLocale || "en-gb";
        if (preferredLocale !== "en-gb") {
            navigateToLocale(preferredLocale, { replace: true });
            return true;
        }
        applyLocale("en-gb");
        return false;
    }

    applyLocale(storedLocale || browserLocale || "en-gb");
    return false;
}

const siteIsNavigating = initSite();
if (!siteIsNavigating) initAffiliateReferral();

updateAnchorOffset();

if (window.location.hash) {
    window.requestAnimationFrame(() => settleHashScroll(window.location.hash, "auto"));
}

document.addEventListener("click", handleHashAnchorClick);

window.addEventListener("resize", () => {
    updateAnchorOffset();
    settleActiveHashScroll();
});

window.addEventListener("hashchange", () => {
    if (window.location.hash) settleHashScroll(window.location.hash, "auto");
});

window.addEventListener("popstate", () => {
    if (window.location.hash) settleHashScroll(window.location.hash, "auto");
});

window.addEventListener("load", () => {
    updateAnchorOffset();
    if (window.location.hash) settleHashScroll(window.location.hash, "auto");
});

document.querySelectorAll("img").forEach((img) => {
    if (img.complete) return;
    img.addEventListener("load", settleActiveHashScroll, { once: true });
    img.addEventListener("error", settleActiveHashScroll, { once: true });
});

// Changing the selection alone never navigates (WCAG 3.2.2): the visitor
// confirms the choice with the Go button.
if (langSwitchForm && langSelect) {
    langSwitchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const selectedLocale = normalizeLocale(langSelect.value) || "en-gb";
        writeLocalePreference(selectedLocale);
        if (selectedLocale === currentLocale) return;
        navigateToLocale(selectedLocale);
    });
}


/* === screenshot lightbox === */
(function () {
    const dialog = document.getElementById('screenshot-zoom');
    if (!dialog) return;
    const dlgSource = dialog.querySelector('source');
    const dlgImg = dialog.querySelector('img');
    if (!dlgImg) return;
    document.querySelectorAll('.screenshot-row img:not([data-shot-image])').forEach(function (img) {
        img.addEventListener('click', function () {
            if (dlgSource && img.dataset.zoomWebp) {
                dlgSource.srcset = img.dataset.zoomWebp;
            }
            dlgImg.src = img.dataset.zoomFallback || img.currentSrc || img.src;
            dlgImg.alt = img.alt;
            dialog.showModal();
        });
    });
    dialog.addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('close', function () {
        if (dialog.open) return;
        dlgSource?.removeAttribute('srcset');
        dlgImg.removeAttribute('src');
    });
})();
