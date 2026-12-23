import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "ベランダからの子どもの転落を防ぐには？5歳以下51人が搬送（東京消防庁）｜室外機60cm・補助錠150cm程度の目安と足がかりの実験結果を公的資料で確認【2026年12月】",
  description:
    "窓・ベランダからの転落で、東京消防庁管内では5年間に5歳以下の51人が救急搬送され、約8割が中等症以上でした。保護者の在宅中にも起きています。室外機は手すりから60cm以上、補助錠は床上150cm程度以上など、公的資料の目安をまとめました。",
  keywords: ["ベランダ 転落防止", "ベランダ 子供 転落", "窓 転落防止 子供", "ベランダ 室外機 子供"],
};

const CHECKED = '2026年12月23日確認';

const faqData = [
  {
    q: "子どもの転落事故は何歳に多いですか？",
    a: "資料によって異なります。東京消防庁の救急搬送（2021〜2025年）では1歳が14人で最多、消費者安全調査委員会の死亡事故の分析では窓は1歳、ベランダは3歳が最多でした。",
  },
  {
    q: "手すりが110cmあれば安全ですか？",
    a: "足がかりがあると安全とはいえません。高さ110cmの手すりの実験では、4歳の71.4％、6歳の85.7％がよじ登れました。",
  },
  {
    q: "室外機はどこに置けばよいですか？",
    a: "手すりから60cm以上離して置くよう、消費者庁やこども家庭庁が呼びかけています。離せない場合は、高さ90cm以上の柵で囲う方法が示されています。",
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

export default function VerandaTenrakuBoushiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ベランダからの転落防止", datePublished: '2026-12-23', dateModified: '2026-12-23', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "ベランダからの転落防止" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">事故防止</span>
            <span className="tag-pill bg-orange text-white">幼児</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ベランダからの子どもの転落を防ぐには？公的資料の目安</h1>
          <p className="text-g600 text-lg">子どもの窓・ベランダからの転落事故を、東京消防庁・消費者庁・消費者安全調査委員会の資料で整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">足がかりになる物を置かないことと、補助錠で窓を大きく開かないようにすることが基本です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・東京消防庁管内では、2021〜2025年に5歳以下の51人が窓・ベランダから墜落し、約8割が中等症以上でした。</li>
              <li>・死亡事故134件の分析では、保護者の在宅・不在で発生状況に有意な差はありませんでした。</li>
              <li>・室外機は手すりから60cm以上離し、補助錠は子どもの手の届かない位置（床上150cm程度以上が目安）に付けます。</li>
            </ul>
          </div>

          <h2 className="section-title">窓・ベランダからの転落は、保護者が家にいるときにも起きています</h2>
          <p className="text-sm text-g700 mb-3">東京消防庁によると、2021年から2025年までの5年間に、窓やベランダから墜落して救急搬送された5歳以下の子どもは51人でした（2025年は速報値、1階からの墜落を除く）。入院が必要な中等症以上が約8割を占めます。</p>
          <p className="text-sm text-g700 mb-3">消費者安全調査委員会は、1993年から2024年までに起きた6歳未満の子どもの窓・ベランダからの転落死亡事故134件を分析しました。事故のとき保護者が在宅していたのは65件、不在は55件で、在宅か不在かで発生状況に有意な差はみられなかったと報告しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.tfd.metro.tokyo.lg.jp/lfe/nichijo/children_veranda.html", "東京消防庁「こどもが住宅等の窓・ベランダから墜落する事故に注意！」")}、{a("https://www.caa.go.jp/policies/council/csic/report/report_025/assets/csic_cms201_250624_10.pdf", "消費者安全調査委員会「住宅の窓及びベランダからの子どもの転落事故」報告書 概要（PDF・2025年6月24日）")}（{CHECKED}）</p>
          <h2 className="section-title">東京消防庁の救急搬送データ（5歳以下・2021〜2025年）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">区分</th>
                  <th className="p-3 text-left border-b-2 border-blue">人数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">合計</td>
                  <td className="p-3 text-left text-g700">51人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">年齢別</td>
                  <td className="p-3 text-left text-g700">1歳14人・2歳6人・3歳10人・4歳11人・5歳10人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">場所別</td>
                  <td className="p-3 text-left text-g700">窓42人・ベランダ9人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">程度別</td>
                  <td className="p-3 text-left text-g700">軽症10人・中等症28人・重症11人・重篤2人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">多い月</td>
                  <td className="p-3 text-left text-g700">5月（12人）、次いで10月（8人）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">2階からの墜落でも、31人のうち25人が中等症以上でした。窓を開けて過ごす時期に多い傾向があり、消費者庁の資料でも、死亡事故は7〜8月、救急搬送は5〜6月や9〜10月に多いなど、春から秋にかけて発生しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.tfd.metro.tokyo.lg.jp/lfe/nichijo/children_veranda.html", "東京消防庁「こどもが住宅等の窓・ベランダから墜落する事故に注意！」")}、{a("https://www.caa.go.jp/policies/policy/consumer_safety/caution/caution_037/assets/consumer_safety_cms205_200904_01.pdf", "消費者庁 ニュースリリース（2020年9月4日・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">足がかりになる物が事故の多くに関わっています</h2>
          <p className="text-sm text-g700 mb-3">消費者安全調査委員会の分析では、134件のうち窓の事故は42件（1歳が最多の12件）、ベランダの事故は92件（3歳が最多の41件）でした。足がかりが確認されたのは、窓の事故で42件中32件、ベランダの事故で92件中67件です。窓ではベッドやソファが15件、ベランダではエアコンの室外機が8件ありました。</p>
          <p className="text-sm text-g700 mb-3">高さ110cmの手すりを使った実験では、手すりをよじ登れた子どもの割合は2歳で0％、4歳で71.4％、6歳で85.7％でした。東京都の協議会の実験でも、手すりの高さ1,100mmに対して足がかりが650mmの位置にあると、4歳児は多くの条件で8割以上がよじ登れました。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.caa.go.jp/policies/council/csic/report/report_025/assets/csic_cms201_250624_11.pdf", "同 報告書（PDF）")}、{a("https://www.shouhiseikatu.metro.tokyo.lg.jp/anzen/kyougikai/h29/documents/h29_report_abst.pdf", "東京都 商品等安全対策協議会 報告書 概要（PDF・2018年2月）")}（{CHECKED}）</p>
          <h2 className="section-title">対策の目安：公的資料に書かれている数値</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">対策</th>
                  <th className="p-3 text-left border-b-2 border-blue">目安</th>
                  <th className="p-3 text-left border-b-2 border-blue">出典</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">エアコンの室外機</td>
                  <td className="p-3 text-left text-g700">手すりから60cm以上離して置く。離せない場合は高さ90cm以上の柵で囲う</td>
                  <td className="p-3 text-left text-g700">消費者庁・こども家庭庁・調査委員会</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">植木鉢・椅子・収納ケース</td>
                  <td className="p-3 text-left text-g700">ベランダに踏み台になる物を置かない</td>
                  <td className="p-3 text-left text-g700">こども家庭庁</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">窓の補助錠・ストッパー</td>
                  <td className="p-3 text-left text-g700">子どもの手の届かない位置に付け、大きく開かないようにする。ガイドラインでは床上150cm程度以上を想定</td>
                  <td className="p-3 text-left text-g700">消費者庁・調査委員会</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">窓際の家具</td>
                  <td className="p-3 text-left text-g700">ベッドやソファを窓の近くに置かない</td>
                  <td className="p-3 text-left text-g700">調査委員会の分析（足がかり15件）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">網戸</td>
                  <td className="p-3 text-left text-g700">網戸に寄りかかると破れて転落するおそれがある。開ける幅を制限できない場合は柵を設ける</td>
                  <td className="p-3 text-left text-g700">こども家庭庁</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">手すりの隙間（住宅の設計）</td>
                  <td className="p-3 text-left text-g700">手すり子の間は11cm以下、手すりの最下部と床の間は9cm以下（国のガイドライン）</td>
                  <td className="p-3 text-left text-g700">調査委員会</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">消費者庁は、令和8年度の「こどもの事故防止週間」（2026年7月13〜19日）のテーマを転落事故とし、「保護者が一瞬目を離した隙などに、転落事故は起こります」と呼びかけています。</p>
          <p className="text-sm text-g700 mb-3">東京都の調査（2023年）では、補助錠を「付けたことはない」家庭が59.7％でした。賃貸住宅で工具を使う器具を付けるときは、管理会社や大家に確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20260710", "消費者庁「子ども安全メール」Vol.691")}、{a("https://www.cfa.go.jp/policies/child-safety-actions/handbook/content-4", "こども家庭庁「こどもの事故防止ハンドブック」転落・転倒事故")}、{a("https://www.caa.go.jp/policies/council/csic/report/report_025/assets/csic_cms201_250624_11.pdf", "同 報告書（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">手すりの高さ1.1mの決まりと、その限界</h2>
          <p className="text-sm text-g700 mb-3">建築基準法施行令第126条は、2階以上のバルコニーなどの周囲に「安全上必要な高さが一・一メートル以上の手すり壁、さく又は金網」を設けるよう定めています。ただし、この規定がかかるのは一定の規模・用途の建物で、2階建ての一戸建てには適用されない場合があります。</p>
          <p className="text-sm text-g700 mb-3">消費者安全調査委員会は、110cmという高さは大人の重心を基準にした値で、窓の手すりの高さには定めがないと指摘しています。手すりが110cmあっても、足がかりがあれば子どもはよじ登れることを前提に対策してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://laws.e-gov.go.jp/law/325CO0000000338", "e-Gov 法令検索 建築基準法施行令")}、{a("https://www.caa.go.jp/policies/council/csic/report/report_025/assets/csic_cms201_250624_11.pdf", "同 報告書（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">家庭で月に1回確かめたいこと（当サイトの整理）</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・ベランダに室外機以外の物（植木鉢・椅子・箱・自転車）が増えていないか</li>
            <li>・室外機と手すりの間が60cm以上あるか</li>
            <li>・窓際にベッド・ソファ・おもちゃ箱が動いていないか</li>
            <li>・補助錠が子どもの手の届かない高さで効いているか</li>
            <li>・子どもだけを窓の開いた部屋で遊ばせていないか</li>
          </ul>
          <p className="text-sm text-g700 mb-3">この一覧は、上の公的資料の対策をもとに当サイトが作成したものです。夏の水辺の事故は「子どもの水難事故」のページで説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/policies/child-safety-actions/handbook/content-4", "こども家庭庁「こどもの事故防止ハンドブック」転落・転倒事故")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.tfd.metro.tokyo.lg.jp/lfe/nichijo/children_veranda.html", "東京消防庁「こどもが住宅等の窓・ベランダから墜落する事故に注意！」")}、{a("https://www.caa.go.jp/policies/council/csic/report/report_025/assets/csic_cms201_250624_11.pdf", "同 報告書（PDF）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/suinan-jiko-kodomo/" className="btn-primary">子どもの水難事故</Link>
              <Link href="/knowledge/summer-safety/" className="btn-accent">夏休みの子どもの安全</Link>
              <Link href="/knowledge/rusuban-nansai-kara/" className="btn-primary">子どもの留守番は何歳から</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
