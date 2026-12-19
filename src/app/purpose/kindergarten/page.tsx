import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

const CHECKED = '2026年12月19日';
const TITLE = '幼稚園・保育園児のGPS比較｜3〜6歳向け7機種の重さ・電池・3年総額と送迎バスの安全装置【2026年12月】';
const DESC =
  '幼稚園・保育園に通う3〜6歳向けに、子供用GPS 7機種の重さ・電池・防水・本体価格・3年総額を公式サイトで比較しました。送迎バスの安全装置の義務化（2023年4月施行）とGPSの役割の違い、園への持ち込み、AirTagとの違いも整理しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: ['幼稚園', '保育園', 'GPS', '見守り', '幼児', '送迎バス', '3歳', '年長'],
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESC,
  },
};

type Row = {
  name: string; href: string; contact: string; weight: string; battery: string; water: string
  body: string; monthly: string; total36: string; note?: string
};

// 価格・仕様は各社の公式サイト（2026年12月19日確認・税込）。
// 3年総額 = 本体価格 + 36か月分の月額。料金プランで定められた月額の無料期間は差し引く。送料・期間限定キャンペーンは含まない。
const rows: Row[] = [
  { name: 'まもサーチ3', href: '/review/mamosearch/', contact: 'なし（ボタン長押しで現在地を発信）', weight: '39g', battery: '最大2か月（電池優先）', water: 'IP65', body: '5,280円', monthly: '528円（年額5,500円）', total36: '24,288円（年額なら21,780円）', note: '2026年12月17日に運用会社のサーバーへの不正アクセスを公表（下記参照）' },
  { name: 'あんしんウォッチャー（au）', href: '/review/anshin-watcher/', contact: 'なし', weight: '約53g', battery: '最大2か月', water: 'IP55', body: '11,000円（LEは5,680円）', monthly: '539円（最大12か月無料。LEは初月無料）', total36: '23,936円（LEは24,545円）' },
  { name: 'BoTトーク（GPSプラン）', href: '/review/bot-talk/', contact: 'なし（トークプランは音声メッセージ）', weight: '58g', battery: '最長1か月以上（電池優先・GPSプラン）', water: '生活防水（IP等級の記載なし）', body: '5,280円＋送料', monthly: '528円（トークプラン748円）', total36: '24,288円（トークプラン32,208円）' },
  { name: 'みてねみまもりGPS（MG05）', href: '/review/mitene/', contact: 'なし（お知らせボタン）', weight: '61g', battery: '最大2か月（省エネモード）', water: 'IP55', body: '5,280円', monthly: '528円', total36: '24,288円' },
  { name: 'みてねみまもりGPSトーク（MT05）', href: '/review/mitene/', contact: '音声メッセージ', weight: '63g', battery: '最大3週間（省エネモード）', water: 'IP55', body: '5,680円', monthly: '748円', total36: '32,608円' },
  { name: 'はろここトーク（コクヨ）', href: '/review/halococo/', contact: '音声メッセージ（音声なしプランあり）', weight: '約72g', battery: '最大3.5週間（バッテリー持ち優先）', water: 'IP53', body: '5,940円', monthly: '748円（音声なし572円・初月無料）', total36: '32,120円（音声なし25,960円）' },
  { name: 'みてねみまもりGPSトークPlus（MB06）', href: '/compare/bouhan-buzzer-vs-kids-phone/', contact: '音声メッセージ・防犯ブザー', weight: '89g（ストラップ2g）', battery: '最大3週間（省エネモード）', water: 'IP54', body: '7,480円', monthly: '748円', total36: '34,408円' },
];

const faqData = [
  { q: '幼稚園・保育園の子どもにGPSは必要ですか？', a: '園にいる時間は園が子どもの所在を確認するため、GPSが特に役立つのは、祖父母やシッターに送迎を頼む日、習い事への移動、休日の外出など、保護者がそばにいない移動の時間です。警察庁の統計では、令和7年の9歳以下の行方不明者（届出の受理数）は982人でした。必要かどうかは、子どもが保護者以外と移動する機会の多さで判断することをおすすめします。' },
  { q: '何歳から持たせられますか？', a: '当サイトが確認した7機種の公式サイトには、「3歳から」などの推奨年齢の記載はありませんでした（2026年12月19日確認）。3〜6歳では自分で操作や充電をしないことを前提に、軽く、ボタン操作が不要で、電池が長持ちする機種を選ぶと扱いやすくなります。' },
  { q: '幼稚園や保育園にGPSを持ち込んでもよいですか？', a: '国や自治体が、保護者が持たせるGPS端末の園への持ち込みについて定めた指針は見つかりませんでした（2026年12月19日確認）。扱いは各園の判断のため、通園バッグに入れる前に担任の先生や園に確認してください。' },
  { q: 'GPSで送迎バスの置き去りは防げますか？', a: 'GPSは保護者が子どもの位置を確認する道具で、バスの車内に残っているかどうかを判定する機能はありません。送迎バスの置き去り防止は、2023年4月1日施行の制度で、園が乗降時に子どもの所在を確認することと、バスに安全装置を備えることが義務づけられています。GPSのエリア通知で園への到着がわかる、という範囲でご活用ください。' },
  { q: '3年間でいくらかかりますか？', a: '本体価格と36か月分の月額を合わせた3年総額は、比較した7機種で23,936円（あんしんウォッチャー）〜34,408円（みてねみまもりGPSトークPlus）でした。音声メッセージ付きの機種は月額が748円になるため、3年総額は32,000円台です。料金プランで定められた月額の無料期間は差し引き、送料・期間限定のキャンペーンは含めていません。' },
  { q: 'AirTagを子どもに持たせてもよいですか？', a: 'Appleは、AirTagを持ち物を見つけるためのもので、人やペットの追跡を目的としたものではないと案内しています。周りのiPhoneを使って位置を探す仕組みのため、子ども用GPSのように一定の間隔で位置が届くとは限りません。違いはAirTagとキッズケータイの比較ページで詳しく解説しています。' },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
};

const points = [
  { title: '軽さ', desc: '比較した7機種の重さは39g（まもサーチ3）〜89g（みてね MB06）です。音声メッセージ付きの機種は60〜70g台が中心で、ボタン操作のないシンプルな機種ほど軽い傾向があります。通園バッグの重さとあわせてご検討ください。' },
  { title: '操作が不要であること', desc: '3〜6歳では、持っているだけで位置が届く機種が扱いやすくなります。ボタンがある機種（お知らせボタン・現在地の発信）は、押すと保護者に通知が届く仕組みのため、誤って押した場合の通知も想定しておくと安心です。' },
  { title: '電池の持ち', desc: '幼児は自分で充電しないため、保護者が充電を忘れにくい長さが目安になります。位置確認だけの機種は最大1〜2か月、音声メッセージ付きの機種は最大2.5〜3.5週間です（いずれも各社の省電力モードでの公表値）。' },
  { title: '防水', desc: '7機種のうち6機種はIP53〜IP65の防水防塵等級を公表しています。いずれも水没は想定していないため、水遊びの時間は外しておくことをおすすめします。' },
  { title: '音声メッセージの要否', desc: '3〜6歳では、位置確認だけの機種で足りる場合が多く、月額も528〜539円に抑えられます。祖父母宅や習い事先から子どもが短い声を送れるようにしたい場合は、音声メッセージ付き（月額748円）を選びます。' },
];

const sources = [
  ['こども家庭庁「送迎用バスの安全対策」', 'https://www.cfa.go.jp/policies/child-safety/effort/anzen_kanri/'],
  ['警察庁「令和7年における行方不明者届受理等の状況」', 'https://www.npa.go.jp/publications/statistics/safetylife/R07yukuefumeisha.pdf'],
  ['まもサーチ「「まもサーチ」における不正アクセスについて」（2026年12月17日）', 'https://mamosearch.jp/news/news_20261217.html'],
  ['まもサーチ 公式サイト', 'https://mamosearch.jp/'],
  ['au「au HOME 料金」（あんしんウォッチャー）', 'https://www.au.com/life/auhome/charge/'],
  ['au「あんしんウォッチャー」仕様', 'https://www.au.com/life/auhome/device/uha01a/'],
  ['BoTトーク 公式サイト', 'https://www.bsize.com/bot/talk'],
  ['みてねみまもりGPS 公式サイト・仕様', 'https://mitene.us/gps/spec'],
  ['コクヨ「はろここトーク」', 'https://hellofamily.kokuyo.co.jp/view/page/hellococotalk'],
];

export default function KindergartenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: TITLE, datePublished: '2026-03-15', dateModified: '2026-12-19', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: '目的別おすすめ', href: '/purpose/' }, { name: '幼稚園・保育園児のGPS比較' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-orange text-white">幼稚園・保育園</span>
            <span className="tag-pill bg-blue text-white">3〜6歳</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">
            幼稚園・保育園児のGPS比較｜3〜6歳向け7機種の重さ・電池・3年総額
          </h1>
          <p className="text-g600 text-lg">各社の公式サイトで確認した価格・重さ・電池と、送迎バスの安全装置の制度を整理しています（最終確認 {CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="bg-blue-light rounded-xl p-5 mb-8">
            <p className="font-bold text-g800 mb-2">要点</p>
            <ul className="space-y-1 text-sm text-g700">
              <li>・<strong>3〜6歳は位置確認だけの機種で足りる場合が多く</strong>、月額は528〜539円です。最も軽いのはまもサーチ3（39g）、3年総額が最も安いのはあんしんウォッチャー（23,936円・月額が最大12か月無料）です。</li>
              <li>・祖父母宅や習い事先から子どもが声を送れるようにしたい場合は、<strong>音声メッセージ付き（月額748円）</strong>のみてね MT05・はろここトークが候補です。</li>
              <li>・確認した7機種の公式サイトに<strong>推奨年齢の記載はなく</strong>、園への持ち込みも国の指針はなく<strong>各園の判断</strong>です。</li>
              <li>・送迎バスの置き去り防止は、2023年4月から<strong>園の所在確認と安全装置が義務</strong>です。GPSはその代わりではなく、保護者がそばにいない移動の見守りに使う道具です。</li>
            </ul>
          </div>

          <h2 className="section-title">3〜6歳向けGPS 7機種の比較</h2>
          <p className="text-g600 mb-4">価格・仕様は各社の公式サイトで{CHECKED}に確認した値（税込）です。並びは3年総額の安い順で、位置確認だけの機種を先に掲載しています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse min-w-[880px]">
              <thead>
                <tr className="bg-blue-light">
                  <th className="py-2 px-2 text-left font-bold text-g800">機種</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">連絡機能</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">重さ</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">電池（公表値）</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">防水</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">本体</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">月額</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">3年総額</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.name} className="border-b border-g100 align-top">
                    <td className="py-2 px-2 font-semibold text-g700"><Link href={r.href} className="text-blue underline">{r.name}</Link>{r.note && <span className="block text-xs text-orange font-normal mt-1">{r.note}</span>}</td>
                    <td className="py-2 px-2 text-g600">{r.contact}</td>
                    <td className="py-2 px-2 text-g600 whitespace-nowrap">{r.weight}</td>
                    <td className="py-2 px-2 text-g600">{r.battery}</td>
                    <td className="py-2 px-2 text-g600">{r.water}</td>
                    <td className="py-2 px-2 text-g600">{r.body}</td>
                    <td className="py-2 px-2 text-g600">{r.monthly}</td>
                    <td className="py-2 px-2 text-g700 font-semibold">{r.total36}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g500 mb-4">3年総額は「本体価格＋36か月分の月額」で計算し、料金プランで定められた月額の無料期間（あんしんウォッチャー 最大12か月、LE・はろここトーク 初月）は差し引いています。送料・期間限定のキャンペーン・端末の買い替えは含みません。電池は各社の省電力モードでの公表値で、使い方によって短くなります。</p>
          <div className="bg-orange-light rounded-xl p-4 mb-8 text-sm text-g700">
            <p className="font-bold mb-1">まもサーチの不正アクセスについて（2026年12月17日公表）</p>
            <p>まもサーチは、運用を担う株式会社IoTBankのサーバーに2026年12月12日〜13日に不正アクセスがあり、契約者のメールアドレス・ユーザーネーム・端末識別番号（IMEI）の延べ358件が閲覧された可能性があると公表しました。支払い情報、管理サイトのID・パスワード、位置情報の漏えいはないとしています。遮断の措置に伴い約55分間位置情報が表示されず、一部の位置履歴に欠損が生じましたが、12月14日0時44分に復旧しています。対象者には個別に連絡しているとのことです。</p>
          </div>

          <h2 className="section-title">3〜6歳向けに選ぶときの5つの基準</h2>
          <div className="space-y-4 mb-8">
            {points.map((p) => (
              <div key={p.title} className="card-hover p-5">
                <h3 className="font-bold text-g800 mb-1">{p.title}</h3>
                <p className="text-sm text-g600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="section-title">送迎バスの置き去り防止の制度と、GPSの役割</h2>
          <p className="text-g600 mb-4">
            こども家庭庁によると、保育所・幼稚園・認定こども園・特別支援学校幼稚部では、関係する府省令等の改正（2023年4月1日施行）により、送迎用バスの乗車・降車時に点呼などで子どもの所在を確認することと、バスに置き去り防止を支援する安全装置を備えることが義務づけられました。安全装置には2024年3月末日までの経過措置が設けられ、装置は国土交通省のガイドラインに適合したものが対象です（こども家庭庁「送迎用バスの安全対策」{CHECKED}確認）。
          </p>
          <p className="text-g600 mb-8">
            保護者が持たせるGPSは、子どもの位置を保護者のスマートフォンで確認する道具で、バスの車内に子どもが残っているかを判定する機能はありません。園への到着・出発をエリア通知で知る、送迎を家族以外に頼んだ日に到着を確かめる、といった使い方が現実的です。
          </p>

          <h2 className="section-title">幼児の事故・行方不明のデータ</h2>
          <ul className="space-y-2 text-g600 mb-3">
            <li>・警察庁の統計では、行方不明者届が受理された9歳以下の人数は令和7年に982人（人口10万人あたり11.8人）、令和6年に1,035人でした。届出の数で、迷子として保護された件数とは異なります。</li>
            <li>・交通安全白書では、歩行中の死者・重傷者のうち「飛び出し」の割合は未就学児で38.6％と、全年齢（3.4％）を大きく上回っています。年齢別のデータと教え方は<Link href="/knowledge/kodomo-tobidashi/" className="text-blue underline">子どもの飛び出し事故の防ぎ方</Link>にまとめています。</li>
          </ul>
          <p className="text-xs text-g500 mb-8">出典：警察庁「令和7年における行方不明者届受理等の状況」（{CHECKED}確認）、内閣府「交通安全白書」。</p>

          <h2 className="section-title">幼稚園・保育園への持ち込み</h2>
          <p className="text-g600 mb-4">
            国や自治体が、保護者が持たせるGPS端末の園への持ち込みについて定めた指針は見つかりませんでした（{CHECKED}確認）。自治体がGPS端末を貸与している例（東京都港区など）もありますが、対象は小学生で、保護者が園児に持たせる端末の扱いを定めたものではありません。持ち込みの可否は各園の判断のため、事前に確認してください。
          </p>
          <div className="bg-orange-light rounded-xl p-5 mb-8">
            <h3 className="font-bold text-g800 mb-2">園に確認するときに伝えるとよいこと</h3>
            <ul className="space-y-1 text-sm text-g600">
              <li>● 端末の名前と、音が鳴るか・ボタンがあるか</li>
              <li>● 通園バッグの中に入れたままにし、園の活動中は取り出さないこと</li>
              <li>● 目的（送迎を家族以外に頼む日の到着確認など）</li>
              <li>● 音声メッセージ付きの機種の場合は、園にいる間の使い方</li>
            </ul>
          </div>

          <h2 className="section-title">持たせ方</h2>
          <ul className="space-y-2 text-g600 mb-8">
            <li>・<strong>通園バッグの内側に固定</strong>：ストラップでバッグ内側のDカンなどに留めると、落としにくくなります。まもサーチ3・はろここトークなどはストラップを通せます。</li>
            <li>・<strong>専用ケースに入れる</strong>：各社が専用ケースやカバーを販売しています。落下や汚れから端末を守れます。</li>
            <li>・<strong>着替えの多い日は付け替えを確認</strong>：保育園では着替えやバッグの入れ替えが多いため、帰宅時に端末がバッグにあるかを確認する習慣をつけると安心です。</li>
          </ul>

          <h2 className="section-title">AirTagとの違い</h2>
          <p className="text-g600 mb-8">
            Appleは、AirTagを持ち物を見つけるためのもので、人やペットの追跡を目的としたものではないと案内しています。月額はかかりませんが、近くのiPhoneを通じて位置が更新される仕組みのため、子ども用GPSのように一定の間隔で位置が届くとは限りません。また、持ち主から離れたAirTagが一緒に移動していると、周りの人のスマートフォンに通知が出ることがあります。詳しくは<Link href="/compare/airtag-vs-kids-phone/" className="text-blue underline">AirTagとキッズケータイ・子ども用GPSの比較</Link>をご覧ください。
          </p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}

          <h2 className="section-title mt-10">出典</h2>
          <p className="text-sm text-g600 mb-2">いずれも{CHECKED}に内容を確認しています。</p>
          <ul className="text-xs text-g500 space-y-1 mb-8">
            {sources.map(([t, u]) => (
              <li key={u}><a href={u} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{t}</a></li>
            ))}
          </ul>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">小学校入学後の見守りもあわせて検討する場合</h2>
            <p className="text-g600 mb-6 text-sm">入学後は登下校の見守りが中心になります。学年別の選び方と全機種の比較は次のページをご覧ください。</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/purpose/elementary/" className="btn-primary">小学生のGPS比較</Link>
              <Link href="/compare/2026-ranking/" className="btn-accent">2026年ランキング</Link>
            </div>
          </div>

          <p className="text-xs text-g400 mt-6 text-center">最終更新: {CHECKED}</p>
        </div>
      </section>
    </>
  );
}
