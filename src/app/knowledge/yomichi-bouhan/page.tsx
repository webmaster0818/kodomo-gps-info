import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "夜道の防犯：塾・習い事帰りの子どもを守る対策｜声かけの時間帯別件数・警視庁の呼びかけ・反射材・深夜外出の条例を確認【2026年12月】",
  description:
    "夜道の防犯で警視庁が勧めるのは、明るく人通りの多い道を選び、ながら歩きをやめることです。声かけの時間帯別の件数（岐阜県466件）、塾帰りの道の確認方法、薄暮・夜間の交通事故と反射材、午後11時以降の外出に関する条例をまとめました。",
  keywords: ["夜道 防犯", "夜道 防犯 子供", "塾帰り 防犯", "夜道 対策"],
};

const CHECKED = '2026年12月24日確認';

const faqData = [
  {
    q: "夜道で後をつけられていると感じたら、どうすればよいですか？",
    a: "そのまま自宅に向かわず、近くのコンビニエンスストアなどに入って助けを求めるか、110番通報します。警視庁は、家が近くても気を緩めないよう呼びかけています。",
  },
  {
    q: "電話をしながら歩くのは防犯になりますか？",
    a: "警視庁は、スマートフォンを操作しながら、音楽を聴きながらの「ながら」歩きは周囲の状況がわかりにくくなるとして、やめるよう呼びかけています。通話だけを取り上げた説明は、確認した資料にはありませんでした。連絡は塾を出る前に済ませる方法があります。",
  },
  {
    q: "小学生は何時まで1人で歩いてよいですか？",
    a: "全国共通の時刻の決まりは確認できませんでした。都道府県の条例は午後11時以降などの深夜を対象にしています。早い時間でも、暗くなった後は迎えに行くか、複数で帰る方法を検討してください。",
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

export default function YomichiBouhanPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "夜道の防犯", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "夜道の防犯" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">塾・習い事</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">夜道の防犯：塾・習い事帰りの子どもを守る対策</h1>
          <p className="text-g600 text-lg">塾や習い事で帰りが遅くなる子どもの夜道の対策を、警視庁・警察庁・自治体の資料で整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">明るく人通りの多い道を選び、ながら歩きをやめ、不安なときは店に入ります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・声かけなどは15〜18時に57.7％が集中し、18時以降は7.9％でした（岐阜県・2026年1〜11月）。</li>
              <li>・後をつけられていると感じたら、近くのコンビニなどに逃げ込むか110番します（警視庁）。</li>
              <li>・夜道は交通事故の危険もあるため、反射材や明るい服で目立つようにします（警察庁）。</li>
            </ul>
          </div>

          <h2 className="section-title">声かけは夕方に集中。夜も起きている</h2>
          <p className="text-sm text-g700 mb-3">子どもへの声かけなどは、夜よりも下校の時間帯に多く起きています。岐阜県が公表した、高校生以下の子どもに対する声掛け事案等（2026年1〜11月・466件）を時間帯で分けました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">時間帯</th>
                  <th className="p-3 text-left border-b-2 border-blue">件数</th>
                  <th className="p-3 text-left border-b-2 border-blue">割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">15〜18時</td>
                  <td className="p-3 text-left text-g700">269件</td>
                  <td className="p-3 text-left text-g700">57.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">18〜19時</td>
                  <td className="p-3 text-left text-g700">18件</td>
                  <td className="p-3 text-left text-g700">3.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">19〜20時</td>
                  <td className="p-3 text-left text-g700">6件</td>
                  <td className="p-3 text-left text-g700">1.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">20〜翌6時</td>
                  <td className="p-3 text-left text-g700">13件</td>
                  <td className="p-3 text-left text-g700">2.8％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">そのほか（6〜15時）</td>
                  <td className="p-3 text-left text-g700">160件</td>
                  <td className="p-3 text-left text-g700">34.3％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">18時以降は合わせて37件（7.9％）です（割合は当サイトの計算）。夜は外にいる子どもが少ないため、件数が少ないことは「夜の方が安全」という意味ではありません。場所は路上が348件で、全体の約75％を占めています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pref.gifu.lg.jp/uploaded/attachment/527703.pdf", "岐阜県「高校生以下の子供に対する声掛け事案等の発生状況」（令和8年11月末・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">夜道を歩くときの対策：警視庁の呼びかけ</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">場面</th>
                  <th className="p-3 text-left border-b-2 border-blue">対策</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">道の選び方</td>
                  <td className="p-3 text-left text-g700">人通りの多い道や、明るい道を歩く</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">歩き方</td>
                  <td className="p-3 text-left text-g700">スマートフォンの操作や音楽を聴きながらの「ながら」歩きをやめる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">後をつけられていると感じたら</td>
                  <td className="p-3 text-left text-g700">家が近くても気を緩めず、近くのコンビニエンスストアなどに逃げ込んで助けを求めるか、110番通報する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">エレベーター</td>
                  <td className="p-3 text-left text-g700">非常ベルなどのボタンを押せる場所に立つ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">被害に遭ったら</td>
                  <td className="p-3 text-left text-g700">防犯ブザーを鳴らす、大声を出すなどして周囲に助けを求め、速やかに110番通報する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">警視庁の被害事例には、徒歩での帰宅途中に声をかけられて後ろから抱きつかれた例や、帰宅して玄関を開けたときに後ろから体を触られた例があります。玄関に入る前にも、周りを確認するよう子どもに伝えてください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/koramu2/koramu8.html", "警視庁「痴漢等の性犯罪被害防止対策」")}（{CHECKED}）</p>
          <h2 className="section-title">塾や習い事の帰り道は、親子で一緒に歩いて確認する</h2>
          <p className="text-sm text-g700 mb-3">警視庁の広報紙は、通学路や塾、遊び場への経路を親子で一緒に歩き、怖い目に遭ったときに駆け込める場所を確認するよう勧めています。防犯ブザーは、電池が切れていないか、子どもが使い方を覚えているかを定期的に点検します。</p>
          <p className="text-sm text-g700 mb-3">昼と夜では、道の見え方も開いている店も変わります。実際に帰る時刻に歩くと、街灯の少ない区間や、その時間には閉まっている店が分かります（帰る時刻に歩くことは当サイトの提案です）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.keishicho.metro.tokyo.lg.jp/about_mpd/joho/koho/koho_bn/bk_2021/koho95.files/2.pdf", "警視庁「広報けいしちょう」令和3年 第95号（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">夜道は交通事故にも注意</h2>
          <p className="text-sm text-g700 mb-3">警察庁によると、日の入り前後の1時間（薄暮時間帯）に起きた死亡事故は、自動車と歩行者の衝突が最も多く、その約8割が横断中です（2021〜2025年）。横断中の事故のうち約7割は、横断歩道以外の場所で起きています。</p>
          <p className="text-sm text-g700 mb-3">歩行中の死者・重傷者は10月から11月にかけて夜間の発生が目立って増え、小学生は10月が最も多くなっています（同じ5年間の合計）。日が短くなる時期は、特に注意が必要です。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・明るい目立つ色の服を着る</li>
            <li>・靴・服・かばんに反射材やライトを付ける</li>
            <li>・遠回りでも横断歩道を渡る</li>
          </ul>
          <p className="text-sm text-g700 mb-3">歩行者から車が見えていても、運転者からは歩行者がよく見えないことがあります。塾のかばんにも反射材を付けておくと、持ち替えたときの付け忘れを防げます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/traffic/anzen/hakubo.html", "警察庁「薄暮時間帯における交通事故防止」")}、{a("https://www.npa.go.jp/news/release/2026/R8akinoundou_koutuujikobunseki.pdf", "警察庁 令和8年秋の全国交通安全運動に関する交通事故分析（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">午後11時以降の外出は条例で制限されている</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">自治体</th>
                  <th className="p-3 text-left border-b-2 border-blue">深夜の時間</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">東京都</td>
                  <td className="p-3 text-left text-g700">午後11時〜午前4時</td>
                  <td className="p-3 text-left text-g700">保護者は、18歳未満の子に理由のない外出をさせないようにする。保護者の同意や正当な理由なく16歳未満を連れ出すなどした人は、30万円以下の罰金</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">神奈川県</td>
                  <td className="p-3 text-left text-g700">午後11時〜午前4時</td>
                  <td className="p-3 text-left text-g700">保護者は、特別の事情がある場合を除き、深夜に外出させてはならない。塾で外出する必要がある場合は「特別の事情」に含まれる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">時間や例外は都道府県によって異なります。授業の終わりが遅い塾に通う場合は、お住まいの都道府県の条例を確認し、迎えの方法を決めておいてください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.keishicho.metro.tokyo.lg.jp/about_mpd/keiyaku_horei_kohyo/horei_jorei/ken_iku.html", "警視庁「東京都青少年の健全な育成に関する条例の概要」")}、{a("https://www.pref.kanagawa.jp/docs/t7e/cnt/f4151/p819905.html", "神奈川県「青少年の深夜外出について」")}（{CHECKED}）</p>
          <h2 className="section-title">塾帰りの約束を決める（当サイトの整理）</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 歩く道を1本に決め、近道をしない</li>
            <li>2. 塾を出るときに連絡し、着く時刻の目安を伝える</li>
            <li>3. 歩いている間は、スマートフォンをかばんに入れる</li>
            <li>4. 決めた時刻を過ぎたら、保護者から連絡し、迎えに行く</li>
            <li>5. 遅い時間や、人通りのない区間がある日は迎えに行く</li>
          </ol>
          <p className="text-sm text-g700 mb-3">この一覧は、上の警視庁などの資料をもとに当サイトが作成しました。GPS端末は「塾を出た」「自宅に着いた」の通知や現在地の確認に使えますが、危険そのものを防ぐものではありません。道の選び方や迎えと組み合わせて使います。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/koramu2/koramu8.html", "警視庁「痴漢等の性犯罪被害防止対策」")}、{a("https://www.keishicho.metro.tokyo.lg.jp/about_mpd/joho/koho/koho_bn/bk_2021/koho95.files/2.pdf", "警視庁「広報けいしちょう」令和3年 第95号（PDF）")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/koramu2/koramu8.html", "警視庁「痴漢等の性犯罪被害防止対策」")}、{a("https://www.keishicho.metro.tokyo.lg.jp/about_mpd/keiyaku_horei_kohyo/horei_jorei/ken_iku.html", "警視庁「東京都青少年の健全な育成に関する条例の概要」")}、{a("https://www.pref.kanagawa.jp/docs/t7e/cnt/f4151/p819905.html", "神奈川県「青少年の深夜外出について」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/bouhan-buzzer-tsukaikata/" className="btn-primary">防犯ブザーの使い方</Link>
              <Link href="/knowledge/kodomo-110ban-no-ie/" className="btn-accent">こども110番の家とは</Link>
              <Link href="/knowledge/nagara-smartphone/" className="btn-primary">ながらスマホの危険</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
