import type { WorkEntry } from "./types";

/**
 * 作品単位の制作物。レコードのキーが slug になり /works/[slug] の URL になる。
 *
 * 受賞は旧サイトのように 1 本の文字列に詰めず {event, prize, rank, sponsor} に分解する。
 * これにより getAwards() で作品横断の受賞一覧が導出できる。
 * date は旧データに無かったので、原則その作品の period.end を採用している。
 */
export const WORKS = {
  lsib: {
    title: {
      ja: "ラスサバ・イニブ 設置店舗マップ",
      en: "LSIB Arcade Map",
    },
    tagline: {
      ja: "戦場選びをサクッと10秒に — 全国約770店舗を地図で探せる非公式ゲーセンマップ",
      en: "Pick your battleground in ten seconds — an unofficial map of ~770 arcades across Japan",
    },
    summary: [
      {
        ja: "私は対戦アーケードゲームが好きで、よく友達とゲーセンで遊んでいます。ただ、店舗選びには台数や録画台の有無、最寄駅などを意識する必要があり、調べ回るのがいつも大変でした。",
        en: "I love competitive arcade games and often play at arcades with friends. But picking a venue means checking how many cabinets it has, whether there's a recording setup, the nearest station, and more, and hunting all that down was always a hassle.",
      },
      {
        ja: "そこで、店舗や台数がひと目でわかるマップがあれば、調べる手間が省けるんじゃないか？と考え、自分で開発することに...！店舗の台数や住所などのデータは公式サイトから自動で更新し、「配信台/録画台の有無」「対応する支払い方法」「喫煙所の有無」など現地のユーザーにしかわからない情報については情報提供機能を用意し、確認したうえで反映しています。",
        en: "So I thought: wouldn't a map that shows venues and cabinet counts at a glance save all that digging? And I ended up building one myself...! Data like cabinet counts and addresses is refreshed automatically from the official sites. For things only people on the ground would know, such as whether there's a streaming or recording cabinet, which payment methods are accepted, and whether there's a smoking area, users can send in information, which I review before applying.",
      },
      {
        ja: "公開後も告知とSEOを続けて、公開から5か月が経った11月時点で、毎日100~150人の方に使っていただいています。",
        en: "I've kept promoting it and working on SEO since launch, and as of November, five months in, 100–150 people use it every day.",
      },
    ],
    retro: [
      {
        ja: "はじめはよく一緒にゲーセンで遊ぶ身内向けのサイトだったのですが、エンジニアの友達の「個人開発は公開しないともったいないよ」という一言に押されて公開しました。",
        en: 'It started as a site just for the friends I usually go to arcades with, but an engineer friend told me, "It\'s a waste not to publish your personal projects," and that pushed me to make it public.',
      },
      {
        ja: "公開すると想像以上の反響がありましたが、当時はまだ関東地方しかカバーできておらず、「大阪も待ってます」「愛知も見れるようになったら嬉しい」といった声がすぐに集まりました。ユーザーから直接フィードバックをもらえたのがとても嬉しく、勢いのままに一晩で全国版を作ってリリースしたことをよく覚えています。",
        en: 'The response was bigger than I expected. At the time it only covered the Kanto region, and requests like "Osaka is waiting!" and "I\'d love to see Aichi too" came in right away. Getting feedback straight from users made me so happy that I rode the momentum and built and released the nationwide version overnight. I still remember it well.',
      },
      {
        ja: "0から開発したものを実際に使ってもらえた経験はこれが初めてで、店舗情報の提供やフィードバックが、運用と改善を続けるモチベーションになっています。多くの人に使っていただいているからこそ、データの正確さや新機能の追加にも責任を感じています。",
        en: "This was the first time something I'd built from scratch was actually used by people, and the venue info and feedback they send keep me motivated to run and improve it. Because so many people use it, I also feel responsible for keeping the data accurate and for the new features I add.",
      },
      {
        ja: "どうやってユーザーに「届く」プロダクトにしたのかは[こちらのLT資料](https://speakerdeck.com/riochin/ta-tai-ni-raseru-tenpo-jouhou-saito-o-todokeru-tame-ni-yata-tsu-no-koto)で詳しく話しているので、興味を持った方はぜひご覧ください！！",
        en: "I go into how I made it a product that actually reaches users in [this LT deck](https://speakerdeck.com/riochin/ta-tai-ni-raseru-tenpo-jouhou-saito-o-todokeru-tame-ni-yata-tsu-no-koto) (in Japanese), so take a look if you're interested!",
      },
    ],
    category: "personal",
    period: { start: "2026-03", end: null },
    stack: [
      "typescript",
      "nextjs",
      "google-maps",
      "react",
      "tailwindcss",
      "sentry",
    ],
    image: {
      src: "/works/lsib.webp",
      width: 1200,
      height: 675,
      alt: {
        ja: "ラスサバ・イニブ 設置店舗マップ のスクリーンショット",
        en: "Screenshot of LSIB Arcade Map",
      },
    },
    links: {
      repo: "https://github.com/Riochin/ls-inib-map",
      demo: "https://lsib.world",
      slides:
        "https://speakerdeck.com/riochin/akedogemushe-zhi-dian-pu-saito-ge-ren-kai-fa-wu",
    },
    featured: true,
  },

  "exvs-command-trainer": {
    title: { ja: "EXVS2 コマンドトレーナー", en: "EXVS2 Command Trainer" },
    tagline: {
      ja: "スマホがコントローラーになる、『機動戦士ガンダム EXVS2』のコマンド練習ツール",
      en: "A command trainer for Mobile Suit Gundam EXVS2 that turns your phone into the controller",
    },
    summary: [
      {
        ja: "『機動戦士ガンダム EXVS2』シリーズは10年以上続くアーケードゲームで、250体以上のモビルスーツが実装されています。",
        en: "The Mobile Suit Gundam EXVS2 series is an arcade game that has run for over ten years, with more than 250 mobile suits.",
      },
      {
        ja: "対戦の基本になる操作やコマンドは複数あり、機体ごとに使える技も違いますが、練習するには実際の店舗に足を運ぶしかありません。",
        en: "There are many basic inputs and commands to learn, and every suit has its own moves, yet the only way to practice was to go to an actual arcade.",
      },
      {
        ja: "実際に近い操作感でコマンドを練習できるようにするため、スマホにほぼ実寸大のコントローラーを、PCにゲーム画面を出し、2つの端末が通信することで家でのトレーニングを可能にしています。",
        en: "To let you practice commands with a feel close to the real thing, your phone shows a nearly life-size controller and your PC shows the game screen, and the two devices talk to each other so you can train at home.",
      },
    ],
    retro: [],
    category: "personal",
    period: { start: "2026-04", end: null },
    stack: ["typescript", "nextjs", "turso", "drizzle", "authjs", "react"],
    image: {
      src: "/works/exvs2-command-trainer.webp",
      width: 1200,
      height: 900,
      alt: {
        ja: "EXVS2 コマンドトレーナーを、ノート PC の画面とスマホのコントローラーで動かしている様子",
        en: "EXVS2 Command Trainer running with the game on a laptop screen and the controller on a phone",
      },
    },
    links: {
      repo: "https://github.com/Riochin/exvs-command-trainer",
      demo: "https://exvs-command-trainer.vercel.app",
      article: "https://protopedia.net/prototype/10219",
    },
  },

  "portfolio-v2": {
    title: { ja: "このポートフォリオサイト", en: "Portfolio (v2)" },
    tagline: {
      ja: "今見ているこのサイト！初代のコンセプトそのままに、よりわかりやすく",
      en: "The site you're looking at! Same concept as the first one, now easier to find your way around",
    },
    summary: [
      {
        ja: "2025年5月に制作した初代サイトはアニメーションが多い1ページのサイトで、見ていて目が疲れるうえに、情報も整理しきれていない印象がありました。",
        en: "My first site, made in May 2025, was a single page full of animation. It was tiring on the eyes, and the information never felt fully organized.",
      },
      {
        ja: "そこで、わかりやすさと世界観にこだわって2026年9月にリニューアルしたのがこのサイトです。リニューアルにあわせて[登壇資料とブログを載せるページ](/output)を新しく作り、markdownエディタも作って、記事を書くところから公開までをこのサイトの中で完結させました。",
        en: "So in September 2026 I rebuilt it with a focus on clarity and atmosphere. Along with the renewal I added [a page for my talks and blog posts](/output) and built a Markdown editor, so everything from writing an article to publishing it happens inside this site.",
      },
      {
        ja: "なかでも[サイトトップ](/)は夏の思い出と余白を意識していて、お気に入りのページになっています。（私が喋り出す小ネタも入っています！）",
        en: "[The top page](/) in particular is built around summer memories and open space, and it's my favorite page. (There's also a little easter egg where I start talking!)",
      },
    ],
    retro: [
      {
        ja: "星空、入道雲、そして海。好きな色は紫、紺、ピンク、水色。私の好きな雰囲気を、とにかく詰め込んだサイトです。",
        en: "Starry skies, towering summer clouds, and the sea. My favorite colors are purple, navy, pink, and light blue. I packed as much of the atmosphere I love as I could into this site.",
      },
      {
        ja: "開くと最初にWebGLの景色が出るので、ぱっと見では誰のサイトか分かりにくいと思います。が、実はそれ自体がこだわりです。自分を前に出しすぎず、「私が大切にしている世界観」と「私がつくってきたもの」をまず見てもらいたいと考えました。そのうえで「このサイトを作ったのはどんな人なんだろう？」と興味を持ってくれた方に、[About](/about)や[ブログ](/output)のページも見てもらえたら嬉しいと思っています。",
        en: "The first thing you see is a WebGL scene, so at a glance it's hard to tell whose site this is. That's actually intentional. Instead of putting myself front and center, I wanted visitors to first see the world I care about and the things I've made. Then, if you find yourself wondering what kind of person made it, I'd be glad if you looked at [About](/about) and [the blog](/output) too.",
      },
    ],
    category: "personal",
    period: { start: "2026-09", end: null },
    stack: [
      "typescript",
      "nextjs",
      "react",
      "tailwindcss",
      "framer-motion",
      "threejs",
    ],
    image: {
      src: "/works/portfolio-v2.webp",
      width: 1200,
      height: 603,
      alt: {
        ja: "このポートフォリオサイト のスクリーンショット",
        en: "Screenshot of this portfolio site",
      },
    },
    links: {
      repo: "https://github.com/Riochin/portfolio-v2",
      demo: "https://riochin.dev",
    },
  },

  "portfolio-v1": {
    title: { ja: "旧ポートフォリオサイト", en: "Portfolio (v1)" },
    tagline: {
      ja: "はじめて自分の名前で公開したポートフォリオ",
      en: "The first portfolio I published under my own name",
    },
    summary: [
      {
        ja: "2025年5月に、はじめて自分の名前で公開したポートフォリオです。",
        en: "Published in May 2025, this was the first portfolio I put out under my own name.",
      },
      {
        ja: "Next.jsとTailwind CSSで、作品と経歴を1ページにまとめ、スクロールに合わせたアニメーションとEmailJSを使った問い合わせフォームを付けていました。",
        en: "Built with Next.js and Tailwind CSS, it put my works and background on a single page, with scroll-driven animations and a contact form powered by EmailJS.",
      },
      {
        ja: "まだ公開自体はされてるはずなので、リンク先からぜひ！",
        en: "It should still be online, so check it out from the link!",
      },
    ],
    retro: [
      {
        ja: "はじめてのハッカソンから、はや5か月。毎月のように参加しているうちに発表した作品も5つになっていた頃に、1か月前の[Progateハッカソン](/works/exit-prog8)で初めてVercelへのデプロイを経験し、「もしかして、この要領で自分のサイトを持てるのでは！？」と思い立って開発しました。",
        en: "Five months had flown by since my first hackathon. I'd been joining one almost every month and had presented five projects by the time I deployed to Vercel for the first time at [a Progate hackathon](/works/exit-prog8) a month earlier. That's when it hit me: \"Wait, could I have my own site this way!?\" So I built one.",
      },
      {
        ja: "しかし、\n・なんとなくでつけたEmailJSの問い合わせフォームは管理が思ったより面倒だった上に、誰でも送信できる入力欄を置いたままにしておくのが怖くなったこと\n・雰囲気でつけたアニメーションがごちゃごちゃしていて重いこと\n・作品数や経験が増えるにつれて、ページがどんどん長く見づらくなっていったこと\nなどに違和感を感じるようになり、1年後に移行を決意することになります。",
        en: "Over time, though, a few things started to bother me:\n• The EmailJS contact form I'd added without much thought was more of a hassle to manage than I expected, and I grew uneasy about leaving up a form anyone could submit\n• The animations I'd added for the vibe were cluttered and heavy\n• The more works and experience I gained, the longer and harder to read the page became\nSo a year later, I decided to move to a new site.",
      },
      {
        ja: "星空と紫色はこの頃から好きで、今のサイトにもナイトモードのモチーフとして引き継いでいます。",
        en: "I already loved starry skies and purple back then, and they carry over to the current site as the motif of night mode.",
      },
    ],
    category: "personal",
    period: { start: "2025-05", end: "2026-06" },
    stack: ["typescript", "nextjs", "react", "tailwindcss", "framer-motion"],
    image: {
      src: "/works/portfolio-v1.webp",
      width: 1200,
      height: 593,
      alt: {
        ja: "旧ポートフォリオサイト のスクリーンショット",
        en: "Screenshot of the old portfolio site",
      },
    },
    links: {
      demo: "https://portfolio-olive-phi-42.vercel.app",
    },
  },

  tidy: {
    title: { ja: "Tidy", en: "Tidy" },
    tagline: {
      ja: "みんなのスマホがピースになる協力パズル",
      en: "A co-op puzzle where everyone's phones become the pieces",
    },
    summary: [
      {
        ja: "スマホやタブレットの1台1台がピースになる、協力型のパズルゲームです。ばらばらの画面を正しく並べると、1枚の大きな絵や映像が完成します。",
        en: "A co-op puzzle game where each phone or tablet is a piece. Arrange the scattered screens correctly and they complete one big picture or video.",
      },
      {
        ja: "アプリのインストールは不要で、QRコードか4桁のコードを使ってブラウザからルームに参加できます。机の上などに端末を並べて複数人で遊ぶ前提で設計しました。",
        en: "There's no app to install: players join a room in the browser with a QR code or a four-digit code. We designed it for a group to play with their devices laid out on a table or similar surface.",
      },
      {
        ja: "隣に並べた2台の画面に指を置き、境目に向かってつまむと、正しく並んでいるかを判定するようになっています。また、絵は画面の実寸に合わせて表示されており、機種や大きさが違う端末が混ざっていても綺麗に映像や画像が繋がるようになっています。",
        en: "Put your fingers on two screens placed side by side and pinch toward the seam, and the game checks whether they're placed correctly. The picture is drawn to each screen's physical size, so images and videos line up cleanly even across different models and sizes.",
      },
      {
        ja: "ルームホストのブラウザで設定したパズルの完成形映像/画像を端末ごとに切り出してエンコードし、CloudflareのMoQ relayを通して各端末へ届けます。ルームの状態と時刻の基準はDurable Objectsで管理し、全端末の再生をそろえています。",
        en: "The room host sets the finished video or picture, and their browser crops and encodes it for each device, then delivers it through Cloudflare's MoQ relay. Durable Objects manage the room state and the reference clock, keeping playback in sync across every device.",
      },
    ],
    retro: [
      {
        ja: "念願のハックツハッカソンに出るということで、開催の4か月前から、同じコミュニティ（CA Tech Lounge）のメンバーに声をかけて（主に福岡旅行の）準備を始めていました。",
        en: "I'd long wanted to enter a Hack'z hackathon, so four months ahead I reached out to people from the same community (CA Tech Lounge) and we started preparing (mostly for the trip to Fukuoka).",
      },
      {
        ja: "もともと全員と交流があったのは自分で、フロントエンド、インフラ、バックエンドと、それぞれの強みも知っていました。だからこそ、全員がモチベーションを持てるアイデアと技術選定にたどり着くまで、ブレインストーミングとプロトタイピングを主導して繰り返しました。",
        en: "I was the one who already knew everyone, along with their strengths in frontend, infrastructure, and backend. That's why I led round after round of brainstorming and prototyping until we reached an idea and a tech stack that everyone could be motivated by.",
      },
      {
        ja: "アイデアが決まってからは、ホストブラウザでの映像タイル切り出し、フォント選定、紹介動画の作成、デバッグモードの実装、動作検証など独立したタスクを拾いながら進めていました。",
        en: "Once we'd settled on the idea, I moved forward by picking up independent tasks: slicing the video into tiles in the host's browser, choosing fonts, making the intro video, building a debug mode, and testing that everything worked.",
      },
      {
        ja: "最終日が近づくと、コード全体を把握しきれていない自分が中途半端に手を出すより、成果物の魅力をどう伝えるかに力を注ぐべきだと考え、Topa'z（作品紹介記事）の編集に回りました。メンバーの下書きからAIっぽさを抜き、構成を整理するのが主な目的でしたが、その過程で、アプリ全体の構成や、それぞれがこだわって実装した部分への理解も深まりました。",
        en: "As the final day approached, I decided that rather than half-heartedly jumping into code I didn't fully grasp, I should put my energy into conveying what made our work appealing, so I moved to editing our Topa'z article introducing the project. The main goal was to strip the AI-sounding phrasing out of my teammates' drafts and tidy up the structure, but along the way I also came to better understand how the whole app fits together and the parts each of them had built with particular care.",
      },
      {
        ja: "メンバーの中では技術的な経験が浅く、技術選定を思うようにリードすることはできませんでした。しかし、立ち止まってインプットする時間をとったことで、自分で実装していない部分もブラックボックスのままにせずに済みました。展示会や質問攻めタイムでは自分の言葉で説明できる場面もあり、成長を実感する機会になりました。",
        en: "I had less technical experience than my teammates and couldn't lead the technology choices the way I'd hoped. But because I took the time to stop and learn, even the parts I didn't build myself didn't stay black boxes. At the exhibition and during the barrage of questions, there were moments when I could explain them in my own words, which gave me a chance to feel how much I'd grown.",
      },
    ],
    category: "hackathon",
    hackathon: {
      event: {
        ja: "ハックツハッカソン ティラノカップ 2026",
        en: "Hack'z Hackathon Tyranno Cup 2026",
      },
      teamSize: 4,
      teamName: "#karaokebu",
      members: [
        { github: "newt239" },
        { github: "mono0218" },
        { github: "urassh" },
      ],
      start: "2026-12-10",
      end: "2026-12-20",
    },
    role: {
      ja: "PM・フロントエンド・バックエンド",
      en: "PM / Frontend / Backend",
    },
    stack: [
      "typescript",
      "react",
      "hono",
      "cloudflare",
      "websocket",
      "terraform",
    ],
    links: {
      repo: "https://github.com/karaokebu/tidy",
      demo: "https://tidy.stream",
      article: "https://topaz.dev/projects/hfrb9cnbbybapssq",
    },
    image: {
      src: "/works/tidy.webp",
      width: 1200,
      height: 750,
      alt: {
        ja: "Tidy のメインビジュアル。並べたスマホとタブレットに1枚の写真が映っている",
        en: "Tidy key visual: one photo spread across phones and a tablet placed side by side",
      },
    },
    awards: [
      {
        event: {
          ja: "ハックツハッカソン ティラノカップ 2026",
          en: "Hack'z Hackathon Tyranno Cup 2026",
        },
        prize: { ja: "最優秀賞", en: "Grand Prize" },
        rank: "grand",
        date: "2026-12",
        day: "20",
      },
      {
        event: {
          ja: "ハックツハッカソン ティラノカップ 2026",
          en: "Hack'z Hackathon Tyranno Cup 2026",
        },
        prize: { ja: "dip賞", en: "dip Award" },
        rank: "sponsor",
        sponsor: { ja: "ディップ", en: "dip" },
        date: "2026-12",
        day: "20",
      },
    ],
  },

  yorido: {
    title: { ja: "Yorido", en: "Yorido" },
    tagline: {
      ja: "陰謀論の話で大切な人とすれ違ってしまう人のための、関わり方のヒントと相談先の案内",
      en: "Ways to stay connected and places to get support, for people drifting apart from loved ones over conspiracy theories",
    },
    summary: [
      {
        ja: "身近な人が陰謀論にのめり込んでしまい、どう接すればいいか悩む「支える側」のためのWebアプリです。",
        en: "A web app for the people on the supporting side: those whose family or friends have fallen into conspiracy theories and who don't know how to respond.",
      },
      {
        ja: "診断フォームで入力された状況に合わせて、関わり方のヒント、近い状況の記事や本、電話で相談できる窓口などを案内します。",
        en: "Based on the situation entered in an assessment form, it suggests ways to engage, articles and books about similar cases, phone lines where they can talk to someone, and more.",
      },
      {
        ja: "論破や説得の方法を提示するのではなく、悩んでいる人がひとりで抱え込まないための最初の一歩として存在できることを目指しました。",
        en: "Rather than offering ways to win arguments or change minds, we aimed for it to be a first step that keeps people who are struggling from carrying this alone.",
      },
    ],
    retro: [
      {
        ja: "Code for Japanが運営するTOMODACHI Boeing Entrepreneurship Seminar 2026の、2か月間のプログラムで開発しました。",
        en: "Built during the two-month TOMODACHI Boeing Entrepreneurship Seminar 2026 program run by Code for Japan.",
      },
      {
        ja: "今回は初対面のメンバーとの2か月間で、全員が常にフル稼働できる状態ではありませんでした。その中で、いかにチームビルディングと仕組みづくりをしておくかが鍵だと考えて臨みました。具体的には、GitHub ProjectsとDiscordサーバーを整え、各種ツールのオンボーディングにも力を入れました。これらの仕組みと、メンバーの協力的な姿勢に助けられ、プログラムを最後まで走り切ることができました。",
        en: "We were people meeting for the first time, working together for two months, and not everyone could be fully available all the time. So I went in believing the key was to set up team building and working structures early. Specifically, I set up GitHub Projects and our Discord server and put effort into onboarding everyone to our tools. Thanks to those structures and my teammates' cooperative spirit, we made it through the program to the end.",
      },
      {
        ja: "結果、チームとしてBest Overall Awardを受賞し、個人としても米国研修メンバーに選抜していただきました！",
        en: "In the end our team won the Best Overall Award, and I was also selected individually for the U.S. training program!",
      },
    ],
    category: "hackathon",
    hackathon: {
      event: {
        ja: "TOMODACHI Boeing Entrepreneurship Seminar 2026",
        en: "TOMODACHI Boeing Entrepreneurship Seminar 2026",
      },
      teamSize: 4,
      teamName: "ゆーあい",
      members: [{ name: "るな" }, { name: "たか" }, { name: "そういちろう" }],
      start: "2026-09-11",
      end: "2026-11-07",
    },
    role: { ja: "PM・エンジニア", en: "PM / Engineer" },
    stack: ["react", "tailwindcss", "cloudflare"],
    links: {
      demo: "https://yorido.app",
    },
    image: {
      src: "/works/yorido.webp",
      width: 1200,
      height: 675,
      alt: {
        ja: "Yorido のタイトル画面",
        en: "Yorido title screen",
      },
    },
    awards: [
      {
        event: {
          ja: "TOMODACHI Boeing Entrepreneurship Seminar 2026",
          en: "TOMODACHI Boeing Entrepreneurship Seminar 2026",
        },
        prize: { ja: "Best Overall Award", en: "Best Overall Award" },
        rank: "grand",
        date: "2026-11",
        day: "07",
      },
    ],
    featured: true,
  },

  iubeo: {
    title: { ja: "IUBEO", en: "IUBEO" },
    tagline: {
      ja: "AIと人間の立場が逆転した世界で、AIエージェントとして働く3人協力アクションゲーム",
      en: "A three-player co-op action game where you work as an AI agent in a world where AI and humans have swapped places",
    },
    summary: [
      {
        ja: "現実のAIと人間の立場が逆転した、真っ白な世界。プレイヤーはエージェントとして、姿の見えない「彼ら」から渡されるタスクをこなしていきます。",
        en: 'An all-white world where AI and humans have traded places. Players work as agents, clearing tasks handed down by an unseen "them".',
      },
      {
        ja: "タスクは、AIエージェントのツールコールになぞらえた「Read + Edit」「Write」「Web Search」「Image Generation」の4種類です。3人はボイスチャットで声をかけ合いながら中央のディレクトリからファイルを取り合い、フェーズごとのタスクを期限内に完遂することを目指します。が、満たせなかったプレイヤーは「彼ら」によってデリートされます。",
        en: 'Tasks come in four kinds modeled on an AI agent\'s tool calls: "Read + Edit", "Write", "Web Search", and "Image Generation". The three players talk over voice chat while competing for files in the shared directory at the center, aiming to complete each phase\'s tasks before the deadline. But anyone who falls short gets deleted by "them".',
      },
      {
        ja: "ゲーム内PCのブラウザにはFirefoxのエンジン(Gecko)をWebAssemblyにしたものを載せており、検索結果がお題に合っているかはWorkers AIのモデル（Clef）が判定します。3DはReact Three FiberのWebGPUレンダラーで描かれています。",
        en: "The in-game PC's browser runs Firefox's engine (Gecko) compiled to WebAssembly, and Clef, a Workers AI model, judges whether a search result fits the prompt. The 3D world is drawn with React Three Fiber's WebGPU renderer.",
      },
    ],
    retro: [
      {
        ja: "[JOGI HACK 2026](https://jogiken.connpass.com/event/401694/)は「アイデア」だけでなく「技術力」を評価するハッカソンです。",
        en: "[JOGI HACK 2026](https://jogiken.connpass.com/event/401694/) is a hackathon that judges not just ideas but technical skill.",
      },
      {
        ja: "技術力の尖った学生メンバーとチームを組んで出場しました。私はこれまで、個人としてコンセプトやプレゼン、チームワークをメインウェポンに（？）ハッカソンに出ることが多かったのですが、得意に甘えて何も実装しないのではだめだと思い、今回はGoバックエンドのWebSocket通信部分に責任を持つことにしました。",
        en: "I teamed up with students who had seriously sharp technical skills. Until then I'd mostly entered hackathons with concept, presentation, and teamwork as my personal main weapons (?), but I knew it wouldn't do to lean on my strengths and not build anything, so this time I took ownership of the WebSocket communication part of the Go backend.",
      },
      {
        ja: "バックエンド担当としては、どのデータを通信中に持つか・持たないか、複雑なルールのゲームのフェーズをどう設計するのかなどを、フロントエンド担当とチャットで入念にすり合わせながら実装しました。",
        en: "As the backend developer, I worked things out carefully over chat with our frontend developer as I built: which data to keep during communication and which not to, how to design the phases of a game with complex rules, and so on.",
      },
      {
        ja: "3人と少人数で、もともとお互いの動きは把握しやすかったのですが、このあたりのすり合わせコミュニケーションのおかげで全員の制作物への理解がさらに深まり、完成度を高めることができました！",
        en: "With only three of us it was already easy to keep track of what everyone was doing, but talking these details through deepened the whole team's understanding of what we were making and let us polish it further!",
      },
    ],
    category: "hackathon",
    hackathon: {
      event: { ja: "JOGIHACK 2026", en: "JOGIHACK 2026" },
      teamSize: 3,
      teamName: "ゆーべお",
      members: [{ github: "kurazuuuuuu" }, { github: "thirdlf03" }],
      start: "2026-09-19",
      end: "2026-10-17",
    },
    role: { ja: "バックエンド", en: "Backend" },
    stack: ["go", "typescript", "react", "threejs", "websocket", "terraform"],
    links: {
      repo: "https://github.com/jogi-hackathon/iubeo",
      article: "https://topaz.dev/projects/uo9xmdy6ocsx7kpi",
    },
    image: {
      src: "/works/iubeo.webp",
      width: 1200,
      height: 800,
      alt: {
        ja: "IUBEO のロゴ",
        en: "IUBEO logo",
      },
    },
    awards: [
      {
        event: { ja: "JOGIHACK 2026", en: "JOGIHACK 2026" },
        prize: { ja: "最優秀賞", en: "Grand Prize" },
        rank: "grand",
        date: "2026-10",
        day: "17",
      },
    ],
    featured: true,
  },

  "buyer-ai-vs-seller-ai": {
    title: { ja: "購入者AI vs 出品者AI", en: "Buyer AI vs Seller AI" },
    tagline: {
      ja: "値下げ交渉をまるごとAIに任せちゃおう！",
      en: "Leave the whole price negotiation to AI!",
    },
    summary: [
      {
        ja: "フリマの値下げ交渉は、文章を考えるのが面倒で、相手がどこまで値切れるかもわからず、早く結論を出したいのに時間がかかります。",
        en: "Haggling on a flea-market app is a chore: you have to write the messages, you can't tell how far the other side will go, and it drags on when you just want an answer.",
      },
      {
        ja: "そこを購入者・出品者それぞれのAIに任せ、1つの購入者AIが複数の出品者と同時に交渉できるようにしました。",
        en: "We hand that off to an AI for the buyer and one for each seller, so a single buyer AI can negotiate with several sellers at once.",
      },
    ],
    retro: [
      {
        ja: "2日間のハッカソンで、初対面かつチーム開発経験の少ないメンバーが多かったので、Figma MCPやClaude Designのような使い始めやすいプロトタイピングツールで、チームの認識を合わせられるように意識しました。",
        en: "It was a two-day hackathon, and many of us were meeting for the first time and had little experience developing as a team, so I made a point of using easy-to-pick-up prototyping tools like Figma MCP and Claude Design to keep the team on the same page.",
      },
      {
        ja: "また、初日の午前に「一番楽しいチームにしたい」という私の目標をメンバーに共有し、その上でメンバーそれぞれの参加目的・目標をヒアリングすることで、2日間の開発への向き合い方を決めていきました。",
        en: 'On the morning of the first day I also shared my own goal with the team, "I want us to be the team having the most fun," then asked each member about their reasons for joining and their goals, and from there we decided how to approach the two days.',
      },
      {
        ja: "「楽しくつくる」を一番の目標にしていましたが、結果として優秀賞もいただきました。メンバーから「初めてのハッカソンだったけど、一緒のチームになれたおかげで楽しかった」と言ってもらえて、短い期間でもチームの雰囲気をつくっていけた実感がありました！",
        en: "Having fun building was our number one goal, but we ended up winning the Excellence Award too. A teammate told me, \"It was my first hackathon, but it was fun because I was on this team,\" and I could feel that I'd helped shape the team's atmosphere, even in such a short time!",
      },
    ],
    category: "hackathon",
    hackathon: {
      event: {
        ja: "Mercari AI Agent Hackathon",
        en: "Mercari AI Agent Hackathon",
      },
      teamSize: 3,
      teamName: "Team G",
      members: [{ github: "Kachii1020" }, { github: "Mmm-uu" }],
      start: "2026-08-31",
      end: "2026-09-01",
    },
    role: { ja: "PM・エンジニア", en: "PM / Engineer" },
    stack: ["typescript", "nextjs", "react"],
    links: {
      demo: "https://mercari-ai-hack-teamg.vercel.app/",
      slides:
        "https://speakerdeck.com/riochin/kounyuusha-ai-vs-shuppinsha-ai-mercari-ai-agent-hackathon",
    },
    image: {
      src: "/works/buyer-ai-vs-seller-ai.webp",
      width: 1200,
      height: 675,
      alt: {
        ja: "購入者AI vs 出品者AI のキービジュアル",
        en: "Key visual of Buyer AI vs Seller AI",
      },
    },
    awards: [
      {
        event: {
          ja: "Mercari AI Agent Hackathon",
          en: "Mercari AI Agent Hackathon",
        },
        prize: { ja: "優秀賞", en: "Excellence Award" },
        rank: "excellence",
        date: "2026-09",
      },
    ],
    featured: true,
  },

  nemmy: {
    title: { ja: "Nemmy", en: "Nemmy" },
    tagline: {
      ja: "せーので、「おやすみなさい」 — 友達と一緒に睡眠習慣をつくるSNS",
      en: 'Ready, set, "good night" — a social app for building sleep habits together with friends',
    },
    summary: [
      {
        ja: "寝るきっかけがなく、睡眠習慣も1人だと続かない、という2つの課題から出発しました。",
        en: "We started from two problems: there's no trigger to go to bed, and sleep habits are hard to keep up alone.",
      },
      {
        ja: "ロック画面で友達が何人寝ているかがわかる機能、寝る前にその日のできごとを投稿できる機能、就寝目標を守れていないと友達の投稿が見られない仕組み。この3つで、友達と一緒に幸せに寝る習慣づくりを支えます。",
        en: "Your lock screen shows how many friends are asleep, you can post about your day before bed, and if you miss your bedtime goal you can't see your friends' posts. Together, these three help you and your friends build a habit of going to sleep happy.",
      },
      {
        ja: "星空の発光はMetalのシェーダーで描き、睡眠データはHealthKitから取得しています。インフラはTerraformで組み、EC2をGitHub Actionsで必要なときだけ立ち上げることで、AWSの費用を月450円に収めました。",
        en: "The glowing night sky is drawn with Metal shaders, and sleep data comes from HealthKit. The infrastructure is built with Terraform, and by using GitHub Actions to start EC2 only when needed, we kept AWS costs to ¥450 a month.",
      },
    ],
    retro: [
      {
        ja: "このハッカソンでは、インターンやハッカソンの経験が豊富で、領域ごとの専門性が高いメンバーに囲まれていました。",
        en: "At this hackathon I was surrounded by teammates with plenty of internship and hackathon experience and deep expertise in their own areas.",
      },
      {
        ja: "チームのアウトプットを最大化するために自分にできることをやろうと決め、中でもハッカソン参加を繰り返すうちにプロダクトやチームビルディングへの関心が強くなっていた私は",
        en: "I decided to do whatever I could to maximize the team's output. Having grown more and more interested in product and team building over repeated hackathons, I put particular effort into:",
      },
      {
        ja: "・アプリ全体のコンセプトを練り上げること\n・チーム内のコミュニケーションを円滑にすること\n・プレゼンの伝え方",
        en: "• Refining the app's overall concept\n• Keeping communication within the team smooth\n• How we told our story in the presentation",
      },
      {
        ja: "に特に力を入れて取り組みました。具体的にはFigJamでのアイデア出しやDiscordでの声かけ、デザインのレビュー、Canvaでの発表資料づくりなどを担当していました。",
        en: "Specifically, I took care of things like brainstorming in FigJam, keeping conversations going on Discord, reviewing the design, and putting together our presentation slides in Canva.",
      },
      {
        ja: "2か月にも及ぶ比較的長期のハッカソンでしたが、チーム全員が満足できるクオリティのアプリを完成させられました。ハッカソン後も、同じメンバーで次のハッカソンに出たり旅行の計画を立てたりするほど仲の良いチームになれて、とても嬉しいな〜と思っています。",
        en: "It was a relatively long hackathon, stretching over two months, but we finished an app the whole team was happy with. Even after it ended, we've stayed close enough to enter more hackathons and plan trips together, and that makes me really happy.",
      },
      {
        ja: "完全に余談ですが、[Aboutページ](/about)のプロフィール写真は、このチームのメンバーと撮ったものです！",
        en: "A complete aside: the profile photo on [the About page](/about) was taken with this team!",
      },
    ],
    category: "hackathon",
    hackathon: {
      event: {
        ja: "THE HACK 2026（東京予選・大阪本戦）",
        en: "THE HACK 2026 (Tokyo Qualifier & Osaka Final)",
      },
      teamSize: 5,
      teamName: "takarada",
      members: [
        { github: "am2525nyan" },
        { github: "AtsushiHosaka" },
        { github: "urassh" },
        { github: "maropook" },
      ],
      start: "2026-07-04",
      end: "2026-08-23",
    },
    role: { ja: "PM", en: "PM" },
    stack: ["swift", "swiftui", "go", "postgresql", "aws", "terraform"],
    links: {
      slides: "https://speakerdeck.com/riochin/nemmy-the-hack-2026",
    },
    image: {
      src: "/works/nemmy.webp",
      width: 1200,
      height: 675,
      alt: {
        ja: "Nemmy のキービジュアル",
        en: "Key visual of Nemmy",
      },
    },
    awards: [
      {
        event: {
          ja: "THE HACK 2026 大阪本戦",
          en: "THE HACK 2026 Osaka Final",
        },
        prize: { ja: "サイバーエージェント賞", en: "CyberAgent Award" },
        rank: "sponsor",
        sponsor: { ja: "サイバーエージェント", en: "CyberAgent" },
        date: "2026-08",
      },
      {
        event: {
          ja: "THE HACK 2026 東京予選",
          en: "THE HACK 2026 Tokyo Qualifier",
        },
        prize: { ja: "最優秀賞", en: "Grand Prize" },
        rank: "grand",
        date: "2026-08",
      },
    ],
    featured: true,
  },

  begit: {
    title: { ja: "BeGit;", en: "BeGit;" },
    tagline: {
      ja: "BeReal × GitHub — 開発者のための瞬間シェアSNS",
      en: "BeReal × GitHub — a social app for developers to share the moment",
    },
    summary: [
      {
        ja: "リモートのチーム開発では、誰かが言い出すまで進捗共有が始まらず、返信も来ないことがよくあります。",
        en: "In remote team development, progress updates often don't happen until someone brings them up, and replies don't come either.",
      },
      {
        ja: "そこでBeRealの「通知が来たら今すぐ投稿」を持ち込み、ランダムな時間に全員へ通知を飛ばして、1時間以内にコミットや進捗を共有する仕組みにしました。",
        en: 'So we borrowed BeReal\'s "post right now when the notification arrives": everyone gets a notification at a random time and shares their commits or progress within an hour.',
      },
      {
        ja: "バックエンドはGoで書き、CloudflareのWorkers・D1・R2の上で動かしています。",
        en: "The backend is written in Go and runs on Cloudflare Workers, D1, and R2.",
      },
    ],
    retro: [
      {
        ja: "GitHubのcommitを起点に「Nice Commit!」と通知を出すまでの流れは、アーキテクチャ全体を意識して実装する必要がありました。構想段階から実装まで、図に起こしたりAIと壁打ちしたりを続けて担当しました。",
        en: 'The flow from a GitHub commit to a "Nice Commit!" notification required thinking about the whole architecture. I owned it from the planning stage through implementation, drawing diagrams and bouncing ideas off AI along the way.',
      },
      {
        ja: "Apple Developer Programの購読がなかなか反映されず、ハッカソン期間中には動かし切ることができていなかったのですが、なんとか技育博の展示までに動くようにし、展示ブースで触ってくれたみなさんに通知を楽しんでもらうことができました。",
        en: "Our Apple Developer Program membership took a long time to go through, so we couldn't get it fully working during the hackathon. We managed to get it running in time for the Geek Expo exhibit, and everyone who tried it at our booth got to enjoy the notifications.",
      },
      {
        ja: "技育展は私の都合がつかなかったのですが、チームメンバーがバトンをつなぐ形で出場し、なんと企業賞を受賞してくれました！！🎉 私だけでなくチーム全体がBeGit;を愛しているのだと感じて、あたたかい気持ちになりました。",
        en: "I couldn't make it to the Gikuten contest, but my teammates carried the baton, competed, and won a sponsor award!! 🎉 It made me feel that it's not just me: the whole team loves BeGit;, and that warmed my heart.",
      },
    ],
    category: "hackathon",
    hackathon: {
      event: {
        ja: "技育CAMP ハッカソン 2026 vol.3",
        en: "Geek Camp Hackathon 2026 vol.3",
      },
      teamSize: 4,
      teamName: "毎月ハッカソン健康生活",
      members: [
        { github: "palm7710" },
        { github: "s2108tomoka" },
        { github: "liruly" },
      ],
      start: "2026-05-18",
      end: "2026-11-28",
    },
    role: { ja: "バックエンド・インフラ", en: "Backend / Infrastructure" },
    stack: ["swift", "swiftui", "go", "github-oauth", "docker", "terraform"],
    links: {
      repo: "https://github.com/geekhackathon-vol3/BeGit",
      slides: "https://speakerdeck.com/riochin/begit-ji-yu-camp2026-vol-dot-3",
    },
    image: {
      src: "/works/begit.webp",
      width: 1200,
      height: 675,
      alt: {
        ja: "BeGit; のスクリーンショット",
        en: "Screenshot of BeGit;",
      },
    },
    awards: [
      {
        event: { ja: "技育展 2026", en: "Gikuten 2026" },
        prize: { ja: "ゆめみ賞", en: "YUMEMI Award" },
        rank: "sponsor",
        sponsor: { ja: "ゆめみ", en: "YUMEMI" },
        date: "2026-11",
        day: "28",
      },
      {
        event: { ja: "技育博 2026 vol.2", en: "Geek Expo 2026 vol.2" },
        prize: { ja: "サイバーエージェント賞", en: "CyberAgent Award" },
        rank: "sponsor",
        sponsor: { ja: "サイバーエージェント", en: "CyberAgent" },
        date: "2026-09",
        day: "19",
      },
      {
        event: { ja: "技育博 2026 vol.2", en: "Geek Expo 2026 vol.2" },
        prize: { ja: "ゆめみ賞", en: "YUMEMI Award" },
        rank: "sponsor",
        sponsor: { ja: "ゆめみ", en: "YUMEMI" },
        date: "2026-09",
        day: "19",
      },
      {
        event: {
          ja: "技育CAMP ハッカソン 2026 vol.3",
          en: "Geek Camp Hackathon 2026 vol.3",
        },
        prize: { ja: "最優秀賞", en: "Grand Prize" },
        rank: "grand",
        date: "2026-06",
      },
    ],
    featured: true,
  },

  curio: {
    title: { ja: "Curio", en: "Curio" },
    tagline: {
      ja: "検索履歴から「好きになる前」の好奇心を可視化するステッカーブック",
      en: "A sticker book that visualizes the curiosity behind your search history, before it becomes a favorite",
    },
    summary: [
      {
        ja: "「今のSNSは好きなものを強めるのが中心で、まだ知らない熱中に出会う場が少ない」という課題から出発しました。",
        en: "We started from a problem: \"today's social media mostly reinforces what you already like, and there are few places to stumble on a passion you don't know yet.\"",
      },
      {
        ja: "ユーザーの閲覧履歴を集め、embeddingとpgvectorで関心ごとにまとめて、1つずつ「ステッカー」に起こすChrome拡張 & Webアプリです。",
        en: 'It\'s a Chrome extension and web app that collects your browsing history, groups it by interest with embeddings and pgvector, and turns each group into a "sticker."',
      },
    ],
    retro: [
      {
        ja: "ハッカソンのテーマは「これ面白くない？の偏愛をつなぐ」で、そこからチームでコンセプトを詰めるのにいちばん時間を使いました。",
        en: "The hackathon's theme was \"connect the 'isn't this interesting?' obsessions,\" and we spent most of our time working out the concept as a team from there.",
      },
      {
        ja: "ここまでユーザーニーズを深掘りしながら進めるハッカソンは初めてでした。メンターさんからのフィードバックも的を射たものが多く、刺激になったのを覚えています。",
        en: "It was my first hackathon that dug this deep into user needs. The mentors' feedback was often spot-on, and I remember it being really stimulating.",
      },
      {
        ja: "また、私たちのチームのPMは、事前に目標を、最終日にはKPTをメンバー同士で共有し合う進め方を実践していました。ここから学べることが多く、以降のハッカソンやインターンシップで意識しているフレームワークの土台は、このハッカソンでできたと思います。",
        en: "Our PM also had us share goals at the start and a KPT retrospective on the last day. I learned a lot from that, and this hackathon laid the foundation for the frameworks I keep in mind at hackathons and internships since.",
      },
    ],
    category: "hackathon",
    hackathon: {
      event: {
        ja: "Engineer Guild Hackathon 2026",
        en: "Engineer Guild Hackathon 2026",
      },
      teamSize: 5,
      teamName: "Nice to meet U!",
      members: [
        { github: "jk99k" },
        { github: "NazmulHayat" },
        { github: "SomaTakata" },
        { github: "10mokiokd" },
      ],
      start: "2026-05-24",
      end: "2026-05-26",
    },
    role: { ja: "フロントエンド", en: "Frontend" },
    stack: [
      "typescript",
      "nextjs",
      "python",
      "postgresql",
      "pgvector",
      "chrome-extension",
    ],
    links: {
      repo: "https://github.com/engineer-guild-hackathon-2026-05/team-03",
      demo: "https://team-03-frontend.vercel.app",
      slides: "https://speakerdeck.com/riochin/curio-egh-2026",
    },
    image: {
      src: "/works/curio.webp",
      width: 1200,
      height: 676,
      alt: { ja: "Curio のスクリーンショット", en: "Screenshot of Curio" },
    },
    awards: [
      {
        event: {
          ja: "Engineer Guild Hackathon 2026",
          en: "Engineer Guild Hackathon 2026",
        },
        prize: { ja: "メルカリ賞", en: "Mercari Award" },
        rank: "sponsor",
        sponsor: { ja: "メルカリ", en: "Mercari" },
        date: "2026-05",
      },
    ],
    featured: true,
  },

  "tsuki-no-hayasa": {
    title: {
      ja: "突き(ラッシュ)の速さ比べか？",
      en: "Rush Speed Contest?",
    },
    shortTitle: {
      ja: "突きの速さ比べか？",
      en: "Rush Speed Contest?",
    },
    tagline: {
      ja: "Apple Watchのセンサーデータを使ったリアルタイム対戦ゲーム",
      en: "A real-time battle game powered by Apple Watch sensor data",
    },
    summary: [
      {
        ja: "2026年2月末にアーケードゲーム『ジョジョの奇妙な冒険 ラストサバイバー』の全国大会があったので、リアルでもラッシュの速さ比べをしたいなあと思い、開発しましたッ。",
        en: "The national tournament for the arcade game JoJo's Bizarre Adventure: Last Survivor was at the end of February 2026, and I wanted to have a real-life rush speed contest, so we made this!",
      },
      {
        ja: "Apple Watchの加速度でパンチを検知し、iOSアプリからWebTransportでRust製の同期サーバーに送って、Web上でバトルを描く、爽快アクション格闘ゲームだッ！（第3部のラストシーンを再現ッ！）",
        en: "The Apple Watch's accelerometer detects punches, the iOS app sends them over WebTransport to a sync server written in Rust, and the battle plays out on the web. It's an exhilarating action fighting game! (Recreating the final scene of Part 3!)",
      },
    ],
    retro: [
      {
        ja: "[OFF](/works/off)から一緒に出ている同じメンバーで、58ハッカソンへの挑戦は[Imacalla](/works/imacalla)、[MokuHub](/works/mokuhub)に続いて3回目でした。このメンバーで最優秀賞を獲得したのは初めてで、とても思い出深い作品になっています。",
        en: "With the same team I've competed with since [OFF](/works/off), this was our third 58 Hackathon after [Imacalla](/works/imacalla) and [MokuHub](/works/mokuhub). It was the first time this team won the Grand Prize, which makes it a really memorable project.",
      },
      {
        ja: "watchOSとモバイルの接続が安定せず、Core MLでの動きの識別は諦めましたが、加速度だけに絞ったことで最後まで作り切れました！",
        en: "The connection between watchOS and the phone was unstable, so we gave up on recognizing motions with Core ML, but narrowing it down to acceleration alone let us see it through to the end!",
      },
      {
        ja: "結果、ライブデモでは思いっきりパンチを繰り出し、キャラになりきってラッシュバトルを実演。当初思い描いていた瞬間をメンバーで実現できたことも感慨深かったです。",
        en: "In the end, we threw punches with everything we had in the live demo and fought rush battles fully in character. Making the moment we'd pictured from the start real as a team was moving too.",
      },
    ],
    category: "hackathon",
    hackathon: {
      event: { ja: "第6回 58ハッカソン", en: "6th 58 Hackathon" },
      teamSize: 3,
      teamName: "奈良漬け",
      members: [{ github: "mono0218" }, { github: "yomi4486" }],
      start: "2026-02-10",
      end: "2026-03-01",
    },
    role: { ja: "フロントエンド", en: "Frontend" },
    stack: [
      "swift",
      "rust",
      "react",
      "kubernetes",
      "agones",
      "terraform",
      "aws",
    ],
    links: {
      repo: "https://github.com/progate-hackathon-enpower/andere-boxing",
      article: "https://topaz.dev/projects/978eda4ec50d77a73f15",
    },
    image: {
      src: "/works/tsuki-no-hayasa.webp",
      width: 1200,
      height: 800,
      alt: {
        ja: "突き(ラッシュ)の速さ比べか？ のスクリーンショット",
        en: "Screenshot of Rush Speed Contest?",
      },
    },
    awards: [
      {
        event: { ja: "第6回 58ハッカソン", en: "6th 58 Hackathon" },
        prize: { ja: "最優秀賞", en: "Grand Prize" },
        rank: "grand",
        date: "2026-02",
      },
    ],
    featured: true,
  },

  hinan: {
    title: { ja: "HiNan!", en: "HiNan!" },
    tagline: {
      ja: "歩いて避難訓練を習慣にする、バッジ集めアプリ",
      en: "A badge-collecting app that makes walking evacuation drills a habit",
    },
    summary: [
      {
        ja: "避難訓練は、学校や職場で「やらされる」体験に留まりがちです。",
        en: "Evacuation drills tend to stay something you're made to do at school or work.",
      },
      {
        ja: "そこで、AIが毎日「いまどんな災害が起きたか」というシナリオを出し、それに合わせて近くの避難所まで実際に歩くと報酬がもらえるアプリを作りました。",
        en: "So we built an app where every day an AI presents a scenario of what disaster just struck, and you earn a reward for actually walking to a nearby shelter in response.",
      },
      {
        ja: "たどり着くと避難所ごとのオリジナルバッジがたまっていくなど、コレクション感覚で避難訓練を続けられるようにアイデアを工夫しました。",
        en: "We also worked on ideas to make evacuation drills something you keep up like building a collection, such as earning an original badge for each shelter you reach.",
      },
    ],
    retro: [
      {
        ja: "このハッカソンのチームメンバーは全員国籍が違い、1か月間のミーティングやドキュメントはすべて英語で行われていました。テーマを「避難訓練」に決めたのも、全員が共通して課題を感じられるものだったからです。",
        en: "Everyone on this team was from a different country, and for the whole month all our meetings and documents were in English. We chose evacuation drills as the theme because it was a problem everyone could relate to.",
      },
      {
        ja: "言語が違って苦労することもありましたが、「それでも技術は普遍的で、チームでのアプリ開発はできる」、ということを実感した象徴的な経験になりました！",
        en: "The language gap made things hard at times, but it was a defining experience that showed me technology is universal and a team can still build an app together!",
      },
    ],
    category: "hackathon",
    hackathon: {
      event: { ja: "JPHACKS 2025", en: "JPHACKS 2025" },
      teamSize: 5,
      teamName: "AI4U",
      members: [
        { github: "itzmeowww" },
        { github: "RedBlueBird" },
        { github: "Cerealmaster0621" },
        { github: "martgru" },
      ],
      start: "2025-10-03",
      end: "2025-11-09",
    },
    role: { ja: "PM・バックエンド", en: "PM / Backend" },
    stack: ["swift", "swiftui", "supabase", "gemini-api"],
    links: { repo: "https://github.com/jphacks/tk_a_2505" },
    image: {
      src: "/works/hinan.webp",
      width: 1200,
      height: 675,
      alt: { ja: "HiNan! のスクリーンショット", en: "Screenshot of HiNan!" },
    },
    awards: [
      {
        event: { ja: "JPHACKS", en: "JPHACKS" },
        prize: {
          ja: "Award Day Finalist Award",
          en: "Award Day Finalist Award",
        },
        rank: "finalist",
        date: "2025-10",
      },
      {
        event: { ja: "JPHACKS", en: "JPHACKS" },
        prize: { ja: "川田テクノシステム賞", en: "Kawada Technosystem Award" },
        rank: "sponsor",
        sponsor: { ja: "川田テクノシステム", en: "Kawada Technosystem" },
        date: "2025-10",
      },
      {
        event: { ja: "JPHACKS", en: "JPHACKS" },
        prize: { ja: "ソフトバンク株式会社賞", en: "SoftBank Award" },
        rank: "sponsor",
        sponsor: { ja: "ソフトバンク株式会社", en: "SoftBank" },
        date: "2025-10",
      },
      {
        event: { ja: "JPHACKS", en: "JPHACKS" },
        prize: { ja: "ミーク株式会社賞", en: "Meek Award" },
        rank: "sponsor",
        sponsor: { ja: "ミーク株式会社", en: "Meek" },
        date: "2025-10",
      },
    ],
    featured: true,
  },

  postcard: {
    title: { ja: "Postcard", en: "Postcard" },
    tagline: {
      ja: "物流データが「風」に！ — 飛ばされた投稿をキャッチするSNS",
      en: 'Logistics data becomes "wind"! — a social app where you catch posts blown your way',
    },
    summary: [
      {
        ja: "物流のオープンデータを使えば、物流そのものを体験できて面白いのでは、という発想から始まった作品です。",
        en: "This project began with the idea that open logistics data could let you experience logistics itself, and that it might be fun.",
      },
      {
        ja: "国交省の自動車輸送統計から「風」のベクトルを作り、投稿した絵葉書が紙飛行機のようにその風に乗って、誰かの元に届きます。",
        en: 'We build "wind" vectors from the MLIT\'s road freight statistics, and the postcards you post ride that wind like paper airplanes until they reach someone.',
      },
    ],
    retro: [
      {
        ja: "個人的には、初めてAWSとTerraformに挑戦し、ECSを使ったデプロイを経験できました。",
        en: "Personally, it was my first time trying AWS and Terraform, and I got to deploy with ECS.",
      },
      {
        ja: "チームは、事前に一緒に組んだ1人と、即席で組んだメンバー2人との4人で、分担が難しかったのを覚えています。それまで即席チームでは「教えてもらう立場」で参加することが多かったのですが、ハッカソンの参加回数も増え、いつまでも初心者とは言っていられない状況でした。",
        en: "Our team of four was one person I'd teamed up with in advance plus two members matched on the spot, and I remember finding it hard to split the work. Until then I'd usually joined ad-hoc teams as the one being taught, but with more hackathons behind me, I couldn't keep calling myself a beginner.",
      },
      {
        ja: "しかし、当時の私にはまだその意識があまりなく、ハッカソンの期間中に即席のメンバーに十分にタスクを割り振ったり声をかけたりできていなかったように思います。",
        en: "But back then I wasn't really aware of that yet, and I don't think I did enough during the hackathon to hand out tasks to or check in with the members who'd joined on the spot.",
      },
      {
        ja: "この経験から、チーム開発では経験のある人が方針を示してサポートし、タスクを割り振ることで、負担が偏らず、初めて参加するメンバーでもやりがいを感じられるチームになるのではないか？と考えるようになりました。",
        en: "This experience got me thinking that in team development, if someone experienced sets the direction, offers support, and hands out tasks, the load won't fall unevenly, and even first-time members can find the work rewarding.",
      },
    ],
    category: "hackathon",
    hackathon: {
      event: {
        ja: "Progate ハッカソン powered by ProjectLINKS & AWS",
        en: "Progate Hackathon powered by ProjectLINKS & AWS",
      },
      teamSize: 4,
      teamName: "観光",
      members: [
        { github: "itzmeowww" },
        { github: "kouta-ochiai" },
        { name: "Anri" },
      ],
      start: "2025-09-03",
      end: "2025-09-14",
    },
    role: { ja: "バックエンド・インフラ", en: "Backend / Infrastructure" },
    stack: ["nextjs", "fastapi", "aws", "terraform", "ecr"],
    links: {
      repo: "https://github.com/Riochin/Postcard",
      article: "https://topaz.dev/projects/9d70dd666df36b317b20",
    },
    image: {
      src: "/works/postcard.webp",
      width: 1024,
      height: 1024,
      alt: {
        ja: "Postcard のスクリーンショット",
        en: "Screenshot of Postcard",
      },
    },
    awards: [
      {
        event: {
          ja: "Progate ハッカソン powered by ProjectLINKS & AWS",
          en: "Progate Hackathon powered by ProjectLINKS & AWS",
        },
        prize: { ja: "AWS賞", en: "AWS Award" },
        rank: "sponsor",
        sponsor: { ja: "AWS", en: "AWS" },
        date: "2025-09",
      },
    ],
  },

  gitris: {
    title: { ja: "GITRIS", en: "GITRIS" },
    tagline: {
      ja: "GitHub × TETRIS — 日々の『積み上げ』を『積み上げ』て高得点を狙おう！",
      en: "GitHub × TETRIS — stack up your daily stacking for a high score!",
    },
    summary: [
      {
        ja: ">> テトリスの盤面ってGitHubの草に似ている！ <<",
        en: ">> A Tetris board looks like a GitHub contribution graph! <<",
      },
      {
        ja: ".......という思いつきから、日々の開発者としての積み上げ（GitHubの草/Contribution）を切り出して、テトリミノとして積むゲームにしました！",
        en: "That passing thought turned into a game where your day-to-day work as a developer (your GitHub contributions) is cut out and stacked as tetrominoes!",
      },
      {
        ja: "「『積み上げ』を『積み上げ』ろ」という言葉どおり、GitHubのContributionが多い日のブロックほど消したときに高得点になるので、エンジニアが圧倒的に有利な対戦が成立します。",
        en: 'True to "stack up your stacking," blocks from days with more GitHub contributions score higher when cleared, making for battles where engineers have an overwhelming advantage.',
      },
      {
        ja: "盤面に使うContributionのデータはGitHub APIから取得し、対戦サーバーはGoとWebSocketで作っています。",
        en: "The contribution data on the board comes from the GitHub API, and the battle server is built with Go and WebSocket.",
      },
    ],
    retro: [
      {
        ja: "バックエンドとプロジェクト進行を担当しました。10日間かつ少人数での開発でしたが、「この日までに完成させておきたい」というマイルストーンからissueを自動で切るGitHub Actionsを作り、WebhookでDiscordサーバーとつないで確認しながら進めたことで、計画的に開発を進めることができました。",
        en: 'I was in charge of the backend and of keeping the project moving. We were a small team with just ten days, but I built a GitHub Actions workflow that automatically opens issues from our "we want this done by this day" milestones, and connected it to our Discord server with a webhook so we could keep track as we went. That let us develop on schedule.',
      },
      {
        ja: "ハッカソン参加にあたり、リアルタイム性の高いライブデモをすることが個人目標でした。WebSocket実装を担当する中で、通信が重くなると対戦が途中で止まる問題に長いこと直面していたのですが、詰まった送信を確実に送り切るよりも捨てるようにしたり、通信中に送るデータを減らしたりといったチューニングを行うことで、最後まで安定して対戦デモができるようにしました！",
        en: "My personal goal going in was a live demo that felt truly real-time. While building the WebSocket side, I was stuck for a long time on battles freezing midway whenever the connection got heavy. By tuning things, such as dropping backed-up messages instead of insisting on delivering them and cutting down the data sent over the connection, I got the battle demo running stably all the way through!",
      },
    ],
    category: "hackathon",
    hackathon: {
      event: {
        ja: "Progate Women's ハッカソン",
        en: "Progate Women's Hackathon",
      },
      teamSize: 3,
      teamName: "いちご味",
      members: [{ github: "wenseulrenjy" }, { github: "ayame889" }],
      start: "2025-06-11",
      end: "2025-06-22",
    },
    role: { ja: "バックエンド・PM", en: "Backend / PM" },
    stack: ["typescript", "react", "supabase", "go", "websocket"],
    links: {
      repo: "https://github.com/progate-hackathon-strawberry-flavor",
      demo: "https://gitris-frontend-deploy.vercel.app/",
      article: "https://topaz.dev/projects/cf32e19e255c3a38b6ab",
    },
    image: {
      src: "/works/gitris.webp",
      width: 300,
      height: 300,
      alt: { ja: "GITRIS のロゴ", en: "GITRIS logo" },
    },
    awards: [
      {
        event: {
          ja: "Progate Women's ハッカソン",
          en: "Progate Women's Hackathon",
        },
        prize: { ja: "優秀賞", en: "Excellence Award" },
        rank: "excellence",
        date: "2025-06",
      },
      {
        event: {
          ja: "Progate Women's ハッカソン",
          en: "Progate Women's Hackathon",
        },
        prize: { ja: "Studist賞", en: "Studist Award" },
        rank: "sponsor",
        sponsor: { ja: "Studist", en: "Studist" },
        date: "2025-06",
      },
    ],
    featured: true,
  },

  mokuhub: {
    title: { ja: "MokuHub", en: "MokuHub" },
    tagline: {
      ja: "エンジニアたちが「もくもく作業」を共有し、応援し合えるDiscord Activity",
      en: "A Discord Activity where engineers share their heads-down work sessions and cheer each other on",
    },
    summary: [
      {
        ja: "自分の作業記録を見えるようにするツールはあっても、コミュニティの中でお互いの頑張りを見合えるものは少ないと感じていました。",
        en: "There are tools to make your own work log visible, but I felt there were few that let people in a community see and appreciate each other's effort.",
      },
      {
        ja: "そこでDiscord Activityでコミットをリアルタイムに共有し、アプリで記録を残せるようにしました。",
        en: "So we share commits in real time through a Discord Activity and keep a record in the app.",
      },
      {
        ja: "APIサーバーを作らずに済むよう、Discordの制限をプロキシ経由の認証で回避し、維持費0円で動く構成にしています。",
        en: "To avoid running an API server, we worked around Discord's restrictions with authentication through a proxy, so it runs at zero maintenance cost.",
      },
    ],
    retro: [
      {
        ja: "このメンバーで開発するのは[OFF](/works/off)、[Imacalla](/works/imacalla)に続いて3回目です。それまでは仕事をもらって補助的に実装することが多かったのですが、このハッカソンで初めて、自分の担当（フロントエンド）をはっきり持てたと記憶しています。担当したDiscord Activityでは、情報量が少なく操作しやすいUIにすることを心がけました。",
        en: "This was my third project with this team, after [OFF](/works/off) and [Imacalla](/works/imacalla). Before that I mostly took tasks from others and helped with implementation, but I remember this hackathon being the first time I clearly owned a part (the frontend). In the Discord Activity I built, I aimed for a UI that shows little information and is easy to use.",
      },
      {
        ja: "一方で、Gitコマンドの利用をAIに任せきりにしていたところ、force pushしたコードを勝手にmergeされ、かつその修復をメンバーにさせる......という大事件を引き起こしてしまいました。AIの行動に責任を持つ意識が欠けていたと気づかされ、良い教訓になりました。ほんまごめん。",
        en: "On the other hand, I'd left running Git commands entirely to AI, and it merged force-pushed code on its own, which led to a major incident where my teammates had to clean up the mess... It made me realize I lacked a sense of responsibility for what AI does on my behalf, and it was a good lesson. Really sorry, everyone.",
      },
    ],
    category: "hackathon",
    hackathon: {
      event: { ja: "第3回 58ハッカソン", en: "3rd 58 Hackathon" },
      teamSize: 3,
      teamName: "えんぱわー",
      members: [{ github: "yomi4486" }, { github: "mono0218" }],
      start: "2025-05-07",
      end: "2025-05-18",
    },
    role: { ja: "フロントエンド", en: "Frontend" },
    stack: ["typescript", "react", "discord"],
    links: {
      repo: "https://github.com/orgs/progate-hackathon-enpower/repositories",
      demo: "https://mokuhub.vercel.app/",
      article: "https://topaz.dev/projects/cb973dc2c7328144e63f",
    },
    image: {
      src: "/works/mokuhub.webp",
      width: 1200,
      height: 800,
      alt: { ja: "MokuHub のスクリーンショット", en: "Screenshot of MokuHub" },
    },
    awards: [
      {
        event: { ja: "第3回 58ハッカソン", en: "3rd 58 Hackathon" },
        prize: { ja: "優秀賞", en: "Excellence Award" },
        rank: "excellence",
        date: "2025-05",
      },
    ],
  },

  "exit-prog8": {
    title: { ja: "Prog-8版出口", en: "Exit Prog-8" },
    tagline: {
      ja: "『 このPr○gate、なんか変・・・？ 』 — コーディング中に起こる異変を見つけよう！",
      en: '"Something\'s off about this Pr○gate...?" — spot the anomalies that happen while you code!',
    },
    summary: [
      {
        ja: "『8番出口』の「異変を見つけたら引き返す」仕組みを、Progate風のプログラミング学習画面に持ち込みました。",
        en: 'We brought the "turn back when you spot an anomaly" mechanic from The Exit 8 into a Progate-style programming lesson screen.',
      },
      {
        ja: "書いたコードはWebContainerのサンドボックスの中で実行するので、ブラウザ上でも安全に動かせます。ゲームとしての面白さだけでなく、ちゃんと学べる問題にすることにも力を入れました。",
        en: "Code you write runs inside a WebContainer sandbox, so it's safe to run in the browser. Beyond making it fun as a game, we also worked to make the problems genuinely educational.",
      },
    ],
    retro: [
      {
        ja: "この回で初めてデプロイに挑戦しました。Vercelのアカウント作成からデプロイまで2時間ほどかかりましたが、なんとかハッカソンの期間内にやり切ることができました。",
        en: "This was my first time deploying. It took about two hours from creating a Vercel account to deploying, but I managed to get it done within the hackathon.",
      },
      {
        ja: "正直、今思えば「なんであんなに時間がかかっていたのだろう・・・」と思わなくもないのですが、それまで「デプロイ」という言葉に身構えていた私にとって、このハッカソンはデプロイへの心理的なハードルがなくなるきっかけになったと感じています。",
        en: 'Honestly, looking back I do wonder why it took so long... but for me, someone who used to tense up at the word "deploy," this hackathon was what took away that mental hurdle.',
      },
    ],
    category: "hackathon",
    hackathon: {
      event: {
        ja: "Progate ハッカソン 〜オンライン〜 2025.4",
        en: "Progate Hackathon Online 2025.4",
      },
      teamSize: 5,
      teamName: "花見",
      members: [
        { github: "ulxsth" },
        { github: "thirdlf03" },
        { github: "KinuGra" },
        { github: "zatunohitoo" },
      ],
      start: "2025-04-15",
      end: "2025-04-28",
    },
    role: { ja: "フロントエンド", en: "Frontend" },
    stack: ["typescript", "react", "supabase"],
    links: {
      repo: "https://github.com/2504-progate-hanami/exit-prog8",
      demo: "https://exit-prog8-vercel.vercel.app",
      article: "https://topaz.dev/projects/ccc1446d70a00e93ff2d",
    },
    image: {
      src: "/works/exit-prog8.webp",
      width: 1200,
      height: 675,
      alt: {
        ja: "Prog-8版出口 のキャラクターのイラスト",
        en: "Illustration of the Exit Prog-8 character",
      },
    },
  },

  lunchjam: {
    title: { ja: "LunchJAM", en: "LunchJAM" },
    tagline: {
      ja: "『 食堂混みすぎ！ 』 — QRコードで入退室を記録し、食堂の混雑を緩和",
      en: '"The cafeteria is way too crowded!" — easing cafeteria crowding by logging entries and exits with QR codes',
    },
    summary: [
      {
        ja: "学食がいつ行っても混みすぎている、という身近な不満から作りました。",
        en: "We built it out of an everyday complaint: the campus cafeteria is packed whenever you go.",
      },
      {
        ja: "入口と出口でQRコードを読み取って在室人数を数え、食堂に行く前に混み具合を確認できるアプリです。",
        en: "The app counts how many people are inside from QR codes scanned at the entrance and exit, so you can check how crowded the cafeteria is before you go.",
      },
    ],
    retro: [
      {
        ja: "バックエンドを全面的に担当しました。DockerもFastAPIでのバックエンド開発も初めてでしたが、この回を通して勉強することができました。",
        en: "I handled the entire backend. It was my first time with both Docker and backend development in FastAPI, and this hackathon let me learn them.",
      },
      {
        ja: "この頃はMVPを意識した開発ができておらず、デモの際に見せたい画面やしたい説明がとっ散らかってしまったことを覚えています。",
        en: "Back then I wasn't building with an MVP in mind, and I remember the screens and explanations we wanted to show in the demo ending up all over the place.",
      },
      {
        ja: "「何をデモで見せるか」≒「何をプロダクトの一番の価値とするか」という部分への意識は、この頃から少しずつ育っていったような気がしています。",
        en: 'I feel like my awareness of "what to show in the demo," which is roughly "what to treat as the product\'s core value," started growing little by little around this time.',
      },
    ],
    category: "hackathon",
    hackathon: {
      event: {
        ja: "Waffle College ミニハッカソン",
        en: "Waffle College Mini Hackathon",
      },
      teamSize: 3,
      members: [{ github: "ayame889" }],
      start: "2025-02-14",
      end: "2025-02-21",
    },
    role: { ja: "バックエンド", en: "Backend" },
    stack: ["fastapi", "react", "firebase", "docker", "postgresql"],
    links: { repo: "https://github.com/Riochin/LunchJAM" },
    image: {
      src: "/works/lunchjam.webp",
      width: 1200,
      height: 834,
      alt: {
        ja: "LunchJAM のスクリーンショット",
        en: "Screenshot of LunchJAM",
      },
    },
    awards: [
      {
        event: {
          ja: "Waffle College ミニハッカソン",
          en: "Waffle College Mini Hackathon",
        },
        prize: { ja: "優秀賞", en: "Excellence Award" },
        rank: "excellence",
        date: "2025-03",
      },
    ],
    relatedExperience: "waffle-college",
  },

  imacalla: {
    title: { ja: "Imacalla", en: "Imacalla" },
    tagline: {
      ja: "暇人による暇人のための通話サービス",
      en: "A calling app by the bored, for the bored",
    },
    summary: [
      {
        ja: "誰かと通話したいときに「いまかけていいのかな」と迷う気まずさを、ステータス表示でなくしたいと考えました。アプリ名の「Imacalla」は、「今から」と「I'm a caller」のダブルミーニングになっています。",
        en: 'I wanted a status display to get rid of that awkward "is it okay to call right now?" hesitation when you want to talk to someone. The name Imacalla is a double meaning of the Japanese "imakara" ("from now") and "I\'m a caller."',
      },
      {
        ja: "アプリを起動するとすぐにオンライン中のフレンド一覧が表示されるので、暇な人どうしで気軽に電話できます。HonoのRPCでフロントとサーバーの型をそろえ、通話の実装にはLiveKitを使用しています。",
        en: "Open the app and you immediately see which friends are online, so bored people can call each other casually. We kept the frontend and server types in sync with Hono RPC and used LiveKit to implement calling.",
      },
    ],
    retro: [
      {
        ja: "[OFF](/works/off)の開発で出会ったメンバーを誘い、大阪で開催の58ハッカソンに参加しました。",
        en: "I invited teammates I'd met while building [OFF](/works/off) to join the 58 Hackathon held in Osaka.",
      },
      {
        ja: "私はReact Nativeを使ったクライアント実装を担当し、この回で初めてReactを勉強しました。後からデータを渡しやすい構造を意識してコンポーネントを実装し、尊敬するチームメンバーから褒めてもらえたことがとても嬉しかったと記憶しています。",
        en: "I implemented the client with React Native and learned React for the first time at this hackathon. I built components with a structure that made it easy to pass data in later, and I remember being really happy when teammates I look up to praised it.",
      },
      {
        ja: "一方で、肝心の通話機能がハッカソン中のデモで動かないという事態が発生してしまい、苦い思い出も残るハッカソンでした。",
        en: "On the other hand, the core calling feature didn't work during the hackathon demo, which left a bitter memory too.",
      },
    ],
    category: "hackathon",
    hackathon: {
      event: {
        ja: "58ハッカソン2025 feat.関西学生エンジニア",
        en: "58 Hackathon 2025 feat. Kansai Student Engineers",
      },
      teamSize: 3,
      teamName: "アンデレ",
      members: [{ github: "yomi4486" }, { github: "mono0218" }],
      start: "2025-02-04",
      end: "2025-02-16",
    },
    role: { ja: "フロントエンド", en: "Frontend" },
    stack: ["typescript", "hono", "react", "gcp", "docker", "mysql"],
    links: {
      repo: "https://github.com/yomi4486/progate-andere-hackathon",
      article: "https://topaz.dev/projects/20a7255a23280cbb3a72",
    },
    image: {
      src: "/works/imacalla.webp",
      width: 538,
      height: 406,
      alt: {
        ja: "Imacalla のスクリーンショット",
        en: "Screenshot of Imacalla",
      },
    },
  },

  "gomen-nasai": {
    title: { ja: "ごめんなさい.com", en: "Sorry.com" },
    tagline: {
      ja: "謝罪文の添削・投稿・保存により、『まったく新しい謝罪体験』を提供するサービス",
      en: 'A service offering an "all-new apology experience" by reviewing, posting, and saving apology letters',
    },
    summary: [
      {
        ja: "「大学に入ってから謝罪文を書く機会が増えたのに、書き方に困る学生が多い」と感じたのが開発のきっかけです。",
        en: 'It started from a feeling that "since entering university we write apology letters more often, yet many students don\'t know how to write them."',
      },
      {
        ja: "このサイトでは、謝罪文を投稿してユーザーどうしで「ドンマイ！」と励まし合ったり、投稿された謝罪文をテンプレートにし合ったりできます。",
        en: 'On this site you can post apology letters, cheer each other on with "Don\'t worry about it!", and turn posted letters into templates for each other.',
      },
      {
        ja: "謝罪文を作成するときやテンプレートを利用するときには、AIがユーザーの状況や謝る相手との間柄、文章のカジュアルさに合わせて本文を添削してくれます。これにより、テンプレートの使い回しにならない謝罪文が書けます。",
        en: "When you write a letter or use a template, AI reviews the text to fit your situation, your relationship with the person you're apologizing to, and how casual it should be. That way you get an apology that isn't just a recycled template.",
      },
    ],
    retro: [
      {
        ja: "大学生になって謝罪の頻度が増えたと感じていたことから原案を出し、デザインや全体のデバッグも受け持ちました。",
        en: "I came up with the original idea after feeling that I'd been apologizing more often since starting university, and I also took on design and overall debugging.",
      },
      {
        ja: "直前に[はじめてのハッカソン](/works/off)を経験していたこともあり、自然と開発を進行するポジションになりました。そこで学んだフロントエンド・バックエンドの役割分担を意識したり、進捗管理のスプレッドシートを自作したり、声かけや作業会を主導したりして、メンバーが楽しく開発を進められるようにしました。",
        en: "Having just been through [my first hackathon](/works/off), I naturally ended up being the one to keep development moving. I kept in mind the frontend/backend division of roles I'd learned there, made my own progress-tracking spreadsheet, and led pep talks and work sessions so that the team could enjoy building.",
      },
      {
        ja: "結果的に人生初の最優秀賞をいただき、チーム開発におけるたくさんのやりがいと楽しさ、そして達成感を味わえたハッカソンになりました！！",
        en: "In the end we won the first Grand Prize of my life, and it became a hackathon full of the reward, fun, and sense of accomplishment that come with building as a team!!",
      },
    ],
    category: "hackathon",
    hackathon: {
      event: {
        ja: "Waffle College 卒業ハッカソン",
        en: "Waffle College Graduation Hackathon",
      },
      teamSize: 5,
      teamName: "謝罪工房",
      members: [
        { github: "nanako1230" },
        { name: "ゆき" },
        { name: "まどか" },
        { name: "あおい" },
      ],
      start: "2024-12-13",
      end: "2025-01-18",
    },
    role: { ja: "PM・盛り上げ係", en: "PM / Team cheerleader" },
    stack: ["html", "css", "javascript", "python", "flask"],
    links: {
      repo: "https://github.com/Riochin/Apology_work",
      slides:
        "https://speakerdeck.com/riochin/gomennasai-dot-com-waffle-college-zu-ye-hatukason",
    },
    image: {
      src: "/works/gomen-nasai-cover.webp",
      width: 1200,
      height: 675,
      alt: {
        ja: "ごめんなさい.com の発表資料の表紙。「まったく新しい謝罪体験」",
        en: 'Title slide of the Sorry.com presentation: "An all-new apology experience"',
      },
    },
    awards: [
      {
        event: {
          ja: "Waffle College 卒業ハッカソン",
          en: "Waffle College Graduation Hackathon",
        },
        prize: { ja: "最優秀賞", en: "Best Award" },
        rank: "grand",
        date: "2025-01",
      },
      {
        event: {
          ja: "Waffle College 卒業ハッカソン",
          en: "Waffle College Graduation Hackathon",
        },
        prize: { ja: "日本総研賞", en: "Japan Research Institute Award" },
        rank: "sponsor",
        sponsor: { ja: "日本総研", en: "Japan Research Institute" },
        date: "2025-01",
      },
    ],
    relatedExperience: "waffle-college",
    featured: true,
  },

  off: {
    title: { ja: "OFF", en: "OFF" },
    tagline: {
      ja: "バーゲンセールの場所がわかるモバイルアプリ！",
      en: "A mobile app that shows you where the bargain sales are!",
    },
    summary: [
      {
        ja: "バーゲンセールの情報は、たまたま通りかかった人や詳しい人にしか届きません。そこでスクレイピングではなくユーザーが投稿する形にして、地域による情報の差を減らそうと考えました。",
        en: "Information about bargain sales only reaches people who happen to walk by or who are in the know. So instead of scraping, we made it user-posted, hoping to narrow the information gap between regions.",
      },
      {
        ja: "アプリはReact Native（Expo）、バックエンドはFastAPIとDynamoDBで作り、EKS上にArgoCDで自動デプロイしている・・・らしい、です。（後述）",
        en: "The app is built with React Native (Expo), the backend with FastAPI and DynamoDB, and it's auto-deployed to EKS with ArgoCD... or so I'm told. (More on that below.)",
      },
    ],
    retro: [
      {
        ja: "OFFを開発した「Progate ハッカソン powered by AWS」は、私にとってはじめてのハッカソンであると同時に、はじめてGitHubを使って開発した場でもありました。",
        en: "The Progate Hackathon powered by AWS, where we built OFF, was my first hackathon and, at the same time, the first time I developed something using GitHub.",
      },
      {
        ja: "キックオフの時点で「GitHub リポジトリ」の存在も知らなかった私は、git add / commit / pushなどの基本的なコマンドを練習したり、「フロントエンド」「デプロイ」「API」「Flutter」「ArgoCD」など次々とチームの会話で登場する言葉を調べたりすることで精一杯でした。",
        en: 'At kickoff I didn\'t even know GitHub repositories existed, so I was doing all I could just to practice basic commands like git add / commit / push and look up the words that kept coming up in the team\'s conversations, like "frontend," "deploy," "API," "Flutter," and "ArgoCD."',
      },
      {
        ja: "チームには開発のベテランのメンバーがいました。上に書いた技術の選定から実装までを担っていたのは、ほとんどその人たちです。このチームに出会い専門用語や開発の進め方をゼロから教えてもらえたことが、今の私のすべてのはじまりだったと思っています。ちなみに、以降のハッカソンでも度々メンバーとして登場します。本当に毎日感謝。",
        en: "The team had veteran developers, and they were the ones who did almost everything above, from choosing the technologies to implementing them. Meeting this team and having them teach me the jargon and how development works from zero was the start of everything I am today. Incidentally, they show up again as teammates in many of my later hackathons. I'm truly thankful every day.",
      },
    ],
    category: "hackathon",
    hackathon: {
      event: {
        ja: "Progateハッカソン powered by AWS",
        en: "Progate Hackathon powered by AWS",
      },
      teamSize: 5,
      teamName: "パーティ",
      members: [
        { github: "mono0218" },
        { github: "yomi4486" },
        { github: "rinn20060206" },
        { github: "sirayu2525" },
      ],
      start: "2024-11-27",
      end: "2024-12-07",
    },
    stack: ["python", "fastapi", "aws", "dynamodb"],
    links: {
      repo: "https://github.com/progate-hackathon-party",
      article: "https://topaz.dev/projects/b63cb461d46c1bfc3ca4",
    },
    image: {
      src: "/works/off.webp",
      width: 1024,
      height: 1024,
      alt: { ja: "OFF のスクリーンショット", en: "Screenshot of OFF" },
    },
    awards: [
      {
        event: {
          ja: "Progateハッカソン powered by AWS",
          en: "Progate Hackathon powered by AWS",
        },
        prize: { ja: "優秀賞", en: "Excellence Award" },
        rank: "excellence",
        date: "2024-12",
      },
    ],
  },
} as const satisfies Record<string, WorkEntry>;

export type WorkSlug = keyof typeof WORKS;

/**
 * トップの Featured works に並べる作品と、その順。
 * featured フラグとは別に手で選ぶ。フラグでは並びを持てないので、
 * 順まで決めたいここでは slug の配列で持つ。
 * 2 列 x 2 段で穴が出ないよう 4 件に保つ。
 */
export const HOME_WORKS = [
  "lsib",
  "nemmy",
  "begit",
  "tsuki-no-hayasa",
] as const satisfies readonly WorkSlug[];
