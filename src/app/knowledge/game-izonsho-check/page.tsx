import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "ゲーム依存症のチェック方法｜公開されている2つのテストの違いと、子どもの相談先【2026年12月】",
  description:
    "ゲーム依存症が心配なときに使える2つのチェックテスト（GAMES test・IGDT-10）の違いと判定の基準を、久里浜医療センターの公開資料で整理しています。家庭で気づきたい様子、若者の調査結果、家族だけでも相談できる窓口も掲載しています。",
  keywords: ["ゲーム依存症 チェック", "ゲーム依存 チェック 子供", "ゲーム障害 チェックテスト", "ゲーム依存症 相談"],
};

const CHECKED = '2026年12月17日確認';

const faqData = [
  {
    q: "何時間ゲームをすると依存症ですか？",
    a: "時間だけでは決まりません。厚生労働省は、自分で調整できないこと、ゲームを最優先にすること、生活に明らかな問題が出てもやめられないことを特徴に挙げています。GAMES testにも平日のゲーム時間の質問がありますが、9問のうちの1つです。",
  },
  {
    q: "小学生でもテストを使えますか？",
    a: "どちらも、本人が答える形式のテストです。若者の全国調査は10歳以上が対象でした。公開ページに対象年齢の記載は見当たらないため、低学年の場合は点数を目安にとどめ、生活の様子をもとに相談してください。",
  },
  {
    q: "5点以上だった場合、すぐに受診が必要ですか？",
    a: "5点以上は「疑い」を示す結果で、診断ではありません。睡眠や登校に影響が出ている場合は、精神保健福祉センターやかかりつけ医に早めに相談してください。",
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

export default function GameIzonshoCheckPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ゲーム依存症のチェック", datePublished: '2026-12-17', dateModified: '2026-12-17', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "ゲーム依存症のチェック" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">ゲーム</span>
            <span className="tag-pill bg-orange text-white">健康</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ゲーム依存症のチェック｜2つのテストの違いと子どもの相談先</h1>
          <p className="text-g600 text-lg">子どものゲーム依存症が心配な保護者向けに、専門の医療機関が公開しているチェックテストと相談先を整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">久里浜医療センターが公開する「GAMES test」と「IGDT-10」で確認できます。どちらも疑いを見つけるためのもので、診断ではありません</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>GAMES test</strong>：9問。5点以上で、ゲーム行動症が疑われます。</li>
              <li>・<strong>IGDT-10</strong>：10問。5点以上で、インターネットゲーム障害の疑いと評価されます。</li>
              <li>・<strong>相談先</strong>：各都道府県と政令指定都市の精神保健福祉センターで、家族も相談できます。</li>
            </ul>
          </div>

          <h2 className="section-title">2つのチェックテストの違い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">GAMES test（ゲームズテスト）</th>
                  <th className="p-3 text-left border-b-2 border-blue">IGDT-10</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">質問の数</td>
                  <td className="p-3 text-left text-g700">9問</td>
                  <td className="p-3 text-left text-g700">10問</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">もとになる基準</td>
                  <td className="p-3 text-left text-g700">WHOの国際疾病分類（ICD-11）の「ゲーム行動症」</td>
                  <td className="p-3 text-left text-g700">米国精神医学会（DSM-5）の「インターネットゲーム障害」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">作られた国</td>
                  <td className="p-3 text-left text-g700">日本</td>
                  <td className="p-3 text-left text-g700">ハンガリー（日本語版は久里浜医療センターが翻訳）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">答え方</td>
                  <td className="p-3 text-left text-g700">「はい」「いいえ」と、平日のゲーム時間</td>
                  <td className="p-3 text-left text-g700">「全くなかった」「ときどきあった」「よくあった」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">対象の期間</td>
                  <td className="p-3 text-left text-g700">過去12か月</td>
                  <td className="p-3 text-left text-g700">過去12か月</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">疑いとされる点数</td>
                  <td className="p-3 text-left text-g700">5点以上</td>
                  <td className="p-3 text-left text-g700">5点以上（質問9と10は、合わせて1点）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">子どもに初めて使う場合は、質問が少なく、「はい」「いいえ」で答えられるGAMES testのほうが取り組みやすいと考えられます（当サイトの見解）。質問文と点数の計算は、久里浜医療センターのページで確認できます。当サイトには質問文を転載していません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://kurihama.hosp.go.jp/hospital/screening/games-test.html", "久里浜医療センター「ゲームズテスト（GAMES test）」")}、{a("https://kurihama.hosp.go.jp/hospital/screening/igdt-10.html", "同「IGDT-10」")}、{a("https://kurihama.hosp.go.jp/hospital/screening/", "久里浜医療センター「依存症スクリーニングテスト一覧」")}（{CHECKED}）</p>
          <h2 className="section-title">テストで聞かれる内容と、家庭で気づきたい様子</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">テストで聞かれること</th>
                  <th className="p-3 text-left border-b-2 border-blue">家庭での様子の例（当サイト作成）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">やめるべきときにやめられない</td>
                  <td className="p-3 text-left text-g700">約束の時間を過ぎても終われない日が続く</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">予定より長く遊んでしまう</td>
                  <td className="p-3 text-left text-g700">「あと10分」が1時間になる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ほかの活動への興味が下がる</td>
                  <td className="p-3 text-left text-g700">習い事や友だちとの外遊びを断るようになる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">成績の低下、昼夜逆転、睡眠や気分の問題</td>
                  <td className="p-3 text-left text-g700">朝起きられない、授業中に眠る、遅刻が増える</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">問題が起きていても続ける</td>
                  <td className="p-3 text-left text-g700">体調が悪くても、ゲームを優先する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">当てはまる様子が1つあるだけで、依存症と決まるわけではありません。厚生労働省は、ゲームの時間や頻度を自分で調整できない、ゲームを最優先にする、生活に明らかな問題が出てもやめられない、という状態を特徴に挙げています。診断には、通常12か月以上続いていることが必要とされています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://kurihama.hosp.go.jp/hospital/screening/games-test.html", "久里浜医療センター「ゲームズテスト（GAMES test）」")}、{a("https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000176279_00001.html", "厚生労働省「ゲーム依存症」")}。テストの内容は当サイトの要約です（{CHECKED}）</p>
          <h2 className="section-title">若者の調査では、疑いとされた人は5.1％</h2>
          <p className="text-sm text-g700 mb-3">全国から無作為に選んだ10代・20代の調査では、GAMES testで疑いとされた人が5.1％、IGDT-10で11.3％でした。どちらも10代・20代が対象ですが、テストによって結果が2倍以上違います。点数だけで判断せず、生活への影響とあわせて見る必要があります。</p>
          <p className="text-sm text-g700 mb-3">久里浜医療センターが2019年に行った10〜29歳の全国調査では、平日のゲーム時間が長い層で「昼夜逆転、またはその傾向があった」と答えた人が多くなっています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">平日1日のゲーム時間</th>
                  <th className="p-3 text-left border-b-2 border-blue">男性</th>
                  <th className="p-3 text-left border-b-2 border-blue">女性</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2〜3時間未満</td>
                  <td className="p-3 text-left text-g700">8.9％</td>
                  <td className="p-3 text-left text-g700">16.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">5〜6時間未満</td>
                  <td className="p-3 text-left text-g700">30.4％</td>
                  <td className="p-3 text-left text-g700">25.5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">6時間以上</td>
                  <td className="p-3 text-left text-g700">52.9％</td>
                  <td className="p-3 text-left text-g700">44.1％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://mhlw-grants.niph.go.jp/system/files/report_pdf/202218008A-buntan3.pdf", "厚生労働科学研究「児童精神科に通院中の10代を対象としたスクリーニング調査」")}、{a("https://www.mhlw.go.jp/content/12205250/000759309.pdf", "久里浜医療センター 樋口進「ゲーム障害について」（厚生労働省の会議資料）")}。13頁のグラフの値です。昼夜逆転は、過去12か月で30日以上あったと答えた割合です。関連を示す集計で、原因を証明するものではありません（{CHECKED}）</p>
          <h2 className="section-title">疑いがあるときの進め方</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. ゲームの時間と、起きる時刻・食事・登校の様子を1〜2週間記録します。</li>
            <li>2. 子どもと一緒に記録を見て、困っていることを先に聞きます。</li>
            <li>3. 時間や場所のルールを決め直し、ゲーム機の時間制限の機能も使います。</li>
            <li>4. 生活への影響が続く場合は、記録を持って相談窓口に連絡します。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">急に取り上げると、強い反発につながることがあります。先に話し合い、理由を説明してから制限を変える方法が考えられます。</p>
          <p className="text-sm text-g700 mb-3">以上は当サイトの提案です。暴力がある、食事をとらない、学校に行けない日が続くなどの場合は、記録を待たずに相談してください。</p>
          <h2 className="section-title">家族だけでも相談できる窓口</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>精神保健福祉センター</strong>：依存症の相談を、本人と家族から受け付けています。各都道府県と政令指定都市に1か所ずつ、東京都には3か所あります。</li>
            <li>・<strong>かかりつけの小児科</strong>：眠れない、朝起きられないなどの体の症状がある場合に、最初の相談先になります（当サイトの案内）。</li>
            <li>・<strong>専門の医療機関</strong>：久里浜医療センターなどに、ゲーム障害の専門の外来があります。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000176279_00001.html", "厚生労働省「ゲーム依存症」")}、{a("https://kurihama.hosp.go.jp/hospital/section/internet.html", "久里浜医療センター インターネット依存症の治療部門")}。受診の可否や予約の方法は、各機関へご確認ください（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://kurihama.hosp.go.jp/hospital/screening/games-test.html", "久里浜医療センター「ゲームズテスト（GAMES test）」")}、{a("https://kurihama.hosp.go.jp/hospital/screening/igdt-10.html", "同「IGDT-10」")}、{a("https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000176279_00001.html", "厚生労働省「ゲーム依存症」")}、{a("https://www.mhlw.go.jp/content/12205250/000759309.pdf", "久里浜医療センター 樋口進「ゲーム障害について」（厚生労働省の会議資料）")}。受診や相談の案内は当サイトによるものです（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/online-game-kiken/" className="btn-primary">オンラインゲームの危険性</Link>
              <Link href="/knowledge/parental-control/" className="btn-accent">ゲーム機の時間制限</Link>
              <Link href="/knowledge/short-douga-izon/" className="btn-primary">ショート動画の見すぎ</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
