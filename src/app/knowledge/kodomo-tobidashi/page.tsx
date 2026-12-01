import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '子どもの飛び出し事故の防ぎ方｜年齢別の飛び出しの割合・7歳が最多のデータと、国が勧める教え方・道路交通法の決まり【2026年12月】',
  description:
    '子どもの道路への飛び出しについて、交通安全白書の年齢層別の割合（未就学児38.6％・小学生31.3％）や警察庁の分析、政府広報・警察庁が勧める横断の教え方、交通の方法に関する教則、道路交通法の保護者・運転者の決まりをまとめています。',
  keywords: ['子供 飛び出し', '子供 飛び出し 事故', '飛び出し 防止 教え方', '幼児 飛び出し', '子供 道路 飛び出し'],
};

const CHECKED = '2026年12月1日確認';
const WP8 = 'https://www8.cao.go.jp/koutu/taisaku/r08kou_haku/zenbun/genkyo/feature/feature_2_3.html';
const NPA_R7 = 'https://www.npa.go.jp/news/release/2025/R7harunoundou_koutuujikobunseki.pdf';
const GOV = 'https://www.gov-online.go.jp/article/201804/entry-8077.html';
const NPA_POINT = 'https://www.npa.go.jp/bureau/traffic/0-1.pdf';
const KYOUSOKU = 'https://www.npa.go.jp/bureau/traffic/20261106kyousoku.pdf';
const SHISHIN = 'https://www.npa.go.jp/bureau/traffic/20230701shishin.pdf';
const LAW = 'https://laws.e-gov.go.jp/law/335AC0000000105';

const ratio = [
  { k: '未就学児', t: '38.6%', o: '7.7%', w: '18.0%', n: '26.0%' },
  { k: '小学生', t: '31.3%', o: '17.5%', w: '0.0%', n: '43.0%' },
  { k: '中学生', t: '17.6%', o: '18.1%', w: '0.0%', n: '56.7%' },
  { k: '全年齢', t: '3.4%', o: '17.1%', w: '0.2%', n: '65.9%' },
];

const teach = [
  { k: '横断歩道・信号のある所まで行って渡る', s: '政府広報オンライン' },
  { k: '渡る前に「必ず立ち止まる」「右左をよく見る」「車が止まっているのを確認する」', s: '政府広報オンライン・警察庁' },
  { k: '信号が青でも、必ず右左を見て車が止まっていることを確認する', s: '政府広報オンライン・警察庁' },
  { k: '車や看板で向こうが見えないときは、先に頭だけを出して見る', s: '政府広報オンライン' },
  { k: '手を上げるなどして、横断する意思を車に伝える', s: '警察庁' },
  { k: '車からこどもは見えにくいことを教える', s: '警察庁' },
];

const faqData = [
  {
    q: '子どもの飛び出し事故はどのくらい多いですか？',
    a: '内閣府「令和8年版交通安全白書」によると、令和3年〜7年の歩行中の死者・重傷者のうち法令違反等が「飛び出し」の割合は、未就学児38.6％、小学生31.3％、中学生17.6％で、全年齢（3.4％）と比べて大きく上回っています（第1・第2当事者の合計。2026年12月1日確認）。',
  },
  {
    q: '何歳ごろが一番危ないですか？',
    a: '警察庁の分析（令和2年〜6年の合計）では、歩行中の死傷者は7歳が3,436人で最も多くなっています。政府広報オンラインによると、小学1年生の歩行中の死者・重傷者は6年生の約2.5倍です（令和3年〜7年）。',
  },
  {
    q: '幼児と歩くときに気をつけることは？',
    a: '交通の方法に関する教則は、幼児は興味のあるものや知っている人を見掛けるといきなり道路に飛び出すことがあるので、しっかり手をつなぎ目を離さないこと、幼児が道路の向こう側にいるときは呼び掛けないこと、保護者が車の通る側を歩くことを挙げています。',
  },
  {
    q: '法律で決まっていることはありますか？',
    a: '道路交通法第14条第3項は、児童（6歳以上13歳未満）・幼児（6歳未満）を保護する責任のある者に、交通のひんぱんな道路などで遊ばせたり、付き添わずに幼児を歩かせたりしないよう定めています。運転者には、監護者が付き添わない児童・幼児が歩行しているとき、一時停止または徐行してその歩行を妨げないことが求められています（第71条第2号）。',
  },
  {
    q: '子ども用GPSで飛び出しは防げますか？',
    a: '防げません。GPS端末は保護者が居場所を確認するためのもので、事故を防ぐ機能はありません。飛び出しを防ぐには、横断の仕方を一緒に歩いて繰り返し練習することが基本です。',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const th = 'p-3 text-left border-b-2 border-blue';
const td = 'p-3 text-g700';
const a = 'text-blue underline';

export default function KodomoTobidashiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '子どもの飛び出し事故の防ぎ方', datePublished: '2026-12-01', dateModified: '2026-12-01', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '子どもの飛び出し事故の防ぎ方' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">交通安全</span>
            <span className="tag-pill bg-orange text-white">公的データ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どもの飛び出し事故の防ぎ方：年齢別のデータと、国が勧める教え方</h1>
          <p className="text-g600 text-lg">子どもの道路への飛び出しについて、交通安全白書・警察庁の分析と、政府広報・警察庁が示す教え方、道路交通法の決まりを整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：幼児・小学生の歩行中の事故の3割以上が飛び出しです。「止まる・見る・確認する」を一緒に歩いて練習します</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>データ</strong>：歩行中の死者・重傷者のうち飛び出しは未就学児38.6％、小学生31.3％（全年齢は3.4％）です。</li>
              <li>・<strong>年齢</strong>：歩行中の死傷者は7歳が最多（警察庁・令和2年〜6年）です。</li>
              <li>・<strong>教え方</strong>：渡る前に必ず立ち止まり、右左をよく見て、車が止まっているのを確認します（政府広報オンライン）。</li>
            </ul>
          </div>

          <h2 className="section-title">年齢層別の法令違反等の割合（歩行中の死者・重傷者・令和3年〜7年）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>年齢層</th>
                  <th className={th}>飛び出し</th>
                  <th className={th}>横断違反</th>
                  <th className={th}>幼児のひとり歩き</th>
                  <th className={th}>違反なし</th>
                </tr>
              </thead>
              <tbody>
                {ratio.map((r) => (
                  <tr key={r.k} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{r.k}</td>
                    <td className={td}><strong>{r.t}</strong></td>
                    <td className={td}>{r.o}</td>
                    <td className={td}>{r.w}</td>
                    <td className={td}>{r.n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={WP8} target="_blank" rel="noopener noreferrer" className={a}>内閣府「令和8年版交通安全白書」特集第2章第3節 特集-第18図</a>（警察庁資料による・第1・第2当事者の合計・{CHECKED}）。信号無視・路上遊戯・その他の列は省略しています。白書は「特に、飛び出しについては、いずれも3割以上を占めている」としています。
          </p>

          <h2 className="section-title">年齢・学年・場面で見る傾向</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>7歳が最多</strong>：警察庁によると、令和2年〜6年の合計で歩行中の死傷者は7歳が3,436人で最も多くなっています。</li>
            <li>・<strong>幼児の飛出し</strong>：同じ分析で、幼児の歩行中の死者・重傷者（462人）のうち飛出しは38.5％でした。幼児は通行目的別で「遊戯」中が最多です。</li>
            <li>・<strong>小学1年生</strong>：政府広報オンラインによると、令和3年〜7年の小学生の歩行中の死者・重傷者は1,842人で、1年生は415人、6年生は167人（約2.5倍）です。最も多い時間帯は午後3時台、通行目的では「下校中」が最多です。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={NPA_R7} target="_blank" rel="noopener noreferrer" className={a}>警察庁「令和7年春の全国交通安全運動の実施について」（PDF）</a>・<a href={GOV} target="_blank" rel="noopener noreferrer" className={a}>政府広報オンライン「小学校1年生の歩行中の死者・重傷者は6年生の約2.5倍」（2026年3月24日）</a>（{CHECKED}）。学年別・時間帯別の詳しい数値は「<Link href="/knowledge/shogakusei-kotsujiko-tokei/" className={a}>小学生の交通事故の統計</Link>」にまとめています。
          </p>

          <h2 className="section-title">国が勧める教え方</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>子どもに教えること</th>
                  <th className={th}>出典</th>
                </tr>
              </thead>
              <tbody>
                {teach.map((r) => (
                  <tr key={r.k} className="border-b border-gray-100">
                    <td className={td}>{r.k}</td>
                    <td className={td}>{r.s}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={GOV} target="_blank" rel="noopener noreferrer" className={a}>政府広報オンライン</a>・<a href={NPA_POINT} target="_blank" rel="noopener noreferrer" className={a}>警察庁「こどもの交通事故防止対策の要点」（PDF）</a>（{CHECKED}）。政府広報オンラインは、こどもに教えるためには周囲の大人がふだんから交通ルールを守る手本を示すことが大切としています。
          </p>

          <h2 className="section-title">保護者が気をつけること（交通の方法に関する教則）</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・幼児は、興味のあるものや知っている人を見掛けると、いきなり道路に飛び出すことがあるため、しっかり手をつなぎ目を離さない。</li>
            <li>・幼児が道路の向こう側にいるときは呼び掛けない。保護者が買い物や立ち話に夢中になっているときが大変危険。</li>
            <li>・子どもを連れて道路を歩くときは、保護者が車の通る側を歩く。</li>
            <li>・交通量の多い道路や踏切の付近で子どもを遊ばせたり、幼児を独り歩きさせたりしない。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={KYOUSOKU} target="_blank" rel="noopener noreferrer" className={a}>警察庁「交通の方法に関する教則」第9節 子供の安全（PDF）</a>（{CHECKED}）。国家公安委員会の<a href={SHISHIN} target="_blank" rel="noopener noreferrer" className={a}>「交通安全教育指針」</a>も、幼児が当事者である交通事故の主な原因として道路への飛び出しを挙げ、その危険性を繰り返し教えるよう示しています。
          </p>

          <h2 className="section-title">道路交通法の決まり</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>条文</th>
                  <th className={th}>対象</th>
                  <th className={th}>内容（要約）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">第14条第3項</td>
                  <td className={td}>児童・幼児を保護する責任のある者</td>
                  <td className={td}>交通のひんぱんな道路や踏切付近で児童・幼児に遊戯をさせない。監護者が付き添わずに幼児を歩行させない。</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">第71条第2号</td>
                  <td className={td}>運転者</td>
                  <td className={td}>監護者が付き添わない児童・幼児が歩行しているときは、一時停止または徐行して、その歩行を妨げないようにする。</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={LAW} target="_blank" rel="noopener noreferrer" className={a}>e-Gov法令検索「道路交通法」（昭和35年法律第105号）</a>（{CHECKED}）。同法で「児童」は6歳以上13歳未満、「幼児」は6歳未満の者をいいます。
          </p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              子ども用GPS端末は居場所の確認に使うもので、交通事故そのものを防ぐ機能はありません。通学路の危ない場所の確認は「<Link href="/knowledge/commute-safety/" className={a}>通学路の安全対策</Link>」、一人で歩き始める時期の考え方は「<Link href="/knowledge/walking-alone/" className={a}>子供の一人歩き</Link>」をご覧ください。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の内閣府・警察庁・政府広報オンライン・e-Gov法令検索（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/shogakusei-kotsujiko-tokei/" className="btn-primary">小学生の交通事故の統計</Link>
              <Link href="/knowledge/commute-safety/" className="btn-accent">通学路の安全対策</Link>
              <Link href="/knowledge/walking-alone/" className="btn-primary">子供の一人歩き</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
