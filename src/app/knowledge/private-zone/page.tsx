import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'プライベートゾーンとは｜どこを指すか・文部科学省「生命の安全教育」での年齢別の教え方・13歳未満の被害件数を公的資料で確認【2026年12月】',
  description:
    'プライベートゾーン（水着で隠れる部分と口）の意味を、文部科学省「生命の安全教育」の令和8年3月改訂版の手引きで整理しています。幼児期・小学校低中学年・高学年で教える内容、警察庁統計の13歳未満の被害件数、相談先をまとめています。',
  keywords: ['プライベートゾーン', 'プライベートゾーン とは', 'プライベートゾーン 教え方', 'プライベートパーツ', '生命の安全教育'],
};

const CHECKED = '2026年12月15日確認';
const GUIDE = 'https://www.mext.go.jp/content/20260326-mxt_kyousei02-000014005-001.pdf';
const SLIDE_Y = 'https://www.mext.go.jp/content/20260326-mxt_kyousei02-000014005-003.pdf';
const SLIDE_L = 'https://www.mext.go.jp/content/20260326-mxt_kyousei02-000014005-005.pdf';
const MEXT = 'https://www.mext.go.jp/a_menu/danjo/anzen/index.html';
const NPA = 'https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenhikoujyokyo.pdf';
const NPA_K = 'https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenkohosiryo.pdf';
const CFA189 = 'https://www.cfa.go.jp/policies/jidougyakutai';
const OYAKO = 'https://www.cfa.go.jp/policies/jidougyakutai/oyako-line/';
const GENDER = 'https://www.gender.go.jp/policy/no_violence/seibouryoku/consult.html';
const MOJ = 'https://www.moj.go.jp/JINKEN/jinken112.html';

const stages: [string, string, string][] = [
  ['幼児期（5歳〜6歳が目安）', '自分だけの大切な所（「水着で隠れる部分」等）は、見せたり触らせたりしてはいけないことを意識する', '嫌な触られ方をしたら「いやだと言う」「逃げる」「安心できる大人に相談する」。スカートめくりやズボン下ろしも嫌な触り方として伝える'],
  ['小学校低・中学年（1〜4年生が目安）', '体全部が大切で、とりわけ水着で隠れる所は自分だけが見たり触ったりしてよい大切な所であり、他の人も同じであることを知る', '自他の体を守るための同意の基本と、複数の対応方法を知る。口や顔など水着で隠れない所も含め、体はすべて大切だと伝える'],
  ['小学校高学年（5〜6年生が目安）', '自分と他の人の大切な所を守るルールと、人との距離感（境界線）を考える', '性暴力の例として「プライベートゾーンを触る」などの接触や、SNSなどを通じた被害も扱う'],
];

const victims: [string, string, string][] = [
  ['不同意わいせつ（0〜12歳）', '991件', '935件'],
  ['不同意性交等（0〜12歳）', '352件', '324件'],
  ['不同意わいせつ（小学生）', '771件', '752件'],
  ['不同意わいせつ（未就学）', '89件', '53件'],
];

const faqData = [
  {
    q: 'プライベートゾーンとはどこですか？',
    a: '文部科学省「生命の安全教育」の指導の手引き（令和8年3月改訂版）では、むね・おしり・性器・口を指して用いられ、水着で隠れる部分と説明されることがある、としています。あわせて、体はどこもすべて大切なその人だけのものであることを伝えるよう求めています（2026年12月15日確認）。',
  },
  {
    q: '何歳から教えればよいですか？',
    a: '「生命の安全教育」の教材は幼児期（5歳〜6歳が目安）から用意されており、水着で隠れる部分を見せない・触らせないこと、嫌なことをされたら「いやだと言う」「逃げる」「安心できる大人に相談する」ことを扱っています。小学校では低・中学年、高学年と段階を分けた教材があります。',
  },
  {
    q: '子どもから打ち明けられたら、どこに相談できますか？',
    a: '児童相談所虐待対応ダイヤル189（お住まいの地域の児童相談所につながる・匿名可）、性犯罪・性暴力被害者のためのワンストップ支援センター#8891、こどもの人権110番 0120-007-110（法務省・平日8:30〜17:15）などがあります。緊急時は110番です。',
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

export default function PrivateZonePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'プライベートゾーンとは', datePublished: '2026-12-15', dateModified: '2026-12-15', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'プライベートゾーンとは' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">家庭での教え方</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">プライベートゾーンとは？どこを指すか・年齢別の教え方と相談先</h1>
          <p className="text-g600 text-lg">子どもを性被害から守るために家庭で伝えたい「プライベートゾーン」について、文部科学省の「生命（いのち）の安全教育」と警察庁の統計で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：水着で隠れる部分と口は「自分だけの大切な所」。見せない・触らせない、嫌なら「いや」と言って逃げ、大人に話すと教えます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>どこを指すか</strong>：文部科学省の手引きでは、むね・おしり・性器・口を指し、水着で隠れる部分と説明されることがある、としています。</li>
              <li>・<strong>教える内容</strong>：見せない・触らせない、他の人のプライベートゾーンも見たり触ったりしない、嫌なことをされたら「いやだと言う」「逃げる」「安心できる大人に相談する」の3つです。</li>
              <li>・<strong>被害の状況</strong>：警察庁の統計で、令和7年に0〜12歳の子どもが被害にあった不同意わいせつの認知件数は935件でした。</li>
            </ul>
          </div>

          <h2 className="section-title">プライベートゾーンの意味</h2>
          <p className="text-sm text-g700 mb-3">文部科学省の「生命の安全教育」指導の手引き（令和8年3月改訂版）は、体はどこもすべて大切なその人だけのものであり、誰もが心と体が尊重されることを表す用語として「プライベートゾーン」「プライベートパーツ」があると説明しています。なかでも、<strong>むね・おしり・性器・口</strong>を指して用いられ、<strong>水着で隠れる部分</strong>と説明されることがある、としています。</p>
          <p className="text-sm text-g700 mb-3">幼児向けのスライド教材では「みずぎでかくれるところは じぶんだけの だいじなところ」「くち・かお も だいじだよ」と伝えています。手引きは、水着で隠れる部分だけでなく、口や顔など体のすべてが大切であることを伝えるよう求めています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(GUIDE, '文部科学省「生命（いのち）の安全教育」指導の手引き（令和8年3月改訂版）')} 2頁・14頁、{a(SLIDE_Y, '幼児期の教材')}（{CHECKED}）</p>

          <h2 className="section-title">年齢別に教える内容（生命の安全教育）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">段階</th>
                  <th className="p-3 text-left border-b-2 border-blue">ねらい（要約）</th>
                  <th className="p-3 text-left border-b-2 border-blue">伝え方のポイント（要約）</th>
                </tr>
              </thead>
              <tbody>
                {stages.map(([s, g, p]) => (
                  <tr key={s} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800">{s}</td>
                    <td className="p-3 text-g700">{g}</td>
                    <td className="p-3 text-g700">{p}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">手引きは、性暴力の加害者が家族や親族など身近な人である場合もあることにふれつつ、いたずらに恐怖心をあおる指導にならないよう配慮するとしています。また、実際には「いやだと言う」「逃げる」ができないこともあることに留意するよう書かれています。できなかった子どもを責めないことが大切です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(GUIDE, '文部科学省 指導の手引き')} 2頁・8〜21頁、{a(SLIDE_L, '小学校低・中学年の教材')}、{a(MEXT, '文部科学省「性犯罪・性暴力対策の強化について」')}（{CHECKED}）。教材は文部科学省と内閣府が連携して作成し、令和8年3月の改訂で「性的同意」の内容が加わりました。</p>

          <h2 className="section-title">家庭で伝えるときの言葉の例（教材の表現から）</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・「みずぎでかくれるところは、じぶんだけがみたりさわったりしていいところ」</li>
            <li>・「みせたり、さわらせたりしないようにしようね」</li>
            <li>・「いやなことをされたら『いやだ！』といおう。にげよう。あんしんできるおとなにおはなししよう」</li>
            <li>・「じぶんのからだのことをきめられるのはじぶんだけ」（小学校低・中学年の教材）</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a(SLIDE_Y, '文部科学省 幼児期の教材')} 9・11・14枚目、{a(SLIDE_L, '小学校低・中学年の教材')} 35枚目（{CHECKED}）</p>

          <h2 className="section-title">13歳未満の子どもの性被害（警察庁 令和7年）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">区分（被害認知件数）</th>
                  <th className="p-3 text-right border-b-2 border-blue">令和6年</th>
                  <th className="p-3 text-right border-b-2 border-blue">令和7年</th>
                </tr>
              </thead>
              <tbody>
                {victims.map(([k, r6, r7]) => (
                  <tr key={k} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{k}</td>
                    <td className="p-3 text-right text-g700">{r6}</td>
                    <td className="p-3 text-right text-g700">{r7}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">令和7年に SNS に起因する事犯で被害にあった小学生は167人で、前年より約2割増え過去10年で最多でした。年齢別では11歳、罪種別では不同意わいせつが最も多く、男児の被害もあります。プライベートゾーンを守ることは、直接会う相手だけでなく、ネットで裸の写真を求められたときにも当てはまります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(NPA, '警察庁「令和7年における少年非行及び子供の性被害の状況」')} 参考資料1・2、{a(NPA_K, '同 広報資料')}（{CHECKED}）。不同意わいせつ・不同意性交等は令和5年7月12日以前は強制わいせつ・強制性交等で、それ以前とは単純に比較できません。</p>

          <h2 className="section-title">打ち明けられたときの相談先</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>児童相談所虐待対応ダイヤル 189</strong>：お住まいの地域の児童相談所につながります。匿名でも相談できます（こども家庭庁）。</li>
            <li>・<strong>親子のための相談LINE</strong>：18歳未満のこどもと保護者が匿名で相談できます。受付時間は自治体ごとに異なります（こども家庭庁）。</li>
            <li>・<strong>ワンストップ支援センター #8891</strong>：性犯罪・性暴力被害者のための窓口で、最寄りのセンターにつながります（内閣府男女共同参画局）。</li>
            <li>・<strong>こどもの人権110番 0120-007-110</strong>：平日8:30〜17:15、無料。最寄りの法務局につながります（法務省）。</li>
            <li>・<strong>警察相談専用電話 #9110</strong>／緊急時は110番。</li>
          </ul>
          <p className="text-xs text-g400 mb-3">出典：{a(CFA189, 'こども家庭庁 児童虐待防止対策')}・{a(OYAKO, '親子のための相談LINE')}・{a(GENDER, '内閣府男女共同参画局')}・{a(MOJ, '法務省 こどもの人権110番')}・{a(GUIDE, '文部科学省 指導の手引き')} 5〜6頁（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">SNS で知り合った相手に裸の写真を送らされる被害は「<Link href="/knowledge/jigadori-higai/" className="text-blue underline">自画撮り被害とは</Link>」、SNS で子どもを手なずける手口は「<Link href="/knowledge/online-grooming/" className="text-blue underline">オンライングルーミングとは</Link>」、外出時の声かけへの備えは「<Link href="/knowledge/ikanoosushi/" className="text-blue underline">いかのおすし</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a(GUIDE, '文部科学省 指導の手引き')}・{a(CFA189, 'こども家庭庁')}・{a(GENDER, '内閣府')}・{a(MOJ, '法務省')}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/ikanoosushi/" className="btn-primary">いかのおすし</Link>
              <Link href="/knowledge/online-grooming/" className="btn-accent">オンライングルーミングとは</Link>
              <Link href="/knowledge/nihonban-dbs/" className="btn-primary">日本版DBSとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
