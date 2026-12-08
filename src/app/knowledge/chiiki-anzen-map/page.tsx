import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '地域安全マップとは｜「入りやすく見えにくい場所」の見分け方・作り方4ステップ・学校の作成率を東京都マニュアルと文科省調査で確認【2026年12月】',
  description:
    '地域安全マップを自治体と文部科学省の資料で整理しています。「入りやすい・見えにくい」場所という判断基準、事前学習からフィールドワーク・マップ作製・発表会までの4ステップ、班の人数や歩く範囲の目安、作るときの注意点、学校での作成状況をまとめています。',
  keywords: ['地域安全マップ', '地域安全マップ 作り方', '地域安全マップ 入りやすい 見えにくい', '安全マップ 小学生', '通学路安全マップ'],
};

const CHECKED = '2026年12月8日確認';
const TOKYO = 'https://www.seikatubunka.metro.tokyo.lg.jp/documents/d/seikatubunka/chiikianzenmapdukuri';
const TOKYO_PAGE = 'https://www.bouhan.metro.tokyo.lg.jp/child-safety/map/education/';
const HIRO = 'https://www.pref.hiroshima.lg.jp/uploaded/attachment/24876.pdf';
const MEXT_R5 = 'https://www.mext.go.jp/a_menu/kenko/anzen/20241218-ope_dev03-3.pdf';
const MEXT_IKIRU = 'https://www.mext.go.jp/component/a_menu/education/detail/__icsFiles/afieldfile/2019/04/03/1289314_02.pdf';

const steps: [string, string, string][] = [
  ['STEP1', '事前学習', '犯罪が起こりやすい場所の判断基準（「入りやすい」場所＋「見えにくい」場所）を教えます。安全のための注意事項もここで確認します。'],
  ['STEP2', 'フィールドワーク', '班ごとに地域を歩き、「入りやすい」「見えにくい」場所と安全な場所を写真に撮って記録します。地域の人へのインタビューも行います。'],
  ['STEP3', '地図作製', '撮った写真を地図に貼り、なぜ危ないのか・なぜ安全なのかを、場所の特徴（入りやすさ・見えにくさ）で説明を書き込みます。'],
  ['STEP4', '発表会', '班ごとにマップを発表し、気づいたことを共有します。保護者や地域の人に見てもらうこともできます。'],
];

const examples: [string, string][] = [
  ['1階が車庫の家が並ぶ道路', '誰もが入りやすい一方、生活空間が2階になるため、歩行者の姿が家の中から見えにくい'],
  ['大人の背丈ほどの樹木に囲まれた公園', 'ブロック塀に囲まれた公園と同じく、公園の周囲から中が見えにくい'],
];

const rates: [string, string, string, string, string][] = [
  ['全国合計', '32,972校', '25.8%', '33.5%', '60.8%'],
  ['小学校', '17,981校', '34.9%', '42.8%', '51.4%'],
  ['中学校', '9,199校', '20.5%', '29.9%', '64.2%'],
  ['高等学校', '4,395校', '4.9%', '9.5%', '85.4%'],
];

const faqData = [
  {
    q: '地域安全マップとは何ですか？',
    a: '東京都のマニュアルでは「『犯罪が起こりやすい場所』（誰もが『入りやすく』、誰からも『見えにくい（見られにくい）』場所）を風景写真を使って解説した地図」と定義されています。子どもが自分で地域を歩いて作ることで、周囲の様子から危険な場所を判断する力を養うことを目的としています（2026年12月8日確認）。',
  },
  {
    q: '不審者が出た場所や事件があった場所を書き込んでもよいですか？',
    a: '東京都のマニュアルは、犯罪発生マップや不審者マップは子どもの危機回避能力の向上に結びつかないため、子どもが作らないよう注意するとしています。広島県の資料も、不審者マップは効果的でないばかりか有害でさえあると説明しています。地域安全マップでは「出来事」ではなく「場所の特徴」で危険を判断します。',
  },
  {
    q: 'どのくらいの時間・人数で作りますか？',
    a: '東京都のマニュアルは授業指導案（全4時間版）を示し、班は1班あたり5〜7名程度としています。広島県の資料は、グループは5、6人、実際に歩く範囲は1時間から1時間半で帰ってこられる地域が適切としています。資料によって目安が異なるため、学校や地域の実情に合わせて決めてください。',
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

export default function ChiikiAnzenMapPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '地域安全マップとは', datePublished: '2026-12-08', dateModified: '2026-12-08', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '地域安全マップとは' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">通学</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">地域安全マップとは？危険な場所の見分け方と作り方</h1>
          <p className="text-g600 text-lg">子どもが地域を歩いて「犯罪が起こりやすい場所」を見分ける地域安全マップについて、東京都・広島県の指導資料と文部科学省の調査で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：「入りやすく見えにくい場所」を子ども自身が見つける地図です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>判断基準</strong>：「入りやすい」場所＋「見えにくい」場所＝犯罪が起こりやすい場所。反対に「入りにくく見えやすい」場所は犯罪が起こりにくい場所とされます。</li>
              <li>・<strong>作り方</strong>：事前学習→フィールドワーク→地図作製→発表会の4ステップ。東京都の授業指導案は全4時間版です。</li>
              <li>・<strong>学校の状況</strong>：文部科学省の令和5年度調査で、通学路安全マップを児童生徒が作成していない学校は全国で60.8%、小学校で51.4%でした。</li>
            </ul>
          </div>

          <h2 className="section-title">「入りやすい」「見えにくい」場所の例</h2>
          <p className="text-sm text-g700 mb-3">地域安全マップは、事件が起きた場所ではなく、場所の特徴から危険を判断します。広島県の資料では「入りやすい（領域性が低い）場所」と「見えにくい（監視性が低い）場所」と説明されています。東京都のマニュアルが挙げる例は次のとおりです。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">場所</th>
                  <th className="p-3 text-left border-b-2 border-blue">危険と判断する理由</th>
                </tr>
              </thead>
              <tbody>
                {examples.map(([k, v]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800">{k}</td>
                    <td className="p-3 text-g700">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a(TOKYO, '東京都「地域安全マップづくり指導マニュアル」（平成28年7月）')}・{a(HIRO, '広島県「地域安全マップ作製上の留意点」')}（{CHECKED}）</p>

          <h2 className="section-title">作り方の4ステップ</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">段階</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">ポイント</th>
                </tr>
              </thead>
              <tbody>
                {steps.map(([s, t, d]) => (
                  <tr key={s} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{s}</td>
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{t}</td>
                    <td className="p-3 text-g700">{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">人数と範囲の目安は資料によって異なります。東京都は1班あたり5〜7名程度（班長・副班長・写真係・地図係・インタビュー係）、広島県はグループ5、6人で、歩く範囲は1時間から1時間半で帰ってこられる地域が適切としています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(TOKYO, '東京都「地域安全マップづくり指導マニュアル」')}（STEP1〜4・授業指導案 全4時間版）・{a(TOKYO_PAGE, '東京都「地域安全マップ」指導者向けページ')}・{a(HIRO, '広島県')}（{CHECKED}）。各ステップの説明は当サイトによる要約です。</p>

          <h2 className="section-title">作るときの注意点</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>不審者マップにしない</strong>：犯罪発生マップや不審者マップは、子どもの危機回避能力の向上に結びつかないため作らない（東京都）。広島県は「有害でさえあります」としています。</li>
            <li>・<strong>テーマを混ぜない</strong>：交通安全や防災をテーマに混ぜると、子どもの視点が犯罪被害から交通事故や災害被害に向いてしまう（広島県）。交通安全は別のマップで扱います。</li>
            <li>・<strong>個人情報に配慮する</strong>：作製者の名前は書かず、写真に写った表札や車のナンバープレートは黒塗りするなどの配慮をします（東京都）。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">なお、文部科学省の『学校の危機管理マニュアル作成の手引』では、防犯・防災・交通安全をまとめた「通学路安全マップ」の作成例も紹介されており、資料によって扱い方が異なります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(TOKYO, '東京都')}・{a(HIRO, '広島県')}（{CHECKED}）</p>

          <h2 className="section-title">学校での作成状況（文部科学省 令和5年度実績）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">区分</th>
                  <th className="p-3 text-right border-b-2 border-blue">調査対象校</th>
                  <th className="p-3 text-right border-b-2 border-blue">生活安全の観点で作成</th>
                  <th className="p-3 text-right border-b-2 border-blue">交通安全の観点で作成</th>
                  <th className="p-3 text-right border-b-2 border-blue">作成していない</th>
                </tr>
              </thead>
              <tbody>
                {rates.map(([k, n, s, t, no]) => (
                  <tr key={k} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{k}</td>
                    <td className="p-3 text-right text-g700">{n}</td>
                    <td className="p-3 text-right text-g700">{s}</td>
                    <td className="p-3 text-right text-g700">{t}</td>
                    <td className="p-3 text-right text-g700">{no}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">この調査の項目は「児童生徒等による通学路安全マップの作成状況」で、地域安全マップそのものの実施率ではありません。作成の観点は複数回答です。当サイトで計算すると、何らかの観点で作成した学校は全国で約39%、小学校で約49%です。文部科学省の学校安全資料は、児童生徒にも「通学安全マップ」や「地域安全マップ」の作成などを通して危険箇所を周知し、危険予測・回避能力を身に付けさせることが必要としています。</p>
          <p className="text-xs text-g400 mb-3">出典：{a(MEXT_R5, '文部科学省「学校安全の推進に関する計画に係る取組状況調査（令和5年度実績）」')} 表15-1・{a(MEXT_IKIRU, '文部科学省『「生きる力」をはぐくむ学校での安全教育』（平成31年3月）')}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">家庭で通学路を確認するときのポイントは「<Link href="/knowledge/commute-safety/" className="text-blue underline">通学路の安全対策</Link>」、逃げ込める場所は「<Link href="/knowledge/kodomo-110ban-no-ie/" className="text-blue underline">こども110番の家とは</Link>」、防犯の合言葉は「<Link href="/knowledge/ikanoosushi/" className="text-blue underline">いかのおすしとは</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a(TOKYO, '東京都')}・{a(HIRO, '広島県')}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/commute-safety/" className="btn-primary">通学路の安全対策</Link>
              <Link href="/knowledge/kodomo-110ban-no-ie/" className="btn-accent">こども110番の家とは</Link>
              <Link href="/knowledge/ikanoosushi/" className="btn-primary">いかのおすしとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
