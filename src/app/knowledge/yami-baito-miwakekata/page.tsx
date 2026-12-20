import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "闇バイトの見分け方｜警察庁・警視庁の資料4つに載る募集文言を比較・身分証を送ると抜け出せない理由と相談先【2026年12月】",
  description:
    "闇バイトの見分け方を、警察庁・警視庁の資料4つに載っている募集文言の比較で整理しました。受け子の約4人に1人が少年という統計、身分証を送ると抜け出せない理由、#9110などの相談先も掲載しています。",
  keywords: "闇バイト 見分け方,闇バイト 特徴,闇バイト 中学生,闇バイト 高校生,ホワイト案件",
};

const CHECKED = '2026年12月21日確認';

const faqData = [
  {
    q: "闇バイトはどうやって見分けますか？",
    a: "警察庁・警視庁の資料では、「高額」「即日即金」「ホワイト案件」など楽に高収入を得られることを強調する文言、仕事内容の説明がないこと、シグナルやテレグラムなど匿名性の高いアプリへの誘導、身分証明書の写真の要求が特徴として挙げられています。",
  },
  {
    q: "身分証明書を送ってしまった場合はどうすればよいですか？",
    a: "すぐに警察相談ダイヤル#9110、緊急のときは110番に相談してください。警察庁は、相談を受けた本人と家族を確実に保護するとしています。",
  },
  {
    q: "友達の紹介なら安全ですか？",
    a: "安全とはいえません。警察庁の資料では、受け子等になった少年の59.6％が知人等からの紹介をきっかけとしており、先輩や友達からの誘いでも応じてはいけないと呼びかけています。",
  },
  {
    q: "見張りや紹介だけでも罪になりますか？",
    a: "警察庁・文部科学省・こども家庭庁の資料では、見張り役でも同罪であり、闇バイトをほかの人に紹介しただけでも捕まると説明しています。",
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const a = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue underline">{label}</a>
);

export default function YamiBaitoMiwakekataPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "闇バイトの見分け方", datePublished: '2026-12-21', dateModified: '2026-12-21', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "闇バイトの見分け方" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">お役立ち</span>
            <span className="tag-pill bg-orange text-white">防犯</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">闇バイトの見分け方｜募集文言の特徴と相談先</h1>
          <p className="text-g600 text-lg">闇バイトの募集には、「高額」「即日即金」「ホワイト案件」などの共通した文言があります。警察庁・警視庁の公表資料から、見分け方と相談先を整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：仕事内容が書かれていないのに高収入・即日払いを強調し、DMや匿名アプリに誘導して身分証を求める募集は闇バイトの疑いがあります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・警察庁・警視庁の4資料に共通する文言は「即日即金（即日現金）」「ホワイト案件」など</li>
              <li>・身分証明書を送ると、それを使って脅され抜け出せなくなると警視庁は説明しています</li>
              <li>・令和7年に特殊詐欺の受け子で検挙された人の25.6％（およそ4人に1人）が少年です</li>
              <li>・応募してしまったら#9110か110番へ。警察は本人と家族を確実に保護するとしています</li>
            </ul>
          </div>

          <h2 className="section-title">公的資料に載っている「闇バイト」の募集文言の比較</h2>
          <p className="text-sm text-g700 mb-3">当サイトでは、警察庁・警視庁が公表している4つの資料を読み比べ、闇バイト（警察庁の呼び方では「犯罪実行者募集情報」）の募集に使われる文言を、資料ごとに整理しました（2026年12月21日確認）。複数の資料に共通して載っている文言ほど、注意が必要な目印といえます。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">資料</th>
                  <th className="p-3 text-left border-b-2 border-blue">載っている文言・特徴</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警察庁「いわゆる『闇バイト』の危険性について」</td>
                  <td className="p-3 text-left text-g700">「高額」「即日即金」「ホワイト案件」。「楽で、簡単、高収入」を強調する求人。シグナルやテレグラムなど匿名性の高いアプリへの誘導</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警察庁「犯罪実行者募集情報の特徴」（令和6年10月25日）</td>
                  <td className="p-3 text-left text-g700">使用されたSNSは大部分がX（旧Twitter）。シグナルやテレグラムなど匿名性の高いアプリへの誘導。「高収入」「日給5万円から」「即日払い」「即日即金」「お金配りますよ」「運びの仕事」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警察庁 事例集「犯罪実行者募集の実態」（令和5年7月）</td>
                  <td className="p-3 text-left text-g700">「ホワイト案件」「高校生でもいける」「詐欺ではありません」「誰にでもできる簡単な仕事」「詳しくはDM」「リスク無し」。「荷物を受け取るだけの仕事をしないか」という連絡の事例。匿名性の高いアプリ（Telegram、Signal 等）を強制的にインストールさせる手口</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警視庁「#BAN 闇バイト」（2026年3月27日更新）</td>
                  <td className="p-3 text-left text-g700">「高額」「即日現金」「高額即金」「副業」「ハンドキャリー」「書類を受け取るだけ」「行動確認・現地調査」。申込時に匿名性の高いアプリのインストールを求められる場合</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">4つの資料のうち3つに「即日即金」または「即日現金」、3つに「ホワイト案件」が載っており、匿名性の高いアプリ（シグナル・テレグラムなど）への誘導は4つすべてに載っています。「高校生でもいける」のように、10代に向けた文言が使われた例もあります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/safetylife/yamibaito/hanzaishaboshu.html", "警察庁「いわゆる『闇バイト』の危険性について」")}、{a("https://www.npa.go.jp/bureau/safetylife/yamibaito/tokutyou.pdf", "警察庁「犯罪実行者募集情報の特徴」")}、{a("https://www.npa.go.jp/bureau/safetylife/yamibaito/yamibaitojirei.pdf", "警察庁「犯罪実行者募集の実態」")}、{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/drug/yami_arbeit/ban_yamiarbeit.html", "警視庁「#BAN 闇バイト」")}（{CHECKED}）</p>
          <h2 className="section-title">見分けるための5つの確認点</h2>
          <p className="text-sm text-g700 mb-3">上の資料の記載をもとに、応募する前に確かめていただきたい点をまとめました。1つでも当てはまる場合は、応募せずに保護者や警察に相談してください。</p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. <strong>仕事の内容が書かれていない</strong>：「荷物を受け取るだけ」「書類を運ぶだけ」「簡単な仕事」など、内容の説明が短いのに報酬だけが具体的な募集は、警察庁の事例集に多く載っています。</li>
            <li>2. <strong>報酬が高く、すぐ払われることを強調している</strong>：「日給5万円から」「即日即金」などの文言は、警察庁が特徴として挙げています。</li>
            <li>3. <strong>連絡先がDMや匿名性の高いアプリになっている</strong>：Xなどの投稿から「詳しくはDM」とやり取りを始め、シグナルやテレグラムに移るよう求められる流れが、警察庁の資料に記載されています。</li>
            <li>4. <strong>身分証明書の写真を送らせる</strong>：警察庁の事例集には、要求される身分証明書として「学生証」「運転免許証」「マイナンバーカード」「住民票」「キャッシュカード」が挙げられています。</li>
            <li>5. <strong>会社名・所在地・担当者が確認できない</strong>：正規の求人であれば、勤務先や雇用条件を応募前に確認できます。確認できない募集には応募しないでください。</li>
          </ol>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/safetylife/yamibaito/tokutyou.pdf", "警察庁「犯罪実行者募集情報の特徴」")}、{a("https://www.npa.go.jp/bureau/safetylife/yamibaito/yamibaitojirei.pdf", "警察庁「犯罪実行者募集の実態」")}（{CHECKED}）</p>
          <h2 className="section-title">身分証明書を送ると抜け出せなくなる仕組み</h2>
          <p className="text-sm text-g700 mb-3">警視庁は、応募のときに送った身分証明書をもとに「家に行く」「家族に危害を加える」と脅され、逮捕されるまでやめられなくなると説明しています。警察庁・文部科学省・こども家庭庁の資料「今後の幸せな人生のために」でも、身分証や顔写真を送るよう求められ、逃れられずに犯罪に加担させられるケースが多いとされています。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>処罰</strong>：警察庁・文部科学省・こども家庭庁の「5つのこと」では、強盗で人が亡くなれば死刑か無期拘禁刑であり、見張り役でも同罪、闇バイトをほかの人に紹介しただけでも捕まると説明しています。</li>
            <li>・<strong>判決の例</strong>：同じ資料には、東京都狛江市の強盗致死事件で、犯行当時19歳の実行役が懲役23年の実刑判決を受けた例が載っています。</li>
            <li>・<strong>先輩・友達からの誘い</strong>：同じ資料は、先輩や友達からの誘いでも応じてはいけないと呼びかけています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/drug/yami_arbeit/ban_yamiarbeit.html", "警視庁「#BAN 闇バイト」")}、{a("https://www.npa.go.jp/bureau/safetylife/yamibaito/260605jireishu.pdf", "警察庁ほか「今後の幸せな人生のために」事例集")}、{a("https://www.npa.go.jp/bureau/safetylife/yamibaito/260605message.pdf", "同「5つのこと」")}（{CHECKED}）</p>
          <h2 className="section-title">数字で見る10代と闇バイト（警察庁の統計）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">数値</th>
                  <th className="p-3 text-left border-b-2 border-blue">出典</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">特殊詐欺で検挙された少年（令和7年）</td>
                  <td className="p-3 text-left text-g700">468人（総検挙人員の20.0％）</td>
                  <td className="p-3 text-left text-g700">警察庁 特殊詐欺の認知・検挙状況等（確定値）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">少年のうち受け子</td>
                  <td className="p-3 text-left text-g700">353人（少年の75.4％）</td>
                  <td className="p-3 text-left text-g700">同上</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">受け子の検挙人員に占める少年の割合</td>
                  <td className="p-3 text-left text-g700">25.6％（およそ4人に1人）</td>
                  <td className="p-3 text-left text-g700">同上</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">受け子等になった経緯（全年齢2,228人）</td>
                  <td className="p-3 text-left text-g700">SNSから応募 845人（37.9％）、知人等紹介 827人（37.1％）</td>
                  <td className="p-3 text-left text-g700">同上</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">受け子等になった経緯（少年）</td>
                  <td className="p-3 text-left text-g700">知人等紹介 59.6％、SNS 25.3％</td>
                  <td className="p-3 text-left text-g700">警察庁ほか「今後の幸せな人生のために」事例集</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">匿名・流動型犯罪グループによるとみられる資金獲得犯罪の検挙人員（令和7年）</td>
                  <td className="p-3 text-left text-g700">12,178人（うち少年1,322人）</td>
                  <td className="p-3 text-left text-g700">同上</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警察による保護措置（令和6年10月以降）</td>
                  <td className="p-3 text-left text-g700">699件（令和8年5月末時点・10代が約3割）、803件（2026年8月末まで）</td>
                  <td className="p-3 text-left text-g700">同上、政府広報オンライン</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">少年の場合は、SNSよりも知人等からの紹介がきっかけになった割合が高い点が特徴です。「知らない人からの募集」だけでなく、先輩や友達からの誘いにも注意が必要です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/criminal/souni/tokusyusagi/hurikomesagi_toukei2025.pdf", "警察庁「令和7年における特殊詐欺及びSNS型投資・ロマンス詐欺の認知・検挙状況等について（確定値）」")}19〜21頁、{a("https://www.npa.go.jp/bureau/safetylife/yamibaito/260605jireishu.pdf", "警察庁ほか事例集")}、{a("https://www.npa.go.jp/hakusyo/r08/honbun/html/cct100000.html", "令和8年版 警察白書")}、{a("https://www.gov-online.go.jp/article/202610/radio-3745.html", "政府広報オンライン（2026年10月5日掲載）")}（{CHECKED}）</p>
          <h2 className="section-title">応募してしまったときの相談先</h2>
          <p className="text-sm text-g700 mb-3">警察庁は、相談を受けた本人と家族を確実に保護すると明言しています。政府広報オンラインによると、保護された人は今のところ誰一人として襲われていません。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">相談先</th>
                  <th className="p-3 text-left border-b-2 border-blue">連絡先・内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警察相談ダイヤル</td>
                  <td className="p-3 text-left text-g700">#9110（全国共通）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">緊急のとき</td>
                  <td className="p-3 text-left text-g700">110番</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">都道府県警察の少年相談窓口</td>
                  <td className="p-3 text-left text-g700">各都道府県警察本部が開設（東京都は警視庁ヤング・テレホン・コーナー 03-3580-4970）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">募集の投稿を見つけたとき</td>
                  <td className="p-3 text-left text-g700">警察署、または警察庁が業務委託するインターネット・ホットラインセンターに通報</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/safetylife/yamibaito/hanzaishaboshu.html", "警察庁「いわゆる『闇バイト』の危険性について」")}、{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/drug/yami_arbeit/ban_yamiarbeit.html", "警視庁「#BAN 闇バイト」")}、{a("https://www.gov-online.go.jp/article/202610/radio-3745.html", "政府広報オンライン")}（{CHECKED}）</p>
          <h2 className="section-title">保護者・学校で取り組めること</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・文部科学省は令和8年6月5日の通知（8初児生第7号）で、夏休み前の周知、教室への掲示、1人1台端末での広報資料の活用、警察と連携した非行防止教室の実施を学校に依頼しています。</li>
            <li>・ご家庭では、上の5つの確認点を子どもと一緒に読み、「身分証明書の写真は誰にも送らない」「DMで仕事の話が来たら保護者に見せる」という約束を決めておく方法があります。</li>
            <li>・SNSで知り合った人とのやり取り全般の注意点は、当サイトの関連ページもあわせてご覧ください。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/a_menu/shotou/seitoshidou/1404008_00005.htm", "文部科学省 通知（令和8年6月5日）")}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-3">本ページは公的機関の資料をもとにした一般的な情報です。個別の事案については、警察や学校にご相談ください。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.npa.go.jp/bureau/safetylife/yamibaito/hanzaishaboshu.html", "警察庁")}、{a("https://www.npa.go.jp/bureau/criminal/souni/tokusyusagi/hurikomesagi_toukei2025.pdf", "警察庁 特殊詐欺統計（令和7年確定値）")}、{a("https://www.npa.go.jp/bureau/safetylife/yamibaito/260605message.pdf", "警察庁ほか「5つのこと」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/online-game-kiken/" className="btn-primary">オンラインゲームの危険性</Link>
              <Link href="/knowledge/net-tomo/" className="btn-accent">ネッ友とは</Link>
              <Link href="/knowledge/kodomo-sns-trouble/" className="btn-primary">子どものSNSトラブル</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
