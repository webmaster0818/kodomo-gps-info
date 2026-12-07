import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'オンライングルーミングとは｜SNSで子どもを手なずける手口・16歳未満への面会要求等罪の内容と検挙数・家庭での対策を公的資料で確認【2026年12月】',
  description:
    'オンライングルーミング（SNSなどで子どもに近づき手なずける行為）について、こども家庭庁・法務省の資料で手口を整理しています。2023年に新設された刑法182条「16歳未満の者に対する面会要求等」の内容と罰則、警察庁の検挙数、家庭でできる対策と相談先をまとめています。',
  keywords: ['オンライングルーミング', 'グルーミング 子供', 'グルーミング SNS', '面会要求罪', '16歳未満 面会要求'],
};

const CHECKED = '2026年12月7日確認';
const CFA = 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/0edff80e-78f3-4ce9-beb0-8940a26008cf/6d66be39/20260818_policies_child-safety_efforts_koseibouhou_odanshishin_09.pdf';
const MOJ_REPORT = 'https://www.moj.go.jp/content/001348651.pdf';
const KEIHO = 'https://laws.e-gov.go.jp/law/140AC0000000045';
const MOJ_QA = 'https://www.moj.go.jp/keiji1/keiji12_00200.html';
const GOV_RULE = 'https://www.gov-online.go.jp/article/202610/entry-11657.html';
const GOV_SNS = 'https://www.gov-online.go.jp/article/201508/entry-10542.html';
const NPA_PDF = 'https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenhikoujyokyo.pdf';
const NPA_PAGE = 'https://www.npa.go.jp/policy_area/no_cp/prevent/self-portrait.html';
const OSAKA = 'https://www.pref.osaka.lg.jp/o090136/koseishonen/jorei/zigadorihigai.html';
const HAKUSHO = 'https://www.npa.go.jp/hanzaihigai/whitepaper/2024/zenbun/part3_siryo/siryo-9.html';

const law: [string, string, string][] = [
  ['182条1項（面会要求）', 'わいせつの目的で、16歳未満の者に①威迫・偽計・誘惑して面会を要求する、②拒まれたのに繰り返し面会を要求する、③金銭などの利益を供与・申込み・約束して面会を要求する', '1年以下の拘禁刑または50万円以下の罰金'],
  ['182条2項（面会）', '1項の罪を犯し、その結果わいせつの目的で実際に会う', '2年以下の拘禁刑または100万円以下の罰金'],
  ['182条3項（映像送信要求）', '16歳未満の者に、性交等の姿態や性的な部位を露出した姿態などをとってその映像を送信するよう要求する', '1年以下の拘禁刑または50万円以下の罰金'],
];

const stats: [string, string, string][] = [
  ['16歳未満の者に対する面会要求等（合計）', '134件・56人・82人', '127件・65人・88人'],
  ['うち わいせつ目的面会要求', '34件・17人・24人', '29件・17人・23人'],
  ['うち わいせつ目的面会', '25件・11人・14人', '23件・11人・20人'],
  ['うち 映像送信要求', '75件・28人・44人', '75件・37人・45人'],
];

const faqData = [
  {
    q: 'オンライングルーミングとは何ですか？',
    a: 'グルーミングは「手なずけ」の意味で、こども家庭庁は性的グルーミングを「児童等に徐々に近づき、警戒心を解いて自分を信用させることで、性暴力を振るいやすくするための加害者の行動」と説明しています。法務省の検討会の報告書（案）では、SNS 等を通じて徐々に子どもの信頼を得たうえで会う約束をするなどの類型が例に挙げられています。当サイトでは、このうち SNS やオンラインゲームなどインターネット上で行われるものをオンライングルーミングと呼んでいます（2026年12月7日確認）。',
  },
  {
    q: 'SNS で会おうと誘うだけで犯罪になりますか？',
    a: '2023年7月13日に施行された刑法182条により、わいせつの目的で16歳未満の者に対し、脅す・だます・誘惑する、断られても繰り返す、お金や物を渡す約束をするなどの方法で面会を要求すると、実際に会わなくても処罰の対象になります。相手が13歳以上16歳未満の場合は、行為者が5歳以上年長であることが要件です。',
  },
  {
    q: '子どもが被害にあっているか、どう気づけばよいですか？',
    a: 'こども家庭庁は、性的グルーミングは親身に話を聞く・褒めるといった通常の大人の行動と似ているため、第三者や子どもにとって加害の意図があるかどうかの見極めが難しいと説明しています。大阪府は、日ごろから子どもとコミュニケーションをとり、異変を感じたら子どもを責めずに話を聞くことを勧めています。',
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

export default function OnlineGroomingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'オンライングルーミングとは', datePublished: '2026-12-07', dateModified: '2026-12-07', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'オンライングルーミングとは' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">SNS</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">オンライングルーミングとは？SNSで子どもを手なずける手口と法律・対策</h1>
          <p className="text-g600 text-lg">SNS やオンラインゲームで子どもに近づき、信頼させてから性被害につなげる「グルーミング」について、こども家庭庁・法務省・警察庁の資料と刑法の条文で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：親身な態度で信頼させるのが手口で、16歳未満への面会要求は2023年から犯罪です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>手口</strong>：優しく声をかける、悩みの相談にのる、ほめる、プレゼントをするなどで信頼させ、「2人だけの秘密」と口止めします。普通の親切と見分けにくいのが特徴です。</li>
              <li>・<strong>法律</strong>：刑法182条で、わいせつ目的の16歳未満への面会要求・面会・性的な映像の送信要求が処罰されます（2023年7月13日施行）。令和7年の検挙は127件でした。</li>
              <li>・<strong>家庭での対策</strong>：知らない人とメッセージを交換しない等のルールづくり、フィルタリングとペアレンタルコントロール、困ったときにすぐ相談できる関係づくりが勧められています。</li>
            </ul>
          </div>

          <h2 className="section-title">グルーミングの手口（公的資料の説明）</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>信頼させる</strong>：優しく声をかける、悩み等の相談にのって共感する様子を示す、容姿や性格をほめる、プレゼントをするなど、親身な態度で安心させます。</li>
            <li>・<strong>少しずつ引き上げる</strong>：性的な話題や行為への抵抗感を段階的になくさせます。</li>
            <li>・<strong>口止めする</strong>：「2人だけの秘密」などと口止めし、罪悪感や羞恥心を利用して発覚しないよう仕向けます。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">こども家庭庁の指針は教育・保育の現場向けの資料ですが、法務省の検討会の報告書（案）では、SNS 等を通じて徐々に子どもの信頼を得たうえで会う約束をする類型が例に挙げられ、子どもが被害にあっていることを認識できない点も指摘されています。政府広報オンラインは、SNS 上で性別を偽って誘い出す、「秘密をばらす」と脅して誘い出す、「芸能人と知り合いだから会わせてあげる」などの甘い言葉で誘い出す例を挙げています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(CFA, 'こども家庭庁「横断指針」（令和8年8月改訂）【コラム】性的グルーミング（性的手なずけ）の概要')}・{a(MOJ_REPORT, '法務省「性犯罪に関する刑事法検討会」取りまとめ報告書（案）（令和3年5月）')}・{a(GOV_RULE, '政府広報オンライン「性犯罪の新ルール」')}（{CHECKED}）。「オンライングルーミング」という語そのものの定義は、当サイトが確認した範囲では国のページに見当たりませんでした。</p>

          <h2 className="section-title">刑法182条「16歳未満の者に対する面会要求等」</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">条文</th>
                  <th className="p-3 text-left border-b-2 border-blue">処罰される行為（要約）</th>
                  <th className="p-3 text-left border-b-2 border-blue">法定刑</th>
                </tr>
              </thead>
              <tbody>
                {law.map(([k, d, p]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{k}</td>
                    <td className="p-3 text-g700">{d}</td>
                    <td className="p-3 text-g700">{p}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">相手が13歳以上16歳未満の場合は、行為者がその子より5歳以上年長であることが要件です。令和5年法律第66号で新設され、2023年7月13日に施行されました。法務省は、面会の結果実際に性的行為に及んだ場合は不同意わいせつ罪または不同意性交等罪、映像を実際に送らせた場合は不同意わいせつ罪が成立し得ると説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(KEIHO, 'e-Gov 法令検索「刑法」182条')}・{a(MOJ_QA, '法務省「性犯罪関係の法改正等 Q&A」')}（{CHECKED}）。要約は当サイトによるもので、正確な内容は条文で確認してください。</p>

          <h2 className="section-title">検挙の状況（令和6年・令和7年）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">罪名</th>
                  <th className="p-3 text-left border-b-2 border-blue">令和6年（件数・人員・被害者数）</th>
                  <th className="p-3 text-left border-b-2 border-blue">令和7年（件数・人員・被害者数）</th>
                </tr>
              </thead>
              <tbody>
                {stats.map(([k, r6, r7]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800">{k}</td>
                    <td className="p-3 text-g700">{r6}</td>
                    <td className="p-3 text-g700">{r7}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">令和7年の内訳では、映像送信要求が75件で合計127件の約6割を占めます（当サイト計算：75÷127＝59.1%）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(NPA_PDF, '警察庁「令和7年における少年非行及び子供の性被害の状況」')} 第4の1（20頁）（{CHECKED}）。SNS で知り合った相手からの被害の内訳は「<Link href="/knowledge/kodomo-sns-trouble/" className="text-blue underline">子どものSNSトラブル</Link>」、画像を送らされる被害は「<Link href="/knowledge/jigadori-higai/" className="text-blue underline">自画撮り被害とは</Link>」で紹介しています。</p>

          <h2 className="section-title">家庭でできる対策と相談先</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>家庭のルール</strong>：政府広報オンラインは「知らない人と電話やメール、メッセージの交換をしない」「個人が特定される情報を書き込まない」「下着姿や裸の写真は撮らない、撮らせない」「困ったことがあれば必ず保護者にすぐに相談する」などを例に挙げています。</li>
            <li>・<strong>フィルタリングとペアレンタルコントロール</strong>：警察庁は両方の活用を呼びかけ、オンラインゲームで知り合った者から誘い出される事案にも注意を促しています。設定方法は「<Link href="/knowledge/parental-control/" className="text-blue underline">ペアレンタルコントロールとは</Link>」「<Link href="/knowledge/anshin-filter/" className="text-blue underline">あんしんフィルターとは</Link>」で紹介しています。</li>
            <li>・<strong>異変に気づいたら</strong>：やり取りを削除せず証拠として保存し、子どもを責めずに話を聞いたうえで警察や相談機関に相談します（大阪府）。</li>
            <li>・<strong>相談先</strong>：警察相談専用電話 #9110（平日8:30〜17:15・都道府県警察で異なる）、性犯罪被害相談電話 #8103（24時間・通話料無料）。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a(GOV_SNS, '政府広報オンライン「SNS利用による性被害等からこどもを守るには」')}・{a(NPA_PAGE, '警察庁「STOP!子供の性被害」')}・{a(OSAKA, '大阪府')}・{a(HAKUSHO, '警察庁「令和6年版犯罪被害者白書」相談先一覧（令和6年4月現在）')}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a(CFA, 'こども家庭庁')}・{a(MOJ_REPORT, '法務省 検討会報告書（案）')}・{a(KEIHO, '刑法')}・{a(OSAKA, '大阪府')}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/jigadori-higai/" className="btn-primary">自画撮り被害とは</Link>
              <Link href="/knowledge/kodomo-sns-trouble/" className="btn-accent">子どものSNSトラブル</Link>
              <Link href="/knowledge/parental-control/" className="btn-primary">ペアレンタルコントロールとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
