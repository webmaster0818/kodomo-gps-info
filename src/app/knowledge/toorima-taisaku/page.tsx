import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "通り魔対策を子どもにどう教える？｜「抵抗せずすぐ逃げる」警察の呼びかけと逃げる先・電車内の通報・事件後の登下校を公的資料で確認【2026年12月】",
  description:
    "通り魔に遭遇したときは、抵抗せずすぐ逃げることを警察が呼びかけています。通り魔殺人事件の定義と過去の件数、子どもの逃げる先、電車内の非常通報装置、近くで事件が起きた後の登下校の対応を、警察・法務省・文部科学省の資料で整理しました。",
  keywords: ["通り魔 対策", "通り魔 対処法", "通り魔 子供", "通り魔 逃げる"],
};

const CHECKED = '2026年12月24日確認';

const faqData = [
  {
    q: "通り魔に遭ったら、まず110番ですか？",
    a: "まず逃げることを優先してください。広島県警察は、身に危険を感じたら抵抗せずすぐに逃げるよう呼びかけています。通報は安全な場所に着いてから行います。離れた場所で不審者を見かけた場合は、ためらわず110番通報します。",
  },
  {
    q: "子どもに護身術を習わせた方がよいですか？",
    a: "当サイトが確認した警察・文部科学省の資料に、子どもが凶器を持った相手に立ち向かうことを勧める記載はありませんでした。逃げることと、助けを求めることを練習する方が資料の内容に沿っています。",
  },
  {
    q: "怖がらせずに伝えるにはどうすればよいですか？",
    a: "事件の詳しい話はせず、「へんだと思ったら離れる」「お店に入る」という行動だけを、通学路を歩きながら確認する方法があります。不安が強いときは、学校やスクールカウンセラーに相談してください。",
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

export default function ToorimaTaisakuPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "通り魔対策", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "通り魔対策" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">登下校</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">通り魔対策：子どもに教える「すぐ逃げる」と家庭の準備</h1>
          <p className="text-g600 text-lg">通り魔に遭遇したときの行動と、家庭で伝えておくことを、警察・法務省・文部科学省の資料で整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">抵抗せず、すぐに逃げます。通報は安全な場所に着いてからで構いません</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・広島県警察は「身に危険を感じたら、抵抗することなく、すぐに逃げましょう」と呼びかけています。</li>
              <li>・子どもの逃げる先は、交番・こども110番の家・コンビニなど大人のいる所です（警視庁）。</li>
              <li>・通り魔殺人事件は1993〜2011年の平均で年6.5件でした。その後の件数をまとめた公的資料は見つかりませんでした。</li>
            </ul>
          </div>

          <h2 className="section-title">通り魔殺人事件の定義と件数</h2>
          <p className="text-sm text-g700 mb-3">法務総合研究所の研究報告は、警察庁の資料をもとに「通り魔殺人事件」を「人の自由に出入りできる場所において、確たる動機がなく通りすがりに、不特定の者を、凶器を使用するなどして殺害する事件」と説明しています。未遂も含みます。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目（1993〜2011年）</th>
                  <th className="p-3 text-left border-b-2 border-blue">認知件数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">最も少ない年（1994年）</td>
                  <td className="p-3 text-left text-g700">2件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">最も多い年（2008年）</td>
                  <td className="p-3 text-left text-g700">14件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">19年間の平均</td>
                  <td className="p-3 text-left text-g700">6.5件</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">同報告は「増減に関する明確な傾向はなく、年による変動が大きい」としています。2012年以降の件数をまとめた公的な資料は、当サイトが確認した範囲では見つかりませんでした。上の数字は現在の件数を示すものではありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.moj.go.jp/content/000112398.pdf", "法務総合研究所 研究部報告50「無差別殺傷事犯に関する研究」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">子どもが被害に遭った事件の件数</h2>
          <p className="text-sm text-g700 mb-3">警察白書から、13歳未満の子どもが被害者となった刑法犯のうち、身体への被害に関わる罪種を抜き出しました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">罪種</th>
                  <th className="p-3 text-left border-b-2 border-blue">2023年</th>
                  <th className="p-3 text-left border-b-2 border-blue">2024年</th>
                  <th className="p-3 text-left border-b-2 border-blue">2025年</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">殺人</td>
                  <td className="p-3 text-left text-g700">43件</td>
                  <td className="p-3 text-left text-g700">61件</td>
                  <td className="p-3 text-left text-g700">60件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">傷害</td>
                  <td className="p-3 text-left text-g700">1,126件</td>
                  <td className="p-3 text-left text-g700">1,304件</td>
                  <td className="p-3 text-left text-g700">1,296件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">暴行</td>
                  <td className="p-3 text-left text-g700">1,292件</td>
                  <td className="p-3 text-left text-g700">1,357件</td>
                  <td className="p-3 text-left text-g700">1,430件</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">この件数には、家庭内など顔見知りによる事件も含まれます。見知らぬ相手による路上の事件だけを数えたものではないため、通り魔の被害件数として読まないようご注意ください。</p>
          <p className="text-sm text-g700 mb-3">白書は、2025年5月に大阪府や東京都で、通学路や学校で児童や教職員が巻き込まれる事件が発生したことにも触れています。これを受けて警察庁は、教育委員会などと連携するよう都道府県警察に指示しました。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/hakusyo/r08/pdf/05_dai2sho.pdf", "警察庁「令和8年版 警察白書」第2章（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">遭遇したときの行動：警察・文科省の資料</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">対象</th>
                  <th className="p-3 text-left border-b-2 border-blue">呼びかけの内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">出典</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">すべての人</td>
                  <td className="p-3 text-left text-g700">身に危険を感じたら、抵抗することなくすぐに逃げる。不審者を見かけたら、ためらわず110番通報する</td>
                  <td className="p-3 text-left text-g700">広島県警察</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">子ども</td>
                  <td className="p-3 text-left text-g700">大人のいる所へ急いで逃げる。警察署・交番、こども110番の家、コンビニエンスストア、お店など</td>
                  <td className="p-3 text-left text-g700">警視庁</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">教職員</td>
                  <td className="p-3 text-left text-g700">身近な物を使って間合いを取り、不審者から目を離さない。無理に制圧しようとせず、警察が来るまで安全に逃げ切る</td>
                  <td className="p-3 text-left text-g700">京都府警察</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">学校</td>
                  <td className="p-3 text-left text-g700">凶器を持った不審者が通学路の近くにいる場合は「緊急対応が必要」と判断し、110番通報と児童生徒の安全確保を行う</td>
                  <td className="p-3 text-left text-g700">文部科学省</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">広島県警察の資料は、2019年5月に川崎市で通学中の小学生らが襲われた事件の当日に出されたものです。京都府警察の「間合いを取る」という説明は教職員向けで、子どもに求める行動ではありません。子どもには「すぐ逃げる」だけを伝えます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.city.hiroshima.lg.jp/_res/projects/default_project/_page_/001/020/461/34619.pdf", "広島県警察本部「不審者を発見したら即110番！」（令和元年5月28日・PDF）")}、{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/kodomo/kodomo110.files/leaflet.pdf", "警視庁「おやこでまなぼう！」リーフレット（PDF）")}、{a("https://www.pref.kyoto.jp/fukei/anzen/seiki_t/documents/kyousyokuinhen.pdf", "京都府警察「子供安全QアンドA【教職員編】」（PDF）")}、{a("https://www.mext.go.jp/a_menu/kenko/anzen/__icsFiles/afieldfile/2019/05/07/1401870_01.pdf", "文部科学省「学校の危機管理マニュアル作成の手引」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">早く気づくための歩き方</h2>
          <p className="text-sm text-g700 mb-3">警視庁は性犯罪の被害防止策として、スマートフォンを操作しながら、音楽を聴きながらの「ながら」歩きは、周囲の状況がわかりにくくなるのでやめるよう呼びかけています。後をつけられているなどと不安に思うときは、近くのコンビニエンスストアなどに逃げ込んで助けを求めるか、110番通報をするよう勧めています。</p>
          <p className="text-sm text-g700 mb-3">この呼びかけは通り魔に限ったものではありませんが、異変に早く気づくという点では共通します。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/koramu2/koramu8.html", "警視庁「痴漢等の性犯罪被害防止対策」")}（{CHECKED}）</p>
          <h2 className="section-title">電車の中で起きたとき</h2>
          <p className="text-sm text-g700 mb-3">電車の車内には、乗務員に異常を知らせる装置があります。阪急電鉄は、全ての車両に非常通話（通報）装置を設置しており、乗車時に位置を確認するよう案内しています。装置には乗務員と通話できるものと、通報だけができるものがあります。設備は鉄道会社によって異なるため、よく使う路線で親子一緒に確認してください。</p>
          <p className="text-sm text-g700 mb-3">刃物については、国土交通省が鉄道運輸規程を改正し、他の利用者に危害を及ぼすおそれがないように梱包されていない刃物の車内への持ち込みを禁止しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.hankyu.co.jp/company/approach/anzen/2023_anzenreport_06.pdf", "阪急電鉄 安全報告書2023（非常用設備・PDF）")}、{a("https://www.mlit.go.jp/common/001291790.pdf", "国土交通省「刃物を鉄道車内に持ち込む際の梱包方法」ガイドライン（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">近くで事件が起きた後の登下校</h2>
          <p className="text-sm text-g700 mb-3">文部科学省の手引は、不審者が確保されていない場合の学校の対応を、次のように示しています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">タイミング</th>
                  <th className="p-3 text-left border-b-2 border-blue">対応</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">登校前</td>
                  <td className="p-3 text-left text-g700">必要に応じて自宅待機</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">下校前</td>
                  <td className="p-3 text-left text-g700">安全が確保されるまで学校に待機</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">登下校中</td>
                  <td className="p-3 text-left text-g700">警察などに安全確保への協力を要請し、保護者・地域住民にも協力を依頼</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">子どもだけの登下校が難しい場合</td>
                  <td className="p-3 text-left text-g700">保護者への引渡し、または保護者等の引率による集団登下校</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">保護者は、学校からの連絡を受け取れる状態にし、引渡しに行ける人を決めておくと対応しやすくなります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/a_menu/kenko/anzen/__icsFiles/afieldfile/2019/05/07/1401870_01.pdf", "文部科学省「学校の危機管理マニュアル作成の手引」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">家庭で伝えておくこと（当サイトの整理）</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・「おかしいな」と感じたら、理由を考えるより先に離れる</li>
            <li>・荷物は置いて逃げてよい</li>
            <li>・逃げる先は、人がいる店・交番・こども110番の家</li>
            <li>・安全な場所に着いてから、大人に知らせるか110番する</li>
            <li>・歩きながらスマートフォンやイヤホンを使わない</li>
          </ul>
          <p className="text-sm text-g700 mb-3">この一覧は、上の警察・文部科学省の資料をもとに当サイトが作成しました。「荷物は置いて逃げてよい」は資料に記載がなく、当サイトの提案です。GPS端末は居場所を知る手段で、危害そのものを防ぐものではありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.city.hiroshima.lg.jp/_res/projects/default_project/_page_/001/020/461/34619.pdf", "広島県警察本部「不審者を発見したら即110番！」（令和元年5月28日・PDF）")}、{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/kodomo/kodomo110.files/leaflet.pdf", "警視庁「おやこでまなぼう！」リーフレット（PDF）")}、{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/koramu2/koramu8.html", "警視庁「痴漢等の性犯罪被害防止対策」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.city.hiroshima.lg.jp/_res/projects/default_project/_page_/001/020/461/34619.pdf", "広島県警察本部「不審者を発見したら即110番！」（令和元年5月28日・PDF）")}、{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/kodomo/kodomo110.files/leaflet.pdf", "警視庁「おやこでまなぼう！」リーフレット（PDF）")}、{a("https://www.mext.go.jp/a_menu/kenko/anzen/__icsFiles/afieldfile/2019/05/07/1401870_01.pdf", "文部科学省「学校の危機管理マニュアル作成の手引」（PDF）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/ikanoosushi/" className="btn-primary">いかのおすしとは</Link>
              <Link href="/knowledge/fushinsha-tokucho/" className="btn-accent">不審者の特徴</Link>
              <Link href="/knowledge/kodomo-110ban-no-ie/" className="btn-primary">こども110番の家とは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
