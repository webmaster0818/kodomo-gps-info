import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "パスキーとは？｜パスワードとの違いを表で比較・ドコモ／Yahoo!／メルカリなど国内6サービスの対応状況と家族で使うときの注意【2026年12月】",
  description:
    "パスキーとは何かを、パスワードとの違いの比較表で整理しました。ドコモ・Yahoo! JAPAN・メルカリ・楽天・ソフトバンク・auの対応状況、使うための条件、共有端末や紛失時の注意点も公式情報で掲載しています。",
  keywords: "パスキー とは,パスキー,パスキー 仕組み,パスキー デメリット,パスキー 紛失",
};

const CHECKED = '2026年12月21日確認';

const faqData = [
  {
    q: "パスキーとは何ですか？",
    a: "パスワードの代わりに、スマートフォンやパソコンのロック解除と同じ指紋・顔認証・PINでログインする方法です。公開鍵暗号の仕組みを使い、秘密鍵は端末側に保管されるため、サービス側に盗まれて困る情報が残りません。",
  },
  {
    q: "パスキーはフィッシング詐欺に強いのですか？",
    a: "国家公安委員会・総務大臣・経済産業大臣の資料では、パスキーは正規サイト以外のウェブサイトでは認証が機能しないため、漏えいのリスクを低減できるとされています。FIDOアライアンスも「フィッシングに強い」と説明しています。",
  },
  {
    q: "スマホをなくしたらログインできなくなりますか？",
    a: "iPhoneはiCloudキーチェーン、AndroidはGoogleパスワードマネージャーでパスキーが同期されるため、ほかの端末から使えます。Googleは、紛失した端末のパスキーをGoogleアカウントから削除するよう案内しています。",
  },
  {
    q: "家族共用のタブレットでパスキーを作ってもよいですか？",
    a: "Googleは、共有デバイスではパスキーを作成しないよう案内しています。端末のロックを解除できる人なら誰でもアカウントにアクセスできるためです。",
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

export default function PasskeyTohaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "パスキーとは", datePublished: '2026-12-21', dateModified: '2026-12-21', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "パスキーとは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">お役立ち</span>
            <span className="tag-pill bg-orange text-white">スマホ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">パスキーとは｜パスワードとの違いと使うときの注意</h1>
          <p className="text-g600 text-lg">パスキーは、パスワードの代わりに指紋・顔認証などでログインする方法です。仕組み、国内サービスの対応状況、家族や子どもが使うときの注意点を、各社と公的機関の公式情報で整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：パスキーは端末のロック解除と同じ方法でログインでき、偽サイトでは認証が機能しないため、パスワードより安全とされています</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・秘密鍵は端末側に保管され、サービス側に保存されるのは秘密ではない公開鍵だけです</li>
              <li>・Yahoo! JAPAN IDは2027年春頃までにパスワードのみのログインを終了予定です</li>
              <li>・共有のタブレットではパスキーを作らないようGoogleが案内しています</li>
              <li>・IPAはパスワードに代わるログイン方法としてパスキーの利用を推奨しています</li>
            </ul>
          </div>

          <h2 className="section-title">パスキーの仕組み：パスワードとの違い</h2>
          <p className="text-sm text-g700 mb-3">パスキーは、FIDOアライアンスなどが定めた標準規格（WebAuthn）にもとづく、パスワードに代わるログイン方法です。Appleの説明によると、アカウント登録時に「公開鍵」と「秘密鍵」の組が作られ、公開鍵はサービス側のサーバに、秘密鍵は利用者の端末側に保管されます。サーバ側が秘密鍵を知ることはありません。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">比べる点</th>
                  <th className="p-3 text-left border-b-2 border-blue">パスワード</th>
                  <th className="p-3 text-left border-b-2 border-blue">パスキー</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ログインのときにすること</td>
                  <td className="p-3 text-left text-g700">文字列を覚えて入力する</td>
                  <td className="p-3 text-left text-g700">スマホやパソコンのロック解除と同じ指紋・顔認証・PINで承認する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">サービス側に保存されるもの</td>
                  <td className="p-3 text-left text-g700">パスワードの照合に使う情報</td>
                  <td className="p-3 text-left text-g700">公開鍵（秘密ではない情報）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">偽サイト（フィッシング）に入力してしまう危険</td>
                  <td className="p-3 text-left text-g700">ある</td>
                  <td className="p-3 text-left text-g700">正規のサイト以外では認証が機能しない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">使い回しの危険</td>
                  <td className="p-3 text-left text-g700">ある</td>
                  <td className="p-3 text-left text-g700">アカウントごとに一意の鍵の組が端末で作られる（Appleの説明）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">生体認証のデータ</td>
                  <td className="p-3 text-left text-g700">—</td>
                  <td className="p-3 text-left text-g700">端末に保存され、Googleなどと共有されない（Googleの説明）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">国家公安委員会・総務大臣・経済産業大臣の公表資料（令和7年3月13日）では、パスキーはフィッシングサイトなど正規サイト以外では認証が機能しないため、認証情報の漏えいリスクを低減できる効果があるとされています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://fidoalliance.org/passkeys/?lang=ja", "FIDOアライアンス「パスキー」")}、{a("https://support.apple.com/ja-jp/102195", "Apple サポート 102195「パスキーのセキュリティについて」")}、{a("https://support.google.com/accounts/answer/13548313?hl=ja", "Google アカウント ヘルプ 13548313")}、{a("https://www.npa.go.jp/news/release/2025/R070313_access.pdf", "国家公安委員会・総務大臣・経済産業大臣「不正アクセス行為の発生状況及びアクセス制御機能に関する技術の研究開発の状況」（令和7年3月13日）")}（{CHECKED}）</p>
          <h2 className="section-title">国内の主なサービスのパスキー対応状況</h2>
          <p className="text-sm text-g700 mb-3">当サイトでは、子どもや家族が使うことの多い国内サービスについて、パスキーへの対応を各社の公式発表で確認しました（2026年12月21日確認）。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">サービス</th>
                  <th className="p-3 text-left border-b-2 border-blue">対応の内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">時期（公式発表）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">dアカウント（NTTドコモ）</td>
                  <td className="p-3 text-left text-g700">「パスキー認証」の名称で提供開始</td>
                  <td className="p-3 text-left text-g700">2023年4月5日</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Yahoo! JAPAN ID（LINEヤフー）</td>
                  <td className="p-3 text-left text-g700">パスキーに対応。ログインユーザーの約60％がパスキーを設定し、2027年春頃までにパスワードのみでのログインを終了予定</td>
                  <td className="p-3 text-left text-g700">2023年3月14日対応、2026年4月14日発表</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">メルカリ</td>
                  <td className="p-3 text-left text-g700">2023年4月からパスキーによる認証を推進。登録者数は1,500万人を突破</td>
                  <td className="p-3 text-left text-g700">2026年11月時点</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">楽天グループ</td>
                  <td className="p-3 text-left text-g700">グループ各サービスで順次パスキーを導入</td>
                  <td className="p-3 text-left text-g700">2026年1月から順次</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">My SoftBank（ソフトバンク）</td>
                  <td className="p-3 text-left text-g700">スマートフォン向けWebブラウザ版のログインでパスキー認証を導入</td>
                  <td className="p-3 text-left text-g700">2026年5月25日</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">au ID（KDDI）</td>
                  <td className="p-3 text-left text-g700">Android端末で複数端末間で使えるパスキーによるログインに対応</td>
                  <td className="p-3 text-left text-g700">2026年11月19日</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">au IDの最初の対応時期は、公式のお知らせからは確認できませんでした。各サービスの対応範囲（アプリ版・Web版など）は変わることがあるため、設定する前に各社の案内をご確認ください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://id.smt.docomo.ne.jp/src/utility/notice_20230313.html", "ドコモ dアカウント お知らせ")}、{a("https://www.lycorp.co.jp/news/archive/Y/ja/ja20230314_B.pdf", "Yahoo! JAPAN プレスリリース（2023年3月14日）")}、{a("https://www.lycorp.co.jp/ja/news/release/020333/", "LINEヤフー プレスリリース（2026年4月14日）")}、{a("https://about.mercari.com/press/news/articles/20261203_dcapi/", "メルカリ プレスリリース（2026年12月3日）")}、{a("https://network.mobile.rakuten.co.jp/information/news/service/3610/", "楽天モバイル お知らせ")}、{a("https://www.softbank.jp/mobile/info/personal/news/service/20260525a/", "ソフトバンク お知らせ（2026年5月25日）")}、{a("https://id.auone.jp/id/pc/info/20261119.html", "au ID お知らせ（2026年11月19日）")}（{CHECKED}）</p>
          <h2 className="section-title">パスキーを使うための条件</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">環境</th>
                  <th className="p-3 text-left border-b-2 border-blue">条件（公式の記載）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone・iPad</td>
                  <td className="p-3 text-left text-g700">iCloudキーチェーンと2ファクタ認証がオンになっていること。iOS 18以降は「パスワード」アプリでパスキーを管理</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Android・Googleアカウント</td>
                  <td className="p-3 text-left text-g700">Android 9以降のスマートフォン。パスキーはGoogleパスワードマネージャーでバックアップされ、Googleアカウントに同期</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">パソコン</td>
                  <td className="p-3 text-left text-g700">Windows 10、macOS Ventura、ChromeOS 109以降（Googleアカウントの場合）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">自分のものではないパソコン</td>
                  <td className="p-3 text-left text-g700">パソコンに表示されたQRコードをスマートフォンで読み取ってログイン（Bluetoothをオンにする）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/guide/iphone/iphf538ea8d0/ios", "iPhoneユーザガイド「iPhoneでパスキーを使ってサインインする」")}、{a("https://support.apple.com/ja-jp/120758", "Apple サポート 120758")}、{a("https://support.google.com/accounts/answer/13548313?hl=ja", "Google アカウント ヘルプ 13548313")}、{a("https://support.google.com/chrome/answer/13168025?hl=ja", "Google Chrome ヘルプ「Chrome でパスキーを管理する」")}（{CHECKED}）</p>
          <h2 className="section-title">家族・子どもが使うときの注意点</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>共有の端末ではパスキーを作らない</strong>：Googleは、ほかのユーザーからアカウントを守るため、共有デバイスではパスキーを作成しないよう案内しています。端末のロックを解除できる人なら誰でもアカウントにアクセスできるためです。家族で1台のタブレットを使っている場合は特に注意が必要です。</li>
            <li>・<strong>端末のロック解除の方法を子どもと共有しない</strong>：パスキーは端末のロック解除と同じ方法で承認するため、端末のパスコードを知られると、パスキーも使われてしまいます。</li>
            <li>・<strong>家族でパスキーを共有する場合</strong>：iPhoneでは「共有パスワードグループ」で、パスワードやパスキーを家族や信頼できる連絡先と共有できます。Appleは、知らない送信者からの参加依頼は承認しないよう注意しています。</li>
            <li>・<strong>学校のアカウント</strong>：Googleによると、学校や職場を通じて取得した Google Workspace アカウントでは、パスキーだけではログインできないことがあります。</li>
            <li>・<strong>子ども用アカウントでの利用</strong>：13歳未満のApple Accountや、ファミリーリンクで管理しているGoogleアカウントでパスキーを使えるかについては、AppleとGoogleの公式ヘルプに記載が見当たりませんでした。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/accounts/answer/13548313?hl=ja", "Google アカウント ヘルプ 13548313")}、{a("https://support.apple.com/ja-jp/guide/iphone/iphe6b2b7043/ios", "iPhoneユーザガイド「パスワードやパスキーを共有する」")}（{CHECKED}）</p>
          <h2 className="section-title">スマホをなくしたとき</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>Googleアカウント</strong>：パスキーを設定した端末を紛失した場合は、利用できるほかの端末でGoogleアカウントにログインし、そのパスキーを削除するよう案内されています。</li>
            <li>・<strong>iPhone</strong>：パスキーはiCloudキーチェーンで同期されるため、1台を紛失してもほかのApple製デバイスで使えます。すべてのデバイスを紛失した場合でも、Apple Accountに復旧用連絡先を追加していれば、その連絡先にiCloudキーチェーンの復元を支援してもらえます。iCloudキーチェーンのエスクローによる復旧は、合計10回失敗すると記録が破棄されます。</li>
            <li>・あわせて、二段階認証の設定や、パスワードの使い回しをやめることも重要です。関連ページもご覧ください。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/accounts/answer/13548313?hl=ja", "Google アカウント ヘルプ 13548313")}、{a("https://support.apple.com/ja-jp/guide/iphone/iph82d6721b2/ios", "iPhoneユーザガイド「iCloudキーチェーンでパスワードおよびパスキーを利用できるようにする」")}、{a("https://support.apple.com/ja-jp/102195", "Apple サポート 102195")}（{CHECKED}）</p>
          <h2 className="section-title">公的機関の推奨</h2>
          <p className="text-sm text-g700 mb-3">IPA（情報処理推進機構）は2025年8月28日の注意喚起で、パスワードに代わる新たなログイン認証方法としてパスキーの利用を推奨しています。ただし、パスキーを使えるのはサービス側が対応している場合に限られます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ipa.go.jp/security/anshin/attention/2025/mgdayori20250828.html", "IPA「インターネットサービスへの不正ログインによる被害が増加中」（2025年8月28日）")}、{a("https://www.npa.go.jp/news/release/2025/R070313_access.pdf", "国家公安委員会・総務大臣・経済産業大臣（令和7年3月13日）")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://support.apple.com/ja-jp/102195", "Apple サポート 102195")}、{a("https://www.npa.go.jp/news/release/2025/R070313_access.pdf", "国家公安委員会ほか（令和7年3月13日）")}、{a("https://fidoalliance.org/passkeys/?lang=ja", "FIDOアライアンス")}、{a("https://support.google.com/accounts/answer/13548313?hl=ja", "Google アカウント ヘルプ")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/nidankai-ninsho/" className="btn-primary">二段階認証とは</Link>
              <Link href="/knowledge/password-tsukaimawashi/" className="btn-accent">パスワードの使い回し</Link>
              <Link href="/knowledge/dark-pattern/" className="btn-primary">ダークパターン</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
