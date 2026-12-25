import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "Whoo（フー）アプリとは｜友達と位置を共有する仕組み・年齢条件と、子どもに使わせるときの設定（ゴーストモード）【2026年12月】",
  description:
    "Whoo（フー）は友達どうしで位置情報を共有するアプリです。運営会社・年齢条件（Google Play 12歳以上）・App Storeの掲載状況、ゴーストモードやプライベートモードの設定、子どもが使うときの注意を、公式のヘルプ・規約と警察庁の資料で整理しました。",
  keywords: ["Whoo アプリ", "フー アプリ", "Whoo 位置情報", "Whoo 危険"],
};

const CHECKED = '2026年12月26日確認';

const faqData = [
  {
    q: "Whooは何歳から使えますか？",
    a: "利用規約に最低年齢の定めは見当たりませんでした。未成年は親権者など法定代理人の同意が必要です。Google Playの年齢区分は12歳以上です。",
  },
  {
    q: "ゴーストモードにすると相手に分かりますか？",
    a: "公式ヘルプでは、ゴーストモードにしても友達に通知は届かないとしています。ただし「あいまい」を選んだ相手には、あいまいのアイコンが表示されます。",
  },
  {
    q: "知らない人から友達リクエストが来ました。",
    a: "承諾しない限り、正確な位置は見えません。プライベートモードをオンにすると、ID検索に表示されなくなります。",
  },
  {
    q: "iPhoneでWhooが見つかりません。",
    a: "2026年12月26日の確認時点で、日本のApp Storeの掲載ページは表示されませんでした。理由は確認できていません。",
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

export default function WhooAppPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Whooアプリとは", datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "Whooアプリとは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">位置情報</span>
            <span className="tag-pill bg-orange text-white">アプリ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">Whoo（フー）アプリとは：仕組み・年齢条件と、子どもに使わせるときの設定</h1>
          <p className="text-g600 text-lg">Whooの仕組みと年齢条件、位置を隠す設定、子どもが使うときの注意を、運営会社の公式資料と警察庁の資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">友達どうしで居場所・バッテリー残量・滞在時間を見せ合うアプリです</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・Google Playの年齢区分は12歳以上で、利用規約は未成年に保護者の同意を求めています。</li>
              <li>・2026年12月26日時点で、日本のApp Storeの掲載ページは表示されませんでした。</li>
              <li>・子どもが使う場合は、プライベートモードをオンにし、知っている人だけを友達にしてください。</li>
            </ul>
          </div>

          <h2 className="section-title">Whooとは</h2>
          <p className="text-sm text-g700 mb-3">Whoo（フー、Google Play での表示名は「whoo your world」）は、友達どうしで位置情報を共有するアプリです。運営会社の発表では、相手のリアルタイムの所在地に加え、オンライン/オフラインの状態・バッテリー残量・移動経路・滞在時間なども確認でき、チャットもできると説明しています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容（2026年12月26日確認）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">運営会社</td>
                  <td className="p-3 text-left text-g700">株式会社LinQ（東京都渋谷区・2019年8月設立）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">サービス開始</td>
                  <td className="p-3 text-left text-g700">2022年12月</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">利用者数（会社発表）</td>
                  <td className="p-3 text-left text-g700">累計3,500万ダウンロード突破・170か国以上（2026年6月の発表）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">料金</td>
                  <td className="p-3 text-left text-g700">無料で使える（広告表示・アプリ内購入あり：Google Play の表示）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Google Play の年齢区分</td>
                  <td className="p-3 text-left text-g700">12歳以上（保護者の指導を推奨・位置情報の共有あり）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">App Store</td>
                  <td className="p-3 text-left text-g700">2026年12月26日の確認時点で、日本の掲載ページは表示されず（運営会社のサイトのリンク先が「見つからない」状態）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">利用規約の年齢</td>
                  <td className="p-3 text-left text-g700">最低年齢の定めは見当たらず。未成年は事前に親権者など法定代理人の包括的な同意を得て利用するとしている</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">App Storeの掲載が一時的に見られない状態なのか、取り下げられたのかは、当サイトでは確認できませんでした。運営会社からの告知も見当たりませんでした。iPhoneで新しく入れられるかは、App Storeで直接確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.linq.co.jp/PressRelease_20260605.pdf", "株式会社LinQ プレスリリース（2026年6月8日・PDF）")}、{a("https://play.google.com/store/apps/details?id=app.whoo&hl=ja&gl=JP", "Google Play「whoo your world」")}、{a("https://www.wh00.ooo/terms_of_service", "whoo 利用規約（2025年6月18日改定）")}、{a("https://apps.apple.com/jp/app/id6444837964", "App Store（whoo の掲載ページ）")}。App Store は2026年12月26日にページと Apple の検索APIの両方で確認しました（{CHECKED}）</p>
          <h2 className="section-title">家族の見守りアプリとの違い</h2>
          <p className="text-sm text-g700 mb-3">Whooは友達どうしで使うことを前提にしたアプリで、保護者が子どもを見守るための管理機能は、当サイトが確認した公式の資料には見当たりませんでした。家族で位置を共有する場合は、iPhoneの「探す」やGoogleのファミリーリンクなど、保護者の管理と組み合わせられる方法もあります（比較は「位置情報共有アプリの比較」）。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">確認した点</th>
                  <th className="p-3 text-left border-b-2 border-blue">Whooの仕組み</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">友達の追加</td>
                  <td className="p-3 text-left text-g700">QRコード・whoo id・友達の友達から追加。相手がリクエストを承諾するまで正確な位置は見えない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">友達リクエスト</td>
                  <td className="p-3 text-left text-g700">初期設定では、友達かどうかにかかわらず誰でもリクエストを送れる。「プライベートモード」をオンにするとID検索に表示されなくなる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">位置を隠す機能</td>
                  <td className="p-3 text-left text-g700">ゴーストモードで「正確」「あいまい」「フリーズ（直前の位置で固定）」を、1人・全員・一部の友達ごとに選べる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">相手への見え方</td>
                  <td className="p-3 text-left text-g700">ゴーストモードにしても友達に通知は届かない。ただし「あいまい」を選んだ相手には、あいまいのアイコンが表示される</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">足跡（あなたの世界）</td>
                  <td className="p-3 text-left text-g700">公開・友達だけ・自分だけ・非公開から選べる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.wh00.ooo/community/articles/1362644322", "whoo ヘルプ（友達の追加）")}、{a("https://www.wh00.ooo/community/articles/4546136774", "whoo ヘルプ（プライベートモード）")}、{a("https://www.wh00.ooo/community/articles/3277863265", "whoo ヘルプ（ゴーストモード）")}、{a("https://www.wh00.ooo/community/articles/4352230708", "whoo ヘルプ（ゴーストモードの見え方）")}、{a("https://www.wh00.ooo/community/articles/3825084064", "whoo ヘルプ（あなたの世界の公開範囲）")}（{CHECKED}）</p>
          <h2 className="section-title">子どもが使うときに気をつけたいこと</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>承諾した友達には、居場所が常に見える</strong>：自宅・学校・塾の場所や、毎日の行動の流れが分かります。プライバシーポリシーでは、位置情報から移動のパターンを予測し、自宅・学校のマークを表示するとしています。</li>
            <li>・<strong>友達の数が増えやすい</strong>：初期設定では誰でもリクエストを送れます。実際に会ったことのない人を承諾すると、その人にも居場所が見えます。</li>
            <li>・<strong>断りにくい</strong>：位置の共有をやめると友達関係に響くと感じ、やめられない子どももいます。ゴーストモードで相手に通知せずに位置を止められることを、子どもに伝えておくと安心です。</li>
            <li>・<strong>バッテリー残量も見える</strong>：電池が少ないことが相手に分かります。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">3つ目・4つ目の説明の一部は当サイトの整理です。運営会社は、位置情報は友達にのみ共有され、本人の合意なしに第三者に提供されることはない（法令に基づく場合などを除く）としています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.wh00.ooo/privacy_policy", "whoo プライバシーポリシー")}、{a("https://www.wh00.ooo/community/articles/4546136774", "whoo ヘルプ（プライベートモード）")}（{CHECKED}）</p>
          <h2 className="section-title">子どもに使わせる場合の設定</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 「設定」（地図画面右上の歯車）→「プライバシー設定」で「プライベートモード」をオンにし、ID検索に出ないようにする。</li>
            <li>2. 友達は、実際に知っている人だけを承諾する。</li>
            <li>3. 「あなたの世界」（足跡）の公開範囲を「友達だけ」か「自分だけ」にする。</li>
            <li>4. 位置を見せたくない相手がいれば、ゴーストモードで「あいまい」か「フリーズ」にする。</li>
            <li>5. 知らない人を友達にしてしまったら、相手のプロフィールの歯車から「友達削除する」か「ブロックする」を選ぶ（友達の削除は相手に通知されない）。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">アカウントを削除すると、すぐに無効になり、30日後に完全に削除されます。30日以内にログインし直すと削除は取り消されます。設定の場所はアプリの更新で変わることがあります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.wh00.ooo/community/articles/4546136774", "whoo ヘルプ（プライベートモード）")}、{a("https://www.wh00.ooo/community/articles/3825084064", "whoo ヘルプ（あなたの世界の公開範囲）")}、{a("https://www.wh00.ooo/community/articles/3277863265", "whoo ヘルプ（ゴーストモード）")}、{a("https://www.wh00.ooo/community/articles/5312013383", "whoo ヘルプ（友達の削除・ブロック）")}、{a("https://www.wh00.ooo/community/articles/1748301756", "whoo ヘルプ（アカウントの削除）")}（{CHECKED}）</p>
          <h2 className="section-title">同意のない位置の取得は法律で禁止されています</h2>
          <p className="text-sm text-g700 mb-3">ストーカー規制法は2021年（令和3年8月26日施行）の改正で、相手の承諾なく、その人が持つGPS機器などの位置情報を取得する行為を規制の対象に加えました。警察庁は、相手のスマートフォンに無断でインストールした位置情報アプリで位置を取得する行為を例に挙げています。2025年12月30日からは、紛失防止タグを使った無承諾の位置の取得も対象になりました。</p>
          <p className="text-sm text-g700 mb-3">子どもが友達や交際相手から「位置を共有して」と強く求められたり、知らないうちにアプリを入れられたりした場合は、保護者や学校、警察（緊急でなければ「#9110」）に相談してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/safetylife/stalker/kaiseigaiyou.pdf", "警察庁「ストーカー規制法が改正されました」（令和3年・PDF）")}、{a("https://www.npa.go.jp/bureau/safetylife/stalker/kaisei/R07kiseitaisyoukoui.pdf", "警察庁「規制対象行為」（令和7年・PDF）")}、{a("https://www.npa.go.jp/bureau/safetylife/stalker/kaisei/index.html", "警察庁「ストーカー規制法の改正」")}。2段落目は当サイトの案内です（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.wh00.ooo/terms_of_service", "whoo 利用規約（2025年6月18日改定）")}、{a("https://www.wh00.ooo/community/articles/4352230708", "whoo ヘルプ（ゴーストモードの見え方）")}、{a("https://www.wh00.ooo/community/articles/1362644322", "whoo ヘルプ（友達の追加）")}、{a("https://apps.apple.com/jp/app/id6444837964", "App Store（whoo の掲載ページ）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/location-sharing-app/" className="btn-primary">位置情報共有アプリの比較</Link>
              <Link href="/knowledge/net-stalker/" className="btn-accent">ネットストーカー</Link>
              <Link href="/knowledge/app-kengen/" className="btn-primary">アプリの権限</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
