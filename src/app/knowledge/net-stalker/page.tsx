import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "ネットストーカーとは｜SNS・GPS・紛失防止タグも対象になるストーカー規制法の条文と、19歳以下の被害3,111件など警察庁の2025年統計【2026年12月】",
  description:
    "ネットストーカーがストーカー規制法のどの条文に当たるかを、SNSのDM・GPS・紛失防止タグの改正の経緯とあわせて整理しました。警察庁の2025年統計、家庭でできる対策、相談先を確認できます。",
  keywords: "ネットストーカー,ネットストーカー 対処,SNS ストーカー,ストーカー規制法 SNS",
};

const CHECKED = '2026年12月19日確認';

const faqData = [
  {
    q: "ネットストーカーは警察に相談できますか？",
    a: "できます。拒まれたのにSNSのメッセージを繰り返し送る行為は、ストーカー規制法の「電子メールの送信等」に当たります。最寄りの警察署（24時間）か、#9110に相談してください。",
  },
  {
    q: "SNSで一方的にメッセージが来るだけでも対象ですか？",
    a: "拒んだ後も連続して送ってくる場合、ストーカー規制法2条1項5号の対象になり得ます。ただし、ストーカー行為として処罰されるのは、相手の身体の安全などが害される不安を覚えさせる方法で繰り返し行われた場合です。判断は警察に相談してください。",
  },
  {
    q: "子どもの持ち物にAirTagのようなタグが付いていました。",
    a: "承諾なく紛失防止タグを取り付ける行為は、2025年12月30日から規制対象になりました。取り外す前に写真を撮るなどして記録を残し、警察に相談してください。",
  },
  {
    q: "相手の情報が分からなくても相談できますか？",
    a: "相談できます。警察庁の統計でも、行為者と面識のない事案が2,021件、行為者が不明の事案が2,260件ありました。やり取りのスクリーンショットなど、手元の記録を持参してください。",
  },
  {
    q: "子どもが被害を受けていると分かったら最初に何をすればよいですか？",
    a: "まず子どもを責めずに話を聞き、メッセージのスクリーンショットなどの記録を残します。そのうえで警察に相談し、危険がある場合は110番してください。",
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

export default function NetStalkerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ネットストーカー", datePublished: '2026-12-19', dateModified: '2026-12-19', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "ネットストーカー" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">法律・統計</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ネットストーカーとは｜SNS・位置情報を使ったつきまといと法律</h1>
          <p className="text-g600 text-lg">SNSのメッセージを繰り返し送る、位置情報を無断で取得するといった行為は、ストーカー規制法で規制されています。条文と警察庁の2025年の統計、子どもを守るための対策を公的資料で確認しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：拒まれたのにSNSのDMを繰り返し送る行為や、GPS・紛失防止タグでの位置情報の無断取得は、ストーカー規制法の対象です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・SNSは2016年、GPSは2021年、紛失防止タグは2025年の改正で対象になりました</li>
              <li>・2025年の相談等件数は22,881件で、被害者の13.8％が19歳以下です</li>
              <li>・証拠はスクリーンショットで残し、ブロックの前に記録します</li>
              <li>・相談は最寄りの警察署（24時間）か#9110です</li>
            </ul>
          </div>

          <h2 className="section-title">ネットストーカーはストーカー規制法の対象になります</h2>
          <p className="text-sm text-g700 mb-3">「ネットストーカー」は法律上の用語ではありませんが、SNSのメッセージや位置情報を使ったつきまといは、ストーカー規制法の「つきまとい等」「位置情報無承諾取得等」として規制されています。e-Gov 法令検索の条文で、ネットに関係する部分を整理しました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">行為の例</th>
                  <th className="p-3 text-left border-b-2 border-blue">ストーカー規制法の該当箇所</th>
                  <th className="p-3 text-left border-b-2 border-blue">追加された時期</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">拒まれたのに、SNSのDM・LINE・メールを繰り返し送る</td>
                  <td className="p-3 text-left text-g700">2条1項5号「電子メールの送信等」。2条2項2号でSNSのメッセージ機能も含むと定義</td>
                  <td className="p-3 text-left text-g700">SNSは2016年改正（平成28年法律第102号・2017年1月3日施行）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">性的な画像や文章を送りつける・見られる状態に置く</td>
                  <td className="p-3 text-left text-g700">2条1項8号（性的羞恥心を害する電磁的記録の送信等）</td>
                  <td className="p-3 text-left text-g700">―</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">名誉を傷つける内容を伝える・書き込む</td>
                  <td className="p-3 text-left text-g700">2条1項7号</td>
                  <td className="p-3 text-left text-g700">―</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">承諾なくスマホやGPS機器の位置情報を取得する</td>
                  <td className="p-3 text-left text-g700">2条3項1号（位置情報無承諾取得等）</td>
                  <td className="p-3 text-left text-g700">2021年改正（令和3年法律第45号・2021年8月26日施行）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">持ち物にGPS機器や紛失防止タグを無断で取り付ける・その位置情報を取得する</td>
                  <td className="p-3 text-left text-g700">2条3項2号・3号</td>
                  <td className="p-3 text-left text-g700">紛失防止タグは2025年改正（令和7年法律第83号・2025年12月30日施行）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">これらを同じ相手に繰り返すと「ストーカー行為」（2条4項）となり、1年以下の拘禁刑または100万円以下の罰金（18条）の対象です。警察の禁止命令に違反した場合は、2年以下の拘禁刑または200万円以下の罰金（19条）に重くなります。なお、5号のメール・SNSなどは、相手の身体の安全や住居の平穏などが害され、行動の自由が著しく害される不安を覚えさせる方法で行われた場合に限られます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://laws.e-gov.go.jp/law/412AC0100000081", "e-Gov 法令検索「ストーカー行為等の規制等に関する法律」")}、{a("https://www.npa.go.jp/bureau/safetylife/stalker/kaisei/index.html", "警察庁「ストーカー規制法の改正について」")}（{CHECKED}）</p>
          <h2 className="section-title">統計で見るストーカー被害（警察庁・2025年）</h2>
          <p className="text-sm text-g700 mb-3">警察庁が2026年3月19日に公表した令和7年（2025年）の統計では、ストーカー事案の相談等件数は22,881件で、前年より3,314件（16.9％）増えました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">2025年の件数</th>
                  <th className="p-3 text-left border-b-2 border-blue">補足</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">相談等件数</td>
                  <td className="p-3 text-left text-g700">22,881件</td>
                  <td className="p-3 text-left text-g700">前年比＋16.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">被害者が19歳以下</td>
                  <td className="p-3 text-left text-g700">3,111件（13.8％）</td>
                  <td className="p-3 text-left text-g700">被害者の86.9％が女性</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">行為者が19歳以下</td>
                  <td className="p-3 text-left text-g700">1,440件（6.3％）</td>
                  <td className="p-3 text-left text-g700">―</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">無言電話・連続した電話・メール（5号）</td>
                  <td className="p-3 text-left text-g700">4,911件</td>
                  <td className="p-3 text-left text-g700">SNSだけの区分はなく、電話・メールと合わせた件数</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">承諾なくGPS機器等で位置情報を取得</td>
                  <td className="p-3 text-left text-g700">118件</td>
                  <td className="p-3 text-left text-g700">2021年は43件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">GPS機器等の取付け等</td>
                  <td className="p-3 text-left text-g700">393件</td>
                  <td className="p-3 text-left text-g700">2021年は109件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">面識のない相手から</td>
                  <td className="p-3 text-left text-g700">2,021件（8.8％）</td>
                  <td className="p-3 text-left text-g700">最も多いのは交際相手（元を含む）8,910件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">禁止命令等</td>
                  <td className="p-3 text-left text-g700">3,037件</td>
                  <td className="p-3 text-left text-g700">法施行後で最多</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">被害者の7人に1人ほどが19歳以下です。また、相手と面識のないケースも8.8％あり、ネットで知り合っただけの相手や一方的に知られた相手からの被害も含まれます。GPSの2項目は改正前の号番号で集計された数値です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/safetylife/stalker/R7_STDVRPCA_kouhou.pdf", "警察庁「令和7年におけるストーカー事案、配偶者からの暴力事案等、児童虐待事案等への対応状況について」1〜3頁")}（{CHECKED}）</p>
          <h2 className="section-title">子どもを守るために家庭でできること</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>SNSのメッセージの受信設定を一緒に確認する</strong>：知らない人からのDMを受け取れる設定になっていないか、子どもと一緒に各サービスの設定画面を確認します。</li>
            <li>・<strong>位置情報を不用意に共有しない</strong>：写真の位置情報、位置情報共有アプリの共有相手を定期的に確認します。</li>
            <li>・<strong>持ち物に見覚えのない機器がないか確認する</strong>：紛失防止タグの無断取付けは2025年12月30日から規制対象です。ランドセルや自転車など、普段の持ち物に覚えのない小さな機器が付いていないか確認します。</li>
            <li>・<strong>証拠を残す</strong>：政府広報オンラインは、SNSのメッセージはスクリーンショットをとる、着信履歴・メールを残す、日時・場所・状況をメモする、といった記録の方法を案内しています。</li>
            <li>・<strong>ブロックの前に記録する</strong>：ブロックや削除をすると、やり取りが見られなくなる場合があります。記録を残してから対応します。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">上の対策のうち、証拠の残し方は政府広報オンラインの案内に基づいています。SNSの設定の手順は、各サービスの公式ヘルプを確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.gov-online.go.jp/article/202603/entry-11158.html", "政府広報オンライン「ストーカー行為は犯罪です！迷わず警察に相談を」")}、{a("https://www.npa.go.jp/bureau/safetylife/stalker/kaisei/index.html", "警察庁 ストーカー規制法の改正")}（{CHECKED}）</p>
          <h2 className="section-title">相談先</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">窓口</th>
                  <th className="p-3 text-left border-b-2 border-blue">番号・受付</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">最寄りの警察署</td>
                  <td className="p-3 text-left text-g700">24時間</td>
                  <td className="p-3 text-left text-g700">ストーカーの相談。緊急の場合は110番</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警察相談専用電話</td>
                  <td className="p-3 text-left text-g700">#9110（平日8時30分〜17時15分・都道府県により異なる）</td>
                  <td className="p-3 text-left text-g700">都道府県警察本部の総合窓口につながる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">女性相談支援センター</td>
                  <td className="p-3 text-left text-g700">#8778（受付時間は都道府県により異なる）</td>
                  <td className="p-3 text-left text-g700">ストーカー・DVなどの相談</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">みんなの人権110番（法務省）</td>
                  <td className="p-3 text-left text-g700">0570-003-110</td>
                  <td className="p-3 text-left text-g700">人権相談</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.gov-online.go.jp/article/202603/entry-11158.html", "政府広報オンライン")}、{a("https://www.npa.go.jp/cafe-mizen/consultation.html", "警察庁「ストーカー被害防止ポータル 相談窓口・支援制度」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://laws.e-gov.go.jp/law/412AC0100000081", "e-Gov 法令検索")}、{a("https://www.npa.go.jp/bureau/safetylife/stalker/R7_STDVRPCA_kouhou.pdf", "警察庁 令和7年統計")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/sns-narisumashi/" className="btn-primary">SNSのなりすまし</Link>
              <Link href="/knowledge/apple-airtag/" className="btn-accent">AirTagの使い方と注意点</Link>
              <Link href="/knowledge/online-grooming/" className="btn-primary">オンライングルーミングとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
