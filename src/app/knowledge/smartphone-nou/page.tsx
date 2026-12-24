import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "スマホ脳とは？本の内容と子どもへの影響｜集中力・成績・学校での禁止を、研究と全国学力調査の数字で確かめる【2026年12月】",
  description:
    "「スマホ脳」は精神科医アンデシュ・ハンセン氏の本のタイトルで、病名ではありません。集中力への影響、SNS・動画の時間と小学生の正答率、学校でのスマホ禁止の3点を、22の研究の分析や2026年度の全国学力調査などと照らして整理しました。",
  keywords: ["スマホ脳", "スマホ脳 とは", "スマホ脳 子ども", "スマホ 脳への影響"],
};

const CHECKED = '2026年12月25日確認';

const faqData = [
  {
    q: "スマホ脳は治りますか？",
    a: "病名ではないため、「治る」という基準はありません。使い方を減らせず、睡眠や登校に影響が出ているときは、学校のスクールカウンセラーや、都道府県などの精神保健福祉センター、小児科に相談してください。",
  },
  {
    q: "子どもに読ませてもよい本ですか？",
    a: "対象年齢は、出版社のページでは確認できませんでした。強い表現の見出しがあるため、小学生には、保護者が先に読んで必要なところを話す方法をお勧めします。",
  },
  {
    q: "スマホを取り上げた方がよいですか？",
    a: "全国学力調査では、スマホなどを持っていない子どもの正答率は、使う時間が2時間未満の子どもより低い結果でした。取り上げるより、置き場所と終わりの時刻を決める方が続けやすいと考えます。",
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

export default function SmartphoneNouPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "スマホ脳", datePublished: '2026-12-25', dateModified: '2026-12-25', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "スマホ脳" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">スマホ</span>
            <span className="tag-pill bg-orange text-white">保護者向け</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">スマホ脳とは：本の内容と、子どもへの影響で分かっていること</h1>
          <p className="text-g600 text-lg">『スマホ脳』の概要と、子どもへの影響について分かっていること・分かっていないことを、出版社の情報、論文、国の調査で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">2020年に日本語版が出た本のタイトルです。病名ではありません</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・スマホがそばにあると気が散りやすいという点は、22の研究をまとめた分析が支持しています。</li>
              <li>・SNSや動画の時間が長い小学生ほど正答率は低い傾向ですが、原因とまではいえません。</li>
              <li>・まずは、宿題のときにスマホを別の部屋に置くことから始められます。</li>
            </ul>
          </div>

          <h2 className="section-title">「スマホ脳」は本のタイトルで、病名ではない</h2>
          <p className="text-sm text-g700 mb-3">『スマホ脳』は、スウェーデンの精神科医アンデシュ・ハンセン氏の本です。日本語版は久山葉子氏の訳で、2020年11月に新潮新書から出ました。医師が診断に使う病名ではありません。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">著者</td>
                  <td className="p-3 text-left text-g700">アンデシュ・ハンセン（精神科医）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">訳者</td>
                  <td className="p-3 text-left text-g700">久山葉子</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">発売日</td>
                  <td className="p-3 text-left text-g700">2020年11月18日</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ページ数・価格</td>
                  <td className="p-3 text-left text-g700">256ページ・1,078円（税込）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">構成</td>
                  <td className="p-3 text-left text-g700">まえがきと全10章</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">出版社は、睡眠障害、うつ、記憶力や集中力、学力の低下、依存といった問題を、研究をもとに取り上げた本だと紹介しています。人間の脳はデジタル社会に適応していない、というのが中心となる主張です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.shinchosha.co.jp/book/610882/", "新潮社『スマホ脳』")}（{CHECKED}）</p>
          <h2 className="section-title">子どもに関する内容は主に第7章</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">章</th>
                  <th className="p-3 text-left border-b-2 border-blue">章の題</th>
                  <th className="p-3 text-left border-b-2 border-blue">保護者に関わる見出しの例</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">第3章</td>
                  <td className="p-3 text-left text-g700">スマホは私たちの最新のドラッグである</td>
                  <td className="p-3 text-left text-g700">IT企業トップは子供にスマホを与えない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">第4章</td>
                  <td className="p-3 text-left text-g700">集中力こそ現代社会の貴重品</td>
                  <td className="p-3 text-left text-g700">サイレントモードでもスマホは私たちの邪魔をする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">第5章</td>
                  <td className="p-3 text-left text-g700">スクリーンがメンタルヘルスや睡眠に与える影響</td>
                  <td className="p-3 text-left text-g700">ブルーライトの闇</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">第7章</td>
                  <td className="p-3 text-left text-g700">バカになっていく子供たち</td>
                  <td className="p-3 text-left text-g700">幼児には向かないタブレット学習／スマホ追放で成績アップ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">第8章</td>
                  <td className="p-3 text-left text-g700">運動というスマートな対抗策</td>
                  <td className="p-3 text-left text-g700">子供でも大人でも、運動がストレスを予防する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">強い言葉の見出しが多い本です。次の節では、よく話題になる3つの点を、ほかの研究や調査の結果と並べて確かめます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.shinchosha.co.jp/book/610882/", "新潮社『スマホ脳』")}。章題と見出しは出版社が公開している目次から引用。この記事は目次と公開情報をもとにしており、本文の要約ではありません（{CHECKED}）</p>
          <h2 className="section-title">確認1：スマホがあるだけで集中しにくくなるか</h2>
          <p className="text-sm text-g700 mb-3">この点には、支持する研究があります。2023年に発表された分析は、22の研究をまとめ、スマホの使用や、そばにあることが、記憶や注意などの成績に全体として悪い影響を与えると報告しました。</p>
          <p className="text-sm text-g700 mb-3">ただし、影響の大きさは調べる能力や国によってばらつきがあり、著者らはさらに研究が必要だとしています。「脳が壊れる」という意味ではなく、「気が散りやすくなる」と受け止めるのが適切です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://pubmed.ncbi.nlm.nih.gov/37754029/", "Böttger ほか（2023年）「Does the Brain Drain Effect Really Exist? A Meta-Analysis」")}。日本語は当サイトの要約。最後の文は当サイトの見解です（{CHECKED}）</p>
          <h2 className="section-title">確認2：利用時間が長いと成績が下がるか</h2>
          <p className="text-sm text-g700 mb-3">2026年度の全国学力・学習状況調査で、平日にSNSや動画視聴などをする時間と、小学6年生の平均正答率を比べた結果です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">1日の時間</th>
                  <th className="p-3 text-left border-b-2 border-blue">小学生の割合</th>
                  <th className="p-3 text-left border-b-2 border-blue">国語</th>
                  <th className="p-3 text-left border-b-2 border-blue">算数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">4時間以上</td>
                  <td className="p-3 text-left text-g700">21.7％</td>
                  <td className="p-3 text-left text-g700">52.9％</td>
                  <td className="p-3 text-left text-g700">47.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">3時間以上4時間未満</td>
                  <td className="p-3 text-left text-g700">15.6％</td>
                  <td className="p-3 text-left text-g700">58.1％</td>
                  <td className="p-3 text-left text-g700">52.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2時間以上3時間未満</td>
                  <td className="p-3 text-left text-g700">19.9％</td>
                  <td className="p-3 text-left text-g700">62.0％</td>
                  <td className="p-3 text-left text-g700">57.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1時間以上2時間未満</td>
                  <td className="p-3 text-left text-g700">20.9％</td>
                  <td className="p-3 text-left text-g700">65.2％</td>
                  <td className="p-3 text-left text-g700">61.0％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">30分以上1時間未満</td>
                  <td className="p-3 text-left text-g700">11.1％</td>
                  <td className="p-3 text-left text-g700">67.5％</td>
                  <td className="p-3 text-left text-g700">63.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">30分未満</td>
                  <td className="p-3 text-left text-g700">5.8％</td>
                  <td className="p-3 text-left text-g700">70.7％</td>
                  <td className="p-3 text-left text-g700">68.6％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">スマホなどを持っていない</td>
                  <td className="p-3 text-left text-g700">4.5％</td>
                  <td className="p-3 text-left text-g700">64.1％</td>
                  <td className="p-3 text-left text-g700">60.7％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">時間が長い子どもほど正答率が低い傾向があります。一方で、スマホなどを持っていない子どもの正答率は、使う時間が2時間未満の子どもより低い結果でした。スマホを持たせなければ成績が上がる、とはいえません。</p>
          <p className="text-sm text-g700 mb-3">この結果は2つの数字の関係を示すもので、時間の長さが成績を下げた原因だと証明するものではありません。同じ調査では、ICT機器で文章を作る、情報を集めるといった自信がある子どもほど、正答率が高い傾向も出ています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.nier.go.jp/26chousakekkahoukoku/report/data/26summary_shitumon.pdf", "国立教育政策研究所「令和8年度 全国学力・学習状況調査」質問調査の結果（PDF）")}。スマホのほか、テレビ・ゲーム機・パソコンなどで見る時間を含み、学習やゲームの時間は除きます（{CHECKED}）</p>
          <h2 className="section-title">確認3：学校でスマホを禁止すると改善するか</h2>
          <p className="text-sm text-g700 mb-3">結果が分かれている点です。イギリスの中等学校30校、12〜15歳の1,227人を調べた2025年の研究では、校内での使用を制限する学校と認める学校で、心の健康の点数に差は確認されませんでした。</p>
          <p className="text-sm text-g700 mb-3">制限する学校では、校内で使う時間は約40分短くなりました。しかし、平日全体や週末の利用時間には差が確認されませんでした。学校のルールだけでなく、家庭での使い方も合わせて考える必要があるといえます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://pubmed.ncbi.nlm.nih.gov/40213498/", "Goodyear ほか（2025年）SMART Schools 研究")}。約40分は、論文の0.67時間を当サイトで換算。最後の文は当サイトの見解です（{CHECKED}）</p>
          <h2 className="section-title">家庭で今日からできること</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>宿題のとき</strong>：スマホを別の部屋に置く。机の上で裏返すだけにしない</li>
            <li>・<strong>通知</strong>：必要な相手だけにして、ほかは切る</li>
            <li>・<strong>寝るとき</strong>：寝室に持ち込まない。充電はリビングでする</li>
            <li>・<strong>外遊びや運動</strong>：先に予定に入れ、残った時間でスマホを使う</li>
            <li>・<strong>大人も同じにする</strong>：食事の間は、家族全員がスマホを置く</li>
          </ul>
          <p className="text-sm text-g700 mb-3">全部を一度に始めるより、宿題のときの置き場所から始めるのがお勧めです。確認1の研究と、最も結び付きやすい対策だからです。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://pubmed.ncbi.nlm.nih.gov/37754029/", "Böttger ほか（2023年）「Does the Brain Drain Effect Really Exist? A Meta-Analysis」")}、{a("https://www.shinchosha.co.jp/book/610882/", "新潮社『スマホ脳』")}。一覧は資料を参考にした当サイトの提案です（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.shinchosha.co.jp/book/610882/", "新潮社『スマホ脳』")}、{a("https://www.nier.go.jp/26chousakekkahoukoku/report/data/26summary_shitumon.pdf", "国立教育政策研究所「令和8年度 全国学力・学習状況調査」質問調査の結果（PDF）")}。回答のうち相談先と勧め方は当サイトの見解です（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/smartphone-neru-mae/" className="btn-primary">寝る前のスマホ</Link>
              <Link href="/knowledge/short-douga-izon/" className="btn-accent">ショート動画依存</Link>
              <Link href="/knowledge/smartphone-izon-app/" className="btn-primary">スマホ依存対策アプリ</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
