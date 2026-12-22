import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "スクールガードとは｜活動内容と時間、登録の方法、スクールガード・リーダーとの違いを文科省と市の資料で確認【2026年12月】",
  description:
    "スクールガードは、登下校中の子どもを見守る地域のボランティアです。スクールガード・リーダーとの違いを表で比べ、船橋市と札幌市の活動例、1回10〜30分などの時間の目安、登録の方法、車を止めないなどの注意点をまとめました。",
  keywords: ["スクールガード", "スクールガードリーダー", "スクールガード 登録", "学校安全ボランティア"],
};

const CHECKED = '2026年12月23日確認';

const faqData = [
  {
    q: "スクールガードは報酬がありますか？",
    a: "スクールガードはボランティアです。文部科学省の資料では、国の補助の対象は帽子や腕章、ボランティア保険料などです。謝金の補助は、スクールガード・リーダーの活動が対象とされています。",
  },
  {
    q: "働いている保護者でも参加できますか？",
    a: "自治体によりますが、船橋市は「できるときに、できる範囲で」とし、出勤するときに途中まで子どもと一緒に歩く活動例を紹介しています。",
  },
  {
    q: "旗を持って横断歩道に立つ人もスクールガードですか？",
    a: "地域によって異なります。千葉県には、通学路で子どもの誘導などを行う「交通安全推進隊」という別の制度があり、船橋市は交通安全の見守りをする人に、あわせて登録するよう呼びかけています。",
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

export default function SchoolguardPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "スクールガードとは", datePublished: '2026-12-23', dateModified: '2026-12-23', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "スクールガードとは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">通学</span>
            <span className="tag-pill bg-orange text-white">地域の見守り</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">スクールガードとは：活動内容、登録の方法、リーダーとの違い</h1>
          <p className="text-g600 text-lg">スクールガードの役割と始め方を、文部科学省と市の公式資料で確認しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">スクールガードは登下校を見守る地域のボランティア。登録先は主に小学校です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・「スクールガード・リーダー」は、警察官OBや教職員OBなどが委嘱を受けて助言する役割です。</li>
              <li>・船橋市では1回10分から30分程度、週1回や月1回の参加もできます。</li>
              <li>・車を止める権限はないため、横断のときは子どもに待ってもらいます。</li>
            </ul>
          </div>

          <h2 className="section-title">スクールガードとは：通学路で子どもを見守る地域のボランティア</h2>
          <p className="text-sm text-g700 mb-3">スクールガードは、地域の住民や保護者がボランティアとして登下校中の子どもを見守る活動、またはその活動をする人のことです。文部科学省は「学校安全ボランティア」とも表記し、通学路の巡回パトロールや危険箇所の監視などを行う人と説明しています。</p>
          <p className="text-sm text-g700 mb-3">国の補助事業は2005年度（平成17年度）に始まりました。国が3分の1を補助し、実際の募集や登録は市区町村や学校が行います。そのため、呼び方や登録の方法、渡される物は地域によって異なります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://manabi-mirai.mext.go.jp/upload/03SGL.pdf", "文部科学省「地域ぐるみの学校安全体制整備推進事業」令和5年度要求資料（PDF）")}、{a("https://anzenkyouiku.mext.go.jp/mextshiryou/data/torikumi/schoolguard/r7_sg_gairyaku.pdf", "同 令和7年度の概要（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">スクールガードとスクールガード・リーダーの違い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">スクールガード</th>
                  <th className="p-3 text-left border-b-2 border-blue">スクールガード・リーダー</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">担い手</td>
                  <td className="p-3 text-left text-g700">地域の住民、保護者など</td>
                  <td className="p-3 text-left text-g700">警察官OB・OG、教職員OB・OG、防犯の知識がある人など</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">なり方</td>
                  <td className="p-3 text-left text-g700">学校などに登録する</td>
                  <td className="p-3 text-left text-g700">自治体から委嘱される</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">主な活動</td>
                  <td className="p-3 text-left text-g700">登下校の見守り、通学路の巡回</td>
                  <td className="p-3 text-left text-g700">学校や通学路の定期的な巡回、スクールガードや学校への助言</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">国の補助の対象</td>
                  <td className="p-3 text-left text-g700">帽子や腕章などの消耗品、ボランティア保険料、養成講習会</td>
                  <td className="p-3 text-left text-g700">謝金、旅費、育成講習会など</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">リーダーは見守りの人数を増やす役ではなく、活動する人に警備上のポイントや不審者への対応を教える役です。船橋市では2025年度に13人のリーダーが、市立の小・中学校と特別支援学校を担当しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://manabi-mirai.mext.go.jp/upload/03SGL.pdf", "文部科学省「地域ぐるみの学校安全体制整備推進事業」令和5年度要求資料（PDF）")}、{a("https://anzenkyouiku.mext.go.jp/mextshiryou/data/torikumi/schoolguard/r7_sg_gairyaku.pdf", "同 令和7年度の概要（PDF）")}、{a("https://www.city.funabashi.lg.jp/kurashi/bousai/002/04/p028323.html", "船橋市「スクールガード・リーダー事業」")}（{CHECKED}）</p>
          <h2 className="section-title">活動の内容と時間：船橋市と札幌市の例</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">船橋市</th>
                  <th className="p-3 text-left border-b-2 border-blue">札幌市</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">対象</td>
                  <td className="p-3 text-left text-g700">小学校を中心に実施</td>
                  <td className="p-3 text-left text-g700">市内の小学校・幼稚園・特別支援学校</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">活動</td>
                  <td className="p-3 text-left text-g700">登下校の時間帯に、通学路や近くの公園で見守る</td>
                  <td className="p-3 text-left text-g700">腕章などを着け、学校や通学路の付近を巡回する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">時間・頻度の目安</td>
                  <td className="p-3 text-left text-g700">10分から30分程度。週1回や月1回でもよい</td>
                  <td className="p-3 text-left text-g700">概要のページには記載なし</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">リーダー</td>
                  <td className="p-3 text-left text-g700">教職員OBなど</td>
                  <td className="p-3 text-left text-g700">警察官OB</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">船橋市は、出勤のついでに途中まで一緒に歩く、犬の散歩や買い物の時間を下校に合わせる、といった活動例を紹介しています。毎日決まった場所に立つ活動だけではありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.city.funabashi.lg.jp/kurashi/bousai/002/04/p004464.html", "船橋市「スクールガード事業」")}、{a("https://www.city.funabashi.lg.jp/kurashi/bousai/002/04/p028323.html", "船橋市「スクールガード・リーダー事業」")}、{a("https://www.city.sapporo.jp/kyoiku/top/procedure/documents/schoolguard.html", "札幌市「スクールガードの概要」")}（{CHECKED}）</p>
          <h2 className="section-title">登録の方法：まず近くの小学校に確認する</h2>
          <p className="text-sm text-g700 mb-3">船橋市の場合は、登録用紙を活動する小学校へ持参します。原則は2人以上の団体での登録ですが、個人の場合は校長を代表者とする団体の一員として登録できます。登録した人には腕章と帽子が渡されます。</p>
          <p className="text-sm text-g700 mb-3">ほかの市区町村では手順が異なります。申し込む前に、次の点を学校か教育委員会に聞いておくと安心です。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・登録が必要か、個人でも登録できるか</li>
            <li>・活動中のけがに備えるボランティア保険に入れるか、費用は誰が負担するか</li>
            <li>・腕章や帽子は貸与か、活動をやめるときに返すのか</li>
            <li>・不審な人や事故を見たときの連絡先</li>
            <li>・養成講習会があるか</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.city.funabashi.lg.jp/kurashi/bousai/002/04/p004464.html", "船橋市「スクールガード事業」")}（{CHECKED}）</p>
          <h2 className="section-title">見守るときの注意：車は止めず、子どもを止める</h2>
          <p className="text-sm text-g700 mb-3">船橋市は、スクールガードには自動車を停止させる権限がないと注意しています。横断歩道などでは車を止めようとせず、「車が来ているから今は渡らないでね」と子どもに声をかけて待ってもらいます。</p>
          <p className="text-sm text-g700 mb-3">不審な人が子どもに声をかけているのを見たときは、子どもに「大丈夫？」と声をかけます。危険を感じる場合は近づかず、110番に通報してください。</p>
          <p className="text-sm text-g700 mb-3">同市が見守りのポイントに挙げているのは、人通りの少ない道路や公園、高架下やトンネル、荒れた空き家や店舗の周辺、駐車場や駐輪場です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.city.funabashi.lg.jp/kurashi/bousai/002/04/p004464.html", "船橋市「スクールガード事業」")}（{CHECKED}）</p>
          <h2 className="section-title">どのくらいの学校で見守りが行われているか</h2>
          <p className="text-sm text-g700 mb-3">文部科学省の調査（令和5年度実績）では、小学校の92.7％が、登下校の安全確保の手段として「保護者や地域の人の同伴・見守り」を挙げました。スクールガード以外の見守りも含む数字です。</p>
          <p className="text-sm text-g700 mb-3">国の補助事業の予算は、2024年度の3億2,900万円から2025年度は2億4,000万円になりました（2024年度には別に8,200万円の補正予算があります）。全国のスクールガードの人数は、今回確認した資料には載っていませんでした。</p>
          <p className="text-sm text-g700 mb-3">見守りの人がいる区間は、通学路の一部です。お子さまの帰り道で大人の目が届きにくい区間がどこかを歩いて確かめ、友だちと帰る、迎えに行くなどの方法を考えておくことをおすすめします。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/a_menu/kenko/anzen/20241218-ope_dev03-3.pdf", "文部科学省 学校安全の推進に関する計画に係る取組状況調査〔令和5年度実績〕（PDF）")}、{a("https://anzenkyouiku.mext.go.jp/mextshiryou/data/torikumi/schoolguard/r7_sg_gairyaku.pdf", "同 令和7年度の概要（PDF）")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://manabi-mirai.mext.go.jp/upload/03SGL.pdf", "文部科学省「地域ぐるみの学校安全体制整備推進事業」令和5年度要求資料（PDF）")}、{a("https://www.city.funabashi.lg.jp/kurashi/bousai/002/04/p004464.html", "船橋市「スクールガード事業」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/toukouhan/" className="btn-primary">登校班とは</Link>
              <Link href="/knowledge/kodomo-110ban-no-ie/" className="btn-accent">こども110番の家</Link>
              <Link href="/knowledge/gakkou-bouhan-camera/" className="btn-primary">学校の防犯カメラ</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
