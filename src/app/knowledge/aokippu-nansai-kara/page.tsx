import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "自転車の青切符は何歳から？16歳以上が対象｜15歳以下の扱い、13歳・14歳で変わるルールと反則金の一覧【2026年12月】",
  description:
    "自転車の青切符は16歳以上が対象で、15歳以下の違反は原則として指導警告です。歩道通行は13歳、自転車運転者講習は14歳と、年齢で変わるルールを表に整理し、反則金の額、受け取った後の流れ、家庭での確認点をまとめました。",
  keywords: ["自転車 青切符 何歳から", "自転車 青切符 中学生", "自転車 反則金 高校生", "自転車 青切符 16歳未満"],
};

const CHECKED = '2026年12月23日確認';

const faqData = [
  {
    q: "中学生が自転車で信号無視をしたらどうなりますか？",
    a: "15歳以下は青切符の対象外で、原則として指導警告を受けます。14歳以上の場合、信号無視などの違反で3年以内に2回以上検挙されるか事故を起こすと、自転車運転者講習の受講を命じられます。",
  },
  {
    q: "ヘルメットをかぶっていないと反則金がかかりますか？",
    a: "かかりません。ヘルメットの着用は努力義務で、警察庁は、着用しなくても反則金の対象になることはないと説明しています。",
  },
  {
    q: "自転車の違反で、将来の運転免許に点数がつきますか？",
    a: "運転免許を持っている人が自転車で違反をしても、免許の点数はつかないと警察庁は説明しています。ただし、重大な事故や飲酒運転などでは、免許の停止処分を受けることがあります。",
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

export default function AokippuNansaiKaraPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "自転車の青切符は何歳から", datePublished: '2026-12-23', dateModified: '2026-12-23', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "自転車の青切符は何歳から" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">自転車</span>
            <span className="tag-pill bg-orange text-white">中高生</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">自転車の青切符は何歳から？年齢で変わるルールと反則金</h1>
          <p className="text-g600 text-lg">自転車の青切符の対象年齢と、15歳以下の扱い、16歳からの反則金を警察庁の資料で整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">青切符の対象は16歳以上。15歳以下は原則として指導警告です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・学年ではなく年齢で決まるため、高校1年生でも15歳のうちは対象外です。</li>
              <li>・14歳からは、危険な違反を繰り返すと自転車運転者講習の対象になります。</li>
              <li>・反則金の額は、スマートフォンの使用が12,000円、信号無視が6,000円、一時不停止が5,000円です。</li>
            </ul>
          </div>

          <h2 className="section-title">自転車の青切符は16歳から：15歳以下は原則として指導警告</h2>
          <p className="text-sm text-g700 mb-3">自転車の青切符（交通反則通告制度）は、2026年4月1日に始まりました。対象は16歳以上の運転者です。道路交通法第125条は、反則金の制度を使える「反則者」から16歳未満の人を除いています。</p>
          <p className="text-sm text-g700 mb-3">学年ではなく年齢で決まるため、高校1年生でも誕生日の前で15歳なら対象外です。同じ学年の友人どうしでも、扱いが分かれる時期があります。</p>
          <p className="text-sm text-g700 mb-3">16歳未満の違反について、警察庁は「原則として指導警告を行う」としています。都道府県によっては、基本的なルールを書いた「自転車安全指導カード」が渡されます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/traffic/bicycle/portal/system.html", "警察庁 自転車ポータルサイト「自転車の新しい制度」")}、{a("https://www.npa.go.jp/bureau/traffic/bicycle/portal/pdf/guide_traffic-rules.pdf", "警察庁「自転車ルールブック」（PDF）")}、{a("https://laws.e-gov.go.jp/law/335AC0000000105", "e-Gov 法令検索 道路交通法")}（{CHECKED}）</p>
          <h2 className="section-title">年齢で変わる自転車のルール：13歳・14歳・16歳が区切り</h2>
          <p className="text-sm text-g700 mb-3">青切符のほかにも、年齢によって扱いが変わる決まりがあります。警察庁の資料と道路交通法をもとに、当サイトで並べ直しました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年齢</th>
                  <th className="p-3 text-left border-b-2 border-blue">歩道の通行</th>
                  <th className="p-3 text-left border-b-2 border-blue">自転車運転者講習</th>
                  <th className="p-3 text-left border-b-2 border-blue">青切符・反則金</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">12歳以下</td>
                  <td className="p-3 text-left text-g700">年齢を理由に通行できる</td>
                  <td className="p-3 text-left text-g700">対象外</td>
                  <td className="p-3 text-left text-g700">対象外（原則は指導警告）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">13歳</td>
                  <td className="p-3 text-left text-g700">標識がある場合や、やむを得ない場合など</td>
                  <td className="p-3 text-left text-g700">対象外</td>
                  <td className="p-3 text-left text-g700">対象外（原則は指導警告）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">14歳・15歳</td>
                  <td className="p-3 text-left text-g700">標識がある場合や、やむを得ない場合など</td>
                  <td className="p-3 text-left text-g700">対象になる</td>
                  <td className="p-3 text-left text-g700">対象外（原則は指導警告）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">16歳以上</td>
                  <td className="p-3 text-left text-g700">標識がある場合や、やむを得ない場合など</td>
                  <td className="p-3 text-left text-g700">対象になる</td>
                  <td className="p-3 text-left text-g700">対象になる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">自転車運転者講習は、信号無視などの16種別の違反で、3年以内に2回以上検挙されるか交通事故を起こした14歳以上の人が受講を命じられる制度です。講習は3時間で、警視庁の案内では手数料は6,150円です。命令を受けて3か月以内に受講しないと、5万円以下の罰金の対象になります。</p>
          <p className="text-sm text-g700 mb-3">歩道を通れる場合も、歩道の中央から車道寄りを徐行し、歩行者の通行を妨げるときは一時停止します。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/traffic/bicycle/portal/pdf/guide_traffic-rules.pdf", "警察庁「自転車ルールブック」（PDF）")}、{a("https://www.keishicho.metro.tokyo.lg.jp/kotsu/jikoboshi/bicycle/koshu.html", "警視庁「自転車運転者講習制度」")}、{a("https://laws.e-gov.go.jp/law/335AC0000000105", "e-Gov 法令検索 道路交通法")}（{CHECKED}）</p>
          <h2 className="section-title">16歳になったら対象になる主な違反と反則金</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">違反</th>
                  <th className="p-3 text-left border-b-2 border-blue">反則金</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">スマートフォンを手に持って通話・画面を注視</td>
                  <td className="p-3 text-left text-g700">12,000円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">遮断機が閉じかけた踏切・警報が鳴っている踏切への立ち入り</td>
                  <td className="p-3 text-left text-g700">7,000円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">信号無視</td>
                  <td className="p-3 text-left text-g700">6,000円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">右側通行（逆走）、通ってはいけない場所での歩道通行</td>
                  <td className="p-3 text-left text-g700">6,000円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">一時不停止</td>
                  <td className="p-3 text-left text-g700">5,000円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">無灯火</td>
                  <td className="p-3 text-left text-g700">5,000円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ブレーキがない・故障した自転車の運転</td>
                  <td className="p-3 text-left text-g700">5,000円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">傘差し運転、周りの音が聞こえない状態でのイヤホン使用</td>
                  <td className="p-3 text-left text-g700">5,000円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">二人乗り</td>
                  <td className="p-3 text-left text-g700">3,000円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">並んで走る（並進）</td>
                  <td className="p-3 text-left text-g700">3,000円</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">違反を見つかった人が、全員すぐに青切符を受けるわけではありません。警察庁は、基本は現場での指導警告とし、事故の原因となるような悪質・危険な違反を検挙の対象にすると説明しています。例として、警察官の警告に従わずに違反を続けた場合や、違反によって歩行者を立ち止まらせた場合が挙げられています。</p>
          <p className="text-sm text-g700 mb-3">酒酔い運転や酒気帯び運転、スマートフォンの使用で実際に危険を生じさせた場合などは、反則金ではなく刑事手続で扱われます。20歳未満の人が検挙された場合は、少年法に基づく手続になります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/traffic/bicycle/portal/pdf/guide_traffic-rules.pdf", "警察庁「自転車ルールブック」（PDF）")}、{a("https://www.npa.go.jp/bureau/traffic/bicycle/portal/control.html", "同「取締りについて」")}、{a("https://www.city.nagoya.jp/bousai/anzen/1014355/1046412.html", "名古屋市「自転車の交通反則通告制度（青切符）について」")}（{CHECKED}）</p>
          <h2 className="section-title">16歳以上の子どもが青切符を受けたときの流れ</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. <strong>受け取る</strong>：警察官から青切符と納付書が渡されます。身分証は学生証やマイナンバーカードでも構いません。持っていないときは、家族に連絡して確認することがあります。</li>
            <li>2. <strong>納める</strong>：違反を認める場合は、翌日から原則7日以内に銀行や郵便局の窓口で反則金を仮納付します。</li>
            <li>3. <strong>期限を過ぎた場合</strong>：指定の期日に交通反則通告センターへ出向いて通告を受け、翌日から10日以内に納付します。</li>
            <li>4. <strong>納付しない場合</strong>：刑事手続に移ります。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">反則金を納めると、刑事裁判や家庭裁判所の審判を受けずに手続が終わります。</p>
          <p className="text-sm text-g700 mb-3">警察官がその場で反則金を受け取ることはありません。名古屋市は、街頭で違反を指摘され、現金をだまし取られる被害があったと注意を呼びかけています。「その場で払って」と言われたら渡さずに110番通報するよう、子どもに伝えておきましょう。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/traffic/bicycle/portal/system.html", "警察庁 自転車ポータルサイト「自転車の新しい制度」")}、{a("https://www.npa.go.jp/bureau/traffic/bicycle/portal/faq.html", "同「よくある質問」")}、{a("https://www.city.nagoya.jp/bousai/anzen/1014355/1046412.html", "名古屋市「自転車の交通反則通告制度（青切符）について」")}（{CHECKED}）</p>
          <h2 className="section-title">15歳以下でも、事故の責任がなくなるわけではありません</h2>
          <p className="text-sm text-g700 mb-3">反則金の対象外であることと、違反してよいことは別です。長野県が公表している賠償事例には、11歳の小学生が夜間に自転車で歩行者と正面衝突し、監督責任を問われた母親に9,521万円の賠償が命じられた判決（2013年7月・神戸地方裁判所）があります。</p>
          <p className="text-sm text-g700 mb-3">国土交通省によると、2024年4月1日時点で34都府県が条例で自転車保険などへの加入を義務とし、10道県が努力義務としています。自動車保険や火災保険の特約で補償されていることもあるため、新しく契約する前に加入中の保険を確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pref.nagano.lg.jp/kurashi-shohi/anzen/documents/20190531jirei.pdf", "長野県「自転車事故高額賠償事例」（PDF）")}、{a("https://www.mlit.go.jp/road/bicycleuse/promotion/index.html", "国土交通省「自転車損害賠償責任保険等への加入促進について」")}（{CHECKED}）</p>
          <h2 className="section-title">16歳になる前に、家庭で確認したいこと</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・通学路で一時停止の標識がある場所を、一緒に走って確かめる</li>
            <li>・スマートフォンはかばんに入れてから乗る</li>
            <li>・ライトとブレーキが使えるかを、月に1回など日を決めて点検する</li>
            <li>・雨の日はレインコートを使い、傘を差して乗らない</li>
            <li>・違反を指摘されたら逃げずに止まり、その場でお金は払わない</li>
          </ul>
          <p className="text-sm text-g700 mb-3">この一覧は、反則金の対象になる違反をもとに当サイトが作成したものです。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/traffic/bicycle/portal/pdf/guide_traffic-rules.pdf", "警察庁「自転車ルールブック」（PDF）")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.npa.go.jp/bureau/traffic/bicycle/portal/pdf/guide_traffic-rules.pdf", "警察庁「自転車ルールブック」（PDF）")}、{a("https://www.npa.go.jp/bureau/traffic/bicycle/portal/faq.html", "同「よくある質問」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/jitensha-helmet-gimu/" className="btn-primary">子どもの自転車ヘルメット</Link>
              <Link href="/knowledge/nagara-smartphone/" className="btn-accent">ながらスマホの危険と罰則</Link>
              <Link href="/knowledge/shogakusei-kotsujiko-tokei/" className="btn-primary">小学生の交通事故の統計</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
