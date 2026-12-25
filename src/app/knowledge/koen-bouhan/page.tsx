import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "公園の防犯｜子どもへの声かけの14.1％は公園・16時台に最多、トイレと死角の注意点と親子の約束【2026年12月】",
  description:
    "公園の防犯対策を、警察のデータと資料で整理しました。警視庁の令和7年のデータでは、小学生・未就学児童への声かけ・つきまとい等の14.1％が公園で起き、16時台が最多です。警察庁が示す公園の危険な場所、子どもとの約束、保護者ができる点検を紹介します。",
  keywords: ["公園 防犯", "公園 防犯対策", "公園 不審者", "公園 トイレ 危険"],
};

const CHECKED = '2026年12月25日確認';

const faqData = [
  {
    q: "子どもだけで公園に行かせてよいのは何歳からですか？",
    a: "公的な年齢の基準はありません。警視庁は、保護者が付き添うか、複数の友だちと遊ぶなど、一人にならないことが重要だとしています。",
  },
  {
    q: "公園のトイレに一人で行かせても大丈夫ですか？",
    a: "神奈川県警察は、トイレに行くときは友だちについて来てもらうよう教えることを勧めています。",
  },
  {
    q: "不審な人を見かけましたが、何もされていません。通報してよいですか？",
    a: "警視庁は、ささいなことでも警察への通報を呼びかけています。緊急でなければ「#9110」でも相談できます。",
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

export default function KoenBouhanPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "公園の防犯", datePublished: '2026-12-25', dateModified: '2026-12-25', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "公園の防犯" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">外遊び</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">公園の防犯：危ない場所・時間と、子どもとの約束</h1>
          <p className="text-g600 text-lg">子どもが公園で遊ぶときの危険と対策を、警視庁のオープンデータ（当サイト集計）と警察庁・県警の資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">公園では一人にならないこと、トイレと死角に注意することが基本です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・小学生・未就学児童への声かけ・つきまとい等のうち、14.1％（175件）が公園で起きていました（東京都・令和7年）。</li>
              <li>・公園での事案の7割は15〜17時台、最多は16時台です。</li>
              <li>・警察庁は、公園の公衆便所を「危険の大きい場所になりがち」としています。</li>
            </ul>
          </div>

          <h2 className="section-title">子どもへの声かけ・つきまといの7件に1件は公園で起きています</h2>
          <p className="text-sm text-g700 mb-3">警視庁が公開している令和7年の前兆事案（声かけ、つきまとい等）のデータを当サイトで集計したところ、被害者が小学生・未就学児童の事案1,244件のうち、公園で起きたのは175件（14.1％）でした。最も多い道路上（908件）に次いで2番目です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">公園で起きた175件の内訳</th>
                  <th className="p-3 text-left border-b-2 border-blue">件数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">声掛け事案</td>
                  <td className="p-3 text-left text-g700">87件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">不審者</td>
                  <td className="p-3 text-left text-g700">31件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">卑わいな言動</td>
                  <td className="p-3 text-left text-g700">20件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">つきまとい事案</td>
                  <td className="p-3 text-left text-g700">12件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">痴漢・盗撮</td>
                  <td className="p-3 text-left text-g700">5件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">その他</td>
                  <td className="p-3 text-left text-g700">20件</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">時間帯は16時台が62件で最も多く、15〜17時台で123件（70.3％）を占めます。相手の交通手段は徒歩が118件、自転車が28件でした。被害者は10歳未満が102件、10代が73件です。</p>
          <p className="text-sm text-g700 mb-3">長野県警察の令和7年の資料でも、子どもへの声かけ事案502件のうち33件（6.6％）が「公園空き地」で起きています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.keishicho.metro.tokyo.lg.jp/about_mpd/jokyo_tokei/jokyo/zencho.html", "警視庁「犯罪の前兆とみられる声かけ、つきまとい等の事案」オープンデータ（令和7年・CSV）")}、{a("https://www.pref.nagano.lg.jp/police/anshin/kodomojosei/kodomo/documents/r7koekake-kodomo.pdf", "長野県警察「令和7年中の子供に対する声かけ事案の発生状況」（PDF）")}。警視庁の値は同庁が公開したCSVを当サイトが集計したもので、警視庁が公表した集計値ではありません（{CHECKED}）</p>
          <h2 className="section-title">公園の危険な場所：トイレと死角</h2>
          <p className="text-sm text-g700 mb-3">警察庁の「安全・安心まちづくり推進要綱」は、公園の公衆便所を「危険の大きい場所になりがち」としています。公園の設計・管理では、次のような点に配慮するよう示しています。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・植栽や遊具で、見通しの悪い空間を作らない</li>
            <li>・公衆便所は、周りの道路や住宅から見通せるようにする</li>
            <li>・夜間でも人の行動が分かる明るさ（おおむね3ルクス以上）を確保する</li>
            <li>・公衆便所の入口と内部は、人の顔が分かる明るさ（おおむね50ルクス以上）にする</li>
            <li>・公衆便所の個室には、できる限り防犯ベルを付ける</li>
            <li>・防犯カメラは、特に公園の出入口や公衆便所の周辺に必要</li>
          </ul>
          <p className="text-sm text-g700 mb-3">神奈川県警察は、公園での被害の例として「樹木の陰やトイレなどに連れ込まれる」ことを挙げています。警視庁も、公園のトイレや遊具には周りから見えにくい死角があるとして、普段使う公園を親子で点検するよう勧めています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/laws/notification/anmatiyoukou.pdf", "警察庁「安全・安心まちづくり推進要綱」（令和7年4月16日・PDF）")}、{a("https://www.police.pref.kanagawa.jp/kurashi/kodomo_jyosei/mesd0050.html", "神奈川県警察「防犯テキスト 子どもを犯罪から守るために」")}、{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/kodomo/checkpoint.html", "警視庁「防犯チェックポイント」")}（{CHECKED}）</p>
          <h2 className="section-title">子どもと決めておきたい公園での約束</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">約束</th>
                  <th className="p-3 text-left border-b-2 border-blue">根拠</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">一人で遊ばない。友だちと離れて遊ばない</td>
                  <td className="p-3 text-left text-g700">警視庁・神奈川県警察</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">トイレは友だちについて来てもらう</td>
                  <td className="p-3 text-left text-g700">神奈川県警察</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">出かける前に「誰と・どこで・何をして・何時に帰るか」を伝える</td>
                  <td className="p-3 text-left text-g700">警視庁</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">声をかけられたら、ついて行かず、大声を出すか防犯ブザーを鳴らして逃げる</td>
                  <td className="p-3 text-left text-g700">警視庁「いかのおすし」</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">警視庁は、声かけやつきまといの多くは、子どもが一人になったときに起きていると説明しています。帰る時間は、事案が多い16時台より前に設定するのも一つの方法です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/kodomo/checkpoint.html", "警視庁「防犯チェックポイント」")}、{a("https://www.police.pref.kanagawa.jp/kurashi/kodomo_jyosei/mesd0050.html", "神奈川県警察「防犯テキスト 子どもを犯罪から守るために」")}。最後の文は当サイトの提案です（{CHECKED}）</p>
          <h2 className="section-title">保護者ができる公園の点検</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 子どもがよく行く公園を一緒に歩き、トイレの位置と周りからの見え方を確かめる。</li>
            <li>2. 植え込みや遊具の裏など、外から見えない場所を子どもに教える。</li>
            <li>3. 近くの「こども110番の家」やお店を確かめ、逃げ込める場所を決めておく。</li>
            <li>4. 壊れた照明や、伸びすぎた植え込みを見つけたら、公園を管理する自治体に連絡する。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">広島市のように、公園の異常を連絡する窓口を区ごとに案内している自治体もあります。お住まいの自治体のホームページで、公園の管理担当の連絡先を確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/kodomo/checkpoint.html", "警視庁「防犯チェックポイント」")}、{a("https://www.city.hiroshima.lg.jp/living/park-green/1005983/1018206.html", "広島市「公園に関する連絡先一覧」")}。1〜4は当サイトの提案です（{CHECKED}）</p>
          <h2 className="section-title">自治体の取り組み：公園の防犯カメラ</h2>
          <p className="text-sm text-g700 mb-3">大阪府箕面市は、公園203か所に311台の防犯カメラを設置しています（2024年4月時点）。東京都は、子どもの放課後の安全対策が必要な道路や公園に防犯カメラを設置する区市町村に対し、1台あたり28万5千円を上限に費用の4分の3を補助しています。</p>
          <p className="text-sm text-g700 mb-3">福岡市の警固公園は、死角が多く犯罪が相次いでいたため、警察・市・住民・大学が協議して、見通しのよい形に再整備されました。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.city.minoh.lg.jp/bousai/bouhan/kamarekoushin/kamerakoushin.html", "箕面市 防犯カメラの更新")}、{a("https://www.seikatubunka.metro.tokyo.lg.jp/documents/d/seikatubunka/chiikianzen", "東京都 防犯設備区市町村補助事業（令和7年度・PDF）")}、{a("https://www.mlit.go.jp/common/001361605.pdf", "国土交通省「防犯まちづくり取組事例集」（令和2年9月・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">不審な人を見たとき・被害にあったとき</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・危ない目にあった、今まさに不審な人がいるときは、ためらわず110番に通報します。</li>
            <li>・緊急ではない相談は、最寄りの警察署か警察相談専用電話「#9110」に連絡します。</li>
            <li>・警視庁は、ささいなことでも警察への通報と学校への連絡を呼びかけています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/goiken/index.html", "警察庁「ご意見、各種相談・情報提供等」")}、{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/kodomo/kodomo110.html", "警視庁「いかのおすし」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/kodomo/checkpoint.html", "警視庁「防犯チェックポイント」")}、{a("https://www.police.pref.kanagawa.jp/kurashi/kodomo_jyosei/mesd0050.html", "神奈川県警察「防犯テキスト 子どもを犯罪から守るために」")}、{a("https://www.npa.go.jp/goiken/index.html", "警察庁「ご意見、各種相談・情報提供等」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/ikanoosushi/" className="btn-primary">いかのおすし</Link>
              <Link href="/knowledge/fushinsha-tokucho/" className="btn-accent">不審者の特徴</Link>
              <Link href="/knowledge/chiiki-anzen-map/" className="btn-primary">地域安全マップ</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
