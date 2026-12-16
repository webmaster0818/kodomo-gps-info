import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "パスワードの使い回しはなぜ危険？｜学生の80.1％が使い回し・使い回しを確認する方法と、子どもが覚えられる作り方【2026年12月】",
  description:
    "パスワードの使い回しが危険な理由と、iPhone・Googleで使い回しを確認する方法を公式資料で整理しています。学生の使い回しの割合、不正アクセスの手口別の件数、子どもでも管理できるパスワードの作り方も掲載しています。",
  keywords: ["パスワード 使い回し", "パスワード 使い回し 危険", "パスワード 使い回し 確認", "パスワード 子供"],
};

const CHECKED = '2026年12月17日確認';

const faqData = [
  {
    q: "パスワードは定期的に変えたほうがよいですか？",
    a: "総務省は、パスワードが流出した事実がない場合は、変更する必要はないと案内しています。定期的な変更で作り方が決まった形になり、使い回しにつながるほうが問題だとしています。",
  },
  {
    q: "漏えいの通知が届きました。何をすればよいですか？",
    a: "通知のリンクは開かず、公式のアプリやサイトを自分で開いて、パスワードを変更します。同じパスワードを使っているほかのサービスも変更してください。",
  },
  {
    q: "パスワードを紙に書いてもよいですか？",
    a: "総務省は、やむを得ずメモに残す場合は、鍵のかかる机や金庫などの安全な方法で保管するよう案内しています。IPAは、共通の部分を暗記し、サービスごとの文字だけを記録する方法を紹介しています。",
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

export default function PasswordTsukaimawashiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "パスワードの使い回しの危険性", datePublished: '2026-12-17', dateModified: '2026-12-17', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "パスワードの使い回しの危険性" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">セキュリティ</span>
            <span className="tag-pill bg-orange text-white">スマホ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">パスワードの使い回しの危険性｜子どものアカウントを確認する方法と作り方</h1>
          <p className="text-g600 text-lg">パスワードの使い回しが危険な理由と、子どものアカウントを見直す手順を、IPA・総務省などの資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">1つのサービスからパスワードが漏れると、同じパスワードを使うほかのサービスにもログインされるおそれがあるためです</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>確認</strong>：iPhoneは「パスワード」アプリ、AndroidとChromeはGoogleのパスワード チェックアップで、使い回しを確認できます。</li>
              <li>・<strong>変更の順番</strong>：メール、LINEなどのSNS、お金を使うサービスから変えます。</li>
              <li>・<strong>定期的な変更は不要</strong>：総務省は、漏れた事実がなければ変更は必要ないと案内しています。</li>
            </ul>
          </div>

          <h2 className="section-title">学生の80.1％がパスワードを使い回しています</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">使い方</th>
                  <th className="p-3 text-left border-b-2 border-blue">割合</th>
                  <th className="p-3 text-left border-b-2 border-blue">人数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">すべて、またはほとんどで同じものを使っている</td>
                  <td className="p-3 text-left text-g700">34.4％</td>
                  <td className="p-3 text-left text-g700">156人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">一部で同じものを使っている</td>
                  <td className="p-3 text-left text-g700">45.7％</td>
                  <td className="p-3 text-left text-g700">207人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">サービスごとに異なるものを使っている</td>
                  <td className="p-3 text-left text-g700">11.7％</td>
                  <td className="p-3 text-left text-g700">記載なし</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">学生向けの「学割」アプリの利用者453人への調査です（2026年10月20日〜27日）。回答者は高校生が246人（54.3％）、大学生が134人、中学生が43人などで、小学生は含まれません。同じ調査で、情報の漏えいに「特に対策はしていない」と答えた人は24.3％でした。アプリの利用者への調査のため、全国の学生の平均を示すものではありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://prtimes.jp/main/html/rd/p/000000112.000033964.html", "株式会社パレンテ「ニュースで見る『情報漏洩』学生の意識調査」（学割アプリ・2026年11月16日）")}。『学割アプリ』のデータです（{CHECKED}）</p>
          <h2 className="section-title">使い回しが危険な理由</h2>
          <p className="text-sm text-g700 mb-3">サービスから流出したIDとパスワードの組み合わせを使い、ほかのサービスへのログインを試す攻撃が知られています。ゲームのアカウントのパスワードが漏れただけでも、同じパスワードを使うメールやSNSに入られるおそれがあります。総務省の事例集は、アカウントの乗っ取り、ポイントやアイテムの盗難、勝手な買い物、クラウドに保存した写真の盗み見などを被害の例に挙げています。</p>
          <p className="text-sm text-g700 mb-3">令和7年に検挙された、他人のIDとパスワードを使う不正アクセスは399件でした。手口の内訳は次のとおりです。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">手口（「その他」を除く上位5つ）</th>
                  <th className="p-3 text-left border-b-2 border-blue">令和6年</th>
                  <th className="p-3 text-left border-b-2 border-blue">令和7年</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">パスワードの設定・管理の甘さにつけ込む</td>
                  <td className="p-3 text-left text-g700">174件</td>
                  <td className="p-3 text-left text-g700">84件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">フィッシングサイトから入手する</td>
                  <td className="p-3 text-left text-g700">41件</td>
                  <td className="p-3 text-left text-g700">77件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">他人から入手する</td>
                  <td className="p-3 text-left text-g700">67件</td>
                  <td className="p-3 text-left text-g700">75件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">元従業員や知人など、知ることができた人が使う</td>
                  <td className="p-3 text-left text-g700">107件</td>
                  <td className="p-3 text-left text-g700">61件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">本人から聞き出す・のぞき見る</td>
                  <td className="p-3 text-left text-g700">51件</td>
                  <td className="p-3 text-left text-g700">35件</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">最も多いのは、設定や管理の甘さにつけ込む手口です。知人による犯行や、聞き出し・のぞき見も合わせて96件あります。「友だちにも教えない」という約束には、根拠があるといえます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/main_sosiki/cybersecurity/kokumin/security/business/staff/06/", "総務省 国民のためのサイバーセキュリティサイト「安全なパスワードの設定・管理」")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case13.html", "総務省 インターネットトラブル事例集（2026年版）事例13")}、{a("https://www.soumu.go.jp/main_content/001059979.pdf", "国家公安委員会・総務省・経済産業省「不正アクセス行為の発生状況」（令和8年3月公表）")} 表3-2。96件は当サイトの合計です（61＋35）（{CHECKED}）</p>
          <h2 className="section-title">使い回しを確認する方法</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">端末・サービス</th>
                  <th className="p-3 text-left border-b-2 border-blue">確認の手順</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone</td>
                  <td className="p-3 text-left text-g700">「パスワード」アプリを開き、「セキュリティ」をタップする。安全性が低いパスワードや、漏えいしたパスワードがあるアカウントが表示される</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Android・Chrome（Googleアカウント）</td>
                  <td className="p-3 text-left text-g700">passwords.google.com を開き、［パスワード チェックアップに移動］＞［パスワードを確認］を選ぶ。漏えい・使い回し・脆弱の3種類の結果が表示される</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">どちらも、端末やアカウントに保存されているパスワードが対象です。保存していないパスワードは表示されないため、子どもが使っているサービスを紙に書き出し、一緒に確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/guide/iphone/iphd5d8daf4f/ios", "Apple iPhoneユーザガイド「安全性の低いパスワードまたは侵害されたパスワードを変更する」")}、{a("https://support.google.com/accounts/answer/9457609?hl=ja", "Googleアカウント ヘルプ「不正使用されたパスワードを変更する」")}。書き出しは当サイトの提案です（{CHECKED}）</p>
          <h2 className="section-title">使い回さないパスワードの作り方</h2>
          <p className="text-sm text-g700 mb-3">IPAは、共通の「コアパスワード」に、サービスごとの短い文字を足す方法を紹介しています。</p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 好きなことから短いフレーズを決め、ローマ字にします。IPAの例は「テレビが大好き」→「terebigadaisuki」です。</li>
            <li>2. 一部を大文字や数字に変えます。IPAの例では「terebiGAdaisuki06」になります。</li>
            <li>3. サービスごとに違う短い文字を決め、前か後ろに足します。</li>
            <li>4. コアパスワードは暗記し、サービスごとの文字だけを紙などに記録します。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">記事に載っている例は、そのまま使わないでください。総務省は、名前・電話番号・生年月日、「password」のような英単語1つ、「abc123」のような並びを、危険なパスワードの例に挙げています。覚えることが難しい場合は、スマートフォンやブラウザのパスワード管理の機能を使う方法も勧めています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ipa.go.jp/security/anshin/attention/2016/mgdayori20160803.html", "IPA「不正ログイン被害の原因となるパスワードの使い回しはNG」")}、{a("https://www.soumu.go.jp/main_sosiki/cybersecurity/kokumin/security/business/staff/06/", "総務省 国民のためのサイバーセキュリティサイト「安全なパスワードの設定・管理」")}（{CHECKED}）</p>
          <h2 className="section-title">どのアカウントから変えるか</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">順番</th>
                  <th className="p-3 text-left border-b-2 border-blue">対象</th>
                  <th className="p-3 text-left border-b-2 border-blue">理由</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1</td>
                  <td className="p-3 text-left text-g700">メール、Apple Account、Googleアカウント</td>
                  <td className="p-3 text-left text-g700">ほかのサービスのパスワードの再設定に使われるため</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2</td>
                  <td className="p-3 text-left text-g700">LINEやInstagramなどのSNS</td>
                  <td className="p-3 text-left text-g700">友だちにも被害が広がるおそれがあるため</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">3</td>
                  <td className="p-3 text-left text-g700">ゲーム、通販、決済サービス</td>
                  <td className="p-3 text-left text-g700">課金や買い物に使われるおそれがあるため</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">4</td>
                  <td className="p-3 text-left text-g700">そのほかのサービス</td>
                  <td className="p-3 text-left text-g700">使っていないものは、退会も検討する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">あわせて、二段階認証（多要素認証）を設定すると、パスワードを知られてもログインされにくくなります。IPAは、主なサービスの設定方法へのリンクをまとめて掲載しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ipa.go.jp/security/anshin/measures/account_security.html", "IPA「不正ログイン対策特集ページ」")}。順番と理由は当サイトの見解です（{CHECKED}）</p>
          <h2 className="section-title">家庭での管理のしかた</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・保護者は子どものパスワードを把握しておき、友だちには教えない、という線引きを先に説明します。</li>
            <li>・「ゲームのアイテムをあげるから教えて」と言われても、教えないことを約束します。</li>
            <li>・他人のIDとパスワードでログインする行為は、不正アクセス禁止法の違反になります。友だちのアカウントに入らないことも一緒に伝えます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case13.html", "総務省 インターネットトラブル事例集（2026年版）事例13")}。1つ目と2つ目は当サイトの提案です（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.soumu.go.jp/main_sosiki/cybersecurity/kokumin/security/business/staff/06/", "総務省 国民のためのサイバーセキュリティサイト「安全なパスワードの設定・管理」")}、{a("https://www.ipa.go.jp/security/anshin/attention/2016/mgdayori20160803.html", "IPA「不正ログイン被害の原因となるパスワードの使い回しはNG」")}。2つ目の回答は当サイトの案内です（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/line-nottori/" className="btn-primary">LINEの乗っ取りの対処</Link>
              <Link href="/knowledge/sns-narisumashi/" className="btn-accent">SNSのなりすまし</Link>
              <Link href="/knowledge/smartphone-literacy/" className="btn-primary">スマホリテラシーとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
