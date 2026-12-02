import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '子どもに家の鍵を持たせる方法｜見えない持ち方・合鍵の置き場所・紛失時の届出を警察の資料で確認【2026年12月】',
  description:
    '子どもに家の鍵を持たせるときの注意を、警視庁・警察庁・京都府警察・千葉市の資料で整理しています。鍵を持っていることを周囲に知られない持ち方、合鍵を屋外に置かない理由（侵入手段の統計）、紛失時の遺失届と鍵交換の注意をまとめています。',
  keywords: ['子供 鍵 持たせ方', '鍵っ子 防犯', '子供 鍵 ランドセル', '子供 鍵 なくした', '合鍵 置き場所'],
};

const CHECKED = '2026年12月2日確認';
const CHIBA = 'https://www.city.chiba.jp/shimin/shimin/chiikianzen/02_kodomoanzenkakuho.html';
const KYOTO = 'https://www.pref.kyoto.jp/fukei/anzen/seiki_t/documents/kateihen.pdf';
const KEISHICHO_CHECK = 'https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/kodomo/checkpoint.html';
const KEISHICHO_AKISU = 'https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/akisu/akisu.html';
const TOKYO_HANZAI = 'https://www.keishicho.metro.tokyo.lg.jp/about_mpd/jokyo_tokei/jokyo/hanzai.html';
const NPA_SUMAIRU = 'https://www.npa.go.jp/safetylife/seianki26/theme_a/a_d_1_main.html';
const NPA_LOSS = 'https://www.npa.go.jp/bureau/soumu/ishitsubutsu/otoshimono/loss.html';
const KEISHICHO_LOST = 'https://www.keishicho.metro.tokyo.lg.jp/sodan/otoshimono/lost_found.html';
const KOKUSEN = 'https://www.kokusen.go.jp/news/data/n-20241119_1.html';
const MLIT = 'https://www.mlit.go.jp/common/000991391.pdf';

const shudan = [
  { k: '無締り（鍵がかかっていない）', v: '46.7%' },
  { k: 'ガラス破り', v: '26.7%' },
  { k: '施錠開け', v: '15.9%' },
  { k: 'ドア錠破り', v: '1.2%' },
  { k: 'その他', v: '9.6%' },
];

const faqData = [
  {
    q: '子どもの鍵はランドセルのどこに付ければよいですか？',
    a: '千葉市は「家のカギを持っていることが周囲にわからないようにして、玄関先でスムーズに取り出すことが重要」としています。京都府警察は、鍵などの貴重品は身につけ、住所などが書かれた物は入れないよう呼びかけています。外から見えず、本人がすぐ取り出せる場所を家庭で決めておきます。',
  },
  {
    q: '鍵を家の外（郵便受けや植木鉢）に隠してもよいですか？',
    a: '警視庁は「敷地内であっても郵便受けや鉢など屋外には合鍵を絶対に置かないようにしてください」としています。警察庁の「住まいる防犯110番」でも、侵入手段の上位に「合かぎ」が挙げられています。',
  },
  {
    q: '家に入るときに気をつけることはありますか？',
    a: '警視庁「東京の犯罪（令和7年版）」は、後ろから押し入られることを防ぐため、玄関ドアの鍵を開ける前に周囲を見回して安全を確認するよう呼びかけています。千葉市は、家に入る際に大きな声で「ただいま」などと言うことも効果的としています。',
  },
  {
    q: '子どもが鍵をなくしたらどうすればよいですか？',
    a: '警察署・交番に遺失届を出します。警視庁は届出はどこの警察署・交番等でも構わないとしています。警察庁は、遺失届が提出されないと照合等ができず落とし主に連絡が取れない場合があり、拾得物の保管期限は3か月間としています。賃貸住宅の場合は、大家や管理会社に連絡し、鍵交換の対応を確認します。',
  },
  {
    q: '鍵をなくして家に入れないとき、出張の解錠業者を呼んでも大丈夫ですか？',
    a: '国民生活センターは、広告で「解錠で2,000円～」とあったのに作業後に約10万円を請求された相談事例を紹介し、「○○円～」などの安価な表示をうのみにしないこと、困ったときは消費者ホットライン188に相談することを呼びかけています。賃貸住宅では、まず大家や管理会社の対応を確認するよう案内しています。',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const th = 'p-3 text-left border-b-2 border-blue';
const td = 'p-3 text-g700';
const a = 'text-blue underline';

export default function KodomoKagiMotasekataPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '子どもに家の鍵を持たせる方法', datePublished: '2026-12-02', dateModified: '2026-12-02', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '子どもに家の鍵を持たせる方法' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">留守番</span>
            <span className="tag-pill bg-orange text-white">防犯</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どもに家の鍵を持たせる方法：見えない持ち方・合鍵の置き場所・なくしたときの対応</h1>
          <p className="text-g600 text-lg">鍵を持って帰宅する子どもの防犯について、警視庁・警察庁・京都府警察・千葉市の資料と、紛失時の手続きを確認しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：鍵は「見せない・外に隠さない・開ける前に周りを見る」の3つを約束します</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>見せない</strong>：鍵を持っていることが周囲に分からないようにし、玄関先ですぐ取り出せるようにします（千葉市）。</li>
              <li>・<strong>外に隠さない</strong>：郵便受けや鉢など屋外に合鍵を置かないよう警視庁が呼びかけています。</li>
              <li>・<strong>周りを見る</strong>：玄関の鍵を開ける前に周囲を見回して安全を確認します（警視庁）。</li>
            </ul>
          </div>

          <h2 className="section-title">鍵の持たせ方：公的機関の呼びかけ</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>機関</th>
                  <th className={th}>呼びかけの内容（要約）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">千葉市</td>
                  <td className={td}>家のカギを持っていることが周囲に分からないようにして、玄関先でスムーズに取り出す。家に入る際に大きな声で「ただいま」などと言うことも効果的。</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">京都府警察</td>
                  <td className={td}>荷物を置いて逃げる時のために、家の鍵などの貴重品は身につけ、住所などが書かれた物は入れない。</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">警視庁</td>
                  <td className={td}>留守番のときは玄関ドア・窓の鍵を必ずしめ、ドアチェーンを閉めておく。部屋に入る前に廊下に人がいないかを確認する。</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={CHIBA} target="_blank" rel="noopener noreferrer" className={a}>千葉市「子どもの留守番に係る防犯対策等について」</a>、<a href={KYOTO} target="_blank" rel="noopener noreferrer" className={a}>京都府警察「子供安全QアンドA【家庭編】」（PDF）</a>、<a href={KEISHICHO_CHECK} target="_blank" rel="noopener noreferrer" className={a}>警視庁「防犯チェックポイント」</a>（{CHECKED}）
          </p>

          <h2 className="section-title">合鍵を外に置かない理由：侵入手段の統計</h2>
          <p className="text-sm text-g700 mb-3">
            警視庁「東京の犯罪（令和7年版）」によると、令和7年中の都内の侵入窃盗の認知件数は2,698件で、空き巣・忍込み・居空きの侵入手段は次のとおりです。侵入口は「表出入口」が52.1％で最も多くなっています。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>侵入手段（空き巣・忍込み・居空き）</th>
                  <th className={th}>割合</th>
                </tr>
              </thead>
              <tbody>
                {shudan.map((r) => (
                  <tr key={r.k} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{r.k}</td>
                    <td className={td}>{r.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-3">
            出典：<a href={TOKYO_HANZAI} target="_blank" rel="noopener noreferrer" className={a}>警視庁「東京の犯罪（令和7年版）」</a> 侵入窃盗の発生状況（{CHECKED}）。同資料は防犯対策として「合鍵を玄関周辺に置かないようにしましょう」と呼びかけています。
          </p>
          <p className="text-sm text-g700 mb-8">
            警察庁の「住まいる防犯110番」も、侵入手段の上位に「合かぎ」を挙げ（共同住宅4階建以上では無締りに次いで2位）、「ドアの鍵は持ち歩き、郵便受け等玄関付近に置かない」「必要最低限の本数のみを複製し確実に管理する」としています（<a href={NPA_SUMAIRU} target="_blank" rel="noopener noreferrer" className={a}>警察庁「住まいる防犯110番」</a>）。警視庁も「敷地内であっても郵便受けや鉢など屋外には合鍵を絶対に置かない」よう呼びかけています（<a href={KEISHICHO_AKISU} target="_blank" rel="noopener noreferrer" className={a}>警視庁「侵入窃盗の防犯対策」</a>）。
          </p>

          <h2 className="section-title">鍵をなくしたときの対応</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>遺失届を出す</strong>：警視庁は、届出はどこの警察署・交番等でも構わないとしています。警察庁は、遺失届が提出されないと照合等ができず落とし主に連絡が取れない場合があるとし、拾得物の保管期限は3か月間としています。キーホルダーなどの特徴を伝えると照合の手がかりになります。</li>
            <li>・<strong>賃貸住宅の場合</strong>：国土交通省の「原状回復をめぐるトラブルとガイドライン」は、鍵の紛失の場合はシリンダーの交換も含めて賃借人の負担と判断される場合が多いとしています。まず大家や管理会社に連絡します。</li>
            <li>・<strong>出張解錠業者</strong>：国民生活センターは、「解錠で2,000円～」の広告で作業後に約10万円を請求された事例などを紹介し、安価な表示をうのみにしないこと、困ったときは188（消費者ホットライン）に相談することを呼びかけています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={KEISHICHO_LOST} target="_blank" rel="noopener noreferrer" className={a}>警視庁「落とし物をした方」</a>、<a href={NPA_LOSS} target="_blank" rel="noopener noreferrer" className={a}>警察庁「遺失届とは」</a>、<a href={MLIT} target="_blank" rel="noopener noreferrer" className={a}>国土交通省「原状回復をめぐるトラブルとガイドライン（再改訂版）」（PDF）</a>、<a href={KOKUSEN} target="_blank" rel="noopener noreferrer" className={a}>国民生活センター「出張解錠サービスの料金トラブルに注意」（2024年11月19日）</a>（{CHECKED}）
          </p>

          <h2 className="section-title">家庭で決めておくこと（当サイトの整理）</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>鍵の定位置</strong>：ランドセルの内側など外から見えない場所にひもで留め、出し入れの練習をします。住所や名前が分かるものは一緒に付けません。</li>
            <li>・<strong>家に入る手順</strong>：周りを見る→鍵を開ける→すぐに鍵とドアチェーンをかける、の順を決めます。</li>
            <li>・<strong>入れないときの行き先</strong>：鍵をなくした・開かないときに行く場所（近所の知人宅・学童・<Link href="/knowledge/kodomo-110ban-no-ie/" className={a}>こども110番の家</Link>など）と連絡方法を、<Link href="/knowledge/kinkyu-renrakusaki-card/" className={a}>緊急連絡先カード</Link>に書いておきます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">上記は警視庁・警察庁・京都府警察・千葉市の資料をもとに当サイトで整理したものです（{CHECKED}）。</p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              鍵の紛失に備えて紛失防止タグを付ける方法もあります。仕組みと注意点は「<Link href="/knowledge/mamorio-kodomo/" className={a}>MAMORIOで子どもを見守る</Link>」「<Link href="/knowledge/apple-airtag/" className={a}>AirTagと子ども用GPSの違い</Link>」で整理しています。留守番を始める時期は「<Link href="/knowledge/rusuban-nansai-kara/" className={a}>子どもの留守番は何歳から</Link>」をご覧ください。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の警視庁・警察庁・京都府警察・千葉市・国土交通省・国民生活センターの資料（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/rusuban-nansai-kara/" className="btn-primary">留守番は何歳から</Link>
              <Link href="/knowledge/after-school/" className="btn-accent">学童・放課後の見守り</Link>
              <Link href="/knowledge/geofence/" className="btn-primary">帰宅のエリア通知</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
