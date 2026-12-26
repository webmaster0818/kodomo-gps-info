import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "親のスマホ依存｜30〜40代のネット利用は平日225〜229分・子どもへの影響の研究と小児科医会の呼びかけ、見直し方【2026年12月】",
  description:
    "親のスマホ依存について、総務省の調査での30代・40代のネット利用時間、久里浜医療センターの調査での大人の病的使用の割合、親のスマホと子どもの関係を調べた研究、日本小児科医会の呼びかけ、使い方の見直し方を整理しました。",
  keywords: ["親 スマホ依存", "親 スマホ 子供 影響", "親 スマホばかり", "ママ スマホ依存"],
};

const CHECKED = '2026年12月27日確認';

const faqData = [
  {
    q: "子育て世代は1日どのくらいスマホを使っていますか？",
    a: "総務省の令和7年度調査では、平日のモバイルでのネット利用は30代143.0分、40代150.7分でした。パソコンなどを含むネット利用全体は30代225.5分、40代229.2分です。",
  },
  {
    q: "親のスマホは子どもに影響しますか？",
    a: "米国の研究では、親のスマホなどで親子のやり取りが途切れることが多い家庭ほど、子どもの問題行動が多い傾向がありました。ただし双方向の関係も報告されており、原因かどうかは分かっていません。",
  },
  {
    q: "大人のスマホ依存はどのくらいいますか？",
    a: "久里浜医療センターの令和6年度調査では、ネットの病的使用の疑いは全年代で6.2％、30代女性で10.4％、40代女性で6.2％でした。「ネット依存」は正式な診断名ではありません。",
  },
  {
    q: "自分のスマホ依存が心配なときはどこに相談できますか？",
    a: "各都道府県・政令指定都市の精神保健福祉センターや保健所で相談できます。久里浜医療センターはスマホ依存の目安を確かめるテストを公開しています。",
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

export default function OyaSmartphoneIzonPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "親のスマホ依存", datePublished: '2026-12-27', dateModified: '2026-12-27', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "親のスマホ依存" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">保護者</span>
            <span className="tag-pill bg-orange text-white">スマホ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">親のスマホ依存：利用時間の実態と子どもへの影響</h1>
          <p className="text-g600 text-lg">保護者自身のスマホの使い方について、利用時間の統計、大人の病的使用の割合、子どもへの影響の研究、小児科医会の呼びかけを公的資料と論文で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">30〜40代の平日のネット利用は約3時間45分〜50分で、モバイルの時間は前年度より増えています</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・総務省の令和7年度調査で、平日のネット利用は30代225.5分・40代229.2分、モバイルは30代143.0分・40代150.7分でした。</li>
              <li>・久里浜医療センターの令和6年度調査では、30代女性の10.4％にネットの病的使用の疑いがありました。</li>
              <li>・親の機器使用と子どもの問題行動の関連を示す研究がありますが、原因かどうかは分かっていません。</li>
            </ul>
          </div>

          <h2 className="section-title">子育て世代（30代・40代）のネット利用時間は平日約3時間45分〜50分</h2>
          <p className="text-sm text-g700 mb-3">総務省の令和7年度の調査（13〜79歳の1,800人・2025年12月に日記式で記録）で、平日1日のインターネット利用時間の平均です。子育て中かどうかでは集計されていないため、子育て世代に多い30代・40代の値を示します。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年代</th>
                  <th className="p-3 text-left border-b-2 border-blue">ネット利用（平日・全機器）</th>
                  <th className="p-3 text-left border-b-2 border-blue">うちモバイル（平日）</th>
                  <th className="p-3 text-left border-b-2 border-blue">モバイル（休日）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">30代</td>
                  <td className="p-3 text-left text-g700">225.5分（約3時間46分）</td>
                  <td className="p-3 text-left text-g700">143.0分</td>
                  <td className="p-3 text-left text-g700">164.2分</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">40代</td>
                  <td className="p-3 text-left text-g700">229.2分（約3時間49分）</td>
                  <td className="p-3 text-left text-g700">150.7分</td>
                  <td className="p-3 text-left text-g700">184.7分</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">全年代</td>
                  <td className="p-3 text-left text-g700">183.9分</td>
                  <td className="p-3 text-left text-g700">120.5分</td>
                  <td className="p-3 text-left text-g700">―</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">30代・40代のモバイルでのネット利用（平日）は、前年度（令和6年度）の132.7分・126.6分から増えています。40代は男性257.6分・女性199.7分、30代は男性235.1分・女性215.4分でした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/main_content/001079141.pdf", "総務省 情報通信政策研究所「令和7年度 情報通信メディアの利用時間と情報行動に関する調査」報告書（PDF）")}、{a("https://www.soumu.go.jp/iicp/research/results/media_usage-time.html", "同 調査の一覧ページ")}。報告書 16頁（表1-1-1-1）・67頁（参考1）（{CHECKED}）</p>
          <h2 className="section-title">大人にも「ネットの病的使用」の疑い：30代女性で10.4％</h2>
          <p className="text-sm text-g700 mb-3">久里浜医療センターが厚生労働省の補助事業として行った令和6年度の全国調査（10〜80歳・有効回答4,650人）で、8項目の質問のうち5項目以上にあてはまる「インターネットの病的使用の疑い」の割合です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年代</th>
                  <th className="p-3 text-left border-b-2 border-blue">男性</th>
                  <th className="p-3 text-left border-b-2 border-blue">女性</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">30代</td>
                  <td className="p-3 text-left text-g700">5.5％（13/235人）</td>
                  <td className="p-3 text-left text-g700"><strong>10.4％</strong>（29/278人）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">40代</td>
                  <td className="p-3 text-left text-g700">5.7％（19/331人）</td>
                  <td className="p-3 text-left text-g700">6.2％（23/369人）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">全年代（男女計）では6.2％です。同じ報告書は「ネット依存」「SNS依存」は正式な診断名ではないと注記しています。WHOの国際疾病分類（ICD-11）で行動の嗜癖として独立した診断名があるのは、ギャンブル障害とゲーム障害です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ncasa-japan.jp/pdf/document114.pdf", "久里浜医療センター「令和6年度 ネット・ゲーム使用と生活習慣に関する実態調査」報告書（PDF）")}、{a("https://www.who.int/news-room/questions-and-answers/item/addictive-behaviours-gaming-disorder", "WHO「Addictive behaviours: Gaming disorder」Q&A")}。報告書 21頁（表26）・研究要旨。2026年3月10日の修正後の版（{CHECKED}）</p>
          <h2 className="section-title">親のスマホは子どもとのやり取りをどう変えるか</h2>
          <p className="text-sm text-g700 mb-3">親がスマホなどの機器に気を取られて、子どもとのやり取りが途切れることを、研究では「テクノフェレンス」と呼んでいます。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">研究</th>
                  <th className="p-3 text-left border-b-2 border-blue">対象</th>
                  <th className="p-3 text-left border-b-2 border-blue">結果</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">McDaniel・Radesky（Child Development 2018）</td>
                  <td className="p-3 text-left text-g700">米国の170家族（子どもは平均3歳）</td>
                  <td className="p-3 text-left text-g700">ふだんの1日に機器で親子のやり取りが3回以上中断される家庭が48％。自分のスマホの使い方に問題があると答えたのは母親40％・父親32％。母親のテクノフェレンスが多いほど、子どもの問題行動が多い傾向</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">McDaniel・Radesky（Pediatric Research 2018）</td>
                  <td className="p-3 text-left text-g700">0〜5歳の子どもがいる183組の夫婦を6か月追跡</td>
                  <td className="p-3 text-left text-g700">子どもの問題行動が親のストレスを通じて機器の使用を増やし、機器の使用がまた問題行動を予測するという双方向の関係</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Radesky ほか（Pediatrics 2014）</td>
                  <td className="p-3 text-left text-g700">ファストフード店で幼い子どもと食事をする保護者55人を観察</td>
                  <td className="p-3 text-left text-g700">40人が食事中に機器を使い、没頭している保護者ほど子どもに厳しく反応する傾向</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">いずれも米国の研究で、親のスマホが原因だと証明したものではありません。最初の研究は著者自身が、一時点の調査で因果の方向は分からないこと、回答が自己申告であること、効果は全体に小さいことを限界として挙げています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://pmc.ncbi.nlm.nih.gov/articles/PMC5681450/", "McDaniel・Radesky（Child Development 2018・PMC）")}、{a("https://pmc.ncbi.nlm.nih.gov/articles/PMC6185759/", "McDaniel・Radesky（Pediatric Research 2018・PMC）")}、{a("https://pubmed.ncbi.nlm.nih.gov/24616357/", "Radesky ほか（Pediatrics 2014・PubMed）")}（{CHECKED}）</p>
          <h2 className="section-title">小児科医会の呼びかけ</h2>
          <p className="text-sm text-g700 mb-3">日本小児科医会のポスター「スマホに子守りをさせないで！」には、「親がスマホに夢中で、赤ちゃんの興味・関心を無視しています。赤ちゃんの安全に気配りが出来ていません」と書かれています。リーフレットは「お父さんお母さん自身も気をつけて」として、「外でベビーカーを押しながらでも、スマホを見ながらの子育ては子どもから目を離すことになり危険です」と注意を促しています。</p>
          <p className="text-sm text-g700 mb-3">2024年のポスター「デジタル社会の子育て」も、「大人のスマホ漬けは子どもの育ちを妨げます」「親子でスマホから離れた時間をつくりましょう」と呼びかけています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.jpa-web.org/dcms_media/other/smh_poster.pdf", "日本小児科医会「スマホに子守りをさせないで！」ポスター（PDF）")}、{a("https://www.jpa-web.org/dcms_media/other/smh_leaflet.pdf", "同 リーフレット（PDF）")}、{a("http://www.jpa-web.org/dcms_media/other/digital_kosodate2024.pdf", "日本小児科医会「デジタル社会の子育て」ポスター（2024年・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">子どもは親のスマホをどう見ているか</h2>
          <p className="text-sm text-g700 mb-3">NTTドコモの2018年の調査では、食事中にスマホを使う親は62.3％で、小中高生より多い結果でした。親から「親はよくても子どもはダメ」と言われたことがある小学生は42.0％、親のスマホの使い方にもルールを作るべきだと答えた小学生は43.0％でした（中学生31.0％・高校生26.0％）。1社の調査で、8年前のものです。</p>
          <p className="text-sm text-g700 mb-3">食事中のスマホについては「食事中のスマホ」で詳しく紹介しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://cdn.kyodonewsprwire.jp/prwfile/release/M102603/201804173017/_prw_OR1fl_1IXkGhRE.pdf", "NTTドコモ「親と子の食事中のスマホマナー調査」報道用資料（2018年4月16日・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">自分の使い方を見直す方法（当サイトの整理）</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. スマホのスクリーンタイム（iPhone）や Digital Wellbeing（Android）で、自分の1日の利用時間とよく使うアプリを確認する。</li>
            <li>2. 食事中・寝る前・子どもと遊ぶ時間など「スマホを置く時間」を決め、子どものルールと同じものは親も守る。</li>
            <li>3. 通知を減らし、すぐに見なくてよいアプリはホーム画面から外す。</li>
            <li>4. 米国小児科学会は、家族でメディアの使い方の計画（Family Media Plan）を作り、一緒に守ることを勧めています。家族で話し合って決めると、子どもも納得しやすくなります。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">久里浜医療センターはスマホ依存の目安を確かめるテスト（SAS-SV など）を公開しています。仕事や家事・育児に支障が出ているときは、地域の精神保健福祉センターや保健所に相談できます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.aap.org/en/patient-care/media-and-children/", "米国小児科学会（AAP）「Media and Children」")}、{a("https://kurihama.hosp.go.jp/hospital/screening/", "久里浜医療センター「スクリーニングテスト」")}、{a("https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000070789.html", "厚生労働省「依存症対策」")}、{a("https://www.zmhwc.jp/centerlist.html", "全国精神保健福祉センター長会「全国精神保健福祉センター一覧」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.soumu.go.jp/main_content/001079141.pdf", "総務省 情報通信政策研究所「令和7年度 情報通信メディアの利用時間と情報行動に関する調査」報告書（PDF）")}、{a("https://pmc.ncbi.nlm.nih.gov/articles/PMC5681450/", "McDaniel・Radesky（Child Development 2018・PMC）")}、{a("https://www.ncasa-japan.jp/pdf/document114.pdf", "久里浜医療センター「令和6年度 ネット・ゲーム使用と生活習慣に関する実態調査」報告書（PDF）")}、{a("https://www.zmhwc.jp/centerlist.html", "全国精神保健福祉センター長会「全国精神保健福祉センター一覧」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/shokuji-chu-smartphone/" className="btn-primary">食事中のスマホ</Link>
              <Link href="/knowledge/smartphone-ikuji/" className="btn-accent">スマホ育児とは</Link>
              <Link href="/knowledge/smartphone-izon-app/" className="btn-primary">スマホ依存対策アプリ</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
