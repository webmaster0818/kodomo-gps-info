import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "スマホで目が悪くなる？｜子どもの近視と、距離30cm・30分に1回・外遊び2時間の目安【2026年12月】",
  description:
    "スマホで子どもの目が悪くなるのかを、文部科学省の近視実態調査と厚生労働省・日本眼科医会の資料で整理しています。裸眼視力1.0未満の割合、画面との距離と休憩の目安、iPhoneの設定、眼科を受診する目安も掲載しています。",
  keywords: ["スマホ 目が悪くなる", "スマホ 視力低下 子供", "子供 近視 スマホ", "スマホ 近視 距離"],
};

const CHECKED = '2026年12月17日確認';

const faqData = [
  {
    q: "スマホを1日何時間まで使うと目が悪くなりますか？",
    a: "「何時間から近視になる」という基準は、確認した公的資料には見当たりませんでした。文部科学省などの資料が示しているのは、30cm以上離す、30分に1回は20秒以上遠くを見る、外で過ごす時間を増やす、という目安です。",
  },
  {
    q: "テレビとスマホでは、どちらが目によいですか？",
    a: "厚生労働省のサイトは、電子機器で作業をする場合、テレビや大型の画面に映したほうが安全だと説明しています。スマホは目との距離が20cm未満まで近づきやすいためです。",
  },
  {
    q: "一度悪くなった視力は戻りますか？",
    a: "近視の多くは、目の奥行き（眼軸長）が伸びることで起こり、伸びた長さは縮まないとされています。近視以外の原因の場合もあるため、見えにくい様子があれば眼科で確認してください。",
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

export default function SmartphoneMeWarukunaruPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "スマホと子どもの視力", datePublished: '2026-12-17', dateModified: '2026-12-17', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "スマホと子どもの視力" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">健康</span>
            <span className="tag-pill bg-orange text-white">スマホ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">スマホで目が悪くなる？子どもの近視と使い方の目安</h1>
          <p className="text-g600 text-lg">スマホの使用と子どもの近視の関係、家庭でできる対策を、文部科学省・厚生労働省・日本眼科医会の資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">近い距離で見続けることは、近視のリスクを高めるとされています。スマホの時間だけで決まるわけではありません</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>距離</strong>：目から30cm以上離します。スマホは20cm前後まで近づきやすい機器です。</li>
              <li>・<strong>休憩</strong>：30分に1回は、20秒以上遠くを見ます。</li>
              <li>・<strong>外遊び</strong>：1日2時間の屋外活動は、近視の予防に有効とされています。</li>
            </ul>
          </div>

          <h2 className="section-title">裸眼視力1.0未満の割合：小学生は36.07％、中学生は59.35％</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">学校段階</th>
                  <th className="p-3 text-left border-b-2 border-blue">平成27年度</th>
                  <th className="p-3 text-left border-b-2 border-blue">令和6年度</th>
                  <th className="p-3 text-left border-b-2 border-blue">令和7年度</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学校</td>
                  <td className="p-3 text-left text-g700">30.97％</td>
                  <td className="p-3 text-left text-g700">36.84％</td>
                  <td className="p-3 text-left text-g700">36.07％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中学校</td>
                  <td className="p-3 text-left text-g700">54.05％</td>
                  <td className="p-3 text-left text-g700">60.61％</td>
                  <td className="p-3 text-left text-g700">59.35％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">高等学校</td>
                  <td className="p-3 text-left text-g700">63.79％</td>
                  <td className="p-3 text-left text-g700">71.06％</td>
                  <td className="p-3 text-left text-g700">71.51％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">裸眼視力が1.0未満の子どもは、10年前と比べてどの学校段階でも増えています。一方で、直近の1年では小学校と中学校がわずかに下がりました。裸眼視力1.0未満のすべてが近視というわけではなく、厚生労働省のサイトは、そのうち約8〜9割が近視と指摘されていると説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/content/20260213-mxt_chousa01-000046876_1.pdf", "文部科学省「令和7年度学校保健統計 調査結果のポイント」")}、{a("https://kennet.mhlw.go.jp/information/information/sensory-organ/s-02-001.html", "厚生労働省 健康日本21アクション支援システム「保護者の方に知っていただきたいこどもの近視予防対策」")}。令和2〜5年度は測定時期が異なり比較できないため、表に含めていません（{CHECKED}）</p>
          <h2 className="section-title">スマホの時間が長いほど近視になるのか：文部科学省の調査</h2>
          <p className="text-sm text-g700 mb-3">文部科学省は、小中学生を2021年度から2023年度まで追跡し、新しく近視の基準に当てはまった子どもの割合を、生活習慣ごとに調べました。「画面を手で持ち、手元を見ながら楽しむ機器」（スマホ・携帯ゲーム機・小型の電子書籍）の結果は次のとおりです。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">1日の平均使用時間（2021年度）</th>
                  <th className="p-3 text-left border-b-2 border-blue">人数</th>
                  <th className="p-3 text-left border-b-2 border-blue">新しく近視に該当</th>
                  <th className="p-3 text-left border-b-2 border-blue">30分未満と比べた起こりやすさ（オッズ比）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">30分未満</td>
                  <td className="p-3 text-left text-g700">1,260人</td>
                  <td className="p-3 text-left text-g700">321人（25.5％）</td>
                  <td className="p-3 text-left text-g700">1.00（基準）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">30分以上60分未満</td>
                  <td className="p-3 text-left text-g700">779人</td>
                  <td className="p-3 text-left text-g700">183人（23.5％）</td>
                  <td className="p-3 text-left text-g700">0.90（有意差なし）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">60分以上90分未満</td>
                  <td className="p-3 text-left text-g700">603人</td>
                  <td className="p-3 text-left text-g700">126人（20.9％）</td>
                  <td className="p-3 text-left text-g700">0.78（有意に低い）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">90分以上120分未満</td>
                  <td className="p-3 text-left text-g700">269人</td>
                  <td className="p-3 text-left text-g700">49人（18.2％）</td>
                  <td className="p-3 text-left text-g700">0.66（有意に低い）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">120分以上</td>
                  <td className="p-3 text-left text-g700">286人</td>
                  <td className="p-3 text-left text-g700">67人（23.4％）</td>
                  <td className="p-3 text-left text-g700">0.91（有意差なし）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">この調査では、使用時間が長いほど近視が増えるという関係は確認されませんでした。ただし、「長く使うほうが目によい」という意味ではありません。この分析で調整しているのは学年で、両親の近視や外遊びの時間などの違いは取り除かれていません。使うときの距離も分かりません。</p>
          <p className="text-sm text-g700 mb-3">前の年度（令和4年度）の報告書では、屋外で過ごす時間が長いほど近視の割合が低く、勉強や読書の時間が長いほど高い傾向が示されています。スマホに限らず、近くを見る作業全体と外で過ごす時間を見直すことが現実的です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/content/20260424-mxt_kenshoku-000049282_16.pdf", "文部科学省「令和5年度児童生徒の近視実態調査 解析結果報告書」9章")}、{a("https://www.mext.go.jp/content/20260424-mxt_kenshoku-000049282_7.pdf", "文部科学省「令和4年度児童生徒の近視実態調査 調査結果報告書」")}。表9-6-10（292頁）。カッコ内の割合は当サイトの計算です。「新しく近視に該当」は調査の基準によるもので、医師の診断ではありません（{CHECKED}）</p>
          <h2 className="section-title">スマホの画面は目に近づきやすい</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>スマホの距離</strong>：日本眼科医会の資料は、スマホなど小型の端末を見る距離を平均約20cmとしています。腕の短い小学校低学年では、さらに近くなります。</li>
            <li>・<strong>リスクが高まる距離</strong>：同じ資料は、20cm以下で近くを見る作業が、近視の発症リスクを有意に高めたという研究を紹介しています。</li>
            <li>・<strong>連続する時間</strong>：30分以上続けて近くを見ることも、発症のリスクを高めるとされています。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">このため、時間の上限だけでなく、距離と休憩もあわせて決めることが大切です。動画を見るときは、手元のスマホよりテレビなどの大きな画面に映すと、距離を取りやすくなります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.gankaikai.or.jp/info/giga_manual.pdf", "日本眼科医会 GIGAスクール構想の学校向けマニュアル")}、{a("https://kennet.mhlw.go.jp/information/information/sensory-organ/s-02-001.html", "厚生労働省 健康日本21アクション支援システム「保護者の方に知っていただきたいこどもの近視予防対策」")}（{CHECKED}）</p>
          <h2 className="section-title">家庭で決めたい4つの目安</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">目安</th>
                  <th className="p-3 text-left border-b-2 border-blue">家庭での声かけの例（当サイト作成）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">画面との距離</td>
                  <td className="p-3 text-left text-g700">30cm以上離す</td>
                  <td className="p-3 text-left text-g700">「ひじを伸ばして持とう」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">休憩</td>
                  <td className="p-3 text-left text-g700">30分に1回、20秒以上遠くを見る</td>
                  <td className="p-3 text-left text-g700">「動画1本が終わったら窓の外を見よう」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">外で過ごす時間</td>
                  <td className="p-3 text-left text-g700">1日2時間。日陰や曇りの日の明るさでもよい</td>
                  <td className="p-3 text-left text-g700">「帰ったら先に公園へ行こう」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">部屋の明るさ</td>
                  <td className="p-3 text-left text-g700">部屋を明るくして見る</td>
                  <td className="p-3 text-left text-g700">「布団の中では見ない」</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">屋外の2時間は、休み時間や散歩などの短い時間を合わせても構わないと説明されています。夏は熱中症と紫外線への対策が必要です。寝る前の1時間は、画面を見ない時間にすることも勧められています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/content/20260424-mxt_kenshoku-000049282_2.pdf", "文部科学省「大切な目をまもろう」")}、{a("https://kennet.mhlw.go.jp/information/information/sensory-organ/s-02-001.html", "厚生労働省 健康日本21アクション支援システム「保護者の方に知っていただきたいこどもの近視予防対策」")}（{CHECKED}）</p>
          <h2 className="section-title">iPhoneの「画面との距離」を使う方法</h2>
          <p className="text-sm text-g700 mb-3">iPhoneには、画面を30cm未満の距離でしばらく見ていると、離すように知らせる機能があります。警告は画面いっぱいに表示され、30cm以上離して［続ける］をタップすると元に戻ります。</p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. ［設定］アプリで［スクリーンタイム］をタップします。</li>
            <li>2. ［コンテンツとプライバシーの制限］をタップします。</li>
            <li>3. ［画面との距離］をタップし、オンにします。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">iOS 17以降で、Face IDのカメラ（TrueDepthカメラ）を搭載した機種が対象です。ホームボタンのある機種などでは使えません。ファミリー共有に入っている13歳未満の子どもの端末では、初めからオンになっています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/105007", "Apple「画面との距離」について")}。ホームボタンのある機種についての説明は、対象のカメラの条件をもとにした当サイトの補足です（{CHECKED}）</p>
          <h2 className="section-title">眼科を受診する目安</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・目を細めて見る、テレビに近づいて見る。</li>
            <li>・黒板の字が見えにくい、ぼやけると話す。</li>
            <li>・学校の視力検査で、受診を勧められた。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">近視は8〜12歳で進みやすく、伸びた目の長さ（眼軸長）は元に戻らないとされています。気になる様子があれば、早めに眼科を受診してください。このページは一般的な情報の整理であり、診断に代わるものではありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://kennet.mhlw.go.jp/information/information/sensory-organ/s-02-001.html", "厚生労働省 健康日本21アクション支援システム「保護者の方に知っていただきたいこどもの近視予防対策」")}、{a("https://www.mext.go.jp/content/20260424-mxt_kenshoku-000049282_2.pdf", "文部科学省「大切な目をまもろう」")}。3つ目は当サイトの補足です（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://kennet.mhlw.go.jp/information/information/sensory-organ/s-02-001.html", "厚生労働省 健康日本21アクション支援システム「保護者の方に知っていただきたいこどもの近視予防対策」")}、{a("https://www.mext.go.jp/content/20260424-mxt_kenshoku-000049282_2.pdf", "文部科学省「大切な目をまもろう」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/smartphone-neru-mae/" className="btn-primary">寝る前のスマホと睡眠</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-accent">スマホのルールの決め方</Link>
              <Link href="/knowledge/parental-control/" className="btn-primary">ペアレンタルコントロール</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
