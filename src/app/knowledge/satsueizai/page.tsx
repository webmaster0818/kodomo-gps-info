import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '撮影罪とは｜16歳未満の撮影が処罰される条件・罰則・子どもの写真で正当な理由とされる例・被害者20歳未満の検挙数を法令と警察庁統計で確認【2026年12月】',
  description:
    '撮影罪（性的姿態等撮影罪）を、性的姿態撮影等処罰法の条文と法務省のQ&Aで整理しています。対象となる4つの撮影、16歳未満の子どもの撮影の扱い、罰則、親が子どもを撮る場合の考え方、警察庁統計の被害者20歳未満の件数をまとめています。',
  keywords: ['撮影罪', '撮影罪 とは', '性的姿態等撮影罪', '撮影罪 16歳未満', '盗撮 子供'],
};

const CHECKED = '2026年12月15日確認';
const LAW = 'https://laws.e-gov.go.jp/law/505AC0000000067';
const MOJ = 'https://www.moj.go.jp/keiji1/keiji12_00200.html';
const MOJ_LEAF = 'https://www.moj.go.jp/content/001405919.pdf';
const NPA_Y = 'https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenhikoujyokyo.pdf';
const NPA_K = 'https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenkohosiryo.pdf';
const NPA_C = 'https://www.npa.go.jp/bureau/safetylife/bouhan/chikan/R07chikan.tousatsu.pdf';
const NPA_J = 'https://www.npa.go.jp/publications/statistics/crime/situation/r7_hanzaijyosei_kakuteichi.pdf';

const types: [string, string][] = [
  ['1号 ひそかに撮影', '正当な理由がないのに、ひそかに性的な部位や下着などを撮影する（いわゆる盗撮）'],
  ['2号 不同意状態での撮影', '暴行・脅迫や酩酊などで、同意しない意思を表すことが難しい状態にさせて、またはその状態に乗じて撮影する'],
  ['3号 誤信させての撮影', '「性的な行為ではない」「特定の人以外は見ない」と誤信させて、またはその誤信に乗じて撮影する'],
  ['4号 16歳未満の者の撮影', '正当な理由がないのに、13歳未満の子どもの性的姿態等を撮影する。13歳以上16歳未満の子どもについては、5歳以上年上の者が撮影する'],
];

const penalties: [string, string, string][] = [
  ['性的姿態等撮影（2条）', '上の4つの撮影', '3年以下の拘禁刑または300万円以下の罰金（未遂も処罰）'],
  ['性的影像記録提供等（3条）', '撮影した画像・動画を他人に渡す', '3年以下の拘禁刑または300万円以下の罰金。不特定多数への提供・公然陳列は5年以下の拘禁刑もしくは500万円以下の罰金（併科あり）'],
  ['性的影像記録保管（4条）', '提供などの目的で保管する', '2年以下の拘禁刑または200万円以下の罰金'],
  ['性的姿態等影像送信（5条）', '不特定多数にライブ配信する', '5年以下の拘禁刑もしくは500万円以下の罰金（併科あり）'],
  ['性的姿態等影像記録（6条）', '配信された影像を、事情を知って記録する', '3年以下の拘禁刑または300万円以下の罰金（未遂も処罰）'],
];

const youth: [string, string, string][] = [
  ['総数', '3,201件／被害者2,902人', '3,958件／被害者3,221人'],
  ['うち ひそかに撮影', '2,750件／2,452人', '3,340件／2,668人'],
  ['うち 16歳未満の者に対する撮影', '328件／382人', '460件／426人'],
  ['うち 不同意状態での撮影', '51件／49人', '93件／83人'],
];

const faqData = [
  {
    q: '撮影罪とは何ですか？',
    a: '性的姿態撮影等処罰法（令和5年法律第67号・令和5年7月13日施行）2条の「性的姿態等撮影罪」の略称です。正当な理由なくひそかに性的な部位や下着などを撮影する行為などを、全国一律に3年以下の拘禁刑または300万円以下の罰金で処罰します（2026年12月15日確認）。',
  },
  {
    q: '親が子どもの裸の写真を撮ると撮影罪になりますか？',
    a: '法務省のQ&Aは「正当な理由」がある例として、親が子どもの成長の記録として自宅の庭で上半身裸で水遊びをしている姿を撮影する場合や、地域行事の子ども相撲を撮影する場合を挙げています。ただし、撮った写真をSNSに載せると第三者に保存・転載されるおそれがあるため、載せ方には注意が必要です。',
  },
  {
    q: '16歳未満の子どもが同意していても処罰されますか？',
    a: '4号は、13歳未満の子どもの性的姿態等を正当な理由なく撮影する行為と、13歳以上16歳未満の子どもを5歳以上年上の者が撮影する行為を、同意の有無にかかわらず処罰の対象にしています。',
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

export default function SatsueizaiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '撮影罪とは', datePublished: '2026-12-15', dateModified: '2026-12-15', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '撮影罪とは' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">法律</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">撮影罪とは？16歳未満の子どもの撮影・罰則と被害の状況</h1>
          <p className="text-g600 text-lg">盗撮などを全国一律に処罰する「撮影罪」について、法律の条文・法務省のQ&Aと警察庁の統計で、子どもの保護者に関係する点を中心に整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：撮影罪は令和5年7月に始まった全国共通の罰則で、16歳未満の子どもの撮影は同意があっても処罰の対象です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>対象</strong>：ひそかな撮影（盗撮）、同意できない状態での撮影、誤信させての撮影、16歳未満の子どもの撮影の4つ。罰則は3年以下の拘禁刑または300万円以下の罰金です。</li>
              <li>・<strong>子どもの被害</strong>：被害者が20歳未満の同法違反の検挙は、令和7年に3,958件・被害者3,221人で、前年から23.6%増えました。</li>
              <li>・<strong>親が撮る写真</strong>：成長の記録として水遊びの姿を撮るような場合は「正当な理由」がある例として法務省が挙げています。</li>
            </ul>
          </div>

          <h2 className="section-title">処罰される4つの撮影（2条1項）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">類型</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容（要約）</th>
                </tr>
              </thead>
              <tbody>
                {types.map(([k, v]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{k}</td>
                    <td className="p-3 text-g700">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">対象となる「性的姿態等」は、性器・肛門やその周辺部、臀部、胸部と、それらを覆っている下着（通常は衣服で覆われているもの）、わいせつな行為や性交等がされている間の人の姿態です。1〜3号では、人が通常衣服を着けている場所で、多くの人の目に触れると認識しながら自ら露出しているものは除かれますが、16歳未満の子どもを対象とする4号にはこの除外がありません。</p>
          <p className="text-sm text-g700 mb-3">法務省は、それまで盗撮は都道府県の迷惑防止条例などで処罰されてきたものの、条例は都道府県ごとに処罰対象が異なり、児童ポルノ製造罪は児童しか保護しないため、対応しきれない事例があったと説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：e-Gov 法令検索 {a(LAW, '性的な姿態を撮影する行為等の処罰及び押収物に記録された性的な姿態の影像に係る電磁的記録の消去等に関する法律')} 2条、{a(MOJ, '法務省「性的姿態撮影等処罰法に関するQ&A」')} Q2・Q3（{CHECKED}）</p>

          <h2 className="section-title">罰則（2条〜6条）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">罪名</th>
                  <th className="p-3 text-left border-b-2 border-blue">行為（要約）</th>
                  <th className="p-3 text-left border-b-2 border-blue">罰則</th>
                </tr>
              </thead>
              <tbody>
                {penalties.map(([k, d, p]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800">{k}</td>
                    <td className="p-3 text-g700">{d}</td>
                    <td className="p-3 text-g700">{p}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a(LAW, 'e-Gov 法令検索')} 2条〜6条（{CHECKED}）。罰則は令和7年6月1日施行の「拘禁刑」の表記です。法務省の令和5年の解説資料には改正前の「懲役」の表記が残っています。</p>

          <h2 className="section-title">被害者が20歳未満の検挙（警察庁）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">区分</th>
                  <th className="p-3 text-right border-b-2 border-blue">令和6年</th>
                  <th className="p-3 text-right border-b-2 border-blue">令和7年</th>
                </tr>
              </thead>
              <tbody>
                {youth.map(([k, r6, r7]) => (
                  <tr key={k} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{k}</td>
                    <td className="p-3 text-right text-g700">{r6}</td>
                    <td className="p-3 text-right text-g700">{r7}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">全年齢でみると、撮影罪（ひそかな撮影）の認知件数は令和6年7,773件、令和7年9,066件で、令和7年の検挙7,926件のうち学校での検挙は439件（5.5%）でした。警察庁の資料には、小学校教諭が女子児童の下着を撮影し、教員同士のSNSグループに送信した検挙事例も載っています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(NPA_Y, '警察庁「令和7年における少年非行及び子供の性被害の状況」')} 20頁、{a(NPA_C, '警察庁「令和7年中の痴漢・盗撮事犯に係る検挙状況」')}、{a(NPA_J, '警察庁「令和7年の犯罪情勢」')}（{CHECKED}）。統計は被害者20歳未満の区分で、18歳未満だけの件数は公表されていません。</p>

          <h2 className="section-title">保護者が知っておきたいこと</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>家庭での撮影</strong>：法務省は、親が成長の記録として自宅の庭で上半身裸で水遊びをする子どもを撮る場合や、地域行事の子ども相撲の取組を撮る場合を「正当な理由」がある例としています。</li>
            <li>・<strong>SNS に載せる前に</strong>：正当に撮った写真でも、公開すると第三者に保存・転載されるおそれがあります。水着や着替えの写真は載せないなどの線引きを家庭で決めておくと安心です。</li>
            <li>・<strong>子どもが撮らされた・送らされた</strong>：16歳未満の子どもに性的な画像を求める行為は、撮影罪とは別に「16歳未満の者に対する面会要求等罪」（刑法182条）の対象にもなります。</li>
            <li>・<strong>被害に気づいたら</strong>：画像や相手とのやり取りを消さずに保存し、警察相談専用電話 #9110（緊急時は110番）に相談します。</li>
          </ul>
          <p className="text-xs text-g400 mb-3">出典：{a(MOJ, '法務省 Q&A')} Q4・{a(MOJ_LEAF, '法務省 リーフレット「性的な画像の盗撮は『撮影罪』です！」')}・{a(NPA_K, '警察庁 広報資料')}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">子どもの写真を SNS に載せるときの位置情報や写り込みの注意は「<Link href="/knowledge/kodomo-shashin-sns/" className="text-blue underline">子どもの写真をSNSに載せるときの注意点</Link>」、裸の画像を送らされる被害は「<Link href="/knowledge/jigadori-higai/" className="text-blue underline">自画撮り被害とは</Link>」、面会要求等罪は「<Link href="/knowledge/online-grooming/" className="text-blue underline">オンライングルーミングとは</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a(LAW, 'e-Gov 法令検索')}・{a(MOJ, '法務省 Q&A')}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-shashin-sns/" className="btn-primary">子どもの写真をSNSに載せるときの注意点</Link>
              <Link href="/knowledge/jigadori-higai/" className="btn-accent">自画撮り被害とは</Link>
              <Link href="/knowledge/revenge-porn/" className="btn-primary">リベンジポルノとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
