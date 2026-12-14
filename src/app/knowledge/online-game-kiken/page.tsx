import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '子どものオンラインゲームの危険性｜小中高生の課金相談は平均約33万円・ゲームで知り合った相手からの被害・ゲーム障害の定義を国民生活センターと警察庁・WHOの資料で確認【2026年12月】',
  description:
    '子どものオンラインゲームの危険性を、国民生活センターの課金相談、警察庁の子どもの性被害統計、WHOのゲーム障害の定義、こども家庭庁の利用実態調査で整理しています。無断課金の取消し、知らない相手とのチャット、長時間利用への備えをまとめています。',
  keywords: ['オンラインゲーム 危険性', 'オンラインゲーム 子供 危険', 'ゲーム 課金 子供', 'オンラインゲーム 出会い', 'ゲーム障害'],
};

const CHECKED = '2026年12月15日確認';
const KOKUSEN = 'https://www.kokusen.go.jp/news/data/n-20240313_1.html';
const KOKUSEN_PDF = 'https://www.kokusen.go.jp/pdf/n-20240313_1.pdf';
const KOKUSEN_GAME = 'https://www.kokusen.go.jp/soudan_topics/data/game.html';
const CAA = 'https://www.caa.go.jp/policies/policy/consumer_policy/caution/internet/trouble/online.html';
const NPA = 'https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenhikoujyokyo.pdf';
const CFA = 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf';
const WHO = 'https://www.who.int/news-room/questions-and-answers/item/addictive-behaviours-gaming-disorder';
const KURIHAMA = 'https://kurihama.hosp.go.jp/hospital/section/internet.html';
const NINTENDO = 'https://support.nintendo.com/jp/switch/parentalcontrols/nintendo_account.html';
const PS = 'https://www.playstation.com/ja-jp/support/account/ps5-parental-controls-spending-limits/';

const kakin: [string, number, number, number, number][] = [
  ['2018年度', 896, 798, 301, 1995],
  ['2019年度', 1218, 1032, 358, 2608],
  ['2020年度', 1915, 1386, 498, 3799],
  ['2021年度', 1905, 1332, 457, 3694],
  ['2022年度', 1988, 1513, 523, 4024],
];

const usage: [string, string, string][] = [
  ['小学生（10歳以上）', '70.6%', '約3時間54分'],
  ['中学生', '71.6%', '約5時間24分'],
  ['高校生', '55.9%', '約6時間44分'],
];

const faqData = [
  {
    q: '子どもが無断で課金したお金は取り戻せますか？',
    a: '国民生活センターは、民法では未成年者が保護者の同意なく契約した場合は取り消すことができる一方、子どもが保護者のアカウントでログインしたスマホで課金した場合は、保護者が決済を行ったとみなされる場合もあるとしています。困ったときは消費者ホットライン188に相談してください（2026年12月15日確認）。',
  },
  {
    q: 'オンラインゲームで知らない人と話すのは危険ですか？',
    a: '警察庁の統計では、通信ゲームを含むSNSに起因する事犯の被害児童は令和7年に1,566人で、オンラインゲームで知り合った男子小学生に女児を装って性的画像を送らせた事例も紹介されています。チャットの相手を限定できるゲーム機の機能を使い、知らない相手と別のアプリでやり取りしないよう約束しておくことが大切です。',
  },
  {
    q: 'ゲーム依存（ゲーム障害）とはどんな状態ですか？',
    a: 'WHOの国際疾病分類ICD-11は、ゲームのコントロールができない、ほかの関心事や日常の活動よりゲームを優先する、問題が起きてもゲームを続ける・増やす、といった状態が、通常12か月以上続き、生活に重大な支障が出ているものを「ゲーム障害」としています。WHOは、ゲームをする人のうちごく一部にしか当てはまらないとも説明しています。',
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

export default function OnlineGameKikenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '子どものオンラインゲームの危険性', datePublished: '2026-12-15', dateModified: '2026-12-15', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '子どものオンラインゲームの危険性' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">ゲーム</span>
            <span className="tag-pill bg-orange text-white">ネットの安全</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どものオンラインゲームの危険性｜課金・知らない相手・長時間利用</h1>
          <p className="text-g600 text-lg">子どもがオンラインゲームで巻き込まれやすい3つの危険を、国民生活センター・警察庁・こども家庭庁・WHO の資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：危険は「無断課金」「知らない相手とのやり取り」「長時間利用」の3つ。ゲーム機と決済の設定で多くを防げます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>課金</strong>：小中高生のオンラインゲームの相談は2022年度4,024件、契約購入金額の平均は約33万円でした（国民生活センター）。</li>
              <li>・<strong>知らない相手</strong>：警察庁の統計は通信ゲームを SNS に含めて数えており、SNS に起因する被害児童は令和7年1,566人。ゲームで知り合った相手から性的画像を求められた事例もあります。</li>
              <li>・<strong>長時間利用</strong>：ゲーム機でネットを使う小学生は70.6%。WHO は生活に重大な支障が続く状態を「ゲーム障害」と定義しています。</li>
            </ul>
          </div>

          <h2 className="section-title">危険1：無断課金・高額課金</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年度</th>
                  <th className="p-3 text-right border-b-2 border-blue">小学生</th>
                  <th className="p-3 text-right border-b-2 border-blue">中学生</th>
                  <th className="p-3 text-right border-b-2 border-blue">高校生</th>
                  <th className="p-3 text-right border-b-2 border-blue">合計</th>
                </tr>
              </thead>
              <tbody>
                {kakin.map(([y, e, j, h, t]) => (
                  <tr key={y} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{y}</td>
                    <td className="p-3 text-right text-g700">{e.toLocaleString()}件</td>
                    <td className="p-3 text-right text-g700">{j.toLocaleString()}件</td>
                    <td className="p-3 text-right text-g700">{h.toLocaleString()}件</td>
                    <td className="p-3 text-right font-bold text-g800">{t.toLocaleString()}件</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">契約当事者が小中高生のオンラインゲームの相談は、5年で約2倍に増えました（当サイト計算）。2022年度は金額が10万〜50万円未満の相談が約半数で、小学生の相談では各年度とも7割以上がオンラインゲームに関するものでした。親のスマホのパスワードを変えて課金した、自分の指紋を追加登録して課金した、中学生が1年間で総額約55万円を課金していた、などの事例が紹介されています。</p>
          <p className="text-sm text-g700 mb-3">国民生活センターは、保護者のアカウントからログオフする、子ども専用のアカウントを作ってペアレンタルコントロールを使う、クレジットカード情報を削除する、キャリア決済の上限額を下げる、決済完了メールを確認する、といった対策を挙げています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(KOKUSEN, '国民生活センター「子どものオンラインゲーム 無断課金につながるあぶない場面に注意！！」（2024年3月13日）')}・{a(KOKUSEN_PDF, '同 資料PDF')} 図1・参考資料、{a(CAA, '消費者庁')}（{CHECKED}）。件数は PIO-NET の相談件数で、表は資料 PDF の図1から読み取った値です。2022年度以降の高校生には成人（18歳）を含みます。年齢を限らないオンラインゲーム全体の相談は2025年度6,234件でした（{a(KOKUSEN_GAME, '国民生活センター 相談件数')}）。</p>

          <h2 className="section-title">危険2：ゲームで知り合った相手とのトラブル</h2>
          <p className="text-sm text-g700 mb-3">警察庁の統計は「通信ゲーム」を SNS に含めて数えており、ゲームだけの被害児童数は公表されていません。SNS に起因する事犯の被害児童は令和7年に1,566人（前年1,486人）、うち小学生は167人で前年から約2割増えました。統計の事例には、女児を装った男がオンラインゲームで知り合った男子小学生に、SNS のトーク機能で性的画像を要求して送信させた事件（令和6年12月）が載っています。</p>
          <p className="text-sm text-g700 mb-3">この事例のように、ゲームで知り合った相手が別のアプリでのやり取りに移ってから画像を求めることがあります。ゲーム機の設定でチャットやフレンドの相手を制限し、「ゲームで知り合った人とは別のアプリでやり取りしない・会わない」「写真を送らない」と約束しておきます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(NPA, '警察庁「令和7年における少年非行及び子供の性被害の状況」')} 第5・事例（{CHECKED}）</p>

          <h2 className="section-title">危険3：長時間利用とゲーム障害</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">学校種</th>
                  <th className="p-3 text-right border-b-2 border-blue">ゲーム機でネットを利用</th>
                  <th className="p-3 text-right border-b-2 border-blue">ネットの平均利用時間（1日・全目的）</th>
                </tr>
              </thead>
              <tbody>
                {usage.map(([k, g, t]) => (
                  <tr key={k} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{k}</td>
                    <td className="p-3 text-right text-g700">{g}</td>
                    <td className="p-3 text-right text-g700">{t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">利用時間はゲーム以外も含めたインターネット全体の平均で、ゲームだけの時間は概要版に載っていません。WHO の国際疾病分類 ICD-11 は、①ゲームのコントロールができない、②ほかの関心事や日常の活動よりゲームを優先する、③問題が起きてもゲームを続ける・増やす、という状態が通常12か月以上続き、生活に重大な支障が出ているものを「ゲーム障害（Gaming disorder）」としています。国内では久里浜医療センターがネット・ゲーム依存の専門診療を行っています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(CFA, 'こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」調査結果（概要）')}、{a(WHO, 'WHO「Addictive behaviours: Gaming disorder」')}、{a(KURIHAMA, '久里浜医療センター')}（{CHECKED}）</p>

          <h2 className="section-title">ゲーム機で使える主な制限</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>Nintendo Switch</strong>：「Nintendo みまもり Switch」でプレイ時間や他の人とのコミュニケーションを制限できます。課金はニンテンドーアカウントの「保護者による利用制限」で別に設定が必要で、初期状態では制限されていません。</li>
            <li>・<strong>PlayStation</strong>：ファミリー管理で子どもの利用限度額（月額）を設定できます（初期値は0円）。チャットやあそぶ時間も制限できます。</li>
          </ul>
          <p className="text-xs text-g400 mb-3">出典：{a(NINTENDO, '任天堂サポート')}・{a(PS, 'PlayStation サポート')}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">各社の制限機能の比較（Xbox・スマホ・YouTube を含む）は「<Link href="/knowledge/parental-control/" className="text-blue underline">ペアレンタルコントロールとは</Link>」、ゲーム仲間とのやり取りに使われやすいアプリは「<Link href="/knowledge/discord-kiken/" className="text-blue underline">Discordは子どもに危険？</Link>」、手なずけの手口は「<Link href="/knowledge/online-grooming/" className="text-blue underline">オンライングルーミングとは</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a(KOKUSEN, '国民生活センター')}・{a(NPA, '警察庁')}・{a(WHO, 'WHO')}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/parental-control/" className="btn-primary">ペアレンタルコントロールとは</Link>
              <Link href="/knowledge/discord-kiken/" className="btn-accent">Discordは子どもに危険？</Link>
              <Link href="/knowledge/online-grooming/" className="btn-primary">オンライングルーミングとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
