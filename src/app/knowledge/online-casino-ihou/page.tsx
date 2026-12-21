import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "オンラインカジノは違法？｜海外で合法でも日本から賭ければ犯罪・少年の検挙補導は27人に増加・家庭の対策と相談先【2026年12月】",
  description:
    "オンラインカジノは、海外で合法でも日本国内から賭ければ犯罪です。刑法の刑、令和7年に27人へ増えた少年の検挙・補導、違法と知らない人の割合、フィルタリングなど家庭の対策と相談先を、警察庁などの資料で確認しました。",
  keywords: "オンラインカジノ 違法,オンラインカジノ 子ども,オンラインカジノ 高校生,オンラインカジノ 罰則",
};

const CHECKED = '2026年12月21日確認';

const faqData = [
  {
    q: "オンラインカジノは、海外の会社が運営していれば合法ですか？",
    a: "合法にはなりません。警察庁は、海外で合法的に運営されているオンラインカジノであっても、日本国内から接続して賭博を行うことは犯罪だと説明しています。",
  },
  {
    q: "オンラインカジノの無料版なら使ってもよいですか？",
    a: "警察庁は、「無料版」や「無料ボーナス（ポイント）」であっても、オンラインカジノの利用は絶対にやめるよう呼びかけています。",
  },
  {
    q: "中学生や高校生が使うとどうなりますか？",
    a: "令和7年は、中学生8人・高校生13人を含む少年27人が検挙・補導されました。14歳未満は刑法で罰せられませんが、児童相談所に通告された例があります。",
  },
  {
    q: "違法だと知らなかった場合は罪になりませんか？",
    a: "政府広報オンラインは、「違法だと知らなかったと主張すれば罪にならない」という情報は誤りだと説明しています。",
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

export default function OnlineCasinoIhouPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "オンラインカジノは違法？", datePublished: '2026-12-21', dateModified: '2026-12-21', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "オンラインカジノは違法？" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">お役立ち</span>
            <span className="tag-pill bg-orange text-white">ネットトラブル</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">オンラインカジノは違法？｜子どもを関わらせないために保護者が知っておくこと</h1>
          <p className="text-g600 text-lg">オンラインカジノの違法性と、子どもの検挙・補導の状況、家庭での対策、相談先を公的機関の資料で整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：違法です。海外で合法的に運営されていても、日本国内から接続して賭博をすれば犯罪になります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・賭博は50万円以下の罰金又は科料、常習賭博は3年以下の拘禁刑と刑法で定められています</li>
              <li>・検挙・補導された少年は令和6年の3人から令和7年は27人に増え、中学生も8人含まれます</li>
              <li>・警察庁は「無料版」や「無料ボーナス」であっても利用しないよう呼びかけています</li>
              <li>・困ったときは、警察相談専用電話 #9110 や精神保健福祉センターに相談できます</li>
            </ul>
          </div>

          <h2 className="section-title">海外で合法でも、日本から賭ければ犯罪</h2>
          <p className="text-sm text-g700 mb-3">警察庁は、「海外で合法的に運営されているオンラインカジノであっても、日本国内から接続して賭博を行うことは犯罪です」と説明しています。政府広報オンラインも、オンラインカジノの違法性に「グレーゾーン」はないとし、「日本には取り締まる法律がない」「違法だと知らなかったと主張すれば罪にならない」といった情報は誤りだとしています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">刑法の条文</th>
                  <th className="p-3 text-left border-b-2 border-blue">対象</th>
                  <th className="p-3 text-left border-b-2 border-blue">刑</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">第185条（賭博）</td>
                  <td className="p-3 text-left text-g700">賭博をした人。一時の娯楽に供する物を賭けたにとどまるときは除く</td>
                  <td className="p-3 text-left text-g700">50万円以下の罰金又は科料</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">第186条第1項（常習賭博）</td>
                  <td className="p-3 text-left text-g700">常習として賭博をした人</td>
                  <td className="p-3 text-left text-g700">3年以下の拘禁刑</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">第186条第2項（賭博場開張等）</td>
                  <td className="p-3 text-left text-g700">賭博場を開くなどして利益を図った人</td>
                  <td className="p-3 text-left text-g700">3月以上5年以下の拘禁刑</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">スポーツの勝敗に賭ける「スポーツベッティング」も賭博に当たると、政府広報オンラインは説明しています。法律で認められた公営競技やスポーツ振興くじとは別のものです。また、警察庁は「無料版」や「無料ボーナス（ポイント）」であっても、利用は絶対にやめるよう呼びかけています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/safetylife/hoan/onlinecasino/onlinecasino.html", "警察庁「オンラインカジノを利用した賭博は犯罪です」")}、{a("https://www.gov-online.go.jp/article/202411/entry-6786.html", "政府広報オンライン")}、{a("https://laws.e-gov.go.jp/law/140AC0000000045", "e-Gov 法令検索「刑法」")}（{CHECKED}）</p>
          <h2 className="section-title">子どもの検挙・補導は1年で3人から27人に</h2>
          <p className="text-sm text-g700 mb-3">警察庁によると、オンラインカジノの利用で検挙・補導された少年（店舗型を除く）は、令和5年は0人、令和6年は3人、令和7年は27人でした。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年</th>
                  <th className="p-3 text-left border-b-2 border-blue">合計</th>
                  <th className="p-3 text-left border-b-2 border-blue">内訳</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和5年</td>
                  <td className="p-3 text-left text-g700">0人</td>
                  <td className="p-3 text-left text-g700">—</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和6年</td>
                  <td className="p-3 text-left text-g700">3人</td>
                  <td className="p-3 text-left text-g700">中学生1人・高校生2人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和7年</td>
                  <td className="p-3 text-left text-g700">27人</td>
                  <td className="p-3 text-left text-g700">中学生8人・高校生13人・有職少年2人・無職少年4人</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">大人を含めたオンライン上の賭博事犯の検挙は、令和7年に165件・317人でした（違法な賭博店等から接続したものを含みます）。公的な資料には、次のような例が載っています。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・賭博をした15人を検挙したところ、当時12歳を含む12人が少年だった。SNS等で知り合った男子高校生らから暗号資産を購入して利用していた（警察庁）。</li>
            <li>・男子中学生が賭博の費用を得るため、掲示板で女子大学生になりすまし、電子マネー等約288万円をだまし取った（警察庁）。</li>
            <li>・スポーツベットを始めた高校生が、親の口座から600万円を使ってしまった（総務省）。</li>
            <li>・小学6年生からオンラインカジノで暗号資産を賭けていた中学1年生が、児童相談所に通告された（総務省）。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">14歳未満は刑法第41条により罰せられませんが、上の例のように児童相談所へ通告されることがあります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenkohosiryo.pdf", "警察庁「令和7年における少年非行及び子供の性被害の状況について」（PDF）")}、{a("https://www.npa.go.jp/hakusyo/r08/honbun/html/cc2217000.html", "令和8年版 警察白書")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/reference/reference08.html", "総務省 インターネットトラブル事例集")}、{a("https://laws.e-gov.go.jp/law/140AC0000000045", "e-Gov 法令検索「刑法」")}（{CHECKED}）</p>
          <h2 className="section-title">違法と知らない人は43.5%：警察庁の調査</h2>
          <p className="text-sm text-g700 mb-3">警察庁の委託調査では、国内の15〜79歳のうち、オンラインカジノの経験者は約336.9万人（3.45%）と推計されています。10代（15〜19歳）の経験率は3.26%、推計で約17万9千人です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年代</th>
                  <th className="p-3 text-left border-b-2 border-blue">経験率</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">10代（15〜19歳）</td>
                  <td className="p-3 text-left text-g700">3.26%</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">20代</td>
                  <td className="p-3 text-left text-g700">8.66%</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">30代</td>
                  <td className="p-3 text-left text-g700">6.66%</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">40代</td>
                  <td className="p-3 text-left text-g700">3.77%</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">全体（15〜79歳）</td>
                  <td className="p-3 text-left text-g700">3.45%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">同じ調査で、オンラインカジノの言葉や内容を知っている人のうち43.5%が、違法だと「認識していなかった」と答えました。有名人が出る広告や動画を見て、問題のないゲームだと思い込む可能性があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/safetylife/hoan/onlinecasino/jittaityousahoukokusyo1.pdf", "警察庁委託調査 報告書（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">広告・紹介・リンクの投稿も禁止された</h2>
          <p className="text-sm text-g700 mb-3">改正されたギャンブル等依存症対策基本法が2025年9月25日に施行され、違法なオンラインギャンブルのサイトやアプリを提示する行為と、そこへ誘導する情報をインターネットで発信する行為が禁止されました。SNS にリンクを貼る投稿も対象の例に挙げられています。</p>
          <p className="text-sm text-g700 mb-3">この禁止規定そのものに罰則は置かれていませんが、広告や宣伝で人を誘い入れると、賭博幇助などの罪に問われることがあると政府広報オンラインは説明しています。「紹介すればお金がもらえる」という誘いに、子どもが応じないよう伝えておく必要があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://laws.e-gov.go.jp/law/430AC1000000074", "e-Gov 法令検索「ギャンブル等依存症対策基本法」")}、{a("https://www.gov-online.go.jp/article/202411/entry-6786.html", "政府広報オンライン")}（{CHECKED}）</p>
          <h2 className="section-title">ゲームのガチャとの違い</h2>
          <p className="text-sm text-g700 mb-3">消費者委員会は2016年の意見で、ゲームの課金が賭博罪に当たるかは事案ごとに判断されるとしたうえで、事業者が換金の仕組みを提供している場合や、利用者が換金を目的に利用する場合は、賭博罪に該当する可能性が高くなるとしています。</p>
          <p className="text-sm text-g700 mb-3">ガチャ全般を合法または違法とする公的な見解は、当サイトでは確認できませんでした。ゲーム内のアイテムを現金に換えられるとうたうサービスには、近づかないことが安全です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cao.go.jp/consumer/content/20171020_20160920_iken.pdf", "消費者委員会 意見（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">家庭でできる対策</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. <strong>フィルタリングを入れる</strong>：ソフトバンクと au の「あんしんフィルター」では、小学生から高校生プラスまでの4段階すべてで「ギャンブル」が制限の対象です。ただし au は、ブラウザの機能を持つ他のアプリは制限されない場合があると注意しています。</li>
            <li>2. <strong>お金の出口を管理する</strong>：保護者のクレジットカード、銀行アプリ、電子マネーの暗証番号を子どもに教えない。利用明細を毎月確認する。</li>
            <li>3. <strong>「無料」「海外なら合法」は誤りだと伝える</strong>：広告や動画で見かけても開かないことを約束する。</li>
            <li>4. <strong>知人からの誘いも断ると決めておく</strong>：SNS で暗号資産の購入や「代わりに賭ける」話を持ちかけられたら、保護者に見せる。</li>
          </ol>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.softbank.jp/mobile/service/filtering/anshin-filter/access_control/", "ソフトバンク あんしんフィルター")}、{a("https://www.au.com/mobile/service/anshin-filter/service/", "au あんしんフィルター")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/reference/reference08.html", "総務省 インターネットトラブル事例集")}（{CHECKED}）</p>
          <h2 className="section-title">子どもが使っていたと分かったときの相談先</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">相談先</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警察相談専用電話 #9110</td>
                  <td className="p-3 text-left text-g700">平日午前8:30から午後5:15（都道府県の警察本部により異なります）。違法かどうか、だまされたのではないかなどの相談</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">都道府県警察の少年相談窓口</td>
                  <td className="p-3 text-left text-g700">子どもの非行や被害の相談。警察庁が都道府県別の一覧を公開しています</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">精神保健福祉センター・保健所</td>
                  <td className="p-3 text-left text-g700">やめられない、うそをついて続けるなど、依存が心配なとき。家族だけでも相談できます</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">消費者ホットライン 188</td>
                  <td className="p-3 text-left text-g700">借金などの相談</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">消費者庁は、家族による借金の肩代わりは本人の回復の機会を奪ってしまうとしています。返済の前に、まず相談窓口へ連絡してください。使ってしまったお金を取り戻せるかどうかは公的な資料で確認できなかったため、個別に相談する必要があります。</p>
          <p className="text-sm text-g700 mb-3">本ページは公的機関の資料をもとにした一般的な情報です。個別の行為が罪に当たるかどうかは、証拠に基づいて判断されます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.gov-online.go.jp/article/201309/entry-7508.html", "政府広報オンライン「#9110」")}、{a("https://www.npa.go.jp/bureau/safetylife/syonen/soudan.html", "警察庁 少年相談窓口")}、{a("https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000070789.html", "厚生労働省 依存症対策")}、{a("https://www.caa.go.jp/policies/policy/consumer_policy/caution/caution_012/", "消費者庁 ギャンブル等依存症でお困りの皆様へ")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.npa.go.jp/bureau/safetylife/hoan/onlinecasino/onlinecasino.html", "警察庁「オンラインカジノを利用した賭博は犯罪です」")}、{a("https://www.gov-online.go.jp/article/202411/entry-6786.html", "政府広報オンライン")}、{a("https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenkohosiryo.pdf", "警察庁「令和7年における少年非行及び子供の性被害の状況について」（PDF）")}、{a("https://laws.e-gov.go.jp/law/140AC0000000045", "e-Gov 法令検索「刑法」")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/reference/reference08.html", "総務省 インターネットトラブル事例集")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/yami-baito-miwakekata/" className="btn-primary">闇バイトの見分け方</Link>
              <Link href="/knowledge/kodomo-kakin-henkin/" className="btn-accent">子どもの課金は返金できる？</Link>
              <Link href="/knowledge/anshin-filter/" className="btn-primary">あんしんフィルター</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
