import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "パパ活の危険とは｜「食事だけ」から始まる被害の公的な事例・18歳未満に関わる法律・保護者の声のかけ方と相談先【2026年12月】",
  description:
    "18歳未満の子どもがパパ活で被害にあう危険を、総務省・警察・大阪府の資料で整理しています。食事だけのつもりから始まった事例、警察庁の令和7年統計、相手と子ども本人に関わる法律、気づいたときの声のかけ方、匿名でも使える相談先を掲載しています。",
  keywords: ["パパ活 危険", "パパ活 未成年", "パパ活 高校生 危険", "パパ活 相談"],
};

const CHECKED = '2026年12月22日確認';

const faqData = [
  {
    q: "食事だけのパパ活なら安全ですか？",
    a: "安全とはいえません。総務省は、食事中に相手が飲み物へ睡眠薬を入れた事例を紹介しています。警視庁も、食事やカラオケだけのつもりが、後から脅されて性的な被害にあった高校生の事例を載せています。",
  },
  {
    q: "子どもがパパ活をしていた場合、子どもが逮捕されますか？",
    a: "18歳未満を相手にした買春で処罰されるのは大人の側で、法律は子どもを保護の対象としています。ただし、出会い系サイトでお金を受け取ることを示して相手を誘う書き込みは、子どもでも罰則の対象です。個別の扱いは警察の少年相談窓口に確認してください。",
  },
  {
    q: "子どもが親に知られたくないと言っています。どこに相談できますか？",
    a: "Cure Time は、匿名のチャットで毎日17時から21時まで相談を受け付けています。電話なら、性犯罪・性暴力のワンストップ支援センター（#8891）があり、通話料は無料です。",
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

export default function PapakatsuKikenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "パパ活の危険と相談先", datePublished: '2026-12-22', dateModified: '2026-12-22', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "パパ活の危険と相談先" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">安全対策</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">パパ活の危険とは？18歳未満の子どもを被害から守るために保護者が知っておきたいこと</h1>
          <p className="text-g600 text-lg">18歳未満の子どもがパパ活に関わったときの危険と、法律、家庭での対応、相談先を、国や警察の資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">「食事だけ」のつもりでも、性被害・脅し・薬物・つきまといにつながった事例があります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>危険</strong>：総務省は、呼び方が変わっても援助交際と危険性は全く変わらないとしています。</li>
              <li>・<strong>法律</strong>：18歳未満を相手にした買春は、大人の側が処罰されます。子どもは保護の対象です。</li>
              <li>・<strong>気づいたとき</strong>：責めずに話を聞き、性被害の相談は #8103 か #8891、つきまといや脅しは警察に相談します。</li>
            </ul>
          </div>

          <h2 className="section-title">公的な資料にある被害の事例</h2>
          <p className="text-sm text-g700 mb-3">総務省は、デートや食事だけで金銭的な支援をしてくれる異性との交際活動がパパ活と呼ばれていると説明しています。食事だけなら安全だと考えて始めても、次のような被害が紹介されています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">資料</th>
                  <th className="p-3 text-left border-b-2 border-blue">始まり</th>
                  <th className="p-3 text-left border-b-2 border-blue">起きたこと</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">総務省</td>
                  <td className="p-3 text-left text-g700">お小遣いがほしくて、SNSで相手を募集し食事に行った</td>
                  <td className="p-3 text-left text-g700">席を離れた間に、相手が飲み物に睡眠薬を入れた。店員が異変に気づいて助かった</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警視庁（高校2年生・16歳）</td>
                  <td className="p-3 text-left text-g700">カラオケや食事だけでお金をもらえていた</td>
                  <td className="p-3 text-left text-g700">「周りにばらすぞ」と脅され、わいせつな被害にあった</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">大阪府</td>
                  <td className="p-3 text-left text-g700">書き込みに応じた大人と、希望どおりのデートをしていた</td>
                  <td className="p-3 text-left text-g700">何度か会ううちにホテルに連れ込まれ、裸の写真を撮られた</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">3つの事例に共通するのは、最初の約束と違うことが後から起きている点です。相手の本名や連絡先が分からないまま会っていると、被害にあった後の対応も難しくなります。</p>
          <p className="text-sm text-g700 mb-3">総務省は、お金を支払ってもらえないばかりか、児童買春、薬物投与、誘拐、ストーカー、恐喝などの犯罪の被害にあう場合もあるとして、注意を呼びかけています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/community.html", "総務省「インターネットトラブル事例集」")}、{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/kodomo/survey_h26.html", "警視庁（2021年6月1日更新）")}、{a("https://www.pref.osaka.lg.jp/o090136/koseishonen/osaka_sns/sns_seishonen.html", "大阪府（2026年4月10日更新）")}。共通点の整理は当サイトによるものです（{CHECKED}）</p>
          <h2 className="section-title">警察庁の統計（令和7年）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">人数・件数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">SNSがきっかけで犯罪の被害にあった18歳未満</td>
                  <td className="p-3 text-left text-g700">1,566人（前年より80人増）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">うち中学生</td>
                  <td className="p-3 text-left text-g700">758人（48.4％）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">うち高校生</td>
                  <td className="p-3 text-left text-g700">579人（37.0％）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">最初に投稿したのが子ども本人</td>
                  <td className="p-3 text-left text-g700">1,162人（74.2％）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">その投稿が「援助交際募集」</td>
                  <td className="p-3 text-left text-g700">150人（1,162人の12.9％）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">児童買春の被害児童（SNS以外も含む）</td>
                  <td className="p-3 text-left text-g700">236人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">不同意性交等で検挙（18歳未満が主な被害者）</td>
                  <td className="p-3 text-left text-g700">1,588件（前年1,461件）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">パパ活だけを取り出した件数は公表されていません。最も近い区分は「援助交際募集」です。児童買春の被害は前年の283人から減りましたが、不同意性交等の検挙は増えているため、子どもの性被害全体が減ったとはいえません。</p>
          <p className="text-sm text-g700 mb-3">被害のきっかけになった投稿の内訳は<Link href="/knowledge/kodomo-sns-trouble/" className="text-blue underline">子どものSNSトラブル</Link>で紹介しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenhikoujyokyo.pdf", "警察庁「令和7年における少年非行及び子供の性被害の状況」")}。15・16・21・22頁（{CHECKED}）</p>
          <h2 className="section-title">18歳未満に関わる法律</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">法律</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">罰則</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">児童買春・児童ポルノ禁止法 4条</td>
                  <td className="p-3 text-left text-g700">お金などを渡す約束をして、18歳未満と性交等をすること</td>
                  <td className="p-3 text-left text-g700">5年以下の拘禁刑または300万円以下の罰金</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">刑法177条3項</td>
                  <td className="p-3 text-left text-g700">16歳未満との性交等。13〜15歳の場合は、相手が5歳以上年上のとき</td>
                  <td className="p-3 text-left text-g700">5年以上の有期拘禁刑</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">刑法182条</td>
                  <td className="p-3 text-left text-g700">わいせつの目的で、16歳未満にお金を渡す約束などをして会うことを求めること</td>
                  <td className="p-3 text-left text-g700">1年以下の拘禁刑または50万円以下の罰金。会った場合は2年以下または100万円以下</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">東京都の条例 18条の6</td>
                  <td className="p-3 text-left text-g700">18歳未満とのみだらな性交等</td>
                  <td className="p-3 text-left text-g700">2年以下の拘禁刑または100万円以下の罰金</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">処罰されるのは相手の側です。児童買春・児童ポルノ禁止法は、児童買春の相手方となった子どもについて、相談や指導、一時保護などの措置をとるよう国や都道府県に求めています。子どもが「自分も悪いことをしたから言えない」と考えている場合は、このことを伝えてください。</p>
          <p className="text-sm text-g700 mb-3">一方で、子ども本人の行為が問題になる場面もあります。出会い系サイト規制法は、対象となる出会い系の事業のサービスに、お金を受け取ることを示して異性との交際の相手を誘う書き込みをすることを禁じており、大人でも子どもでも100万円以下の罰金の対象です。一般のSNSへの投稿のすべてが、この法律に当たるわけではありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://laws.e-gov.go.jp/law/411AC0100000052", "児童買春・児童ポルノ禁止法")}、{a("https://laws.e-gov.go.jp/law/140AC0000000045", "刑法")}、{a("https://laws.e-gov.go.jp/law/415AC0000000083", "出会い系サイト規制法")}、{a("https://www.reiki.metro.tokyo.lg.jp/reiki/reiki_honbun/g101RG00002150.html", "東京都青少年の健全な育成に関する条例")}、{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/kodomo/deai_saito.html", "警視庁「いわゆる出会い系サイトに関する注意」")}。刑法182条にも、13〜15歳の場合は相手が5歳以上年上という条件があります。個別の判断は警察や弁護士に確認してください（{CHECKED}）</p>
          <h2 className="section-title">お金のトラブルと税金</h2>
          <p className="text-sm text-g700 mb-3">約束したお金を払ってもらえない、後から返すよう求められるといった場合も、本人だけで相手と交渉するのは避けてください。やり取りを保存し、保護者と一緒に警察に相談します。</p>
          <p className="text-sm text-g700 mb-3">受け取ったお金には税金がかかることがあります。個人から財産をもらった場合の贈与税は、1年間の合計から110万円を差し引いた残りにかかります。活動の実態によっては所得として扱われる可能性もあります。パパ活のお金がどちらに当たるかを示した国税庁の資料は確認できなかったため、実際に受け取っている場合は税務署に確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.nta.go.jp/taxes/shiraberu/taxanswer/zoyo/4402.htm", "国税庁 No.4402")}、{a("https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1500.htm", "国税庁 No.1500")}（{CHECKED}）</p>
          <h2 className="section-title">保護者が気づくきっかけと声のかけ方</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・説明のない外出や、帰宅の遅い日が増えた</li>
            <li>・買った覚えのない服や持ち物が増えた</li>
            <li>・推し活などでお金が必要だと話していたのに、急に困らなくなった</li>
            <li>・スマホの通知を隠す、特定の相手とのやり取りを見せたがらない</li>
          </ul>
          <p className="text-sm text-g700 mb-3">総務省の事例集は、こそこそ外出したり急に服が増えたりすると家族も気づくと説明しています。警視庁の相談窓口には、推し活にはまり、お金を稼ぐために援助交際をしているようだという保護者の相談も寄せられています。1つ当てはまるだけで決めつけず、まずお金に困っていないかを尋ねるところから始めてください。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">場面</th>
                  <th className="p-3 text-left border-b-2 border-blue">伝え方の例</th>
                  <th className="p-3 text-left border-b-2 border-blue">避けたいこと</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">気になったとき</td>
                  <td className="p-3 text-left text-g700">「最近お金で困っていることはない？」</td>
                  <td className="p-3 text-left text-g700">スマホを取り上げて問い詰める</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">話してくれたとき</td>
                  <td className="p-3 text-left text-g700">「話してくれてありがとう」「あなたは悪くないよ」</td>
                  <td className="p-3 text-left text-g700">「隙があった」「なぜ行ったの」と責める</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">被害があったとき</td>
                  <td className="p-3 text-left text-g700">「一緒に相談しよう」</td>
                  <td className="p-3 text-left text-g700">詳しいことを何度も聞く</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">政府広報は、専門家でない大人が聞きすぎると、子どもの記憶に影響するおそれがあると説明しています。詳しい聞き取りは相談機関に任せてください。被害の直後は、服を洗わずに保管し、早めに受診します。緊急避妊薬は、被害から72時間以内の服用が目安です。聞き方の注意は<Link href="/knowledge/kodomo-seihigai/" className="text-blue underline">子どもの性被害に気づくサインと最初の対応</Link>で紹介しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case15_detail.html", "総務省「インターネットトラブル事例集」事例15")}、{a("https://www.keishicho.metro.tokyo.lg.jp/sodan/shonen/young.html", "警視庁「ヤング・テレホン・コーナー」（2026年10月1日更新）")}、{a("https://www.gov-online.go.jp/article/202312/entry-5240.html", "政府広報オンライン（2026年5月18日更新）")}。一覧の後半2項目と「気になったとき」の例は当サイトの提案です（{CHECKED}）</p>
          <h2 className="section-title">相談先</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">窓口</th>
                  <th className="p-3 text-left border-b-2 border-blue">連絡先・受付</th>
                  <th className="p-3 text-left border-b-2 border-blue">向いている相談</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">性犯罪被害相談電話（警察）</td>
                  <td className="p-3 text-left text-g700">#8103・無料</td>
                  <td className="p-3 text-left text-g700">性被害を警察に相談したい</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ワンストップ支援センター</td>
                  <td className="p-3 text-left text-g700">#8891・無料</td>
                  <td className="p-3 text-left text-g700">受診や心のケアも含めて相談したい</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Cure Time</td>
                  <td className="p-3 text-left text-g700">毎日17〜21時・チャット・匿名可</td>
                  <td className="p-3 text-left text-g700">電話では話しにくい。子ども本人が使いたい</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ヤング・テレホン・コーナー（警視庁）</td>
                  <td className="p-3 text-left text-g700">03-3580-4970・平日8:30〜20:00、土日9:00〜17:00</td>
                  <td className="p-3 text-left text-g700">東京都の子どもと保護者。非行や交友関係の相談</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警察相談専用電話</td>
                  <td className="p-3 text-left text-g700">#9110・平日8:30〜17:15が目安</td>
                  <td className="p-3 text-left text-g700">脅し、つきまとい、お金の要求</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">児童相談所相談専用ダイヤル</td>
                  <td className="p-3 text-left text-g700">0120-189-783・無料</td>
                  <td className="p-3 text-left text-g700">家庭での対応に困っている</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">東京都以外の少年相談の窓口は、警察庁の一覧から探せます。相手から脅されている、家の近くに来ているなど、危険が迫っているときは110番に通報してください。脅されても、お金や写真を追加で送らないようにします。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/higaisya/seihanzai/seihanzai.html", "警察庁「#8103」")}、{a("https://www.gender.go.jp/policy/no_violence/seibouryoku/consult.html", "内閣府「#8891」")}、{a("https://curetime.jp/", "Cure Time")}、{a("https://www.keishicho.metro.tokyo.lg.jp/sodan/shonen/young.html", "警視庁「ヤング・テレホン・コーナー」（2026年10月1日更新）")}、{a("https://www.npa.go.jp/bureau/safetylife/syonen/soudan.html", "警察庁「都道府県警察の少年相談窓口」")}、{a("https://www.gov-online.go.jp/article/201309/entry-7508.html", "政府広報オンライン「#9110」（2026年3月3日更新）")}、{a("https://www.cfa.go.jp/policies/jidougyakutai/gyakutai-taiou-dial", "こども家庭庁「児童相談所の相談ダイヤル」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/community.html", "総務省「インターネットトラブル事例集」")}、{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/kodomo/survey_h26.html", "警視庁（2021年6月1日更新）")}、{a("https://laws.e-gov.go.jp/law/415AC0000000083", "出会い系サイト規制法")}、{a("https://curetime.jp/", "Cure Time")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-seihigai/" className="btn-primary">性被害に気づくサイン</Link>
              <Link href="/knowledge/online-grooming/" className="btn-accent">オンライングルーミングとは</Link>
              <Link href="/knowledge/jk-business/" className="btn-primary">JKビジネスとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
