import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "子供の水難事故の統計と対策｜死者・行方不明者は年27人、5年間の56％が川・年齢別の注意点【2026年12月】",
  description:
    "2025年の水難事故では、中学生以下の27人が死亡・行方不明になりました。5年間の合計では川が56.1％を占め、中学生は増える傾向にあります。年齢別・場所別の統計、水辺に行く前の確認、溺れたときと見つけたときの行動をまとめました。",
  keywords: ["水難事故 子供", "子供 川 事故 統計", "子供 溺れる 対策", "水難事故 中学生"],
};

const CHECKED = '2026年12月23日確認';

const faqData = [
  {
    q: "子どもの水難事故はどこで多く起きていますか？",
    a: "2021〜2025年の中学生以下の死者・行方不明者139人のうち、河川が78人（56.1％）、海が33人（23.7％）でした。2025年だけを見ると、河川と海がそれぞれ12人で同数です。",
  },
  {
    q: "浅い川ならライフジャケットは要りませんか？",
    a: "浅く見える川でも着用をおすすめします。消費者庁は、事故の多くは穏やかそうな流れで起きているとして、川に近づくときのライフジャケットの着用を呼びかけています。",
  },
  {
    q: "溺れている子どもは声を出しますか？",
    a: "声を出さないことがあります。消費者庁は、子どもは声や音を出さずに静かに溺れることもあると注意しています。",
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

export default function SuinanJikoKodomoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "子どもの水難事故", datePublished: '2026-12-23', dateModified: '2026-12-23', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "子どもの水難事故" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">安全</span>
            <span className="tag-pill bg-orange text-white">統計</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どもの水難事故：年齢別・場所別の統計と、水辺での対策</h1>
          <p className="text-g600 text-lg">中学生以下の水難事故を警察庁の統計で整理し、家庭でできる対策をまとめました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">毎年26〜31人の子どもが死亡・行方不明に。5年間の合計では川が半数を超えます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・2025年の中学生以下の死者・行方不明者は27人で、海と川がそれぞれ12人でした。</li>
              <li>・中学生は2021年の6人から、2025年は13人に増えています。</li>
              <li>・水辺ではライフジャケットを着け、大人が手の届く範囲で見守ります。</li>
            </ul>
          </div>

          <h2 className="section-title">子どもの水難事故：2025年は中学生以下の27人が死亡・行方不明</h2>
          <p className="text-sm text-g700 mb-3">警察庁の統計では、2025年に水難にあった中学生以下の子どもは177人で、このうち27人が死亡または行方不明になりました。直近5年間は毎年26〜31人で、大きく減ってはいません。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年</th>
                  <th className="p-3 text-left border-b-2 border-blue">未就学児</th>
                  <th className="p-3 text-left border-b-2 border-blue">小学生</th>
                  <th className="p-3 text-left border-b-2 border-blue">中学生</th>
                  <th className="p-3 text-left border-b-2 border-blue">合計</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2021年</td>
                  <td className="p-3 text-left text-g700">8人</td>
                  <td className="p-3 text-left text-g700">17人</td>
                  <td className="p-3 text-left text-g700">6人</td>
                  <td className="p-3 text-left text-g700">31人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2022年</td>
                  <td className="p-3 text-left text-g700">5人</td>
                  <td className="p-3 text-left text-g700">12人</td>
                  <td className="p-3 text-left text-g700">9人</td>
                  <td className="p-3 text-left text-g700">26人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2023年</td>
                  <td className="p-3 text-left text-g700">4人</td>
                  <td className="p-3 text-left text-g700">13人</td>
                  <td className="p-3 text-left text-g700">10人</td>
                  <td className="p-3 text-left text-g700">27人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2024年</td>
                  <td className="p-3 text-left text-g700">5人</td>
                  <td className="p-3 text-left text-g700">11人</td>
                  <td className="p-3 text-left text-g700">12人</td>
                  <td className="p-3 text-left text-g700">28人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2025年</td>
                  <td className="p-3 text-left text-g700">5人</td>
                  <td className="p-3 text-left text-g700">9人</td>
                  <td className="p-3 text-left text-g700">13人</td>
                  <td className="p-3 text-left text-g700">27人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">5年間の合計</td>
                  <td className="p-3 text-left text-g700">27人</td>
                  <td className="p-3 text-left text-g700">62人</td>
                  <td className="p-3 text-left text-g700">50人</td>
                  <td className="p-3 text-left text-g700">139人</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">小学生は減る傾向にありますが、中学生は2021年の6人から毎年増え、2025年は13人でした。「もう大きいから大丈夫」とは言えません。友だちだけで川や海へ行く年齢になったときも、行き先と約束の確認が必要です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/publications/statistics/safetylife/r07_suinan_gaikyou.pdf", "警察庁「令和7年における水難の概況等」（PDF）")}。5年間の合計は当サイトの計算です（{CHECKED}）</p>
          <h2 className="section-title">場所別：5年間では川が半数以上、2025年は海も同数</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">場所</th>
                  <th className="p-3 text-left border-b-2 border-blue">2025年</th>
                  <th className="p-3 text-left border-b-2 border-blue">2021〜2025年の合計</th>
                  <th className="p-3 text-left border-b-2 border-blue">割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">河川</td>
                  <td className="p-3 text-left text-g700">12人</td>
                  <td className="p-3 text-left text-g700">78人</td>
                  <td className="p-3 text-left text-g700">56.1％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">海</td>
                  <td className="p-3 text-left text-g700">12人</td>
                  <td className="p-3 text-left text-g700">33人</td>
                  <td className="p-3 text-left text-g700">23.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">湖沼池</td>
                  <td className="p-3 text-left text-g700">1人</td>
                  <td className="p-3 text-left text-g700">12人</td>
                  <td className="p-3 text-left text-g700">8.6％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">用水路</td>
                  <td className="p-3 text-left text-g700">1人</td>
                  <td className="p-3 text-left text-g700">10人</td>
                  <td className="p-3 text-left text-g700">7.2％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">プール</td>
                  <td className="p-3 text-left text-g700">1人</td>
                  <td className="p-3 text-left text-g700">4人</td>
                  <td className="p-3 text-left text-g700">2.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">その他</td>
                  <td className="p-3 text-left text-g700">0人</td>
                  <td className="p-3 text-left text-g700">2人</td>
                  <td className="p-3 text-left text-g700">1.4％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">5年間の合計では、河川が海の2倍を超えています。海水浴場と違い、川には監視員がいない場所が多くあります。用水路やため池など、家の近くの水辺でも事故は起きています。</p>
          <p className="text-sm text-g700 mb-3">行為別では「水遊び」が最も多く、2025年は27人のうち11人（40.7％）でした。次が水泳の5人、通行中の4人です。泳ぐつもりがなくても、水辺に近づくだけで事故につながることがあります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/publications/statistics/safetylife/r07_suinan_gaikyou.pdf", "警察庁「令和7年における水難の概況等」（PDF）")}。合計と割合は当サイトの計算です（{CHECKED}）</p>
          <h2 className="section-title">2026年の夏：中学生以下の死者は11人、うち8人が中学生</h2>
          <p className="text-sm text-g700 mb-3">2026年7〜8月の速報値では、中学生以下の101人が水難にあい、11人が亡くなりました。前年の同じ時期より4人減っています。内訳は小学生3人、中学生8人で、場所は海が7人、河川が4人でした。最も多い行為は水遊びの6人です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/publications/statistics/safetylife/chiiki/r8_kaki_suinan_data.pdf", "警察庁「令和8年夏期における水難の概況」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">年齢によって危険な場所が変わる</h2>
          <p className="text-sm text-g700 mb-3">消費者庁は人口動態調査をもとに、0〜1歳では浴槽、5歳以上では川や海などの自然水域での溺死が最も多いと説明しています。警察の水難統計に表れにくい、家庭の中の事故にも注意が必要です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">時期</th>
                  <th className="p-3 text-left border-b-2 border-blue">注意したい場所</th>
                  <th className="p-3 text-left border-b-2 border-blue">主な対策</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">0〜1歳ごろ</td>
                  <td className="p-3 text-left text-g700">浴槽、洗濯機、洗面器、バケツ</td>
                  <td className="p-3 text-left text-g700">入浴後は浴槽の水を抜く。浴室に入れないようベビーゲートなどを付ける</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">5歳以上</td>
                  <td className="p-3 text-left text-g700">川、海、ため池、プール</td>
                  <td className="p-3 text-left text-g700">大人が手の届く範囲で見守る。ライフジャケットを着ける</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中学生</td>
                  <td className="p-3 text-left text-g700">友だちだけで行く川や海</td>
                  <td className="p-3 text-left text-g700">行き先と帰る時刻を伝える。遊泳禁止の場所や増水した川に入らない</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">中学生の行は、警察庁の統計で中学生の割合が増えていることを受けて、当サイトが加えたものです。</p>
          <p className="text-sm text-g700 mb-3">子どもは声や音を出さずに静かに溺れることもある、と消費者庁は注意しています。「声が聞こえないから大丈夫」と考えず、目で見て確かめてください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.caa.go.jp/policies/policy/consumer_safety/caution/caution_062/", "消費者庁「子どもの水の事故を防ごう！」")}（{CHECKED}）</p>
          <h2 className="section-title">水辺に行く前のチェックリスト</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・体のサイズに合ったライフジャケットを用意したか。子ども用は股ひもの付いたものを選ぶ</li>
            <li>・滑りにくく、脱げにくい、かかとのある履物か</li>
            <li>・上流も含めた天気と、ダムの放流情報を確認したか</li>
            <li>・海は、監視員のいる海水浴場の遊泳エリアか</li>
            <li>・誰が子どもを見る役か、大人の間で決めたか</li>
          </ul>
          <p className="text-sm text-g700 mb-3">晴れていても、上流で雨が降ると川の水位が一気に上がることがあります。ダムのサイレンが鳴ったら、すぐに川から離れます。警察庁は、大人も子どもも必ずライフジャケットを着けるよう呼びかけています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.caa.go.jp/policies/policy/consumer_safety/caution/caution_062/", "消費者庁「子どもの水の事故を防ごう！」")}、{a("https://www.npa.go.jp/publications/statistics/safetylife/chiiki/r8_kaki_suinan_data.pdf", "警察庁「令和8年夏期における水難の概況」（PDF）")}、{a("https://www6.kaiho.mlit.go.jp/watersafety/swimming/03_help/", "海上保安庁「身に危険が迫ったと感じた時の対処法」")}。見守り役を決める項目は当サイトの提案です（{CHECKED}）</p>
          <h2 className="section-title">溺れたとき・溺れている人を見つけたとき</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">場面</th>
                  <th className="p-3 text-left border-b-2 border-blue">すること</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">自分が流された、戻れない</td>
                  <td className="p-3 text-left text-g700">楽な姿勢で浮いて救助を待つ。浮力が足りないときに、手を振ったり大声を出したりすると沈むことがある</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">溺れている人を見つけた</td>
                  <td className="p-3 text-left text-g700">水に入らず、周りの大人に知らせる。海は118番（海上保安庁）、川などは119番（消防）か110番（警察）に通報する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">救助を待つ間</td>
                  <td className="p-3 text-left text-g700">ペットボトル、クーラーボックス、浮き輪など浮く物を、本人に当てないように手の届く範囲へ投げる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">助けようとして飛び込み、一緒に溺れる事故も起きています。子どもには「友だちが溺れても飛び込まない。大人を呼ぶ」と、はっきり伝えておきましょう。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www6.kaiho.mlit.go.jp/watersafety/swimming/04_rescue/", "海上保安庁「溺れた人を見た時の対処法」")}、{a("https://www6.kaiho.mlit.go.jp/watersafety/swimming/03_help/", "海上保安庁「身に危険が迫ったと感じた時の対処法」")}、{a("https://www.city.ashiya.lg.jp/shoubou/suinannziko.html", "芦屋市消防「溺れている人を見つけた時、自分が溺れた時の対処法」")}（{CHECKED}）</p>
          <h2 className="section-title">見守りGPSは溺れる事故を防ぐ道具ではありません</h2>
          <p className="text-sm text-g700 mb-3">GPS端末で分かるのは、子どもがいるおおよその場所です。溺れていることは分からず、水中では位置を正しく測れないことや、通信できないことがあります。水辺では大人が目を離さないことが基本です。</p>
          <p className="text-sm text-g700 mb-3">役に立つのは、川や海に近づいたことに気づく場面です。エリア通知がある機種なら、自宅や学校から離れたことを知るきっかけになります。ただし、通知には遅れが出ることがあります。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.npa.go.jp/publications/statistics/safetylife/r07_suinan_gaikyou.pdf", "警察庁「令和7年における水難の概況等」（PDF）")}、{a("https://www.caa.go.jp/policies/policy/consumer_safety/caution/caution_062/", "消費者庁「子どもの水の事故を防ごう！」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/summer-safety/" className="btn-primary">夏休みの見守り</Link>
              <Link href="/knowledge/waterproof-test/" className="btn-accent">GPS端末の防水性能</Link>
              <Link href="/knowledge/walking-alone/" className="btn-primary">一人歩きの見守り</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
