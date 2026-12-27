import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "子どもの誤飲を防ぐには？5歳以下5,153人が搬送（東京消防庁・5年間）｜原因の順位・39mmの目安・中毒110番と吐かせてはいけない物を公的資料で確認【2026年12月】",
  description:
    "東京消防庁管内では5年間に5歳以下の5,153人が窒息・誤飲などで救急搬送され、0歳が最多でした。原因の順位、ボタン電池・磁石・吸水ボールが危ない理由、39mmの目安、飲み込んだときの対応と中毒110番を公的資料で整理しました。",
  keywords: ["誤飲 防止", "誤飲 子供", "子供 誤飲 対策", "誤飲 防止 方法"],
};

const CHECKED = '2026年12月27日確認';

const faqData = [
  {
    q: "子どもの誤飲は何歳に多いですか？",
    a: "東京消防庁管内の2021〜2025年の救急搬送では、0歳が1,569人で最も多く、1歳が1,493人で続きます。0歳では生後9か月が最多です。",
  },
  {
    q: "誤飲しやすい物の大きさの目安はありますか？",
    a: "トイレットペーパーの芯（直径39mm）を通る大きさの物は、乳幼児が飲み込むおそれがあるとされています。消費者庁は3歳児の口の大きさを約4cmとしています。",
  },
  {
    q: "誤飲したら吐かせたほうがよいですか？",
    a: "日本中毒情報センターは家庭で吐かせることを勧めていません。灯油などの石油製品や、酸性・アルカリ性の製品は絶対に吐かせてはいけないとしています。",
  },
  {
    q: "中毒110番は無料ですか？",
    a: "一般向けの電話（大阪072-727-2499・つくば029-852-9999）は365日24時間対応で、情報提供料は無料です。通話料は利用者の負担です。",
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

export default function GoinBoushiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "子どもの誤飲を防ぐには", datePublished: '2026-12-27', dateModified: '2026-12-27', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "子どもの誤飲を防ぐには" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">誤飲</span>
            <span className="tag-pill bg-orange text-white">事故防止</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どもの誤飲を防ぐには：原因・目安・飲み込んだときの対応</h1>
          <p className="text-g600 text-lg">子どもの誤飲について、救急搬送の件数と原因、とくに危ない物、防ぐための目安、飲み込んだときの対応を公的資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">誤飲は0歳と1歳に多く、自宅で起きています</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・東京消防庁管内では2021〜2025年に5歳以下の5,153人が窒息・誤飲などで搬送され、0歳1,569人・1歳1,493人が大半です。</li>
              <li>・原因は食品・菓子、玩具、たばこの順で、ボタン電池・磁石・吸水樹脂ボールは手術が必要になることがあります。</li>
              <li>・トイレットペーパーの芯（39mm）を通る物は手の届かない所へ。飲み込んだら吐かせず、中毒110番か#8000に相談します。</li>
            </ul>
          </div>

          <h2 className="section-title">5歳以下の5,153人が窒息・誤飲などで救急搬送（東京消防庁・5年間）</h2>
          <p className="text-sm text-g700 mb-3">東京消防庁管内（東京都のうち稲城市・島しょ地区を除く地域）では、2021年から2025年までの5年間に、5歳以下の子ども5,153人が窒息や誤飲などで救急搬送されています。毎年およそ1,000人です。この件数には、食べ物がのどに詰まった事故や、耳・鼻に物が入った事故も含まれます（2025年は速報値）。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年齢</th>
                  <th className="p-3 text-left border-b-2 border-blue">搬送人員（2021〜2025年の合計）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">0歳</td>
                  <td className="p-3 text-left text-g700"><strong>1,569人</strong></td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">1歳</td>
                  <td className="p-3 text-left text-g700"><strong>1,493人</strong></td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2歳</td>
                  <td className="p-3 text-left text-g700">782人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">3歳</td>
                  <td className="p-3 text-left text-g700">629人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">4歳</td>
                  <td className="p-3 text-left text-g700">404人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">5歳</td>
                  <td className="p-3 text-left text-g700">276人</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">0歳では生後7か月から増え、9か月が最も多くなっています。時間帯は17時台から21時台に多く、発生場所は住宅などが9割以上を占めます。</p>
          <h2 className="section-title">原因になった物の順位（5歳以下）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">原因</th>
                  <th className="p-3 text-left border-b-2 border-blue">搬送人員</th>
                  <th className="p-3 text-left border-b-2 border-blue">当サイトの補足</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">食品・菓子</td>
                  <td className="p-3 text-left text-g700">1,274人</td>
                  <td className="p-3 text-left text-g700">食べ物の詰まりは「子供の誤嚥」のページで扱っています</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">玩具</td>
                  <td className="p-3 text-left text-g700">886人</td>
                  <td className="p-3 text-left text-g700">ブロック・シール・マグネットなどを含みます</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">たばこ</td>
                  <td className="p-3 text-left text-g700">418人</td>
                  <td className="p-3 text-left text-g700">0歳に限ると、「その他」を除いて最も多い原因です（234人）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">その他の日用品</td>
                  <td className="p-3 text-left text-g700">398人</td>
                  <td className="p-3 text-left text-g700">―</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">包み・袋</td>
                  <td className="p-3 text-left text-g700">306人</td>
                  <td className="p-3 text-left text-g700">0歳ではたばこに次いで多い原因です（231人）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">薬剤等</td>
                  <td className="p-3 text-left text-g700">214人</td>
                  <td className="p-3 text-left text-g700">―</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">電池</td>
                  <td className="p-3 text-left text-g700">204人</td>
                  <td className="p-3 text-left text-g700">―</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">洗剤等</td>
                  <td className="p-3 text-left text-g700">161人</td>
                  <td className="p-3 text-left text-g700">―</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">文房具</td>
                  <td className="p-3 text-left text-g700">110人</td>
                  <td className="p-3 text-left text-g700">―</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">硬貨</td>
                  <td className="p-3 text-left text-g700">102人</td>
                  <td className="p-3 text-left text-g700">―</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">表は2021〜2025年の合計で、「服飾品・衣類」94人、「飲料」60人、「その他」758人、「不明」168人を省いています。数値は東京消防庁のグラフ（図5-1・図5-2）を当サイトで読み取ったものです。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.tfd.metro.tokyo.lg.jp/lfe/nichijo/children_tissoku.html", "東京消防庁「乳幼児の窒息や誤飲に注意！」（2026年5月21日更新）")}、{a("https://www.tfd.metro.tokyo.lg.jp/content/000064834.pdf", "東京消防庁「STOP！こどもの事故」冊子（PDF）")}。図1・図2-1・図2-2・図3・図4・図5-1・図5-2。玩具の範囲は冊子の注記による（{CHECKED}）</p>
          <h2 className="section-title">中毒110番への相談は5歳以下が61％</h2>
          <p className="text-sm text-g700 mb-3">日本中毒情報センターが2025年に受けた急性中毒の相談は24,517件でした。このうち5歳以下の相談が61％（一般市民からの相談に限ると65％）を占めます。1歳未満は3,959件、1〜5歳は11,001件で、5歳以下ではほぼ100％が誤飲などの不慮の事故です。発生場所は自宅や実家などの居住内が89％でした。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・加熱式たばこ（吸い殻・浸出液を含む）の相談は、2023年1,136件、2024年1,245件、2025年1,466件と増えています。</li>
            <li>・グミタイプのサプリメントの相談は2025年に54件で、うち5歳以下の誤飲が41件でした。お菓子と見分けにくい形の製品にも注意が必要です。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.j-poison-ic.jp/jyushin/2025-2/", "日本中毒情報センター「2025年受信報告」")}。表3・本文（{CHECKED}）</p>
          <h2 className="section-title">とくに危ない物と理由</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">物</th>
                  <th className="p-3 text-left border-b-2 border-blue">危ない理由（公的資料の記載）</th>
                  <th className="p-3 text-left border-b-2 border-blue">数値</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">ボタン電池・コイン形電池</td>
                  <td className="p-3 text-left text-g700">食道や胃にとどまると、放電で生じるアルカリで消化管が損傷（化学やけど）するおそれがあります</td>
                  <td className="p-3 text-left text-g700">医療機関ネットワークに2019年度以降72件。少なくとも33件で全身麻酔下の手術等による摘出。いずれも7歳以下</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">強力な磁石</td>
                  <td className="p-3 text-left text-g700">複数飲み込むと消化管を挟んで引き合い、穴が開いたり腸閉塞を起こしたりするおそれがあります</td>
                  <td className="p-3 text-left text-g700">開腹手術で摘出された磁石は多いもので37個</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">吸水樹脂ボール（水で膨らむボール）</td>
                  <td className="p-3 text-left text-g700">腸の中で膨らみ腸閉塞を起こすおそれがあり、レントゲンやCTに写りにくい性質があります</td>
                  <td className="p-3 text-left text-g700">自重の100〜1,000倍の水を吸う。直径15mm程度の物が40mm近くまで膨らんだ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">パック型の液体洗剤</td>
                  <td className="p-3 text-left text-g700">なめたり噛んだり強く握ったりするとフィルムが破れます</td>
                  <td className="p-3 text-left text-g700">医療機関ネットワークの洗濯用洗剤の事故42件のうち26件。3歳以下に多い傾向</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">たばこ・吸い殻</td>
                  <td className="p-3 text-left text-g700">液体の入った缶に捨てた吸い殻からはニコチンが溶け出します。加熱式たばこは内部の金属片を飲み込むことがあります</td>
                  <td className="p-3 text-left text-g700">東京消防庁の0歳の原因で「その他」を除き最多（234人）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.kokusen.go.jp/pdf/n-20240731_4.pdf", "国民生活センター「子どものボタン電池の誤飲事故に気をつけましょう！」（2024年7月31日・PDF）")}、{a("https://www.caa.go.jp/policies/policy/consumer_safety/caution/caution_058/assets/consumer_safety_cms205_220324_01.pdf", "消費者庁「『磁石』や『吸水樹脂ボール』の誤飲に注意！」（2022年3月24日・PDF）")}、{a("https://www.kokusen.go.jp/pdf/n-20240313_2.pdf", "国民生活センター 洗濯用パック型液体洗剤の注意喚起（2024年3月13日・PDF）")}、{a("https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20241129/", "消費者庁 みんなの消費安全ナビ Vol.655（2024年11月）")}、{a("https://www.cfa.go.jp/policies/child-safety-actions/handbook/content-1/", "こども家庭庁「こどもを事故から守る！事故防止ハンドブック」窒息・誤飲")}（{CHECKED}）</p>
          <h2 className="section-title">防ぐための目安</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>大きさの目安</strong>：トイレットペーパーの芯（直径39mm）を通る大きさの物は、乳幼児が口に入れて飲み込むおそれがあります（東京都・東京消防庁）。消費者庁は、3歳児の口の大きさを約4cmとしています。</li>
            <li>・<strong>置く高さ</strong>：日本家族計画協会は、誤飲チェッカー（39mmの筒）に入る大きさの物を床から1m以上の高さに置くよう呼びかけています（消費者安全調査委員会の報告書で紹介）。国の基準ではありませんが、目安になります。</li>
            <li>・<strong>保管</strong>：誤飲のおそれのある物は、子どもの手の届かない、見えないところに保管します。商品の対象年齢も守ります（こども家庭庁）。</li>
            <li>・<strong>ボタン電池</strong>：鍵のかかる引き出しなどにパッケージのまま保管し、子どもの見えるところで電池を交換しません。交換中に短時間置いておく「ちょい置き」もしないよう、東京消防庁が呼びかけています。使用済みの電池は＋極と－極にテープを貼ります（日本中毒情報センター）。</li>
            <li>・<strong>洗剤</strong>：容器は必ず密閉して置き場所に戻し、洗濯機に入れたままにしません。濡れた手で触るとフィルムがくっつき、はがすときに破れることがあります（消費者庁）。</li>
            <li>・<strong>たばこ</strong>：吸い殻は袋などに入れて密封し、飲み物の缶に捨てません（こども家庭庁）。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://kodomosafetypj.metro.tokyo.lg.jp/column/vol-002/", "東京都 こどもセーフティプロジェクト コラム vol.002（2024年1月19日）")}、{a("https://www.tfd.metro.tokyo.lg.jp/lfe/nichijo/children_tissoku.html", "東京消防庁「乳幼児の窒息や誤飲に注意！」（2026年5月21日更新）")}、{a("https://www.caa.go.jp/policies/policy/consumer_safety/caution/caution_058/assets/consumer_safety_cms205_220324_01.pdf", "消費者庁「『磁石』や『吸水樹脂ボール』の誤飲に注意！」（2022年3月24日・PDF）")}、{a("https://www.caa.go.jp/policies/council/csic/report/report_013/pdf/report_013_171228_0001.pdf", "消費者安全調査委員会「玩具による乳幼児の気道閉塞事故」報告書（2017年11月・PDF）")}、{a("https://www.cfa.go.jp/policies/child-safety-actions/handbook/content-1/", "こども家庭庁「こどもを事故から守る！事故防止ハンドブック」窒息・誤飲")}、{a("https://www.j-poison-ic.jp/general-public/accidents/button-battery/", "日本中毒情報センター「ボタン電池」")}、{a("https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20241129/", "消費者庁 みんなの消費安全ナビ Vol.655（2024年11月）")}。消費者安全調査委員会の報告書は23〜24頁（{CHECKED}）</p>
          <h2 className="section-title">飲み込んだときの対応</h2>
          <p className="text-sm text-g700 mb-3">こども家庭庁の事故防止ハンドブック（2026年3月版）の「誤飲対処早見表」は、基本的には吐かせずに、飲んだ物と同じ物を持って受診するよう勧めています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">状況</th>
                  <th className="p-3 text-left border-b-2 border-blue">対応（ハンドブックの区分）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">苦しそうな呼吸、窒息・顔色が青白い、けいれん、ぐったりして呼びかけてもぼんやりしている</td>
                  <td className="p-3 text-left text-g700">救急車を呼ぶ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">灯油、ベンジン、除光液、農薬、殺虫剤、ネズミ駆除剤を飲んだ</td>
                  <td className="p-3 text-left text-g700">救急車を呼ぶ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">ボタン電池、鋭利な異物（ヘアピン・針など）、磁石、洗剤、水で膨らむビーズなどを飲んだ</td>
                  <td className="p-3 text-left text-g700">症状がなくても急いで受診</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">日本中毒情報センターは、家庭で吐かせることを勧めていません。とくに次の物は、吐かせると症状が悪くなるおそれがあるため、絶対に吐かせてはいけないとしています。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・石油製品（灯油・マニキュア・除光液・液体の殺虫剤など）：気管に入ると肺炎を起こすため</li>
            <li>・容器に「酸性」「アルカリ性」と書かれた製品（漂白剤・トイレ用洗浄剤など）：食道から胃の損傷がひどくなるため</li>
            <li>・防虫剤の樟脳・なめくじ駆除剤など：けいれんを起こすおそれがあるため</li>
          </ul>
          <p className="text-sm text-g700 mb-3">たばこは、ハンドブックの早見表に「吐かせる」とある一方、日本中毒情報センターは家庭で吐かせることを勧めず、牛乳や水も飲ませないとしています。資料によって扱いが違うため、当サイトでは自己判断せず、次の窓口に電話で確かめることをお勧めしています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">窓口</th>
                  <th className="p-3 text-left border-b-2 border-blue">電話番号</th>
                  <th className="p-3 text-left border-b-2 border-blue">受付</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">大阪中毒110番</td>
                  <td className="p-3 text-left text-g700">072-727-2499</td>
                  <td className="p-3 text-left text-g700">365日24時間・情報提供料は無料（通話料は利用者負担）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">つくば中毒110番</td>
                  <td className="p-3 text-left text-g700">029-852-9999</td>
                  <td className="p-3 text-left text-g700">365日24時間・情報提供料は無料（通話料は利用者負担）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">たばこ誤飲事故専用電話</td>
                  <td className="p-3 text-left text-g700">072-726-9922</td>
                  <td className="p-3 text-left text-g700">365日24時間・自動音声応答</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">子ども医療電話相談</td>
                  <td className="p-3 text-left text-g700">#8000</td>
                  <td className="p-3 text-left text-g700">実施時間は都道府県によって異なります</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">中毒110番は、実際に事故が起きている場合に限った窓口で、留守番電話での対応はしていません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/0ea9d385-e75d-4c16-9f35-92c09d931ef4/bc3ca7bd/20260406_policies_child-safety-actions_handbook_07.pdf", "同ハンドブック（2026年3月版・PDF）")}、{a("https://www.j-poison-ic.jp/general-public/response-to-a-poisoning-accident/at-home/", "日本中毒情報センター「家庭での応急手当」")}、{a("https://www.j-poison-ic.jp/110serviece/service-guide-genelal/", "日本中毒情報センター「中毒110番・電話サービス（一般向け）」")}、{a("https://www.j-poison-ic.jp/jyushin/2025-2/", "日本中毒情報センター「2025年受信報告」")}、{a("https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/newpage_55223.html", "厚生労働省「子ども医療電話相談事業（#8000）について」")}。ハンドブックは16頁（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.tfd.metro.tokyo.lg.jp/lfe/nichijo/children_tissoku.html", "東京消防庁「乳幼児の窒息や誤飲に注意！」（2026年5月21日更新）")}、{a("https://www.j-poison-ic.jp/110serviece/service-guide-genelal/", "日本中毒情報センター「中毒110番・電話サービス（一般向け）」")}、{a("https://www.j-poison-ic.jp/general-public/response-to-a-poisoning-accident/at-home/", "日本中毒情報センター「家庭での応急手当」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-goen/" className="btn-primary">子供の誤嚥・窒息を防ぐには</Link>
              <Link href="/knowledge/yakedo-boushi/" className="btn-accent">子どものやけどを防ぐには</Link>
              <Link href="/knowledge/veranda-tenraku-boushi/" className="btn-primary">ベランダからの転落を防ぐには</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
