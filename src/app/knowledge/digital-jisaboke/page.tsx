import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "デジタル時差ボケとは？子どもの体内時計がずれる仕組みと直し方｜「約6割」の調査の対象・休日の朝寝坊との関係を厚労省の資料で確認【2026年12月】",
  description:
    "デジタル時差ボケは、スマホなどの見過ぎで体内時計が乱れた状態を指す言葉で、病名ではありません。小学生の調査の数字、夜の光と休日の朝寝坊でずれる仕組み、家庭で見直す5項目、受診の目安を、厚生労働省の資料などで整理しました。",
  keywords: ["デジタル時差ボケ", "デジタル時差ボケ 子ども", "デジタル時差ボケ 治し方", "社会的時差ボケ"],
};

const CHECKED = '2026年12月24日確認';

const faqData = [
  {
    q: "デジタル時差ボケは何日で治りますか？",
    a: "日数を示した公的な資料は確認できませんでした。休日も平日と同じ時刻に起きて朝の光を浴びることを続け、変化がないときは小児科に相談してください。",
  },
  {
    q: "ブルーライトカットのメガネをかければ防げますか？",
    a: "厚生労働省のガイドが子どもに勧めているのは、機器を寝室に持ち込まないことと、朝に日光を浴びることです。同ガイドのこども版の章に、メガネを勧める記載は見当たりませんでした。",
  },
  {
    q: "休日の寝だめはしない方がよいですか？",
    a: "厚生労働省のガイドは、週末や休日も普段と同じ時刻に起きるよう勧めています。休日に長く眠る必要があるのは平日の睡眠が足りないサインとされているため、平日の寝る時刻を早めることを考えてください。",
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

export default function DigitalJisabokePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "デジタル時差ボケ", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "デジタル時差ボケ" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">睡眠</span>
            <span className="tag-pill bg-orange text-white">スマホ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">デジタル時差ボケとは：子どもの体内時計がずれる仕組みと直し方</h1>
          <p className="text-g600 text-lg">デジタル時差ボケの意味と、子どもの生活で見直す点を、厚生労働省の睡眠ガイドと当時の調査記事をもとに整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">画面の見過ぎで体内時計が乱れた状態を指す言葉です。病名ではありません</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・直し方の基本は、朝に光を浴びること、夜の画面の光を減らすこと、休日も同じ時刻に起きることです。</li>
              <li>・よく引用される「約6割」は、20代の働く人を対象にした2020年の調査です。子どもの割合ではありません。</li>
              <li>・朝起きられない状態が続くときは、睡眠障害などの可能性もあるため、小児科に相談してください。</li>
            </ul>
          </div>

          <h2 className="section-title">「デジタル時差ボケ」は病名ではない</h2>
          <p className="text-sm text-g700 mb-3">眼科医の林田康隆氏は、デジタル時差ボケを「スマホ画面を四六時中見つめることで、体内時計に狂いが出て、睡眠障害を引きおこしてしまう状態のこと」と説明しています。2020年には、メガネブランドのZoffが、同氏が監修したチェックシートを使った調査を発表しています。</p>
          <p className="text-sm text-g700 mb-3">厚生労働省の睡眠ガイド2023に、この言葉は見当たりません。病院の診断名ではなく、生活を見直すための呼び名と考えてください。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">言葉</th>
                  <th className="p-3 text-left border-b-2 border-blue">意味</th>
                  <th className="p-3 text-left border-b-2 border-blue">使っている資料</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">デジタル時差ボケ</td>
                  <td className="p-3 text-left text-g700">画面の見過ぎで体内時計が乱れた状態</td>
                  <td className="p-3 text-left text-g700">眼科医・メガネブランドの記事</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">社会的時差ボケ</td>
                  <td className="p-3 text-left text-g700">休日の寝だめなどで、毎週のように体内時計がずれる状態</td>
                  <td className="p-3 text-left text-g700">厚生労働省の睡眠ガイド</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">睡眠・覚醒相後退障害</td>
                  <td className="p-3 text-left text-g700">夜ふかし・朝寝坊が続き、自分の意志だけでは直せなくなった睡眠障害</td>
                  <td className="p-3 text-left text-g700">厚生労働省の睡眠ガイド</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://getnavi.jp/lifestyle/557993/?view-all=1", "GetNavi web「“デジタル時差ボケ”って何？」（2020年12月17日）")}、{a("https://www.bcnretail.com/market/detail/20200608_177125.html", "BCN＋R（2020年6月8日・Zoffの調査の紹介）")}、{a("https://www.mhlw.go.jp/content/001305530.pdf", "厚生労働省「健康づくりのための睡眠ガイド2023」（PDF）")}。意味は各資料をもとにした当サイトの要約です（{CHECKED}）</p>
          <h2 className="section-title">小学生の調査：スマホを持つ子は20.8％、持たない子は8.1％</h2>
          <p className="text-sm text-g700 mb-3">Zoffが2020年5月に小学生の親500人に行った調査では、チェックシートで「デジタル時差ボケ」に当てはまった子どもは、スマホを持つ子で20.8％、持たない子で8.1％でした。</p>
          <p className="text-sm text-g700 mb-3">よく引用される「約6割」という数字は、同年7月に20代の働く人500人を調べた結果（58.8％）で、子どもの割合ではありません。どちらもメガネを販売する会社の調査で、診察による判定ではありません。スマホが原因だと証明するものでもないため、参考の数字としてご覧ください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.bcnretail.com/market/detail/20200608_177125.html", "BCN＋R（2020年6月8日・Zoffの調査の紹介）")}、{a("https://serai.jp/health/1003482", "サライ.jp（Zoffの2020年7月の調査の紹介）")}（{CHECKED}）</p>
          <h2 className="section-title">スマホの光で体内時計がずれる仕組み</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>朝の光</strong>：起きてから強い光を浴びると、体内時計がリセットされ、眠りと目覚めのリズムが整います。</li>
            <li>・<strong>夜の光</strong>：寝る約2時間前から、眠りを促すメラトニンの分泌が始まります。その後に照明やスマホの強い光を浴びると分泌が抑えられ、寝つきが妨げられることが報告されています。</li>
            <li>・<strong>思春期の変化</strong>：思春期が始まる頃から、メラトニンの分泌が始まる時刻が遅くなり、もともと夜型になりやすい時期です。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">中高生の夜ふかしは、スマホだけが原因とは限りません。同ガイドは、部活動・勉強・友人との付き合いも要因に挙げています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mhlw.go.jp/content/001305530.pdf", "厚生労働省「健康づくりのための睡眠ガイド2023」（PDF）")}。こども版の章と、光の環境づくりの章（{CHECKED}）</p>
          <h2 className="section-title">休日の朝寝坊で、ずれが広がる</h2>
          <p className="text-sm text-g700 mb-3">平日の寝不足を休日に取り戻そうとすると、起きる時刻が遅くなり、午前中の光を浴びられません。厚生労働省のガイドは、時差のある地域への旅行をくり返すことに似ているとして、「社会的時差ボケ」と紹介しています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">平日と比べて起きる時刻が遅い時間</th>
                  <th className="p-3 text-left border-b-2 border-blue">土曜日</th>
                  <th className="p-3 text-left border-b-2 border-blue">日曜日</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中学生</td>
                  <td className="p-3 text-left text-g700">1時間1分</td>
                  <td className="p-3 text-left text-g700">1時間7分</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">高校生</td>
                  <td className="p-3 text-left text-g700">1時間21分</td>
                  <td className="p-3 text-left text-g700">1時間32分</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">この表は2011年の国の調査をもとにした平均で、現在の中高生の値ではありません。お子さまの平日と休日の起きる時刻を比べると、ずれの大きさがわかります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mhlw.go.jp/content/001305530.pdf", "厚生労働省「健康づくりのための睡眠ガイド2023」（PDF）")}、{a("https://www.niph.go.jp/journal/data/64-1/201564010003.pdf", "国立保健医療科学院「保健医療科学」2015年 Vol.64 No.1「睡眠と健康：思春期から青年期」（PDF）")}。表の数値は同誌に掲載された総務省「平成23年社会生活基本調査」の結果（{CHECKED}）</p>
          <h2 className="section-title">子どもの生活を確かめる5項目</h2>
          <p className="text-sm text-g700 mb-3">厚生労働省のガイドの内容をもとに、当サイトが作った確認項目です。点数で診断するものではありません。当てはまる項目から見直してください。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">確認すること</th>
                  <th className="p-3 text-left border-b-2 border-blue">見直し方</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">休日に、平日よりかなり遅く起きる</td>
                  <td className="p-3 text-left text-g700">休日も平日と同じ時刻に起きる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">起きてすぐカーテンを開けない</td>
                  <td className="p-3 text-left text-g700">起きたら部屋を明るくし、登校時に日光を浴びる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">朝食を食べない日が多い</td>
                  <td className="p-3 text-left text-g700">朝食をとる。体内時計の調整に役立つ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">布団の中でスマホを見る</td>
                  <td className="p-3 text-left text-g700">電源を切り、寝室とは別の部屋に置く</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">画面の前にいる時間が長い</td>
                  <td className="p-3 text-left text-g700">1日60分以上からだを動かす。スクリーンタイムは2時間以下が推奨されている</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">寝る何分前にスマホをやめるか、iPhoneやAndroidで夜に使えなくする設定は「寝る前のスマホは何分前にやめる？」で紹介しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mhlw.go.jp/content/001305530.pdf", "厚生労働省「健康づくりのための睡眠ガイド2023」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">受診を考える目安</h2>
          <p className="text-sm text-g700 mb-3">夜ふかし・朝寝坊が長く続くと、朝起きられず、遅刻が増えたり登校が難しくなったりすることがあります。厚生労働省のガイドは、睡眠・覚醒相後退障害の6割近くに起立性調節障害を合併するという報告を紹介し、できるだけ早く医師に相談することが重要だとしています。</p>
          <p className="text-sm text-g700 mb-3">生活を見直しても朝起きられない状態が続くときは、スマホの使い過ぎや怠けと決めつけず、かかりつけの小児科に相談してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mhlw.go.jp/content/001305530.pdf", "厚生労働省「健康づくりのための睡眠ガイド2023」（PDF）")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.mhlw.go.jp/content/001305530.pdf", "厚生労働省「健康づくりのための睡眠ガイド2023」（PDF）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/smartphone-neru-mae/" className="btn-primary">寝る前のスマホ</Link>
              <Link href="/knowledge/smartphone-me-warukunaru/" className="btn-accent">スマホと子どもの視力</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-primary">子どものスマホのルール</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
