import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'リベンジポルノとは｜19歳以下の相談は5年で2.4倍・罰則・削除依頼の2日ルール・相談先を警察庁統計と法律で確認【2026年12月】',
  description:
    'リベンジポルノ（私事性的画像の公表）を警察庁の令和7年統計と法律で整理しています。19歳以下の被害相談の推移、加害者との関係、罰則と親告罪の扱い、削除依頼の2日ルール、18歳未満に適用される児童ポルノ禁止法、相談先をまとめています。',
  keywords: ['リベンジポルノ', 'リベンジポルノ 罰則', 'リベンジポルノ 相談', 'リベンジポルノ 削除', 'リベンジポルノ 未成年'],
};

const CHECKED = '2026年12月8日確認';
const NPA_PDF = 'https://www.npa.go.jp/bureau/safetylife/stalker/R7_STDVRPCA_kouhou.pdf';
const NPA_PAGE = 'https://www.npa.go.jp/safetylife/seianki/shiseigazouboushi/index.html';
const LAW = 'https://laws.e-gov.go.jp/law/426AC1000000126';
const JP_LAW = 'https://laws.e-gov.go.jp/law/411AC0100000052';
const MOJ = 'https://www.moj.go.jp/JINKEN/jinken88.html';
const GENDER = 'https://www.gender.go.jp/policy/no_violence/seibouryoku/consult.html';
const SAFELINE = 'https://www.safe-line.jp/wp-content/against-rvp/';
const IHAHO = 'https://ihaho.jp/';
const NPA_SOUDAN = 'https://www.npa.go.jp/bureau/soumu/soudan/soudanmadoguti.pdf';

const years: [string, number, number][] = [
  ['令和3年', 1628, 429],
  ['令和4年', 1728, 475],
  ['令和5年', 1812, 558],
  ['令和6年', 2128, 774],
  ['令和7年', 2514, 1030],
];

const relations: [string, string][] = [
  ['交際相手（元交際相手を含む）', '1,115件（44.4%）'],
  ['知人友人（ネット上の関係のみ）', '840件（33.4%）'],
  ['知人友人（ネット上の関係のみ以外）', '294件（11.7%）'],
  ['配偶者（元配偶者を含む）', '54件（2.1%）'],
  ['職場関係者', '34件（1.4%）'],
  ['その他・不明', '177件（7.0%）'],
];

const laws: [string, string, string][] = [
  ['私事性的画像被害防止法 3条1項・2項（公表罪）', '撮影された人が特定できる方法で、私事性的画像をインターネットで不特定または多数の者に提供する・公然と陳列すること', '3年以下の拘禁刑または50万円以下の罰金'],
  ['同 3条3項（公表目的提供罪）', '公表させる目的で、私事性的画像を他人に提供すること', '1年以下の拘禁刑または30万円以下の罰金'],
  ['児童ポルノ禁止法 7条（18歳未満の場合）', '18歳未満の児童の性的な画像の所持・提供・製造・公然陳列など', '所持は1年以下の拘禁刑または100万円以下の罰金、提供は3年以下の拘禁刑または300万円以下の罰金、不特定多数への提供・公然陳列は5年以下の拘禁刑もしくは500万円以下の罰金（併科あり）'],
];

const faqData = [
  {
    q: 'リベンジポルノとは何ですか？',
    a: '元交際相手などが、撮影された人の同意なく性的な画像や動画をインターネットなどで公表する行為を指す呼び方です。法律上は「私事性的画像記録の提供等による被害の防止に関する法律」（平成26年法律第126号）で処罰の対象とされています（2026年12月8日確認）。',
  },
  {
    q: '被害者が子ども（18歳未満）の場合はどうなりますか？',
    a: '18歳未満の性的な画像は、私事性的画像被害防止法とは別に児童ポルノ禁止法の対象にもなります。リベンジポルノ防止法の公表罪は告訴がなければ起訴できない親告罪ですが、児童ポルノ禁止法の罪には告訴を必要とする規定がありません。',
  },
  {
    q: 'ネットに公開された画像は削除できますか？',
    a: '私事性的画像の場合、本人などの申出を受けたプロバイダ等が掲載者に削除してよいかを照会し、2日を経過しても不同意の申出がなければ削除できる特例があります（一般の権利侵害は7日）。民間団体のセーフラインも、本人または保護者（本人が児童の場合）からの通報を受けて無料で削除依頼を行っていますが、すべての削除は約束できないとしています。',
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

export default function RevengePornPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'リベンジポルノとは', datePublished: '2026-12-08', dateModified: '2026-12-08', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'リベンジポルノとは' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">SNS</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">リベンジポルノとは？10代の被害の推移・罰則・削除と相談先</h1>
          <p className="text-g600 text-lg">同意なく性的な画像を公表される「リベンジポルノ」について、警察庁の統計と法律、公的な相談窓口で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：被害相談の4割は19歳以下。撮らせない・送らないことと、早めの相談・削除依頼が重要です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>被害の規模</strong>：警察庁の統計で、令和7年の相談等件数は2,514件と法施行後最多。被害者のうち19歳以下は1,030件（41.0%）で、令和3年の429件から約2.4倍に増えています（当サイト計算）。</li>
              <li>・<strong>法律</strong>：公表した者は3年以下の拘禁刑または50万円以下の罰金。18歳未満の画像は児童ポルノ禁止法の対象にもなります。</li>
              <li>・<strong>被害にあったら</strong>：やり取りや画像を消さずに保存し、警察（#9110・緊急時は110番）に相談します。公開された画像は、2日ルールの特例やセーフラインで削除を依頼できます。</li>
            </ul>
          </div>

          <h2 className="section-title">相談件数と19歳以下の被害の推移（令和3年〜令和7年）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年</th>
                  <th className="p-3 text-right border-b-2 border-blue">相談等件数</th>
                  <th className="p-3 text-right border-b-2 border-blue">うち被害者19歳以下</th>
                  <th className="p-3 text-right border-b-2 border-blue">19歳以下の割合（当サイト計算）</th>
                </tr>
              </thead>
              <tbody>
                {years.map(([y, t, u]) => (
                  <tr key={y} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{y}</td>
                    <td className="p-3 text-right text-g700">{t.toLocaleString()}件</td>
                    <td className="p-3 text-right text-g700">{u.toLocaleString()}件</td>
                    <td className="p-3 text-right text-g700">{((u / t) * 100).toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">相談全体が5年で約1.5倍になったのに対し、19歳以下は約2.4倍に増え、令和7年は20歳代（1,018件）を上回って年齢層別で最も多くなりました。統計の年齢区分は「19歳以下」で、18歳未満だけの数は公表されていません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(NPA_PDF, '警察庁「令和7年におけるストーカー事案、配偶者からの暴力事案等、児童虐待事案等への対応状況について」')} 第3の1（10頁）（{CHECKED}）</p>

          <h2 className="section-title">被害者と加害者の関係（令和7年）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">関係</th>
                  <th className="p-3 text-right border-b-2 border-blue">件数（割合）</th>
                </tr>
              </thead>
              <tbody>
                {relations.map(([k, v]) => (
                  <tr key={k} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{k}</td>
                    <td className="p-3 text-right text-g700">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">最も多いのは交際相手（元を含む）ですが、ネット上だけで知り合った相手が840件（前年530件）と大きく増えています。警察庁は「同年代の女の子だから大丈夫」と思っていても、実際には年齢も性別も嘘かもしれないと注意を呼びかけています。「その他・不明」は、その他44件と不明133件を当サイトで合算した値です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(NPA_PDF, '警察庁 統計')}（10頁）・{a(NPA_PAGE, '警察庁「リベンジポルノ等の被害を防止するために」')}（{CHECKED}）</p>

          <h2 className="section-title">処罰される法律</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">法令</th>
                  <th className="p-3 text-left border-b-2 border-blue">対象となる行為（要約）</th>
                  <th className="p-3 text-left border-b-2 border-blue">罰則</th>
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
          <p className="text-sm text-g700 mb-3">私事性的画像被害防止法の罪は、告訴がなければ起訴できない親告罪です（3条4項）。撮影された本人が第三者に見られることを認識したうえで撮影を承諾した画像は、この法律の「私事性的画像記録」から除かれます。令和7年の同法違反の検挙は65件で、このほか脅迫・児童買春・児童ポルノ禁止法違反・強要など関連する罪の検挙が328件ありました。</p>
          <p className="text-xs text-g400 mb-8">出典：e-Gov 法令検索 {a(LAW, '私事性的画像記録の提供等による被害の防止に関する法律')}（2条・3条・4条）・{a(JP_LAW, '児童買春・児童ポルノ禁止法')}（2条・7条）、{a(NPA_PDF, '警察庁 統計')}（11頁）（{CHECKED}）。罰則は令和7年6月1日施行の拘禁刑の表記です。警察庁の解説ページには改正前の「懲役」の表記が残っています。</p>

          <h2 className="section-title">ネットに公開されたときの削除依頼</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>2日ルールの特例</strong>：撮影された本人（亡くなった場合は配偶者・直系の親族・兄弟姉妹）からの申出を受けたプロバイダ等が、掲載者に削除してよいかを照会し、2日を経過しても不同意の申出がなければ削除できます。一般の権利侵害情報の場合は7日です（私事性的画像被害防止法4条）。</li>
            <li>・<strong>セーフライン</strong>：一般社団法人セーファーインターネット協会（民間団体）が運営。本人または保護者（本人が児童の場合）からの通報を受け、国内外のサイトに無料で削除を依頼します。友人による代理の通報は受け付けておらず、すべての画像の削除は約束できないとしています。</li>
            <li>・<strong>違法・有害情報相談センター</strong>：総務省の委託事業。削除依頼の方法などを助言しています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a(LAW, 'e-Gov 法令検索')}・{a(NPA_PAGE, '警察庁')}・{a(SAFELINE, 'セーフライン')}・{a(IHAHO, '違法・有害情報相談センター')}（{CHECKED}）</p>

          <h2 className="section-title">子どもに伝えたいことと相談先</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>撮らせない・送らない</strong>：警察庁は、見られたら困る性的画像は、たとえ交際相手であっても安易に撮らせたり送ったりしないよう呼びかけています。SNS で知り合った相手に送るのもやめましょう。</li>
            <li>・<strong>脅されたら</strong>：すぐに警察等に相談し、着信履歴やメールは必ず保存して消さないようにします。</li>
            <li>・<strong>警察相談専用電話 #9110</strong>：発信地を管轄する都道府県警察の総合窓口につながります（ダイヤル回線と一部の IP 電話は利用不可）。緊急時は110番です。</li>
            <li>・<strong>こどもの人権110番 0120-007-110</strong>（法務省・無料）／<strong>みんなの人権110番 0570-003-110</strong>。法務省はリベンジポルノを「重大な人権侵害」としています。</li>
            <li>・<strong>性犯罪・性暴力被害者のためのワンストップ支援センター #8891</strong>：最寄りのセンターにつながります（通話料無料・一部の IP 電話は不可）。</li>
          </ul>
          <p className="text-xs text-g400 mb-3">出典：{a(NPA_PAGE, '警察庁')}・{a(NPA_SOUDAN, '警察庁 相談窓口一覧')}・{a(MOJ, '法務省 人権擁護局')}・{a(GENDER, '内閣府男女共同参画局')}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">だまされたり脅されたりして子どもが自分の裸の画像を送らされる被害は「<Link href="/knowledge/jigadori-higai/" className="text-blue underline">自画撮り被害とは</Link>」、SNS で起きている被害全体は「<Link href="/knowledge/kodomo-sns-trouble/" className="text-blue underline">子どものSNSトラブル</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a(LAW, 'e-Gov 法令検索')}・{a(JP_LAW, '児童ポルノ禁止法')}・{a(NPA_PAGE, '警察庁')}・{a(SAFELINE, 'セーフライン')}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/jigadori-higai/" className="btn-primary">自画撮り被害とは</Link>
              <Link href="/knowledge/online-grooming/" className="btn-accent">オンライングルーミングとは</Link>
              <Link href="/knowledge/kodomo-sns-trouble/" className="btn-primary">子どものSNSトラブル</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
