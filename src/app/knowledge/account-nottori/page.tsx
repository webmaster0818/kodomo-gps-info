import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "アカウント乗っ取りの確認方法と対処｜Google・Apple・任天堂・PlayStationの手順と、保護者が子どものパスワードを変えられる条件【2026年12月】",
  description:
    "アカウントが乗っ取られたかを確認する場所と対処の順番を、Google・Apple・任天堂・PlayStationの公式ヘルプで比較しています。保護者が子どものパスワードを変えられる条件、SNSでの手口、令和7年の不正アクセスの件数、相談先も掲載しています。",
  keywords: ["アカウント乗っ取り", "アカウント乗っ取り 確認", "アカウント乗っ取り 対処", "乗っ取り 子供"],
};

const CHECKED = '2026年12月22日確認';

const faqData = [
  {
    q: "子どものアカウントが乗っ取られたとき、最初に何をすればよいですか？",
    a: "ログインできる場合は、登録メールとサービスのパスワードを変え、その後ですべての端末からログアウトします。入れない場合は、各サービスのアカウント復元のページから手続きします。",
  },
  {
    q: "保護者が子どものGoogleアカウントのパスワードを変えられますか？",
    a: "ファミリー リンクで管理している子ども用アカウントなら変更できます。ただし、子どもがすでに持っていたアカウントに後から管理機能を付けた場合は、保護者が確認・再設定することはできません。",
  },
  {
    q: "無料のSNSに電話で問い合わせできますか？",
    a: "IPAは、無料のサービスには電話の受付窓口がないものが多いと説明しています。Googleも、ログインに関する電話での問い合わせには対応していません。公式のヘルプやフォームから手続きします。",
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

export default function AccountNottoriPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "アカウント乗っ取りの確認と対処", datePublished: '2026-12-22', dateModified: '2026-12-22', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "アカウント乗っ取りの確認と対処" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">アカウント</span>
            <span className="tag-pill bg-orange text-white">安全設定</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">アカウント乗っ取り｜子どものアカウントを確認する場所と対処の順番</h1>
          <p className="text-g600 text-lg">子どものゲームやスマホのアカウントが乗っ取られたかを確認する場所と、保護者が進める対処の順番を、各サービスの公式ヘルプと公的資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">ログイン中の端末や履歴を確認し、入れるうちにパスワードを変えて、すべての端末からログアウトします</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>確認</strong>：覚えのない端末、ログイン履歴、変更通知のメールがないかを見ます。</li>
              <li>・<strong>対処</strong>：パスワードを変えてから、すべての端末をログアウトします。任天堂は、この順番を守るよう案内しています。</li>
              <li>・<strong>保護者の操作</strong>：子ども用のアカウントは、4サービスとも保護者の側からパスワードを変更・再設定できます。Googleには例外があります。</li>
              <li>・<strong>先に家庭内の確認</strong>：子ども本人やきょうだいがパスワードを変えていた、という場合もあります。</li>
            </ul>
          </div>

          <h2 className="section-title">乗っ取りを疑う兆候</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・ログインや、パスワードの変更を知らせる覚えのない通知が届いた</li>
            <li>・自分で操作していないのに、2ファクタ認証などの確認コードが届いた</li>
            <li>・覚えのない購入履歴がある</li>
            <li>・正しいはずのパスワードで入れなくなった</li>
            <li>・一覧に知らない端末がある</li>
          </ul>
          <p className="text-sm text-g700 mb-3">上の兆候は、Appleが不正利用のサインとして挙げている項目を中心にまとめたものです。1つ当てはまるだけで乗っ取りと決まるわけではありません。国民生活センターには、小学生の娘が母親のスマホでアカウントのパスワードを変更し、登録済みのカードでゲームに課金していた相談が寄せられています。覚えのない購入があるときは、家族の操作でないかも確かめてください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/102560", "Apple「Apple Accountの不正利用が疑われる場合」")}、{a("https://www.kokusen.go.jp/news/data/n-20240313_1.html", "国民生活センター「子どものオンラインゲーム 無断課金につながるあぶない場面に注意!!」（2024年3月13日）")}（{CHECKED}）</p>
          <h2 className="section-title">サービス別の確認場所と最初の対処</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">サービス</th>
                  <th className="p-3 text-left border-b-2 border-blue">確認する場所</th>
                  <th className="p-3 text-left border-b-2 border-blue">最初の対処</th>
                  <th className="p-3 text-left border-b-2 border-blue">入れないとき</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Google</td>
                  <td className="p-3 text-left text-g700">Googleアカウントの［セキュリティとログイン］＞［お使いのデバイス］＞［すべてのデバイスを管理］。過去数週間にログインした端末も表示される</td>
                  <td className="p-3 text-left text-g700">［最近のセキュリティ イベント］を確認し、パスワードを変更する</td>
                  <td className="p-3 text-left text-g700">アカウント復元のページから手続きする。電話での受付はない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Apple Account</td>
                  <td className="p-3 text-left text-g700">［設定］＞［ユーザ名］を開き、下にスクロールして端末の一覧を見る</td>
                  <td className="p-3 text-left text-g700">パスワードを変更し、覚えのない端末を［アカウントから削除］する</td>
                  <td className="p-3 text-left text-g700">iforgot.apple.com から復旧する。数日以上かかる場合がある</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ニンテンドーアカウント</td>
                  <td className="p-3 text-left text-g700">［アカウント設定］＞［ログインとセキュリティ］＞［ログイン履歴］。過去30日間の履歴を見られる</td>
                  <td className="p-3 text-left text-g700">パスワードを変更した後に、すべての機器からログアウトする</td>
                  <td className="p-3 text-left text-g700">任天堂テクニカルサポートセンターに連絡する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">PlayStation</td>
                  <td className="p-3 text-left text-g700">［アカウント管理］の登録情報と、PlayStation Store の利用履歴を見る</td>
                  <td className="p-3 text-left text-g700">先に登録メールのパスワードを変え、［セキュリティー］の［すべての機器からサインアウト］を選ぶ</td>
                  <td className="p-3 text-left text-g700">［サインインでお困りですか？］＞［アカウントの回復］。できなければサポートへ連絡する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/accounts/answer/3067630?hl=ja", "Google「アカウントにアクセスしたデバイスを確認する」")}、{a("https://support.google.com/accounts/answer/6294825?hl=ja", "Google「ハッキングまたは不正使用されたアカウントを保護する」")}、{a("https://support.google.com/accounts/answer/7682439?hl=ja", "Google「Google アカウントや Gmail を復元する方法」")}、{a("https://support.apple.com/ja-jp/102560", "Apple「Apple Accountの不正利用が疑われる場合」")}、{a("https://support.apple.com/ja-jp/102649", "Apple「サインインしているデバイスを確認する」")}、{a("https://support.apple.com/ja-jp/118574", "Apple「アカウントの復旧手続き中に想定されること」")}、{a("https://support.nintendo.com/jp/nintendo_account/prevent-unauthorized-logins/index.html", "任天堂サポート「不正ログインを防ぐために」")}、{a("https://www.playstation.com/ja-jp/support/store/unauthorised-payment-compromised-account/", "PlayStation「アカウント乗っ取りと身に覚えのない請求」")}、{a("https://www.playstation.com/ja-jp/support/account/sign-in/", "同「サインイン／サインアウトする方法」")}、{a("https://www.playstation.com/ja-jp/support/account/recover-account/", "同「アカウントを回復する方法」")}（{CHECKED}）</p>
          <h2 className="section-title">対処の順番</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 変更通知のメールや購入履歴の画面を、日時が分かる形で保存します。</li>
            <li>2. 登録しているメールのパスワードを先に変えます。メールに入られたままだと、変更したパスワードをもう一度書き換えられるおそれがあります。</li>
            <li>3. 対象のサービスのパスワードを変えます。同じパスワードを使っているほかのサービスも変更します。</li>
            <li>4. すべての端末からログアウトし、登録されたメールアドレスと電話番号が自分のものかを確認します。</li>
            <li>5. パスキーか二段階認証を設定します。</li>
            <li>6. 覚えのない支払いがあれば、カード会社や決済サービスに連絡します。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">順番は、4サービスの公式の案内とIPAの説明をもとに当サイトがまとめたものです。設定の方法は<Link href="/knowledge/nidankai-ninsho/" className="text-blue underline">二段階認証の設定</Link>と<Link href="/knowledge/passkey-toha/" className="text-blue underline">パスキーとは</Link>、使い回しの確認は<Link href="/knowledge/password-tsukaimawashi/" className="text-blue underline">パスワードの使い回し</Link>で紹介しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ipa.go.jp/security/anshin/attention/2025/mgdayori20250828.html", "IPA「インターネットサービスへの不正ログインによる被害が増加中」（2025年8月28日）")}、{a("https://support.nintendo.com/jp/nintendo_account/prevent-unauthorized-logins/index.html", "任天堂サポート「不正ログインを防ぐために」")}、{a("https://www.playstation.com/ja-jp/support/store/unauthorised-payment-compromised-account/", "PlayStation「アカウント乗っ取りと身に覚えのない請求」")}、{a("https://support.google.com/accounts/answer/6294825?hl=ja", "Google「ハッキングまたは不正使用されたアカウントを保護する」")}（{CHECKED}）</p>
          <h2 className="section-title">保護者が子どものパスワードを変えられる条件</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">サービス</th>
                  <th className="p-3 text-left border-b-2 border-blue">保護者の操作</th>
                  <th className="p-3 text-left border-b-2 border-blue">注意点</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Google</td>
                  <td className="p-3 text-left text-g700">ファミリー リンク＞お子様を選択＞［管理］＞［アカウント設定］＞［パスワードを変更］</td>
                  <td className="p-3 text-left text-g700">子どもの端末はログアウトされ、もう一度ログインするまで管理機能が働かない。2段階認証は無効になるため、設定し直す</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Apple Account</td>
                  <td className="p-3 text-left text-g700">［設定］＞［ファミリー］＞お子様を選択＞［（名前）さんのパスワードを変更］</td>
                  <td className="p-3 text-left text-g700">ファミリー共有に入っている子どもが対象</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ニンテンドーアカウント</td>
                  <td className="p-3 text-left text-g700">ファミリーグループの管理者である保護者のアカウントから再設定する</td>
                  <td className="p-3 text-left text-g700">子どもが13歳になり一般のアカウントに変えると、保護者はパスワードを管理できなくなる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">PlayStation</td>
                  <td className="p-3 text-left text-g700">［設定］＞［ペアレンタルコントロール/ファミリー管理］＞［ファミリー管理］＞子どもを選択＞［パスワードのリセット］</td>
                  <td className="p-3 text-left text-g700">操作できるのはファミリー管理者だけ</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">Googleには例外があります。子どもがすでに持っていたアカウントに、後からファミリー リンクの管理機能を付けた場合は、保護者がパスワードを確認・再設定することはできません。この場合は、子ども本人と一緒に復元の手続きを行います。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/families/answer/7103262?hl=ja", "Google ファミリー リンク ヘルプ")}、{a("https://support.google.com/families/answer/9055704?hl=ja", "同（既存のアカウントに管理機能を付けた場合）")}、{a("https://support.apple.com/ja-jp/101567", "Apple「Apple Accountのパスワードを変更する」")}、{a("https://support.nintendo.com/jp/nintendo_account/family/child/index.html", "同「子どもアカウント」")}、{a("https://www.playstation.com/ja-jp/support/account/recover-account/", "同「アカウントを回復する方法」")}、{a("https://www.playstation.com/ja-jp/support/account/password-reset/", "同「パスワードを変更またはリセットする方法」")}（{CHECKED}）</p>
          <h2 className="section-title">SNSで多い手口は「確認コードを教えてしまう」ことです</h2>
          <p className="text-sm text-g700 mb-3">IPAによると、Instagramでは、知り合いになりすました相手から投票の依頼などのDMが届き、電話番号を教えた後、SMSで届いた認証コードまで伝えてしまう例が多く寄せられています。乗っ取られるとパスワードと登録情報を変えられ、攻撃者の側で多要素認証を設定されるため、自分では入れなくなります。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・SMSやメールで届いた確認コードは、友だちにも家族を名乗る人にも送らない。</li>
            <li>・友だちから投票や登録を頼まれたら、電話や対面で本人に確かめる。</li>
            <li>・ゲームのアイテムやポイントと引き換えに、IDとパスワードを教えない。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">Instagram・X・TikTok・Discord・Robloxは、公式ヘルプの本文を当サイトで確認できなかったため、画面の手順を載せていません。各アプリの設定からヘルプを開いて確認してください。LINEは<Link href="/knowledge/line-nottori/" className="text-blue underline">LINEの乗っ取りを確認する方法</Link>、偽のアカウントを作られた場合は<Link href="/knowledge/sns-narisumashi/" className="text-blue underline">SNSのなりすましの対処</Link>、電話番号ごと奪われる手口は<Link href="/knowledge/sim-swap/" className="text-blue underline">SIMスワップとは</Link>で紹介しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ipa.go.jp/security/anshin/attention/2025/mgdayori20250828.html", "IPA「インターネットサービスへの不正ログインによる被害が増加中」（2025年8月28日）")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/game.html", "総務省「インターネットトラブル事例集」")}（{CHECKED}）</p>
          <h2 className="section-title">不正アクセスは令和7年に7,190件、検挙者の約3人に1人が10代です</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目（令和7年）</th>
                  <th className="p-3 text-left border-b-2 border-blue">数値</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">認知件数</td>
                  <td className="p-3 text-left text-g700">7,190件（前年より1,832件、約34.2％増）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">認知後の行為で最多</td>
                  <td className="p-3 text-left text-g700">インターネットバンキングの不正送金等 4,747件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ネットショッピングの不正購入</td>
                  <td className="p-3 text-left text-g700">228件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">検挙された14〜19歳</td>
                  <td className="p-3 text-left text-g700">81人（全体248人の32.7％）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">検挙・補導の最年少</td>
                  <td className="p-3 text-left text-g700">10歳</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">パスワードなどの入手の手口</td>
                  <td className="p-3 text-left text-g700">設定・管理の甘さ84件、フィッシングサイト77件、他人から入手75件</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">手口は、検挙した事件のうち他人のIDやパスワードを使った399件の内訳です。認知件数とは数え方が違うため、単純に比べることはできません。被害者の年齢は公表されていません。IPAに寄せられた不正ログインの相談は、2026年7〜9月で395件でした。</p>
          <p className="text-sm text-g700 mb-3">他人のIDとパスワードで無断でログインすることは、不正アクセス禁止法で禁じられています。友だちのアカウントに入ることも同じです。子どもには、被害を防ぐ話と一緒に伝えておくと安心です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/cyber/pdf/R080312_access.pdf", "国家公安委員会ほか「不正アクセス行為の発生状況」（2026年3月12日公表）")}、{a("https://www.ipa.go.jp/security/anshin/reports/2026q3outline.html", "IPA「安心相談窓口の相談状況 2026年第3四半期」（2026年10月23日）")}（{CHECKED}）</p>
          <h2 className="section-title">相談先</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">相談したい内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">窓口</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">不正ログイン・お金の被害</td>
                  <td className="p-3 text-left text-g700">警察庁のオンライン受付（通報・相談・情報提供を選び、お住まいの都道府県の警察に届く）、警察相談専用電話 #9110</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">対処の技術的な相談</td>
                  <td className="p-3 text-left text-g700">IPA 情報セキュリティ安心相談窓口 03-5978-7509（平日10:00〜17:00）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">請求や契約のトラブル</td>
                  <td className="p-3 text-left text-g700">消費者ホットライン 188</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">#9110 の受付は平日8:30〜17:15が目安で、都道府県によって異なります。サービスそのものの復旧は警察やIPAではできないため、運営会社への連絡も並行して進めます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/cyber/soudan.html", "警察庁「サイバー事案に関する相談・通報窓口」")}、{a("https://www.gov-online.go.jp/article/201309/entry-7508.html", "政府広報オンライン「#9110」（2026年3月3日更新）")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://support.google.com/families/answer/9055704?hl=ja", "同（既存のアカウントに管理機能を付けた場合）")}、{a("https://www.ipa.go.jp/security/anshin/attention/2025/mgdayori20250828.html", "IPA「インターネットサービスへの不正ログインによる被害が増加中」（2025年8月28日）")}、{a("https://support.google.com/accounts/answer/6294825?hl=ja", "Google「ハッキングまたは不正使用されたアカウントを保護する」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/line-nottori/" className="btn-primary">LINEの乗っ取りの確認</Link>
              <Link href="/knowledge/password-tsukaimawashi/" className="btn-accent">パスワードの使い回し</Link>
              <Link href="/knowledge/nidankai-ninsho/" className="btn-primary">二段階認証の設定</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
