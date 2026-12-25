import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "小学生にスマホを持たせるメリット・デメリット｜持たせた理由「緊急時の連絡」57％、トラブル経験32.3％の調査と比較【2026年12月】",
  description:
    "小学生にスマホを持たせるメリットとデメリットを調査の数字で整理しました。保護者が持たせた理由は「緊急時の連絡」57％、「居場所の把握」47％（低学年から）。一方でネット上のトラブル経験は32.3％です。キッズケータイとの違いと、持たせるときの設定も紹介します。",
  keywords: ["小学生 スマホ メリット", "小学生 スマホ デメリット", "小学生 スマホ 持たせる理由"],
};

const CHECKED = '2026年12月25日確認';

const faqData = [
  {
    q: "小学生にスマホは早いですか？",
    a: "決まった基準はありません。小学生の所有率や、持ち始める年齢の調査は「小学生のスマホ所有率」で紹介しています。目的と、家庭でルールを守れるかで判断する方法があります。",
  },
  {
    q: "キッズケータイとスマホ、どちらがよいですか？",
    a: "連絡と居場所の確認が目的ならキッズケータイ、調べものや友だちとの連絡にも使いたいならスマホが候補になります。スマホの場合は、フィルタリングと利用時間の設定を行ってください。",
  },
  {
    q: "持たせた後に後悔しないためには？",
    a: "持たせる前に、使う時間・場所・アプリのルールを子どもと一緒に決めておくことです。ルールを破られて困った保護者は、小学4〜6年生で58％でした。",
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

export default function ShogakuseiSmartphoneMeritPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "小学生にスマホを持たせるメリット・デメリット", datePublished: '2026-12-25', dateModified: '2026-12-25', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "小学生にスマホを持たせるメリット・デメリット" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">スマホ</span>
            <span className="tag-pill bg-orange text-white">小学生</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">小学生にスマホを持たせるメリット・デメリット</h1>
          <p className="text-g600 text-lg">保護者が持たせた理由と、困りごとの調査結果を、モバイル社会研究所とこども家庭庁の調査で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">メリットは緊急時の連絡と居場所の確認、デメリットはトラブルと使い過ぎです</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・低学年から持たせた保護者の理由は、「緊急時の連絡」57％、「居場所の把握」47％でした。</li>
              <li>・ネット上で何らかのトラブルや困りごとを経験した小学生は32.3％です（10歳以上）。</li>
              <li>・連絡と居場所の確認だけが目的なら、キッズケータイや見守りGPSでも対応できます。</li>
            </ul>
          </div>

          <h2 className="section-title">保護者が小学生にスマホを持たせた理由</h2>
          <p className="text-sm text-g700 mb-3">モバイル社会研究所が2024年11月に全国の小中学生と親1,300組に行った調査では、小学生のうちにスマホを持たせた保護者の理由は次のとおりでした（複数回答）。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">持たせた理由</th>
                  <th className="p-3 text-left border-b-2 border-blue">小学校低学年以前から（145人）</th>
                  <th className="p-3 text-left border-b-2 border-blue">小学校高学年から（276人）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">緊急時の連絡</td>
                  <td className="p-3 text-left text-g700">57％</td>
                  <td className="p-3 text-left text-g700">57％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">子どもがいる場所の把握</td>
                  <td className="p-3 text-left text-g700">47％</td>
                  <td className="p-3 text-left text-g700">35％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">子どもに欲しいと言われた</td>
                  <td className="p-3 text-left text-g700">21％</td>
                  <td className="p-3 text-left text-g700">32％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">友だちが持ち始めた</td>
                  <td className="p-3 text-left text-g700">9％</td>
                  <td className="p-3 text-left text-g700">25％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">塾や習い事に通い始めた</td>
                  <td className="p-3 text-left text-g700">12％</td>
                  <td className="p-3 text-left text-g700">19％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">低学年から持たせた家庭では、「緊急時の連絡」と「居場所の把握」が約半数でした。高学年になると、「欲しいと言われた」「友だちが持ち始めた」など、子どもの側からの理由が増えます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.moba-ken.jp/project/children/kodomo20250317.html", "モバイル社会研究所「2024年親と子の調査」（2025年3月17日）")}。男女別の回答数から当サイトが男女合計の割合を計算しました（{CHECKED}）</p>
          <h2 className="section-title">スマホを持たせるメリット</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>緊急時に連絡が取れる。</strong>持たせた理由で最も多い項目です。</li>
            <li>・<strong>居場所を確認できる。</strong>位置情報の共有機能を使えば、保護者が子どもの居場所を確認できます。</li>
            <li>・<strong>調べものや学習に使える。</strong>こども家庭庁の調査では、小学生の77.2％がネットを検索・調べものに、58.3％が勉強・習い事に使っています。</li>
            <li>・<strong>情報を集める力が身につくと期待されている。</strong>モバイル社会研究所の調査では、子どものICT利用に対する保護者の期待として、すべての学年で「情報を適切に収集する力が身につく」が最も高くなっています。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">キッズケータイを持たせた理由では、「緊急時の連絡」が71％、「居場所の把握」が47％でした（2023年11月・関東の調査）。連絡と居場所の確認が目的であれば、キッズケータイや見守りGPSでも同じ役割を果たせます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.moba-ken.jp/project/children/kodomo20250317.html", "モバイル社会研究所「2024年親と子の調査」（2025年3月17日）")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査 報告書」（PDF）")}、{a("https://www.moba-ken.jp/whitepaper/wp25/pdf/wp25_chap7.pdf", "モバイル社会白書2025年版 第7章 資料7-28・7-29（PDF）")}、{a("https://www.moba-ken.jp/project/children/kodomo20240311.html", "モバイル社会研究所（2024年3月11日）")}（{CHECKED}）</p>
          <h2 className="section-title">スマホを持たせるデメリット：数字で見る困りごと</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">数値</th>
                  <th className="p-3 text-left border-b-2 border-blue">出典</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">ネット上で何らかのトラブル・困りごとを経験した小学生（4〜6年中心）</td>
                  <td className="p-3 text-left text-g700">32.3％</td>
                  <td className="p-3 text-left text-g700">こども家庭庁 2025年度</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">のめり込んで勉強に集中できない・睡眠不足</td>
                  <td className="p-3 text-left text-g700">14.5％</td>
                  <td className="p-3 text-left text-g700">同上</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">知らない人や店からメッセージが来た</td>
                  <td className="p-3 text-left text-g700">9.8％</td>
                  <td className="p-3 text-left text-g700">同上</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">平日のネット利用時間（10歳以上の小学生・全機器）</td>
                  <td className="p-3 text-left text-g700">平均233.6分</td>
                  <td className="p-3 text-left text-g700">同上</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">設定したルールを破られて困った経験（小学4〜6年生の保護者）</td>
                  <td className="p-3 text-left text-g700">58％</td>
                  <td className="p-3 text-left text-g700">モバイル社会研究所 2023年11月・関東</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">モバイル社会研究所の調査では、子どものICT利用に対する保護者の不安は、学年が低い保護者のほうが高く、学年が上がると下がっていく傾向にあります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査 報告書」（PDF）")}、{a("https://www.moba-ken.jp/project/children/kodomo20240710.html", "モバイル社会研究所（2024年7月10日）")}、{a("https://www.moba-ken.jp/whitepaper/wp25/pdf/wp25_chap7.pdf", "モバイル社会白書2025年版 第7章 資料7-28・7-29（PDF）")}。こども家庭庁の調査の「小学生」は満10歳以上が対象です（{CHECKED}）</p>
          <h2 className="section-title">メリットとデメリットの比較</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">観点</th>
                  <th className="p-3 text-left border-b-2 border-blue">スマホ</th>
                  <th className="p-3 text-left border-b-2 border-blue">キッズケータイ・見守りGPS</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">緊急時の連絡</td>
                  <td className="p-3 text-left text-g700">できる</td>
                  <td className="p-3 text-left text-g700">できる（GPSは機種による）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">居場所の確認</td>
                  <td className="p-3 text-left text-g700">できる（設定が必要）</td>
                  <td className="p-3 text-left text-g700">できる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">調べもの・学習</td>
                  <td className="p-3 text-left text-g700">できる</td>
                  <td className="p-3 text-left text-g700">できない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">動画・ゲーム・SNS</td>
                  <td className="p-3 text-left text-g700">使える（制限の設定が必要）</td>
                  <td className="p-3 text-left text-g700">使えない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">知らない人からの連絡</td>
                  <td className="p-3 text-left text-g700">フィルタリングや設定で減らす</td>
                  <td className="p-3 text-left text-g700">登録した相手に限定できる機種が多い</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">スマホでできることが多いほど、制限の設定と家庭のルールが必要になります。「何のために持たせるのか」を先に決めると、選びやすくなります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査 報告書」（PDF）")}。表は当サイトが一般的な機能をもとに整理しました（{CHECKED}）</p>
          <h2 className="section-title">持たせるなら：フィルタリングとルール</h2>
          <p className="text-sm text-g700 mb-3">こども家庭庁の2025年度の調査では、10歳以上の小学生の保護者のうち、スマホの契約時にフィルタリングに加入したのは58.4％、加入しなかったのは31.6％でした。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・契約時にフィルタリングを設定する。設定方法は「あんしんフィルター」で紹介しています。</li>
            <li>・使う時間・場所・使ってよいアプリを、子どもと一緒に決める。</li>
            <li>・知らない人から連絡が来たら、すぐに保護者に見せる約束をする。</li>
            <li>・ルールは、学年が上がったときや守れなかったときに見直す。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査 報告書」（PDF）")}。一覧は当サイトの提案です（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.moba-ken.jp/project/children/kodomo20250317.html", "モバイル社会研究所「2024年親と子の調査」（2025年3月17日）")}、{a("https://www.moba-ken.jp/project/children/kodomo20240710.html", "モバイル社会研究所（2024年7月10日）")}。回答は当サイトの見解を含みます（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/shogakusei-smartphone-shoyuritsu/" className="btn-primary">小学生のスマホ所有率</Link>
              <Link href="/knowledge/when-to-start/" className="btn-accent">子どものGPS・携帯は何歳から</Link>
              <Link href="/knowledge/anshin-filter/" className="btn-primary">あんしんフィルター</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
