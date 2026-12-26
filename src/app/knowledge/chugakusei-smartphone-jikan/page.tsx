import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "中学生のスマホ利用時間の平均は約3時間｜平日の分布・男女差・全機器で5時間24分・家庭のルールをこども家庭庁の調査で確認【2026年12月】",
  description:
    "中学生のスマホの利用時間は平日1日平均180.3分（約3時間）で、約半数が3時間以上です。こども家庭庁の令和7年度調査から、時間の分布・男女差・全機器の合計時間の推移・利用内容・家庭のルールを整理しました。",
  keywords: ["中学生 スマホ 時間 平均", "中学生 スマホ 時間", "中学生 スマホ 平均時間", "中学生 スマホ 使用時間"],
};

const CHECKED = '2026年12月27日確認';

const faqData = [
  {
    q: "中学生のスマホの平均利用時間は？",
    a: "こども家庭庁の令和7年度調査では、スマートフォンでインターネットを使う中学生の平日1日の平均は180.3分（約3時間）です。男子177.3分、女子183.3分でした。",
  },
  {
    q: "中学生の何割が1日3時間以上スマホを使っていますか？",
    a: "同じ調査で48.4％です。5時間以上は16.5％、1時間未満は6.4％でした。",
  },
  {
    q: "スマホ以外も含めた中学生のネット利用時間は？",
    a: "スマートフォン・学校のタブレット・ゲーム機・テレビなどの合計で、平日1日平均324.3分（約5時間24分）です。令和5年度の282.1分から増えています。",
  },
  {
    q: "中学生のスマホは1日何時間までが目安ですか？",
    a: "2026年12月27日時点で、国や学会が中学生のスマホ利用時間の上限を定めた基準は確認できませんでした。睡眠や勉強への影響を見ながら、家庭で時間帯を決めるのが一般的です。",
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

export default function ChugakuseiSmartphoneJikanPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "中学生のスマホ利用時間の平均", datePublished: '2026-12-27', dateModified: '2026-12-27', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "中学生のスマホ利用時間の平均" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">中学生</span>
            <span className="tag-pill bg-orange text-white">利用時間</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">中学生のスマホ利用時間の平均：平日約3時間・約半数が3時間以上</h1>
          <p className="text-g600 text-lg">こども家庭庁の令和7年度調査から、中学生のスマホ利用時間の平均と分布、全機器の合計時間、利用内容、家庭のルールを整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">中学生のスマホ利用時間は平日1日平均約3時間（180.3分）です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・スマートフォンでインターネットを使う中学生1,025人の平均で、48.4％が3時間以上です（令和7年度）。</li>
              <li>・学校のタブレットやゲーム機なども合わせると平均324.3分（約5時間24分）で、2年間で42.2分増えました。</li>
              <li>・国が定めた「1日○時間まで」の基準はなく、ルールを決めている中学生の保護者の75.6％が「利用する時間」を決めています。</li>
            </ul>
          </div>

          <h2 className="section-title">中学生のスマホ利用時間：平日1日の平均は約3時間</h2>
          <p className="text-sm text-g700 mb-3">こども家庭庁が令和7年11〜12月に行った調査で、スマートフォンでインターネットを使っている青少年に、平日1日の利用時間をたずねた結果です。インターネットを使わずに機器の機能だけを使った時間は含みません。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">学校種</th>
                  <th className="p-3 text-left border-b-2 border-blue">スマートフォンの平均（平日）</th>
                  <th className="p-3 text-left border-b-2 border-blue">3時間以上の割合</th>
                  <th className="p-3 text-left border-b-2 border-blue">回答者数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">小学生（10歳以上）</td>
                  <td className="p-3 text-left text-g700">109.1分（約1時間49分）</td>
                  <td className="p-3 text-left text-g700">22.2％</td>
                  <td className="p-3 text-left text-g700">415人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]"><strong>中学生</strong></td>
                  <td className="p-3 text-left text-g700"><strong>180.3分（約3時間）</strong></td>
                  <td className="p-3 text-left text-g700"><strong>48.4％</strong></td>
                  <td className="p-3 text-left text-g700">1,025人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">高校生</td>
                  <td className="p-3 text-left text-g700">242.8分（約4時間3分）</td>
                  <td className="p-3 text-left text-g700">66.5％</td>
                  <td className="p-3 text-left text-g700">951人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">総数</td>
                  <td className="p-3 text-left text-g700">194.2分（約3時間14分）</td>
                  <td className="p-3 text-left text-g700">51.1％</td>
                  <td className="p-3 text-left text-g700">2,401人</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">中学生の男女別の平均は、男子177.3分、女子183.3分で、大きな差はありません。中学生のうちインターネットを使う機器としてスマートフォンを挙げた割合は85.5％です（小学生49.0％・高校生97.8％）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」報告書（PDF）")}。報告書 51〜52頁（図表2-1-1-5-6）・21頁（{CHECKED}）</p>
          <h2 className="section-title">中学生の利用時間の分布（スマートフォン・平日）</h2>
          <p className="text-sm text-g700 mb-3">平均だけでは分かりにくいため、時間帯ごとの割合を報告書のグラフから読み取りました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">1日の利用時間</th>
                  <th className="p-3 text-left border-b-2 border-blue">中学生の割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">1時間未満</td>
                  <td className="p-3 text-left text-g700">6.4％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">1時間以上2時間未満</td>
                  <td className="p-3 text-left text-g700">17.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2時間以上3時間未満</td>
                  <td className="p-3 text-left text-g700">23.4％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">3時間以上4時間未満</td>
                  <td className="p-3 text-left text-g700">20.2％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">4時間以上5時間未満</td>
                  <td className="p-3 text-left text-g700">11.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">5時間以上</td>
                  <td className="p-3 text-left text-g700">16.5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">わからない・無回答</td>
                  <td className="p-3 text-left text-g700">3.9％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">最も多いのは「2時間以上3時間未満」で、<strong>中学生の約半数（48.4％）が平日に3時間以上</strong>使っています。5時間以上の中学生は6人に1人程度（16.5％）です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」報告書（PDF）")}。報告書 52頁（図表2-1-1-5-6）。「わからない」3.6％と「無回答」0.3％は当サイトで合計（{CHECKED}）</p>
          <h2 className="section-title">スマホ以外も含めると平日約5時間24分</h2>
          <p className="text-sm text-g700 mb-3">同じ調査で、スマートフォン・学校のタブレット・自宅のパソコン・ゲーム機・テレビなど、インターネットにつながる機器の利用時間を合計した平均です。機器ごとの時間を足しているため、同時に使った時間が重なることがあります。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">学校種</th>
                  <th className="p-3 text-left border-b-2 border-blue">令和5年度</th>
                  <th className="p-3 text-left border-b-2 border-blue">令和6年度</th>
                  <th className="p-3 text-left border-b-2 border-blue">令和7年度</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">小学生（10歳以上）</td>
                  <td className="p-3 text-left text-g700">226.3分</td>
                  <td className="p-3 text-left text-g700">223.9分</td>
                  <td className="p-3 text-left text-g700">233.6分</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]"><strong>中学生</strong></td>
                  <td className="p-3 text-left text-g700">282.1分</td>
                  <td className="p-3 text-left text-g700">302.3分</td>
                  <td className="p-3 text-left text-g700"><strong>324.3分（約5時間24分）</strong></td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">高校生</td>
                  <td className="p-3 text-left text-g700">374.2分</td>
                  <td className="p-3 text-left text-g700">379.4分</td>
                  <td className="p-3 text-left text-g700">404.0分</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">中学生の合計時間は2年間で42.2分（約15％）増えました（当サイト計算）。年齢別では、13歳が317.0分、14歳が325.2分、15歳が362.3分です（15歳には中学3年生と高校1年生が含まれます）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf", "同 調査結果（概要）（PDF）")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」報告書（PDF）")}。概要 15頁・17頁（概要10・12）、報告書 45頁（{CHECKED}）</p>
          <h2 className="section-title">中学生はスマホで何をしているか</h2>
          <p className="text-sm text-g700 mb-3">スマートフォンでインターネットを使っている中学生の利用内容（複数回答）です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">利用内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">中学生の割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">コミュニケーション（SNS・メール等。LINE・Instagram など）</td>
                  <td className="p-3 text-left text-g700">90.0％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">動画視聴</td>
                  <td className="p-3 text-left text-g700">86.6％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">検索・調べもの</td>
                  <td className="p-3 text-left text-g700">86.0％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">音楽を聴く</td>
                  <td className="p-3 text-left text-g700">80.1％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">ゲーム</td>
                  <td className="p-3 text-left text-g700">72.8％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">目的ごとの利用時間（全機器の合計・その目的で使っている人の平均）では、中学生の「趣味・娯楽」は男子190.9分・女子158.7分、「勉強・学習・知育」は男子63.8分・女子66.8分、「保護者・友人等とのコミュニケーション」は男子57.8分・女子65.6分でした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」報告書（PDF）")}。報告書 37頁・57頁（{CHECKED}）</p>
          <h2 className="section-title">家庭のルールと時間の決め方</h2>
          <p className="text-sm text-g700 mb-3">同じ調査で、インターネットの使い方について家庭のルールを決めていると答えた割合は、中学生本人で74.5％、中学生の保護者で81.9％でした。ルールを決めている中学生の保護者に内容をたずねると、「利用する時間」が75.6％で挙がっています。</p>
          <p className="text-sm text-g700 mb-3">国や学会が「中学生のスマホは1日○時間まで」と定めた基準は、2026年12月27日時点で確認できませんでした。家庭で時間を決めるときは、次のような順で考えると決めやすくなります（当サイトの整理）。</p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 平日と休日で分けて、寝る時刻から逆算して「使ってよい時間帯」を決める。</li>
            <li>2. 上の分布（中学生の約半数が3時間以上）を目安の一つにしつつ、勉強・部活・睡眠に影響が出ていないかで見直す。</li>
            <li>3. iPhoneのスクリーンタイムやAndroidのファミリーリンクで、アプリごとの上限や休止時間を設定する。</li>
            <li>4. 守れなかったときの決まりも先に話し合っておく。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">ルールの具体例と記入用シートは「子どものスマホのルール」、端末の設定は「iPhoneのアプリ制限」「ファミリーリンクの設定方法」で解説しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」報告書（PDF）")}。報告書 97頁（図表2-2-1-4a-3）・99〜100頁（{CHECKED}）</p>
          <h2 className="section-title">この調査を読むときの注意</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・数値は本人の回答（自己申告）で、実際に計測した時間ではありません。</li>
            <li>・平日の時間だけをたずねており、休日の時間は含みません。</li>
            <li>・平均は「使っていない」を0分、「わからない」「無回答」を除いて計算されています。</li>
            <li>・令和7年度の調査期間は2025年11月1日〜12月18日、青少年の回答者は全体で3,030人（インターネット利用者）です。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/policies/youth-kankyou/internet_research/results-etc/r07", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」調査結果のページ")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf", "同 調査結果（概要）（PDF）")}。概要 2頁（調査概要）（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」報告書（PDF）")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf", "同 調査結果（概要）（PDF）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-primary">子どものスマホのルール</Link>
              <Link href="/knowledge/iphone-app-seigen/" className="btn-accent">iPhoneのアプリ制限</Link>
              <Link href="/knowledge/junior-high/" className="btn-primary">中学生にGPSは必要？</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
