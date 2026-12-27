import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "子供の誤嚥・窒息を防ぐには？食べ物による窒息死は0〜14歳で5年間55人（人口動態統計）｜豆・ナッツは5歳以下に与えない・ミニトマトは4等分など公的資料の目安【2026年12月】",
  description:
    "食べ物の誤嚥による窒息で亡くなった0〜14歳は2020〜2024年に55人で、0〜4歳が43人でした（人口動態統計を当サイトで集計）。豆・ナッツやミニトマトの与え方、食べるときの注意、詰まったときの対応を公的資料で整理しました。",
  keywords: ["子供 誤嚥", "子供 窒息 食べ物", "誤嚥 防止 子供", "ミニトマト 窒息"],
};

const CHECKED = '2026年12月27日確認';

const faqData = [
  {
    q: "誤嚥と誤飲はどう違いますか？",
    a: "誤嚥は食べ物などが気管に入ることで、誤飲は食べ物以外の物を誤って飲み込むことです。乳幼児の気管は太さ1cm未満のため、詰まると窒息につながります。",
  },
  {
    q: "豆やナッツは何歳から食べさせてよいですか？",
    a: "消費者庁は、硬くてかみ砕く必要のある豆やナッツ類を5歳以下の子どもには食べさせないよう呼びかけています。",
  },
  {
    q: "ミニトマトやぶどうはどう切ればよいですか？",
    a: "4等分が目安です。日本小児科学会は、特に4歳以下の乳幼児には1/4にカットして与えるよう勧めています。",
  },
  {
    q: "のどに詰まったらどうすればよいですか？",
    a: "119番通報を周りの人に頼み、1歳以上は背部叩打法、取れなければ腹部突き上げ法を行います。1歳未満は背部叩打法と胸部突き上げ法を5回ずつ交互に行います。",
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

export default function KodomoGoenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "子供の誤嚥・窒息を防ぐには", datePublished: '2026-12-27', dateModified: '2026-12-27', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "子供の誤嚥・窒息を防ぐには" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">誤嚥</span>
            <span className="tag-pill bg-orange text-white">事故防止</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子供の誤嚥・窒息を防ぐには：統計・危ない食べ物・詰まったときの対応</h1>
          <p className="text-g600 text-lg">食べ物による子どもの誤嚥・窒息について、死亡の統計、窒息しやすい食べ物と与え方、食べるときの注意、詰まったときの対応を公的資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">食べ物による窒息は0〜2歳に多く、豆やミニトマトの与え方で防げるものがあります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・人口動態統計では、食べ物の誤嚥による窒息で亡くなった0〜14歳は2020〜2024年の5年間に55人で、0〜4歳が43人でした。</li>
              <li>・消費者庁は硬い豆・ナッツ類を5歳以下に食べさせないよう呼びかけ、ミニトマトやぶどうは4等分が目安とされています。</li>
              <li>・詰まったときは119番を頼み、1歳以上は背部叩打法と腹部突き上げ法、乳児は背部叩打法と胸部突き上げ法を行います。</li>
            </ul>
          </div>

          <h2 className="section-title">誤嚥と誤飲の違い</h2>
          <p className="text-sm text-g700 mb-3">誤嚥（ごえん）は、食べ物などが食道ではなく気管に入ることです。乳幼児の気管の太さは1cm未満、大人は2cm程度で、これより大きな物が気管の入口をふさぐと窒息につながります。食べ物以外の物を誤って口から飲み込むことは「誤飲」と呼び分けられています。</p>
          <p className="text-sm text-g700 mb-3">このページでは食べ物などがのどに詰まる誤嚥・窒息を扱います。ボタン電池やたばこなどを飲み込む事故は「子どもの誤飲を防ぐには」で解説しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/03f45df9-97e1-4016-b0c3-8496712699a3/39b6fd36/20230607_policies_child-safety_effort_guideline_02.pdf", "「教育・保育施設等における事故防止及び事故発生時の対応のためのガイドライン」（2016年3月・PDF）")}。参考例1（浦安市のマニュアル）（{CHECKED}）</p>
          <h2 className="section-title">食べ物による窒息で亡くなった子どもは5年間で55人</h2>
          <p className="text-sm text-g700 mb-3">人口動態統計の死因「気道閉塞を生じた食物の誤えん」（ICD-10のW79）で亡くなった0〜14歳の子どもを、当サイトで年ごとに集計しました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年</th>
                  <th className="p-3 text-left border-b-2 border-blue">0歳</th>
                  <th className="p-3 text-left border-b-2 border-blue">1歳</th>
                  <th className="p-3 text-left border-b-2 border-blue">2歳</th>
                  <th className="p-3 text-left border-b-2 border-blue">3〜4歳</th>
                  <th className="p-3 text-left border-b-2 border-blue">5〜14歳</th>
                  <th className="p-3 text-left border-b-2 border-blue">0〜14歳の計</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2024年</td>
                  <td className="p-3 text-left text-g700">1人</td>
                  <td className="p-3 text-left text-g700">5人</td>
                  <td className="p-3 text-left text-g700">2人</td>
                  <td className="p-3 text-left text-g700">1人</td>
                  <td className="p-3 text-left text-g700">2人</td>
                  <td className="p-3 text-left text-g700">11人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2023年</td>
                  <td className="p-3 text-left text-g700">4人</td>
                  <td className="p-3 text-left text-g700">4人</td>
                  <td className="p-3 text-left text-g700">0人</td>
                  <td className="p-3 text-left text-g700">0人</td>
                  <td className="p-3 text-left text-g700">3人</td>
                  <td className="p-3 text-left text-g700">11人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2022年</td>
                  <td className="p-3 text-left text-g700">5人</td>
                  <td className="p-3 text-left text-g700">3人</td>
                  <td className="p-3 text-left text-g700">2人</td>
                  <td className="p-3 text-left text-g700">0人</td>
                  <td className="p-3 text-left text-g700">2人</td>
                  <td className="p-3 text-left text-g700">12人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2021年</td>
                  <td className="p-3 text-left text-g700">0人</td>
                  <td className="p-3 text-left text-g700">1人</td>
                  <td className="p-3 text-left text-g700">1人</td>
                  <td className="p-3 text-left text-g700">0人</td>
                  <td className="p-3 text-left text-g700">2人</td>
                  <td className="p-3 text-left text-g700">4人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2020年</td>
                  <td className="p-3 text-left text-g700">6人</td>
                  <td className="p-3 text-left text-g700">5人</td>
                  <td className="p-3 text-left text-g700">1人</td>
                  <td className="p-3 text-left text-g700">2人</td>
                  <td className="p-3 text-left text-g700">3人</td>
                  <td className="p-3 text-left text-g700">17人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2019年</td>
                  <td className="p-3 text-left text-g700">3人</td>
                  <td className="p-3 text-left text-g700">1人</td>
                  <td className="p-3 text-left text-g700">4人</td>
                  <td className="p-3 text-left text-g700">1人</td>
                  <td className="p-3 text-left text-g700">2人</td>
                  <td className="p-3 text-left text-g700">11人</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">2020〜2024年の5年間の合計は55人で、うち0〜4歳が43人（0歳16人・1歳18人・2歳6人）でした。食べ物以外の物による窒息（W80）は同じ5年間で38人（うち0歳23人）です。</p>
          <p className="text-sm text-g700 mb-3">こども家庭庁の分析でも、「不慮の窒息」は0歳で圧倒的に多いとされています。消費者庁は2021年に、2014〜2019年の6年間に食品の誤嚥による窒息で14歳以下の子ども80人が亡くなり、うち5歳以下が73人で9割を占めたと公表しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.e-stat.go.jp/stat-search/files?stat_infid=000040316543", "人口動態統計 2024年 下巻 死亡 第1表-1（e-Stat）")}、{a("https://www.e-stat.go.jp/stat-search/files?stat_infid=000040206175", "2023年")}、{a("https://www.e-stat.go.jp/stat-search/files?stat_infid=000040098338", "2022年")}、{a("https://www.e-stat.go.jp/stat-search/files?stat_infid=000032235981", "2021年")}、{a("https://www.e-stat.go.jp/stat-search/files?stat_infid=000032119362", "2020年")}、{a("https://www.e-stat.go.jp/stat-search/files?stat_infid=000031982789", "2019年")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/c6a5ddd6-5812-4a90-ac0f-16eb5233f62d/a0ea4045/20260106councils-child-safety-actions-review-meetings-202502-02.pdf", "こども家庭庁「こどもの不慮の事故の発生傾向と事故防止に向けた取組等」（2025年12月23日・PDF）")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/00e5f449-1881-4782-aa44-aa29dcfc172e/0524f537/20210305_child_safety_actions_review_meetings_2021_doc_02_2.pdf", "消費者庁「令和2年度 子どもの事故防止の取組実績」（2021年3月5日・PDF）")}。人口動態統計は下巻 死亡 第1表-1 の W79・W80 の行を当サイトで集計（表中の「-」は0人として計算）（{CHECKED}）</p>
          <h2 className="section-title">窒息しやすい食べ物と、与え方の目安</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">食べ物</th>
                  <th className="p-3 text-left border-b-2 border-blue">目安</th>
                  <th className="p-3 text-left border-b-2 border-blue">出典</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">豆・ナッツ類（節分の炒り大豆、ピーナッツなど）</td>
                  <td className="p-3 text-left text-g700">硬くてかみ砕く必要のある豆やナッツ類は5歳以下の子どもに食べさせない</td>
                  <td className="p-3 text-left text-g700">消費者庁（2021年・2023年・2024年・2026年）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">ミニトマト・ぶどう</td>
                  <td className="p-3 text-left text-g700">4等分する（日本小児科学会は「特に4歳以下」に1/4にカット）</td>
                  <td className="p-3 text-left text-g700">消費者庁・こども家庭庁CDR・日本小児科学会</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">食パン</td>
                  <td className="p-3 text-left text-g700">1cm角に切る</td>
                  <td className="p-3 text-left text-g700">こども家庭庁CDR</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">ソーセージ</td>
                  <td className="p-3 text-left text-g700">縦半分に切る</td>
                  <td className="p-3 text-left text-g700">日本小児科学会</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">エビ・貝類</td>
                  <td className="p-3 text-left text-g700">2歳以上になってから</td>
                  <td className="p-3 text-left text-g700">日本小児科学会</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">りんご（離乳期）</td>
                  <td className="p-3 text-left text-g700">生のまま、すりおろしただけの状態では与えず、やわらかくなるまで加熱する</td>
                  <td className="p-3 text-left text-g700">こども家庭庁 食材整理表</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">保育施設向けの食材整理表は、もち、白玉団子、乾いたナッツ・豆類、ミニトマト、ぶどう、さくらんぼ、個装チーズ、うずらの卵、アメ類・ラムネ、いか、こんにゃくを「使用を避ける食材」に挙げています。近年の重大事故は、離乳期の子どもが「りんご」「パン」を食べたときに多いとも書かれています。</p>
          <p className="text-sm text-g700 mb-3">大きさの目安として、3歳児の口の最大の大きさは39mm、口からのどの奥までの長さは51mmとされています。保育施設向けのガイドラインの参考例では、球形なら直径4.5cm以下、球形でない物は直径3.8cm以下の食べ物が危険とされ、1cm程度の物でも、奥歯で十分にすりつぶせない年齢では危険が大きいと書かれています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/00e5f449-1881-4782-aa44-aa29dcfc172e/0524f537/20210305_child_safety_actions_review_meetings_2021_doc_02_2.pdf", "消費者庁「令和2年度 子どもの事故防止の取組実績」（2021年3月5日・PDF）")}、{a("https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20230124/", "消費者庁 Vol.617（2023年1月）")}、{a("https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20240122/", "消費者庁 Vol.644（2024年1月）")}、{a("https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20260130/", "消費者庁 2026年1月30日の配信")}、{a("https://cdr.cfa.go.jp/contents/2024/05/", "こども家庭庁 CDR「食品によるこどもの窒息事故 防ぐための工夫とは？」")}、{a("https://www.jpeds.or.jp/?p=50123", "日本小児科学会「食品による窒息 子どもを守るためにできること」")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/787dd8a4-3b44-4eed-a661-b9d0729f70c9/7b13cf0d/20260126_policies_child-safety_effort_tsuchi_42.pdf", "こども家庭庁「教育・保育施設等における誤嚥事故防止のための食材整理表」（PDF）")}、{a("https://mchbook.cfa.go.jp/pdf/item_3_3.pdf", "こども家庭庁 母子健康手帳情報支援サイト（PDF）")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/03f45df9-97e1-4016-b0c3-8496712699a3/39b6fd36/20230607_policies_child-safety_effort_guideline_02.pdf", "「教育・保育施設等における事故防止及び事故発生時の対応のためのガイドライン」（2016年3月・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">食べるときに気を付けること</h2>
          <p className="text-sm text-g700 mb-3">保育施設向けのガイドラインは、子どもの年齢・月齢によらず、普段食べている食材でも窒息につながる可能性があると認識して、食事中は継続的に観察するよう求めています。家庭でも参考になる点を当サイトでまとめると、次のとおりです。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・子どもの口に合った量を入れ、飲み込んだことを確かめてから次の一口を入れる</li>
            <li>・汁物などの水分を適切に与える</li>
            <li>・食べている最中に驚かせない。眠くなっていないか、正しく座っているかを確かめる</li>
            <li>・口に食べ物を入れたまま立ったり走ったりさせない（消費者庁）</li>
            <li>・おもちゃで遊んだり動画を見たりしながらの「ながら食べ」をさせない（こども家庭庁CDR）</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/03f45df9-97e1-4016-b0c3-8496712699a3/39b6fd36/20230607_policies_child-safety_effort_guideline_02.pdf", "「教育・保育施設等における事故防止及び事故発生時の対応のためのガイドライン」（2016年3月・PDF）")}、{a("https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20260130/", "消費者庁 2026年1月30日の配信")}、{a("https://cdr.cfa.go.jp/contents/2024/05/", "こども家庭庁 CDR「食品によるこどもの窒息事故 防ぐための工夫とは？」")}。ガイドラインは「ウ 誤嚥（食事中）」の頁（{CHECKED}）</p>
          <h2 className="section-title">のどに詰まったときの対応</h2>
          <p className="text-sm text-g700 mb-3">こども家庭庁の事故防止ハンドブックは、119番通報を周りの人に頼み、すぐに次の方法で詰まった物を取り除くよう説明しています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">対象</th>
                  <th className="p-3 text-left border-b-2 border-blue">方法</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">1歳以上の幼児</td>
                  <td className="p-3 text-left text-g700">まず「背部叩打法」（片手のつけ根で両側の肩甲骨の間を強く迅速にたたく）を行い、取れなければ「腹部突き上げ法」を行う</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">1歳未満の乳児</td>
                  <td className="p-3 text-left text-g700">「背部叩打法」と「胸部突き上げ法」を5回ずつ交互に行う。乳児には腹部突き上げ法は行わない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">反応がなくなった場合</td>
                  <td className="p-3 text-left text-g700">心肺蘇生を始める</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">消防庁は2026年10月、「救急蘇生法の指針 2025（市民用）」に合わせて、背部叩打・腹部突き上げ・胸部突き上げをそれぞれ5回程度繰り返す手順に改めるよう各消防本部に通知しました。乳児の胸部突き上げの部位も「胸の真ん中」に変わっています。古い講習資料には「指2本で」など以前の手順が残っているものがあるため、講習を受けるときは最新の指針に基づくものかを確かめることをお勧めします。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/policies/child-safety-actions/handbook/content-7/", "こども家庭庁 事故防止ハンドブック 応急手当")}、{a("https://www.fdma.go.jp/laws/tutatsu/items/20261023_kyuuki_01.pdf", "消防庁「『救急蘇生法の指針 2025（市民用）』への対応について」（2026年10月23日・PDF）")}、{a("https://www.tfd.metro.tokyo.lg.jp/learning/contents/lifesaving_jou/contents05_3.html", "東京消防庁 電子学習室「腹部突き上げ法」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.e-stat.go.jp/stat-search/files?stat_infid=000040316543", "人口動態統計 2024年 下巻 死亡 第1表-1（e-Stat）")}、{a("https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20240122/", "消費者庁 Vol.644（2024年1月）")}、{a("https://www.cfa.go.jp/policies/child-safety-actions/handbook/content-7/", "こども家庭庁 事故防止ハンドブック 応急手当")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/goin-boushi/" className="btn-primary">子どもの誤飲を防ぐには</Link>
              <Link href="/knowledge/yakedo-boushi/" className="btn-accent">子どものやけどを防ぐには</Link>
              <Link href="/knowledge/smartphone-ikuji/" className="btn-primary">スマホ育児</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
