import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "Setlog（セットログ）とは？｜何歳から使えるかを公式5か所で比較・毎時間の動画で居場所が分かる注意点と保護者の設定【2026年12月】",
  description:
    "Setlogは、毎時間2秒の動画を友だちと残す無料アプリです。利用規約は13歳以上、プライバシーポリシーは14歳未満を対象外としています。仕組み、居場所や学校が分かる注意点、集める情報、保護者の設定を公式資料で確認しました。",
  keywords: "Setlog,セットログ,Setlog とは,Setlog 何歳から,Setlog 危険",
};

const CHECKED = '2026年12月21日確認';

const faqData = [
  {
    q: "Setlogは何歳から使えますか？",
    a: "利用規約では13歳以上です。ただしプライバシーポリシーは14歳未満の子どもを対象としていないと書いており、13歳の扱いは公式の中で分かれています（2026年12月21日確認）。",
  },
  {
    q: "Setlogは無料ですか？",
    a: "App Store・Google Playとも無料で入手できます。App Storeのページには、アプリ内課金の表示は見当たりませんでした（2026年12月21日確認）。",
  },
  {
    q: "Setlogは知らない人とつながりますか？",
    a: "参加には7桁のコードか招待リンクが必要です。コードやリンクがSNSなどで広まると、面識のない人が入る可能性があります。直接会ったことのある友だちにだけ伝えてください。",
  },
  {
    q: "Setlogで位置情報は伝わりますか？",
    a: "プライバシーポリシーでは、投稿した内容の例に「位置」が含まれ、共有した位置は24時間後に自動的に削除されるとしています。位置を共有しなくても、動画の風景や制服から場所が分かることがあります。",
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

export default function SetlogTohaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Setlog（セットログ）とは", datePublished: '2026-12-21', dateModified: '2026-12-21', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "Setlog（セットログ）とは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">お役立ち</span>
            <span className="tag-pill bg-orange text-white">アプリ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">Setlog（セットログ）とは？｜対象年齢と保護者が知っておきたい注意点</h1>
          <p className="text-g600 text-lg">友だちと毎時間の動画を共有するアプリ「Setlog」について、仕組みと対象年齢、注意点、保護者の設定を公式の資料で整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：友だちと毎時間2秒の動画を残すアプリです。規約上は13歳以上で、小学生は利用できません</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・利用規約は13歳以上、プライバシーポリシーは14歳未満を対象外としており、公式の中でも年齢の条件が分かれています</li>
              <li>・参加は7桁のコードか招待リンクです。コードを広めると、知らない人が入る可能性があります</li>
              <li>・「今いる場所」を毎時間撮るため、風景や制服から居場所や学校が分かることがあります</li>
              <li>・iPhone・Android とも、保護者の承認制やアプリのブロックを設定できます</li>
            </ul>
          </div>

          <h2 className="section-title">Setlogとは：毎時間、2秒の動画を友だちと残すアプリ</h2>
          <p className="text-sm text-g700 mb-3">Setlog（セットログ）は、New Chat Inc. が提供する無料のアプリです。App Store の説明文には「毎時間のちょっとした瞬間を、友だちと一緒にVlogに残そう」とあります。日本の App Store での初回リリースは2025年12月24日です。Google Play では500万回以上ダウンロードされています。</p>
          <p className="text-sm text-g700 mb-3">公式の使い方ページ（韓国語）によると、仕組みは次のとおりです。更新日の記載がなく、現在の画面と異なる場合があります。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>グループ（ログ）を作って招待する</strong>：参加は7桁のコードの入力か、招待リンクから行います。人数の設定は最大12人と案内されています。</li>
            <li>・<strong>2秒の動画を撮る</strong>：複数のログへまとめて送ることができ、端末への保存もできます。</li>
            <li>・<strong>毎時ちょうどに通知が届く</strong>：「ログを上げる時間」のお知らせが届き、その1時間の間ならいつでも投稿できます。</li>
            <li>・<strong>1日分が1本の動画になる</strong>：1日の区切りは午前4時から翌日の午前3時59分までです。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://apps.apple.com/jp/app/setlog/id6587576438", "App Store「setlog」")}、{a("https://play.google.com/store/apps/details?id=com.newchat.setlog&hl=ja", "Google Play「setlog」")}、{a("https://setlog.kr/faq", "setlog 使い方ページ（韓国語）")}（{CHECKED}）</p>
          <h2 className="section-title">何歳から使えるか：公式の表示を比べた結果</h2>
          <p className="text-sm text-g700 mb-3">当サイトで公式の5つの表示を確認したところ、年齢の条件がそろっていませんでした。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">確認した場所</th>
                  <th className="p-3 text-left border-b-2 border-blue">年齢の表示</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">利用規約</td>
                  <td className="p-3 text-left text-g700">13歳以上。居住地の法令でこれより高い最低年齢が定められている場合はその年齢以上。未成年者は、適用法令で必要とされるときに親権者等の同意が必要</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">プライバシーポリシー</td>
                  <td className="p-3 text-left text-g700">14歳未満の子どもを対象としていない。14歳未満の個人情報を取得したと知った場合は削除</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">児童安全ポリシー</td>
                  <td className="p-3 text-left text-g700">13歳以上。最低年齢に満たないと確認した場合はアカウントを削除または無効化</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">App Store</td>
                  <td className="p-3 text-left text-g700">13+（メッセージとチャットを含む）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Google Play</td>
                  <td className="p-3 text-left text-g700">12歳以上（保護者の指導を推奨・ユーザー インタラクション）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">規約の上では小学生は利用できません。13歳は規約とプライバシーポリシーで扱いが分かれるため、当サイトでは<strong>14歳になるまで待つ方法が安全側の目安</strong>と考えます。登録時に年齢を確認する仕組みがあるかどうかは、公式の資料で確認できませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://setlog.kr/tos", "setlog 利用規約")}、{a("https://setlog.kr/privacy", "setlog プライバシーポリシー")}、{a("https://setlog.kr/csampolicy", "setlog 児童安全ポリシー")}、{a("https://apps.apple.com/jp/app/setlog/id6587576438", "App Store「setlog」")}、{a("https://play.google.com/store/apps/details?id=com.newchat.setlog&hl=ja", "Google Play「setlog」")}（{CHECKED}）</p>
          <h2 className="section-title">保護者が知っておきたい注意点</h2>
          <h3 className="font-bold text-g800 mb-2">1. 毎時間の投稿から、居場所や学校が分かることがある</h3>
          <p className="text-sm text-g700 mb-3">Setlog は「今いる場所」をその時間に撮る使い方が基本です。警視庁の広報紙は、遊びに行った先の写真をすぐに SNS に載せ、風景や持ち物、着ていた服などから個人を特定された例を紹介しています。どうしても載せたい場合は、公開する範囲を設定することや、撮った場所を離れて時間が経ってから載せることを勧めています。</p>
          <p className="text-sm text-g700 mb-3">神奈川県警察も、制服から学校を特定されて学校前で待ち伏せされた例や、映り込んだ電柱や店名から自宅を特定された例を挙げています。いずれも Setlog で起きた例ではなく、SNS 全般の注意です。</p>
          <h3 className="font-bold text-g800 mb-2">2. 招待制でも、知らない人が入る可能性は残る</h3>
          <p className="text-sm text-g700 mb-3">ログへの参加はコードか招待リンクで行うため、コードを SNS に載せたり友だちが別の人に伝えたりすると、面識のない人が入ることも考えられます。コードは直接会ったことのある友だちにだけ伝える、という約束が必要です。また、総務省の事例集は、非公開や短時間で消える場合でも投稿前にチェックすることを勧めています。動画は端末に保存できるため、一度送った動画が手元に残ることも伝えておきます。</p>
          <h3 className="font-bold text-g800 mb-2">3. 通知が毎時間届く</h3>
          <p className="text-sm text-g700 mb-3">毎時ちょうどに投稿を促す通知が届くため、授業中や就寝時間に気を取られるおそれがあります。使い方ページには「通知間隔の設定」があると書かれています。端末側の通知の設定と合わせて、夜間は止めておくと安心です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.keishicho.metro.tokyo.lg.jp/about_mpd/joho/koho/koho_bn/bk_2023/koho104.files/koho104.pdf", "警視庁「広報けいしちょう」第104号")}、{a("https://www.police.pref.kanagawa.jp/kurashi/hikoboshi/mesd5002.html", "神奈川県警察")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case17.html", "総務省 インターネットトラブル事例集")}、{a("https://setlog.kr/faq", "setlog 使い方ページ（韓国語）")}（{CHECKED}）</p>
          <h2 className="section-title">Setlogが集める情報と保管</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>登録・投稿で集める情報</strong>：氏名（またはユーザー名）、メールアドレスや Apple・Google のログイン情報、投稿したメッセージ・写真・動画・位置など。</li>
            <li>・<strong>暗号化</strong>：現在のバージョンのアプリのメッセージ・写真・動画・共有した位置はエンドツーエンドで暗号化され、運営会社は内容を見られないと説明しています。通報されたメッセージは審査のために閲覧されます。</li>
            <li>・<strong>位置</strong>：共有した位置は24時間後に自動的に削除されます。</li>
            <li>・<strong>削除</strong>：投稿した内容は、本人が削除するかアカウントを削除すると、遅滞なく削除されます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://setlog.kr/privacy", "setlog プライバシーポリシー")}（{CHECKED}）</p>
          <h2 className="section-title">子どもが使うときの保護者の設定</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">端末</th>
                  <th className="p-3 text-left border-b-2 border-blue">できること</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone（承認制）</td>
                  <td className="p-3 text-left text-g700">「承認と購入のリクエスト」で「購入の承認を必要にする」をオンにすると、アプリの入手に保護者の承認が要るようになります</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone（ブロック）</td>
                  <td className="p-3 text-left text-g700">「アプリとウェブサイト」で特定のアプリをブロックできます。アプリは削除されず、ホーム画面でグレイ表示になります</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone（時間）</td>
                  <td className="p-3 text-left text-g700">「許容時間」で、ソーシャルメディアなどカテゴリ別に使える時間を決められます</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Android（承認制）</td>
                  <td className="p-3 text-left text-g700">ファミリー リンクの「購入とダウンロードの承認」で「すべてのコンテンツ」を選ぶと、無料アプリも承認の対象にできます</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Android（時間・ブロック）</td>
                  <td className="p-3 text-left text-g700">アプリごとに1日の上限を決めたり、ブロックしたりできます（Android 7.0 以降）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">アプリの中では、利用者・メッセージ・写真や動画を運営会社に通報できます。ブロック機能の有無と手順は、公式の資料で確認できませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/105121", "Apple サポート 105121")}、{a("https://support.apple.com/ja-jp/105055", "Apple サポート 105055")}、{a("https://support.google.com/families/answer/7039872?hl=ja", "Google For Families ヘルプ 7039872")}、{a("https://support.google.com/families/answer/7103028?hl=ja", "Google For Families ヘルプ 7103028")}、{a("https://support.google.com/families/answer/15957417?hl=ja", "Google For Families ヘルプ 15957417")}、{a("https://setlog.kr/csampolicy", "setlog 児童安全ポリシー")}。iPhone の項目名は iOS のバージョンによって異なる場合があります（{CHECKED}）</p>
          <h2 className="section-title">使わせる前に家族で決めておきたいこと</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. ログに入れるのは、直接会ったことのある友だちだけにする。招待コードを SNS に載せない。</li>
            <li>2. 制服、学校名、駅名、自宅の周りの風景が映る動画は送らない。外出先の動画は、その場を離れてから送る。</li>
            <li>3. 授業中・入浴中・就寝時間は投稿しない。毎時間の投稿に参加しなくてもよい、と親子で確認しておく。</li>
            <li>4. 友だちが映る動画は、本人に確かめてから送る。</li>
            <li>5. 困ったことがあれば、削除する前に保護者に見せる。</li>
          </ol>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://setlog.kr/tos", "setlog 利用規約")}、{a("https://setlog.kr/privacy", "setlog プライバシーポリシー")}、{a("https://apps.apple.com/jp/app/setlog/id6587576438", "App Store「setlog」")}、{a("https://play.google.com/store/apps/details?id=com.newchat.setlog&hl=ja", "Google Play「setlog」")}、{a("https://setlog.kr/faq", "setlog 使い方ページ（韓国語）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-shashin-sns/" className="btn-primary">子どもの写真とSNS</Link>
              <Link href="/knowledge/location-sharing-app/" className="btn-accent">位置情報共有アプリの比較</Link>
              <Link href="/knowledge/sns-nenrei-seigen/" className="btn-primary">SNSの年齢制限</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
