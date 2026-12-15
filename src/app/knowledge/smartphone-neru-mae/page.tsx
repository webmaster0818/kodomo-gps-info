import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "寝る前のスマホは何分前にやめる？子どもの睡眠への影響・30〜60分前の目安・夜に使えなくする設定を厚労省と海外学会の資料で確認【2026年12月】",
  description:
    "寝る前のスマホを何分前にやめるか、厚生労働省と米国の学会などの記載を比較しています。機器に触れる子どもと朝のつらさの関係、年齢別の睡眠時間、起きる時刻から逆算したやめる時刻、iPhoneとAndroidの夜間の制限手順も掲載しています。",
  keywords: ["スマホ 寝る前", "寝る前 スマホ 子供", "寝る前 スマホ 何分前", "スマホ 睡眠 子供"],
};

const CHECKED = '2026年12月16日確認';

const faqData = [
  {
    q: "寝る前のスマホは何分前にやめればよいですか？",
    a: "米国小児科学会は60分前、米国睡眠医学会は30分〜1時間前、CDCは30分前を案内しています。厚生労働省の睡眠ガイド2023に時間の明記はなく、寝室に持ち込まないことを案内しています。",
  },
  {
    q: "画面を暖色にすれば、寝る前に使っても大丈夫ですか？",
    a: "大丈夫とは言えません。iPhoneのNight Shiftについて、Appleの公式ページに睡眠が改善するという記載は見当たりませんでした。光だけでなく、使い続けて寝る時刻が遅くなることにも注意が必要です。",
  },
  {
    q: "中学生は何時間寝ればよいですか？",
    a: "厚生労働省の睡眠ガイド2023は、中学・高校生は8〜10時間を参考に確保することを推奨しています。必要な睡眠時間には個人差があります。",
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

export default function SmartphoneNeruMaePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "寝る前のスマホと子どもの睡眠", datePublished: '2026-12-16', dateModified: '2026-12-16', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "寝る前のスマホと子どもの睡眠" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">睡眠</span>
            <span className="tag-pill bg-orange text-white">スマホ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">寝る前のスマホは何分前にやめる？子どもの睡眠への影響と設定</h1>
          <p className="text-g600 text-lg">寝る前のスマホが子どもの睡眠とどう関係するか、何分前にやめるとよいかを、厚生労働省・文部科学省と海外の公的機関の資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">海外の公的機関や学会の目安は就寝の30〜60分前です。厚生労働省は、寝室に持ち込まないことを案内しています</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>目安</strong>：米国小児科学会は60分前、米国睡眠医学会は30分〜1時間前、CDCは30分前です。国内の資料に時間の明記は見当たりませんでした。</li>
              <li>・<strong>睡眠時間</strong>：小学生は9〜12時間、中学・高校生は8〜10時間が推奨されています。</li>
              <li>・<strong>方法</strong>：スマホの夜間の制限を設定し、寝室以外の場所で充電します。</li>
            </ul>
          </div>

          <h2 className="section-title">何分前にやめるか：公的機関・学会の目安</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">機関</th>
                  <th className="p-3 text-left border-b-2 border-blue">寝る前の画面についての記載</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">米国小児科学会（保護者向けページ）</td>
                  <td className="p-3 text-left text-g700">就寝の<strong>60分前まで</strong>にすべての画面を消す</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">米国睡眠医学会</td>
                  <td className="p-3 text-left text-g700">就寝の<strong>30分〜1時間前まで</strong>に電子機器から離れる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">米国疾病対策センター（CDC）</td>
                  <td className="p-3 text-left text-g700">就寝の<strong>30分前まで</strong>に電子機器の電源を切る（子どもに限らない案内）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">厚生労働省 睡眠ガイド2023</td>
                  <td className="p-3 text-left text-g700">時間の明記はなし。寝室に持ち込まず、電源を切って別の部屋に置くよう案内</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">文部科学省 中高生向け資料</td>
                  <td className="p-3 text-left text-g700">時間の明記はなし。寝る前はスマホやゲームを控えるよう案内</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">国内の資料では「何分前」という基準を確認できませんでした。家庭で決めるときは、海外の目安で幅が重なる<strong>1時間前</strong>を目標にし、難しければ30分前から始める方法が考えられます（当サイトの整理）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.healthychildren.org/English/healthy-living/sleep/Pages/healthy-sleep-habits-how-many-hours-does-your-child-need.aspx", "米国小児科学会 HealthyChildren.org")}・{a("https://aasm.org/video-games-and-social-media-factors-disrupting-healthy-student-sleep/", "米国睡眠医学会")}・{a("https://www.cdc.gov/sleep/about/index.html", "CDC")}・{a("https://www.mhlw.go.jp/content/001305530.pdf", "厚生労働省「健康づくりのための睡眠ガイド2023」")}・{a("https://www.mext.go.jp/a_menu/shougai/katei/20260310-ope_dev04-1.pdf", "文部科学省 中高生向け普及啓発資料")}。英語の資料は当サイトによる要約です（{CHECKED}）</p>
          <h2 className="section-title">寝る前のスマホと睡眠の関係</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>光</strong>：睡眠ガイド2023は、就寝の約2時間前から眠りに関わるホルモン（メラトニン）の分泌が始まり、その後に照明やスマートフォンの強い光を浴びると、寝つきが妨げられることが報告されていると説明しています。2時間前にやめるという推奨ではありません。</li>
            <li>・<strong>寝床での使用</strong>：同ガイドは、寝そべって使うとブルーライトを浴びやすくなり、寝つきや睡眠の質の悪化につながるとしています。</li>
            <li>・<strong>夜ふかし</strong>：こども版のガイドは、寝る前や寝床の中でのデジタル機器の使用は、夜ふかし・朝寝坊、睡眠不足を助長すると説明しています。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">iPhoneのNight Shiftのように画面を暖色にする機能について、Appleの公式ページに睡眠が改善するという記載は見当たりませんでした。暖色表示にしているから寝る前に使ってよい、とは言えません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mhlw.go.jp/content/001305530.pdf", "厚生労働省「健康づくりのための睡眠ガイド2023」")}（PDF18・25頁）・{a("https://www.mhlw.go.jp/content/001288006.pdf", "同 Good Sleepガイド こども版")}・{a("https://support.apple.com/ja-jp/118583", "Apple Night Shift")}（{CHECKED}）</p>
          <h2 className="section-title">寝る直前に機器に触れる子どもと、朝のつらさ</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">学校段階</th>
                  <th className="p-3 text-right border-b-2 border-blue">布団から出るのがつらい：機器に「よく触れる」</th>
                  <th className="p-3 text-right border-b-2 border-blue">同：「触れない」</th>
                  <th className="p-3 text-right border-b-2 border-blue">午前の授業中に眠い：「よく触れる」</th>
                  <th className="p-3 text-right border-b-2 border-blue">同：「触れない」</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学生</td>
                  <td className="p-3 text-right text-g700">41.4％</td>
                  <td className="p-3 text-right text-g700">22.9％</td>
                  <td className="p-3 text-right text-g700">19.7％</td>
                  <td className="p-3 text-right text-g700">5.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中学生</td>
                  <td className="p-3 text-right text-g700">50.8％</td>
                  <td className="p-3 text-right text-g700">33.2％</td>
                  <td className="p-3 text-right text-g700">28.4％</td>
                  <td className="p-3 text-right text-g700">11.8％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">高校生</td>
                  <td className="p-3 text-right text-g700">56.9％</td>
                  <td className="p-3 text-right text-g700">35.5％</td>
                  <td className="p-3 text-right text-g700">42.4％</td>
                  <td className="p-3 text-right text-g700">23.3％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">寝る直前に情報機器に触れることが「よくある」子どもは、「ない」子どもと比べて、朝つらいことや午前中に眠いことが「よくある」割合が高くなっています。2014年の調査で、機器にはテレビ・ゲーム・パソコンも含みます。関連を示す集計であり、機器が原因だと証明するものではありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/a_menu/shougai/katei/__icsFiles/afieldfile/2015/04/30/1357460_02_1_1.pdf", "文部科学省「睡眠を中心とした生活習慣と子供の自立等との関係性に関する調査」")}（2014年11月・公立の小学5年〜高校3年・有効回答23,139人・印刷96〜99頁）（{CHECKED}）</p>
          <h2 className="section-title">必要な睡眠時間と、実際の睡眠時間</h2>
          <p className="text-sm text-g700 mb-3">睡眠ガイド2023は、小学生は9〜12時間、中学・高校生は8〜10時間を参考に睡眠時間を確保することを推奨しています。起きる時刻から逆算すると、スマホをやめる時刻を決めやすくなります。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">朝6時30分に起きる場合（当サイト計算）</th>
                  <th className="p-3 text-right border-b-2 border-blue">寝る時刻の目安</th>
                  <th className="p-3 text-right border-b-2 border-blue">1時間前にやめる時刻</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学生（9時間）</td>
                  <td className="p-3 text-right text-g700">21時30分</td>
                  <td className="p-3 text-right text-g700">20時30分</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中学・高校生（8時間）</td>
                  <td className="p-3 text-right text-g700">22時30分</td>
                  <td className="p-3 text-right text-g700">21時30分</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">スポーツ庁の令和7年度の調査では、睡眠が8時間以上の中学2年生は男子37.5％、女子27.7％でした。中学生の推奨の下限に届いている生徒は、3人に1人前後にとどまります。小学5年生の8時間以上は男子71.7％、女子73.6％ですが、小学生の推奨は9時間以上のため、そのまま達成率とは見られません。</p>
          <p className="text-sm text-g700 mb-3">こども家庭庁の令和7年度調査では、ネットにのめりこんで勉強に集中できなかったり、睡眠不足になったりした経験がある10〜17歳は22.3％（高校生は26.2％）でした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mhlw.go.jp/content/001305530.pdf", "厚生労働省 睡眠ガイド2023")}（PDF17頁）・{a("https://www.mext.go.jp/sports/content/20251216-spt_sseisaku02-000046317_000501.pdf", "スポーツ庁 令和7年度 全国体力・運動能力、運動習慣等調査")}・{a("https://www.cfa.go.jp/policies/youth-kankyou/internet_research/results-etc/r07", "こども家庭庁 令和7年度 青少年のインターネット利用環境実態調査")}（ネット利用者3,030人）（{CHECKED}）</p>
          <h2 className="section-title">夜に使えなくする設定</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">端末</th>
                  <th className="p-3 text-left border-b-2 border-blue">手順（公式の表記）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone（iOS 27）</td>
                  <td className="p-3 text-left text-g700">［設定］＞［ファミリー］＞お子様の名前＞［スクリーンタイムのスケジュール］＞［スケジュール］をオン＞［スケジュールを追加］。家族全員の端末が27以降であることが必要です</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone（iOS 26）</td>
                  <td className="p-3 text-left text-g700">［設定］＞［スクリーンタイム］＞お子様の名前＞［休止時間］＞［スケジュール］。初期設定では制限を無視できるため、パスコードを設定し［休止時間中にブロック］をオンにします</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Android（ファミリーリンク）</td>
                  <td className="p-3 text-left text-g700">アプリでお子様を選択＞［利用時間］＞［スケジュール］＞オン＞［1 週間のスケジュール］で「休息時間」の曜日と時刻を設定。通話は休息時間中も使えます</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">設定とあわせて、夜はリビングで充電するなど、寝室に持ち込まない置き場所を決めておくと、厚生労働省の案内に沿った使い方になります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/guide/child-safety/azgjjn208bw9/web", "Apple 子どもの安全ガイド")}・{a("https://support.apple.com/ja-jp/guide/iphone/iphb0c7313c9/26/ios/26", "iPhoneユーザガイド iOS 26")}・{a("https://support.google.com/families/answer/15938652?hl=ja", "Google ファミリーリンク ヘルプ")}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-3">眠れない、朝起きられない状態が続く場合は、スマホだけを原因と決めず、かかりつけの小児科などに相談してください。時間の制限は「<Link href="/knowledge/smartphone-izon-app/" className="text-blue underline">スマホ依存対策アプリの比較</Link>」、約束の作り方は「<Link href="/knowledge/kodomo-smartphone-rule/" className="text-blue underline">子どものスマホのルール</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.healthychildren.org/English/healthy-living/sleep/Pages/healthy-sleep-habits-how-many-hours-does-your-child-need.aspx", "米国小児科学会")}・{a("https://aasm.org/video-games-and-social-media-factors-disrupting-healthy-student-sleep/", "米国睡眠医学会")}・{a("https://www.cdc.gov/sleep/about/index.html", "CDC")}・{a("https://www.mhlw.go.jp/content/001305530.pdf", "厚生労働省")}・{a("https://support.apple.com/ja-jp/118583", "Apple")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-primary">子どものスマホのルール</Link>
              <Link href="/knowledge/smartphone-izon-app/" className="btn-accent">スマホ依存対策アプリ</Link>
              <Link href="/knowledge/short-douga-izon/" className="btn-primary">ショート動画依存</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
