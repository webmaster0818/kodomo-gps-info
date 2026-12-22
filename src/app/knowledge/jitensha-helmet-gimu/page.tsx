import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "自転車のヘルメットは子供も努力義務｜罰則の有無、保護者の責任、着用率は小学生36.9％・選び方のマーク【2026年12月】",
  description:
    "子どもの自転車ヘルメットは努力義務で、罰則や反則金はありません。12歳以下は、かぶらせるよう努める責任が保護者にもあります。場面別の決まり、小中高生の着用率、都道府県の差、安全性を示すマークと選び方をまとめました。",
  keywords: ["自転車 ヘルメット 子供 義務", "自転車 ヘルメット 小学生", "自転車 ヘルメット 努力義務 罰則", "子供 ヘルメット 選び方"],
};

const CHECKED = '2026年12月23日確認';

const faqData = [
  {
    q: "子どもがヘルメットをかぶっていないと、警察に止められますか？",
    a: "着用しないことは反則金の対象ではありません。警察庁は、全年齢でヘルメットの着用を促進するとしており、街頭で着用を呼びかけられることはあります。",
  },
  {
    q: "幼児用座席に乗せるときもヘルメットは必要ですか？",
    a: "努力義務の対象です。自転車の運転者は、同乗する人にもヘルメットをかぶらせるよう努めなければならないと、道路交通法第63条の11第2項で定められています。",
  },
  {
    q: "自転車以外のスポーツ用ヘルメットでもよいですか？",
    a: "警察庁は、SGマークなど安全性を示すマークの付いた自転車用のヘルメットを勧めています。ほかの用途の製品が自転車に使えるかは、製品の表示や説明書で確認してください。",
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

export default function JitenshaHelmetGimuPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "子どもの自転車ヘルメット", datePublished: '2026-12-23', dateModified: '2026-12-23', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "子どもの自転車ヘルメット" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">自転車</span>
            <span className="tag-pill bg-orange text-white">小学生</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どもの自転車ヘルメットは義務？保護者の責任と着用率、選び方</h1>
          <p className="text-g600 text-lg">子どもの自転車ヘルメットの決まりを、道路交通法と警察の公表資料で確認しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">法律では努力義務で罰則はありません。12歳以下は保護者にも努力義務があります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・2023年4月から、年齢を問わず自転車に乗るすべての人が対象です。</li>
              <li>・事故で死傷した人の着用率は、小学生36.9％、中学生43.9％、高校生13.6％でした（2025年）。</li>
              <li>・SGマークなど、安全性を示すマークの付いた製品を選びます。</li>
            </ul>
          </div>

          <h2 className="section-title">子どもの自転車ヘルメットは努力義務：罰則も反則金もない</h2>
          <p className="text-sm text-g700 mb-3">2023年4月1日から、自転車に乗るすべての人にヘルメット着用の努力義務があります。道路交通法第63条の11は「かぶるよう努めなければならない」と定めています。着用しなくても反則金の対象にならないと、警察庁は説明しています。</p>
          <p className="text-sm text-g700 mb-3">努力義務は「かぶらなくてもよい」という意味ではありません。子どもの場合は、かぶらせるよう努める責任が保護者などにあります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://laws.e-gov.go.jp/law/335AC0000000105", "e-Gov 法令検索 道路交通法")}、{a("https://www.npa.go.jp/bureau/traffic/bicycle/portal/pdf/guide_traffic-rules.pdf", "警察庁「自転車ルールブック」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">誰に努力義務があるか：場面別の整理</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">場面</th>
                  <th className="p-3 text-left border-b-2 border-blue">努力義務がある人</th>
                  <th className="p-3 text-left border-b-2 border-blue">根拠</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">12歳以下の子どもが自分で運転する</td>
                  <td className="p-3 text-left text-g700">運転する子ども本人と、保護者など</td>
                  <td className="p-3 text-left text-g700">第63条の11 第1項・第3項</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">13歳以上の子どもが自分で運転する</td>
                  <td className="p-3 text-left text-g700">運転する本人</td>
                  <td className="p-3 text-left text-g700">第63条の11 第1項</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">幼児用座席に子どもを乗せる</td>
                  <td className="p-3 text-left text-g700">運転する大人</td>
                  <td className="p-3 text-left text-g700">第63条の11 第2項</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">道路交通法では、6歳以上13歳未満を「児童」、6歳未満を「幼児」と呼びます。保護者の努力義務を定めた第3項は、この児童と幼児が対象です。</p>
          <p className="text-sm text-g700 mb-3">自治体の条例で対象を広げている例もあります。東京都の条例は18歳未満の子どもについて、ヘルメットを着用させるなどの対策を保護者の努力義務としています。学校が自転車通学の条件として着用を求めることもあるため、通学に使う場合は学校の決まりも確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://laws.e-gov.go.jp/law/335AC0000000105", "e-Gov 法令検索 道路交通法")}、{a("https://www.keishicho.metro.tokyo.lg.jp/kotsu/jikoboshi/bicycle/menu/helmet.html", "警視庁「自転車用ヘルメットの着用」")}（{CHECKED}）</p>
          <h2 className="section-title">子どもの着用率：小学生36.9％、中学生43.9％、高校生13.6％</h2>
          <p className="text-sm text-g700 mb-3">警察庁は、自転車事故で死傷した人のうち、ヘルメットを着用していた人の割合を公表しています。町なかで乗っている人全体の着用率とは異なる数字です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">区分</th>
                  <th className="p-3 text-left border-b-2 border-blue">2022年</th>
                  <th className="p-3 text-left border-b-2 border-blue">2023年</th>
                  <th className="p-3 text-left border-b-2 border-blue">2025年</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学生</td>
                  <td className="p-3 text-left text-g700">25.0％</td>
                  <td className="p-3 text-left text-g700">32.6％</td>
                  <td className="p-3 text-left text-g700">36.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中学生</td>
                  <td className="p-3 text-left text-g700">39.1％</td>
                  <td className="p-3 text-left text-g700">42.5％</td>
                  <td className="p-3 text-left text-g700">43.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">高校生</td>
                  <td className="p-3 text-left text-g700">7.5％</td>
                  <td className="p-3 text-left text-g700">10.1％</td>
                  <td className="p-3 text-left text-g700">13.6％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">死傷者全体</td>
                  <td className="p-3 text-left text-g700">9.9％</td>
                  <td className="p-3 text-left text-g700">13.5％</td>
                  <td className="p-3 text-left text-g700">15.8％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">努力義務がすべての人に広がった2023年に、小学生の割合は7.6ポイント上がりました。一方、高校生は中学生の3分の1ほどです。中学校を卒業すると、かぶらなくなる人が多い可能性があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/publications/statistics/koutsuu/jiko/R07bunseki.pdf", "警察庁「令和7年における交通事故の発生状況について」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">都道府県で大きな差：愛媛70.6％、大阪9.5％</h2>
          <p className="text-sm text-g700 mb-3">2026年6月に警察職員が通行中の自転車を調べた結果、全国の着用率は24.4％でした。大人も含む数字です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">着用率が高い県</th>
                  <th className="p-3 text-left border-b-2 border-blue">割合</th>
                  <th className="p-3 text-left border-b-2 border-blue">着用率が低い府県</th>
                  <th className="p-3 text-left border-b-2 border-blue">割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">愛媛県</td>
                  <td className="p-3 text-left text-g700">70.6％</td>
                  <td className="p-3 text-left text-g700">大阪府</td>
                  <td className="p-3 text-left text-g700">9.5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">大分県</td>
                  <td className="p-3 text-left text-g700">63.4％</td>
                  <td className="p-3 text-left text-g700">滋賀県</td>
                  <td className="p-3 text-left text-g700">9.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">福井県</td>
                  <td className="p-3 text-left text-g700">62.3％</td>
                  <td className="p-3 text-left text-g700">愛知県</td>
                  <td className="p-3 text-left text-g700">10.3％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">調査は平日の朝と午後に、駅の周辺と商店街などの2種類の場所で行われています。県内のすべての利用者を調べたものではないため、目安としてご覧ください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/traffic/anzen/img/toubuhogo/R8jitenshaherumettochousa.pdf", "警察庁「自転車乗車用ヘルメット着用率調査結果」令和8年6月（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">かぶらない場合のリスク：1.4倍・1.7倍・2.3倍の違い</h2>
          <p className="text-sm text-g700 mb-3">ヘルメットの効果を示す数字は、資料によって異なります。対象と期間が違うためで、どれかが誤りというわけではありません。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">数字</th>
                  <th className="p-3 text-left border-b-2 border-blue">何を比べているか</th>
                  <th className="p-3 text-left border-b-2 border-blue">期間・地域</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">約1.4倍</td>
                  <td className="p-3 text-left text-g700">頭部を負傷した人の致死率（非着用と着用の比較）</td>
                  <td className="p-3 text-left text-g700">2020〜2024年・全国</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">約1.7倍</td>
                  <td className="p-3 text-left text-g700">主に頭部を負傷した死者・重傷者の割合（非着用と着用の比較）</td>
                  <td className="p-3 text-left text-g700">2021〜2025年・全国</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">約2.3倍</td>
                  <td className="p-3 text-left text-g700">致死率（非着用と着用の比較）</td>
                  <td className="p-3 text-left text-g700">警視庁の公表値・東京都内の資料</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">警察庁によると、自転車に乗っていて亡くなった人の約5割が頭部に致命傷を負っています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/traffic/bicycle/portal/pdf/guide_traffic-rules.pdf", "警察庁「自転車ルールブック」（PDF）")}、{a("https://www.npa.go.jp/bureau/traffic/anzen/toubuhogo.html", "警察庁「頭部の保護が重要です」")}、{a("https://www.keishicho.metro.tokyo.lg.jp/kotsu/jikoboshi/bicycle/menu/helmet.html", "警視庁「自転車用ヘルメットの着用」")}（{CHECKED}）</p>
          <h2 className="section-title">子ども用ヘルメットの選び方</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. <strong>安全性のマーク</strong>：警察庁と警視庁は、SGマークなど安全性を示すマークが付いたものを使うよう勧めています。ほかにJCF公認・推奨マーク、JISマーク、CEマーク（EN1078）、CPSCマーク、GSマークなどがあります。</li>
            <li>2. <strong>サイズ</strong>：頭囲を測り、できれば本人が試着してから選びます。年齢の表示だけで決めないようにします。</li>
            <li>3. <strong>あごひも</strong>：緩いままだと、転んだときに外れるおそれがあります。かぶるたびに確実に締めます。</li>
            <li>4. <strong>見た目</strong>：本人が気に入った色や形を選ぶと、続けてかぶりやすくなります。帽子のような形の製品でも、安全性のマークがあるかを確認してください。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">サイズと見た目の項目は、当サイトの考え方です。強い衝撃を受けたヘルメットの扱いや交換の時期は、製品の説明書に従ってください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/traffic/anzen/toubuhogo.html", "警察庁「頭部の保護が重要です」")}、{a("https://www.keishicho.metro.tokyo.lg.jp/kotsu/jikoboshi/bicycle/menu/helmet.html", "警視庁「自転車用ヘルメットの着用」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.npa.go.jp/bureau/traffic/bicycle/portal/pdf/guide_traffic-rules.pdf", "警察庁「自転車ルールブック」（PDF）")}、{a("https://www.npa.go.jp/bureau/traffic/anzen/toubuhogo.html", "警察庁「頭部の保護が重要です」")}、{a("https://laws.e-gov.go.jp/law/335AC0000000105", "e-Gov 法令検索 道路交通法")}、{a("https://www.npa.go.jp/publications/statistics/koutsuu/jiko/R07bunseki.pdf", "警察庁「令和7年における交通事故の発生状況について」（PDF）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/aokippu-nansai-kara/" className="btn-primary">自転車の青切符は何歳から</Link>
              <Link href="/knowledge/shogakusei-kotsujiko-tokei/" className="btn-accent">小学生の交通事故の統計</Link>
              <Link href="/knowledge/kodomo-tobidashi/" className="btn-primary">子どもの飛び出し事故</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
