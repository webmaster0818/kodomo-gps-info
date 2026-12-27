import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "子どものやけどを防ぐには？5歳以下1,700人が搬送・1歳が最多（東京消防庁・5年間）｜原因は味噌汁・お茶・ポットの順、家電の注意点と冷やす時間を公的資料で確認【2026年12月】",
  description:
    "東京消防庁管内では5年間に5歳以下の1,700人がやけどで救急搬送され、1歳が708人で最多でした。原因の順位、電気ケトル・炊飯器・ヘアアイロンの注意喚起、場面ごとの防止策、低温やけどの目安、冷やす時間を公的資料で整理しました。",
  keywords: ["やけど 防止", "子供 やけど 防止", "やけど 子供 原因", "電気ケトル やけど 子供"],
};

const CHECKED = '2026年12月27日確認';

const faqData = [
  {
    q: "子どものやけどは何歳に多いですか？",
    a: "東京消防庁管内の2021〜2025年の救急搬送では、1歳が708人で最も多く、0歳が441人で続きます。",
  },
  {
    q: "子どものやけどの原因で多いものは何ですか？",
    a: "0〜5歳では、味噌汁・スープ（291人）、お茶・コーヒー類（217人）、ポット・魔法瓶（180人）の順でした（東京消防庁・2021〜2025年）。",
  },
  {
    q: "やけどは何分くらい冷やせばよいですか？",
    a: "こども家庭庁は10分から20分以上、東京消防庁は痛みが和らぐまで10〜20分程度としています。範囲が広いときは体温が下がりすぎないよう注意が必要です。",
  },
  {
    q: "低温やけどは何度で起きますか？",
    a: "消費者庁は、44℃で3〜4時間、46℃で30分〜1時間、50℃で2〜3分を皮膚が損傷を受ける目安としています。",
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

export default function YakedoBoushiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "子どものやけどを防ぐには", datePublished: '2026-12-27', dateModified: '2026-12-27', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "子どものやけどを防ぐには" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">やけど</span>
            <span className="tag-pill bg-orange text-white">事故防止</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どものやけどを防ぐには：原因・防止策・手当て</h1>
          <p className="text-g600 text-lg">子どものやけどについて、救急搬送の件数と原因、家電の注意喚起、場面ごとの防止策、低温やけどの目安、手当ての方法を公的資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">やけどは1歳に最も多く、原因の多くは食卓の熱い汁物と飲み物です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・東京消防庁管内では2021〜2025年に5歳以下の1,700人がやけどで搬送され、1歳が708人で最多でした。</li>
              <li>・原因は味噌汁・スープ、お茶・コーヒー類、ポット・魔法瓶の順です。熱い物はテーブルの中央に置き、抱っこしたまま扱わないことが勧められています。</li>
              <li>・やけどをしたらすぐに10〜20分程度冷やし、範囲が広いときや顔のやけどはすぐに救急車を呼びます。</li>
            </ul>
          </div>

          <h2 className="section-title">5歳以下の1,700人がやけどで救急搬送（東京消防庁・5年間）</h2>
          <p className="text-sm text-g700 mb-3">東京消防庁管内では、2021年から2025年までの5年間に、5歳以下の子ども1,700人がやけどで救急車で運ばれています。最も多いのは1歳で、つかまり立ちや歩き始めの時期と重なります。</p>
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
                  <td className="p-3 text-left text-g700">441人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">1歳</td>
                  <td className="p-3 text-left text-g700"><strong>708人</strong></td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2歳</td>
                  <td className="p-3 text-left text-g700">209人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">3歳</td>
                  <td className="p-3 text-left text-g700">159人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">4歳</td>
                  <td className="p-3 text-left text-g700">93人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">5歳</td>
                  <td className="p-3 text-left text-g700">90人</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">2023年の乳幼児（5歳以下）の日常生活事故では、やけどで搬送された358人のうち20.4％が入院が必要な中等症以上でした。転ぶ（10.3％）・落ちる（12.4％）などの事故より割合が高く、事故の種類別ではおぼれる事故（58.1％）に次いで高い割合です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.tfd.metro.tokyo.lg.jp/lfe/nichijo/stop_child.html", "東京消防庁「STOP！こどもの事故」")}、{a("https://www.tfd.metro.tokyo.lg.jp/content/000064834.pdf", "東京消防庁「STOP！こどもの事故」冊子（PDF）")}、{a("https://www.tfd.metro.tokyo.lg.jp/content/000063566.pdf", "東京消防庁「救急搬送データから見る日常生活事故の実態 令和5年」（PDF）")}。冊子10頁のグラフ・令和5年の報告書 28頁 図3-5。年齢別の数値はグラフを当サイトで読み取ったもの（{CHECKED}）</p>
          <h2 className="section-title">やけどの原因：味噌汁・スープ、お茶・コーヒー、ポットの順</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">順位</th>
                  <th className="p-3 text-left border-b-2 border-blue">原因</th>
                  <th className="p-3 text-left border-b-2 border-blue">搬送人員（0〜5歳・2021〜2025年）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">1</td>
                  <td className="p-3 text-left text-g700">味噌汁・スープ</td>
                  <td className="p-3 text-left text-g700">291人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2</td>
                  <td className="p-3 text-left text-g700">お茶・コーヒー類</td>
                  <td className="p-3 text-left text-g700">217人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">3</td>
                  <td className="p-3 text-left text-g700">ポット・魔法瓶</td>
                  <td className="p-3 text-left text-g700">180人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">4</td>
                  <td className="p-3 text-left text-g700">熱湯</td>
                  <td className="p-3 text-left text-g700">168人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">5</td>
                  <td className="p-3 text-left text-g700">食器類</td>
                  <td className="p-3 text-left text-g700">126人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">6</td>
                  <td className="p-3 text-left text-g700">鍋</td>
                  <td className="p-3 text-left text-g700">106人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">7</td>
                  <td className="p-3 text-left text-g700">カップ麺</td>
                  <td className="p-3 text-left text-g700">100人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">8</td>
                  <td className="p-3 text-left text-g700">メン類</td>
                  <td className="p-3 text-left text-g700">63人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">9</td>
                  <td className="p-3 text-left text-g700">アイロン</td>
                  <td className="p-3 text-left text-g700">28人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">9</td>
                  <td className="p-3 text-left text-g700">電気炊飯器</td>
                  <td className="p-3 text-left text-g700">28人</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">上位は、テーブルに置いた熱い飲み物や汁物を子どもが引き寄せたり、こぼしたりする事故です。消費者庁にも、子どもの手が届かないよう奥に置いていた味噌汁を、ランチョンマットを引っ張ってこぼした事例（0歳11か月・通院）が寄せられています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.tfd.metro.tokyo.lg.jp/content/000064834.pdf", "東京消防庁「STOP！こどもの事故」冊子（PDF）")}、{a("https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20230208/", "消費者庁 Vol.618（2023年2月）")}。冊子11頁のグラフを当サイトで読み取り（{CHECKED}）</p>
          <h2 className="section-title">家電によるやけどの注意喚起</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">製品</th>
                  <th className="p-3 text-left border-b-2 border-blue">分かっていること</th>
                  <th className="p-3 text-left border-b-2 border-blue">出典</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">電気ケトル・ポット・炊飯器</td>
                  <td className="p-3 text-left text-g700">2010年12月〜2017年10月に0〜14歳の事故が375件。うち2歳以下が289件（約8割）。中等症・重症の割合は電気ケトル等で23.2％、炊飯器で8.2％</td>
                  <td className="p-3 text-left text-g700">消費者庁（2017年）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">炊飯器・ポット・ケトル・スチーム式加湿器の蒸気</td>
                  <td className="p-3 text-left text-g700">0〜5歳の事故が56件（2016年度以降）。蒸気は数秒触れただけでやけどのおそれ。蒸気口の真上が99℃になった製品があった</td>
                  <td className="p-3 text-left text-g700">国民生活センター（2021年）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">ヘアアイロン</td>
                  <td className="p-3 text-left text-g700">2019年度以降43件のうち約7割（30件）が0〜2歳。電源を切ってから71℃以下に下がるまで平均10分36秒、最長17分51秒</td>
                  <td className="p-3 text-left text-g700">国民生活センター（2024年）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">暖房器具（ストーブ・こたつ・加湿器・湯たんぽなど）</td>
                  <td className="p-3 text-left text-g700">6歳以下の事故357件のうち240件がやけど。11月から増え、12月・1月がピーク</td>
                  <td className="p-3 text-left text-g700">消費者庁（2016年）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">転倒しても湯がこぼれにくい構造のケトルでも、ロックをかけていなかったためにこぼれた事例があります（消費者庁）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.caa.go.jp/policies/policy/consumer_safety/release/pdf/consumer_safety_release_171213_0002.pdf", "消費者庁「炊飯器や電気ケトル等による、乳幼児のやけど事故に御注意ください」（2017年12月13日・PDF）")}、{a("https://www.kokusen.go.jp/news/data/n-20210902_3.html", "国民生活センター「家電から出る蒸気による乳幼児のやけどにご注意！」（2021年9月2日）")}、{a("https://www.kokusen.go.jp/pdf/n-20210902_3.pdf", "同 報告書（PDF）")}、{a("https://www.kokusen.go.jp/pdf/n-20240807_1.pdf", "国民生活センター「ヘアアイロンによる子どものやけどに注意！」（2024年8月7日・PDF）")}、{a("https://www.caa.go.jp/policies/policy/consumer_safety/release/pdf/161122kouhyou_2.pdf", "消費者庁 暖房器具等による子どもの事故の注意喚起（2016年11月22日・PDF）")}、{a("https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20240207/", "消費者庁 2024年2月7日の配信")}（{CHECKED}）</p>
          <h2 className="section-title">場面ごとの防止策（こども家庭庁）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">場面</th>
                  <th className="p-3 text-left border-b-2 border-blue">注意ポイント</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">お茶・味噌汁・カップ麺（0〜2歳くらい）</td>
                  <td className="p-3 text-left text-g700">テーブルに置くときは中央に置き、子どもを抱っこしたまま扱わない。テーブルクロスやランチョンマットは使わない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">電気ケトル・ポット・炊飯器・ウォーターサーバー（0〜2歳くらい）</td>
                  <td className="p-3 text-left text-g700">倒れても中身がこぼれない製品を選び、コードを含めて手の届かない場所に置く。ウォーターサーバーはチャイルドロックを確実にかける</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">暖房器具・スチーム式加湿器（0〜2歳くらい）</td>
                  <td className="p-3 text-left text-g700">床に置く暖房器具は安全柵などで囲む。湯たんぽや電気カーペットは長時間使わない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">調理器具・アイロン</td>
                  <td className="p-3 text-left text-g700">鍋やフライパンの取っ手は奥に向け、キッチンにゲートを付ける。アイロン・ヘアアイロンの使用中は子どもを近づけない</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">浴室では、給湯器の設定温度が48度になっていて2歳の子がやけどを負った事例が消費者庁に寄せられています。東京都は、給湯器の設定温度をあらかじめ調整し、お湯の温度を必ず確かめるよう呼びかけています。ベビーバスの湯温は38〜40℃が目安で、手の感覚だけでなく湯温計で測るよう消費者庁が勧めています。給湯器の設定温度の推奨値を示した公的資料は、確認した範囲では見つかりませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/policies/child-safety-actions/handbook/content-3", "こども家庭庁 事故防止ハンドブック やけど")}、{a("https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20220208/", "消費者庁 2022年2月8日の配信")}、{a("https://kodomosafetypj.metro.tokyo.lg.jp/column/vol-013/", "東京都 こどもセーフティプロジェクト コラム vol.013")}、{a("https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20240229/", "消費者庁 2024年2月29日の配信")}（{CHECKED}）</p>
          <h2 className="section-title">低温やけどの温度と時間の目安</h2>
          <p className="text-sm text-g700 mb-3">消費者庁は、皮膚が損傷を受ける温度と時間の目安を、44℃で3〜4時間、46℃で30分〜1時間、50℃で2〜3分としています（NITEは「44℃では3〜4時間以上」）。大人より皮膚の薄い子どもはさらに注意が必要です。湯たんぽ・電気あんか・カイロは長時間同じ場所に当てないようにします。消費者庁によると、低温やけどは水で冷やしても効果がなく、見た目より重症の場合があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.caa.go.jp/policies/policy/consumer_safety/release/pdf/161122kouhyou_2.pdf", "消費者庁 暖房器具等による子どもの事故の注意喚起（2016年11月22日・PDF）")}、{a("https://www.nite.go.jp/data/000004250.pdf", "NITE 製品評価技術基盤機構 資料（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">やけどをしたときの手当て</h2>
          <p className="text-sm text-g700 mb-3">冷やす時間や方法は、資料によって書き方が少しずつ違います。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">出典</th>
                  <th className="p-3 text-left border-b-2 border-blue">冷やし方</th>
                  <th className="p-3 text-left border-b-2 border-blue">受診の目安</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">こども家庭庁 事故防止ハンドブック</td>
                  <td className="p-3 text-left text-g700">すぐに10分から20分以上冷やす。容器にためた水で冷やし、水道水やシャワーを直接当てない。服の上からかかったときは脱がさずに冷やす</td>
                  <td className="p-3 text-left text-g700">全身の広い範囲・顔はすぐに救急車。片足・片腕以上は救急車か至急受診。手のひら以上・水ぶくれは、つぶさずに受診</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">東京消防庁「STOP！こどもの事故」</td>
                  <td className="p-3 text-left text-g700">水道の流水で痛みが和らぐまで10〜20分程度冷やす。衣類ごと冷やす。全身の体温が下がるほど冷やさない</td>
                  <td className="p-3 text-left text-g700">―</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">日本赤十字社</td>
                  <td className="p-3 text-left text-g700">痛みが取れるまで冷やす。水ぶくれはつぶさず、勢いのある水道水を直接当てない。範囲が広いときは10分以上冷やし続けない（体温が下がるため）</td>
                  <td className="p-3 text-left text-g700">―</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">市販の冷却シートはやけどの手当てには使えません（こども家庭庁）。受診するか迷うときは、子ども医療電話相談（#8000）に相談できます。実施時間は都道府県によって異なります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/policies/child-safety-actions/handbook/content-7/", "こども家庭庁 事故防止ハンドブック 応急手当")}、{a("https://www.tfd.metro.tokyo.lg.jp/content/000064834.pdf", "東京消防庁「STOP！こどもの事故」冊子（PDF）")}、{a("https://www.jrc.or.jp/study/safety/burn/", "日本赤十字社「熱傷（やけど）」")}、{a("https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/newpage_55223.html", "厚生労働省「子ども医療電話相談事業（#8000）について」")}。東京消防庁の冊子は13頁（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.tfd.metro.tokyo.lg.jp/content/000064834.pdf", "東京消防庁「STOP！こどもの事故」冊子（PDF）")}、{a("https://www.cfa.go.jp/policies/child-safety-actions/handbook/content-3", "こども家庭庁 事故防止ハンドブック やけど")}、{a("https://www.cfa.go.jp/policies/child-safety-actions/handbook/content-7/", "こども家庭庁 事故防止ハンドブック 応急手当")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/goin-boushi/" className="btn-primary">子どもの誤飲を防ぐには</Link>
              <Link href="/knowledge/kodomo-goen/" className="btn-accent">子供の誤嚥・窒息を防ぐには</Link>
              <Link href="/knowledge/veranda-tenraku-boushi/" className="btn-primary">ベランダからの転落を防ぐには</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
