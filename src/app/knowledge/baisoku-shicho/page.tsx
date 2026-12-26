import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "子どもの倍速視聴｜小中学生の約6割に経験（2024年調査）・理解や記憶への影響の研究と、動画サービスごとの再生速度の設定【2026年12月】",
  description:
    "子どもの倍速視聴について、小中学生・10代の経験率の調査、再生速度と理解・記憶の研究（メタ分析を含む）の結果と限界、YouTube・Netflix・TVer・ABEMA・U-NEXTの再生速度の設定を公式ヘルプと論文で整理しました。",
  keywords: ["倍速視聴", "倍速視聴 子供", "倍速視聴 影響", "動画 倍速"],
};

const CHECKED = '2026年12月26日確認';

const faqData = [
  {
    q: "子どもの倍速視聴はどのくらい多いですか？",
    a: "ニフティキッズの2024年の調査では、小学生の58％、中学生の63％が動画を倍速にしたことが「ある」と答えました。サイト訪問者へのアンケートで、全国の代表値ではありません。",
  },
  {
    q: "倍速で見ると頭に入りにくくなりますか？",
    a: "12本の研究をまとめたメタ分析では、倍速で記憶や応用のテストの成績が下がる傾向がありました。一方で差がないとする研究もあり、対象の多くは大学生です。",
  },
  {
    q: "YouTubeの倍速は何倍までですか？",
    a: "YouTubeのヘルプには速度の段階の記載はありませんが、動画を長押しすると2倍速になると書かれています。Premiumの再生速度の自動調整は1.0〜4倍の範囲です（Androidアプリ・英語の動画）。",
  },
  {
    q: "YouTube Kidsで倍速にできますか？",
    a: "YouTube Kidsの公式ヘルプには、再生速度の変更についての記載が見当たりませんでした（2026年12月26日確認）。",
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

export default function BaisokuShichoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "子どもの倍速視聴", datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "子どもの倍速視聴" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">動画</span>
            <span className="tag-pill bg-orange text-white">学習</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どもの倍速視聴：どのくらい広がっているか・影響について分かっていること</h1>
          <p className="text-g600 text-lg">倍速視聴の調査、再生速度と学習の研究、動画サービスごとの設定を、調査の公表資料・論文・各社の公式ヘルプで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">小中学生の約6割が倍速視聴を経験しています。影響の研究は大学生が中心です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・ニフティキッズの調査では小学生58％・中学生63％が倍速にしたことが「ある」と回答しています（2024年）。</li>
              <li>・メタ分析では倍速で記憶のテストの成績が下がる傾向でしたが、差がないとする研究もあります。</li>
              <li>・子どもを対象にした研究は少なく、影響ははっきりしていません。</li>
            </ul>
          </div>

          <h2 className="section-title">子どもの倍速視聴はどのくらい広がっているか</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">調査</th>
                  <th className="p-3 text-left border-b-2 border-blue">対象</th>
                  <th className="p-3 text-left border-b-2 border-blue">倍速視聴の経験</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">ニフティキッズ（2024年2〜3月）</td>
                  <td className="p-3 text-left text-g700">ニフティキッズを訪れた小中学生など 1,733人</td>
                  <td className="p-3 text-left text-g700">小学生58％・中学生63％が「ある」（全体60％）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">モバイル社会研究所（2024年2月）</td>
                  <td className="p-3 text-left text-g700">全国15〜79歳で動画を見る人 5,530人</td>
                  <td className="p-3 text-left text-g700">15〜19歳 男性69.1％・女性69.8％（全体54.1％）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">クロス・マーケティング（2024年3月）</td>
                  <td className="p-3 text-left text-g700">全国20〜69歳 1,100人</td>
                  <td className="p-3 text-left text-g700">経験あり 47.0％（3年前から12.6ポイント増）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">ニフティキッズの調査は自社サイトの訪問者へのアンケートで、回答者の82％が女性です。全国の小中学生を代表する数字ではありません。倍速にしたことがある人のうち69％が、YouTubeの動画を倍速にしていました。小中学生の倍速視聴を学校段階ごとに調べた公的な調査は確認できませんでした。</p>
          <p className="text-sm text-g700 mb-3">こども家庭庁の令和7年度調査では、インターネットで動画を見ている割合が小学生（10歳以上）88.8％、中学生92.0％、高校生95.3％で、平日1日のインターネットの利用時間は青少年全体で約5時間27分でした（動画だけの時間は集計されていません）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://kids.nifty.com/parent/research/ent_20240401/", "ニフティキッズ 調査（2024年4月11日）")}、{a("https://www.moba-ken.jp/project/lifestyle/20240924.html", "NTTドコモ モバイル社会研究所（2024年9月24日・図のCSV）")}、{a("https://www.cross-m.co.jp/news/release/20240306", "クロス・マーケティング「動画の倍速視聴に関する調査（2024年）」")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」概要（PDF）")}。モバイル社会研究所の値は公開されている図のCSVの値です（{CHECKED}）</p>
          <h2 className="section-title">倍速で見ると理解や記憶は落ちるのか</h2>
          <p className="text-sm text-g700 mb-3">講義動画などの再生速度と学習の関係は、主に大学生を対象に研究されています。結果は研究によって分かれています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">研究</th>
                  <th className="p-3 text-left border-b-2 border-blue">対象・方法</th>
                  <th className="p-3 text-left border-b-2 border-blue">結果</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Huang ほか 2025（メタ分析）</td>
                  <td className="p-3 text-left text-g700">12本の論文をまとめて分析</td>
                  <td className="p-3 text-left text-g700">倍速にすると認知的な負担が増え、記憶（保持）と応用（転移）のテストの成績、学習の満足度が下がる傾向</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">長濱・森田 2017</td>
                  <td className="p-3 text-left text-g700">大学生75人・1倍／1.5倍／2倍</td>
                  <td className="p-3 text-left text-g700">速度の違いは学習効果に影響しなかった。主観的には1.5倍が最も支持された</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Kıyak ほか 2023</td>
                  <td className="p-3 text-left text-g700">医学生60人・1倍／2倍</td>
                  <td className="p-3 text-left text-g700">直後と1週間後のテストで有意な差はなかった</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Murphy ほか 2023</td>
                  <td className="p-3 text-left text-g700">若い成人と高齢者</td>
                  <td className="p-3 text-left text-g700">若い成人は速度を上げても記憶の低下が有意でなく、高齢者では低下した</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">メタ分析の著者は、対象の研究の大半が大学生で、子どもを対象にした研究は1件だけだったこと、出版の偏りの可能性があることを限界として挙げています。<strong>小中学生が倍速で見たときの影響は、まだはっきり分かっていません。</strong>娯楽の動画と学習の動画でも、求められる理解の深さは異なります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://pubmed.ncbi.nlm.nih.gov/40918288/", "Huang ほか（Front Psychol 2025・メタ分析）")}、{a("https://www.jstage.jst.go.jp/article/jjet/40/4/40_40062/_article/-char/ja/", "長濱・森田（日本教育工学会論文誌 2017）")}、{a("https://pubmed.ncbi.nlm.nih.gov/36931309/", "Kıyak ほか（Med Teach 2023）")}、{a("https://pubmed.ncbi.nlm.nih.gov/37017554/", "Murphy ほか（Memory 2023）")}（{CHECKED}）</p>
          <h2 className="section-title">動画サービスごとの再生速度の設定</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">サービス</th>
                  <th className="p-3 text-left border-b-2 border-blue">設定の場所・条件（各社ヘルプ）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">YouTube</td>
                  <td className="p-3 text-left text-g700">動画の設定アイコン→「速度」（スマートフォンは「再生速度」）。動画を長押しすると2倍速。一部のテレビ・ストリーミング機器では変更できない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">YouTube Premium</td>
                  <td className="p-3 text-left text-g700">Androidアプリで英語の動画を見る場合に、再生速度の自動調整（1.0〜4倍の範囲で基準を選べる）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Netflix</td>
                  <td className="p-3 text-left text-g700">ブラウザとスマートフォン・タブレットのアプリで変更できる。キャスト・ミラーリング中やブラウザの広告つきプランでは使えない。2020年の発表では0.5〜1.5倍で、作品ごとに通常の速度に戻る</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">TVer</td>
                  <td className="p-3 text-left text-g700">パソコン・スマートフォン・タブレット・一部のテレビアプリで「×1.0」から変更。対応していない番組もある</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">ABEMA</td>
                  <td className="p-3 text-left text-g700">アプリは歯車→「倍速再生設定」。リアルタイム配信では変更できない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">U-NEXT</td>
                  <td className="p-3 text-left text-g700">画面左下の速度のマーク→「再生速度」。マークが表示されない機器では変更できない</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">YouTube Kidsのヘルプには、再生速度の変更についての記載が見当たりませんでした。各サービスの速度の段階や上限は、ヘルプに書かれていないものが多く、アプリの更新で変わることがあります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtube/answer/7509567?hl=ja", "YouTubeヘルプ（再生速度）")}、{a("https://support.google.com/youtube/answer/6308116?hl=ja", "YouTubeヘルプ（Premium の特典）")}、{a("https://help.netflix.com/ja/node/116584", "Netflixヘルプ（再生速度）")}、{a("https://about.netflix.com/ja/news/player-control-tests", "Netflix（2019年10月28日・2020年7月31日更新）")}、{a("https://help.tver.jp/hc/ja/articles/5106664840857", "TVerヘルプ（倍速再生）")}、{a("https://help.abema.tv/hc/ja/articles/31030993604377", "ABEMAヘルプ（再生速度）")}、{a("https://help.unext.jp/guide/detail/high-speed-playback", "U-NEXTヘルプ（倍速再生）")}（{CHECKED}）</p>
          <h2 className="section-title">家庭で話し合いたいこと</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>学習の動画は、まず通常の速度で</strong>：分からないところで止めたり戻したりする方が、内容の理解につながりやすいと考えられます。</li>
            <li>・<strong>目的で使い分ける</strong>：調査では、スポーツ・ダンス・楽器・英語など、身につけたい内容はむしろ遅くして見たいという回答もありました（クロス・マーケティングの調査・20〜69歳）。</li>
            <li>・<strong>倍速は時間の節約になっても、視聴時間の上限は別に決める</strong>：倍速で本数が増えると、見る時間は減らないことがあります。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">この節は、上の研究と調査をもとにした当サイトの整理で、効果を保証するものではありません。視聴時間の管理は「YouTubeの時間制限」で手順を紹介しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cross-m.co.jp/news/release/20240306", "クロス・マーケティング「動画の倍速視聴に関する調査（2024年）」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://kids.nifty.com/parent/research/ent_20240401/", "ニフティキッズ 調査（2024年4月11日）")}、{a("https://pubmed.ncbi.nlm.nih.gov/40918288/", "Huang ほか（Front Psychol 2025・メタ分析）")}、{a("https://support.google.com/youtube/answer/7509567?hl=ja", "YouTubeヘルプ（再生速度）")}、{a("https://support.google.com/youtube/answer/6308116?hl=ja", "YouTubeヘルプ（Premium の特典）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/youtube-jikan-seigen/" className="btn-primary">YouTubeの時間制限</Link>
              <Link href="/knowledge/short-douga-izon/" className="btn-accent">ショート動画依存</Link>
              <Link href="/knowledge/smartphone-nou/" className="btn-primary">スマホ脳</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
