import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '自画撮り被害とは｜10年間の被害児童数の推移・手口・処罰される法律・送ってしまったときの相談先を警察庁と法令で確認【2026年12月】',
  description:
    '子どもの「自画撮り被害」を公的資料で整理しています。警察庁統計の平成28年〜令和7年の被害児童数と学年別の推移、確認されている手口、児童ポルノ禁止法・刑法の映像送信要求罪・都府の条例、画像を送ってしまったときの相談先と削除依頼の方法をまとめています。',
  keywords: ['自画撮り被害', '自画撮り被害 とは', '自画撮り 被害 件数', '自画撮り 条例', '裸の画像 送ってしまった'],
};

const CHECKED = '2026年12月7日確認';
const NPA_PDF = 'https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenhikoujyokyo.pdf';
const NPA_PAGE = 'https://www.npa.go.jp/policy_area/no_cp/prevent/self-portrait.html';
const TOKYO = 'https://www.tomin-anzen.metro.tokyo.lg.jp/chian/yugai-hogo/jidou-poruno';
const OSAKA = 'https://www.pref.osaka.lg.jp/o090136/koseishonen/jorei/zigadorihigai.html';
const JP_LAW = 'https://laws.e-gov.go.jp/law/411AC0100000052';
const KEIHO = 'https://laws.e-gov.go.jp/law/140AC0000000045';
const MOJ = 'https://www.moj.go.jp/keiji1/keiji12_00200.html';
const SAFELINE = 'https://www.safe-line.jp/wp-content/against-rvp/';
const IHAHO = 'https://ihaho.jp/';
const HAKUSHO = 'https://www.npa.go.jp/hanzaihigai/whitepaper/2024/zenbun/part3_siryo/siryo-9.html';

type Y = { y: string; total: number; sho: number; chu: number; ko: number };
const years: Y[] = [
  { y: '平成28年', total: 480, sho: 28, chu: 253, ko: 188 },
  { y: '平成29年', total: 515, sho: 29, chu: 259, ko: 215 },
  { y: '平成30年', total: 541, sho: 45, chu: 239, ko: 247 },
  { y: '令和元年', total: 584, sho: 41, chu: 290, ko: 242 },
  { y: '令和2年', total: 511, sho: 49, chu: 244, ko: 204 },
  { y: '令和3年', total: 514, sho: 46, chu: 241, ko: 226 },
  { y: '令和4年', total: 577, sho: 63, chu: 295, ko: 212 },
  { y: '令和5年', total: 527, sho: 76, chu: 266, ko: 182 },
  { y: '令和6年', total: 462, sho: 54, chu: 253, ko: 147 },
  { y: '令和7年', total: 515, sho: 61, chu: 283, ko: 163 },
];

const laws: [string, string, string][] = [
  ['児童ポルノ禁止法 7条4項（製造）', '18歳未満の児童に性的な姿態をとらせ、写真や電磁的記録などに描写して児童ポルノを製造すること', '3年以下の拘禁刑または300万円以下の罰金'],
  ['刑法 182条3項（映像送信要求）', '16歳未満の者に、性交等の姿態や性的な部位を露出した姿態などをとってその映像を送信するよう要求すること（13歳以上が相手の場合は5歳以上年長の者に限る）', '1年以下の拘禁刑または50万円以下の罰金（令和5年7月13日施行）'],
  ['東京都青少年健全育成条例 18条の7', '拒まれたのに、または威迫・欺く・困惑させる・対償を供与するなどの方法で、青少年に児童ポルノ等の提供を求めること', '30万円以下の罰金（平成30年2月1日施行）'],
  ['大阪府青少年健全育成条例 42条の2', '青少年に児童ポルノ等の提供を求めること', '拒まれたのに求めた者や、威迫・欺く・困惑させる・対償を供与するなどの方法で求めた者は30万円以下の罰金（56条3号。平成31年4月1日施行・罰則は同年6月1日施行）'],
];

const faqData = [
  {
    q: '自画撮り被害とは何ですか？',
    a: '警察庁の統計では「だまされたり、脅されたりして児童が自分の裸体を撮影させられた上、メール等で送らされる態様の被害」と定義されています。東京都も、18歳未満の子どもが同様に自分の裸体等を撮影させられ、送らされる被害と説明しています（2026年12月7日確認）。',
  },
  {
    q: '画像を送った子どもも罪になりますか？',
    a: '大阪府は、要求されるままに青少年が画像を送信した場合、送信させた者が児童ポルノ禁止法（7条4項の製造罪）の処罰対象になると説明しています。被害にあった子どもを責めず、警察や相談機関に相談することが勧められています。個別の事情による法的な判断は、警察や弁護士などの専門家に確認してください。',
  },
  {
    q: '送ってしまった画像は消せますか？',
    a: '警察庁は「画像は一度流出すると回収が困難」と注意を呼びかけています。インターネット上に公開された場合は、セーフライン（一般社団法人セーファーインターネット協会）が本人または保護者（本人が児童の場合）からの通報を受けて、無料で削除依頼を行っています。',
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

export default function JigadoriHigaiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '自画撮り被害とは', datePublished: '2026-12-07', dateModified: '2026-12-07', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '自画撮り被害とは' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">SNS</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">自画撮り被害とは？被害の推移・手口・法律と相談先</h1>
          <p className="text-g600 text-lg">子どもがだまされたり脅されたりして自分の裸の画像を送らされる「自画撮り被害」について、警察庁の統計と法令、自治体の資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：毎年500人前後が被害にあい、画像を求める側は法律・条例で処罰されます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>被害の規模</strong>：警察庁の統計で、令和7年の自画撮り被害の児童は515人。児童ポルノ事件の被害児童1,273人の40.5%を占め、中学生が55.0%です。</li>
              <li>・<strong>法律</strong>：送らせた者は児童ポルノ禁止法の製造罪の対象です。16歳未満への映像送信の要求は刑法で、求める行為そのものは東京都・大阪府などの条例でも禁止されています。</li>
              <li>・<strong>送ってしまったら</strong>：やり取りを消さずに保存し、警察（#9110・#8103）や相談機関に相談します。公開された画像はセーフラインに無料で削除依頼ができます。</li>
            </ul>
          </div>

          <h2 className="section-title">自画撮り被害の児童数の推移（平成28年〜令和7年）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年</th>
                  <th className="p-3 text-right border-b-2 border-blue">総数</th>
                  <th className="p-3 text-right border-b-2 border-blue">小学生</th>
                  <th className="p-3 text-right border-b-2 border-blue">中学生</th>
                  <th className="p-3 text-right border-b-2 border-blue">高校生</th>
                </tr>
              </thead>
              <tbody>
                {years.map((r) => (
                  <tr key={r.y} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{r.y}</td>
                    <td className="p-3 text-right text-g700">{r.total}人</td>
                    <td className="p-3 text-right text-g700">{r.sho}人</td>
                    <td className="p-3 text-right text-g700">{r.chu}人</td>
                    <td className="p-3 text-right text-g700">{r.ko}人</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">総数は10年間で462〜584人の間で推移しています。当サイトで比べると、小学生は平成28年の28人から令和7年は61人と約2.2倍になり、令和5年には76人でした。総数には「その他」（令和7年は8人）を含みます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(NPA_PDF, '警察庁「令和7年における少年非行及び子供の性被害の状況」')} 第3の3(3)(4)（19頁）（{CHECKED}）。SNS で起きている被害全体の統計は「<Link href="/knowledge/kodomo-sns-trouble/" className="text-blue underline">子どものSNSトラブル</Link>」で紹介しています。</p>

          <h2 className="section-title">確認されている手口</h2>
          <p className="text-sm text-g700 mb-3">警察庁は、SNS などで知り合った面識のない者に脅されたり、言葉巧みにだまされたりして、自分の裸体を撮影して送信する被害が増加傾向にあると説明しています。大阪府は、実際に確認されている要求の例として次のようなものを挙げています。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・物で釣る：「LINEスタンプをあげるからお風呂に入ってる写真を送って」</li>
            <li>・同年代になりすます：同年代の女子になりすまし、発育の悩みを打ち明けるふりをして写真を求める</li>
            <li>・見返りを迫る：「僕の写真も送ったんだから」と下着姿の写真を求める</li>
            <li>・脅す：受け取った画像や個人情報をネット上に広めると脅し、さらに過激な写真を求める</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a(NPA_PAGE, '警察庁「STOP!子供の性被害」SNS・オンラインゲーム')}・{a(OSAKA, '大阪府「児童ポルノ等の提供を求める行為の禁止（自画撮り被害の防止）」')}（{CHECKED}）</p>

          <h2 className="section-title">処罰される法律・条例</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">法令</th>
                  <th className="p-3 text-left border-b-2 border-blue">対象となる行為（要約）</th>
                  <th className="p-3 text-left border-b-2 border-blue">罰則など</th>
                </tr>
              </thead>
              <tbody>
                {laws.map(([l, d, p]) => (
                  <tr key={l} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800">{l}</td>
                    <td className="p-3 text-g700">{d}</td>
                    <td className="p-3 text-g700">{p}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">条例は、画像が送られる前の「求める行為」を禁止するために設けられました。大阪府は、送信してしまってからでは画像の拡散リスクが永久に残ると説明しています。ほかの道府県にも同様の条例があるため、お住まいの自治体の条例も確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：e-Gov 法令検索 {a(JP_LAW, '児童買春・児童ポルノ禁止法')}（2条・7条）・{a(KEIHO, '刑法')}（182条）、{a(MOJ, '法務省「性犯罪関係の法改正等 Q&A」')}、{a(TOKYO, '東京都「自画撮り被害」防止に向けて')}、{a(OSAKA, '大阪府')}（{CHECKED}）。要約は当サイトによるもので、正確な内容は条文で確認してください。</p>

          <h2 className="section-title">画像を求められた・送ってしまったときの相談先</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>まず</strong>：メールやメッセージのやり取りを削除せず、証拠として保存します（大阪府）。保護者は子どもを責めずに話を聞くことが勧められています。</li>
            <li>・<strong>警察相談専用電話 #9110</strong>：緊急でない警察への相談全般。平日8:30〜17:15（都道府県警察で異なる）。</li>
            <li>・<strong>性犯罪被害相談電話 #8103（ハートさん）</strong>：24時間・通話料無料。</li>
            <li>・<strong>セーフライン</strong>：一般社団法人セーファーインターネット協会が運営。リベンジポルノなどの違法なコンテンツについて、本人または保護者（本人が児童の場合）からの通報を受け、無料で国内外のプロバイダに削除依頼を行います。</li>
            <li>・<strong>違法・有害情報相談センター</strong>：総務省の委託事業。ネット上の書き込みや画像の削除などの対応方法を助言しています。</li>
          </ul>
          <p className="text-xs text-g400 mb-3">出典：{a(HAKUSHO, '警察庁「令和6年版犯罪被害者白書」相談先一覧（令和6年4月現在）')}・{a(SAFELINE, 'セーフライン')}・{a(IHAHO, '違法・有害情報相談センター')}・{a(OSAKA, '大阪府')}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">SNS で知り合った大人が子どもを手なずける手口と、16歳未満への面会要求を処罰する法律は「<Link href="/knowledge/online-grooming/" className="text-blue underline">オンライングルーミングとは</Link>」、写真投稿の注意点は「<Link href="/knowledge/kodomo-shashin-sns/" className="text-blue underline">子どもの写真をSNSに載せるときの注意点</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a(NPA_PDF, '警察庁 統計')}・{a(NPA_PAGE, '警察庁「STOP!子供の性被害」')}・{a(TOKYO, '東京都')}・{a(OSAKA, '大阪府')}・{a(SAFELINE, 'セーフライン')}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/online-grooming/" className="btn-primary">オンライングルーミングとは</Link>
              <Link href="/knowledge/kodomo-sns-trouble/" className="btn-accent">子どものSNSトラブル</Link>
              <Link href="/knowledge/anshin-filter/" className="btn-primary">あんしんフィルターとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
