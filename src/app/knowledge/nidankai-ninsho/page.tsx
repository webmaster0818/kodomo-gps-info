import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "二段階認証とは？｜二要素認証との違いを表で比較・子どものスマホで設定する順番とApple／Google／Instagramの手順【2026年12月】",
  description:
    "二段階認証の意味と、二要素認証・多要素認証との違いを総務省とIPAの資料で整理しています。Apple・Google・Instagram・X・Robloxの設定手順、子どものアカウントで注意する点、認証コードを教えない約束も掲載しています。",
  keywords: ["二段階認証 とは", "二段階認証 二要素認証 違い", "二段階認証 設定", "二段階認証 子供"],
};

const CHECKED = '2026年12月18日確認';

const faqData = [
  {
    q: "二段階認証を設定すれば、パスワードは簡単でもよいですか？",
    a: "よくありません。IPAは、まずパスワードを長く複雑にして使い回さないことが重要で、一歩進んだ対策として多要素認証の設定を勧めると説明しています。両方を組み合わせてください。",
  },
  {
    q: "認証コードが届かないときはどうすればよいですか？",
    a: "届け先の電話番号やメールアドレスが古くないか、迷惑メールのフォルダに入っていないかを確認します。Robloxは、メールで届くコードの有効期限を15分と案内しています。期限が切れた場合は、コードを再送してください。",
  },
  {
    q: "毎回コードを入力する必要がありますか？",
    a: "サービスによって違います。Apple Accountは、一度サインインした端末では、完全にサインアウトしたり端末を消去したりしない限り、再びコードを求めないと説明しています。",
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

export default function NidankaiNinshoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "二段階認証とは", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "二段階認証とは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">セキュリティ</span>
            <span className="tag-pill bg-orange text-white">スマホ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">二段階認証とは｜二要素認証との違いと、子どものアカウントの設定方法</h1>
          <p className="text-g600 text-lg">二段階認証の意味と設定の手順を、総務省・IPAの資料と各サービスの公式ヘルプで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">二段階認証とは、パスワードを入れた後に、もう一度別の方法で本人かどうかを確かめる仕組みです</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>効果</strong>：パスワードを知られても、2つ目の確認を通らなければログインされにくくなります。</li>
              <li>・<strong>設定する順番</strong>：Apple AccountとGoogleアカウント、SNS、ゲームの順に設定します。</li>
              <li>・<strong>守ること</strong>：届いた認証コードは、友だちにも、サービスの担当者を名乗る人にも教えません。</li>
            </ul>
          </div>

          <h2 className="section-title">二段階認証・二要素認証・多要素認証の違い</h2>
          <p className="text-sm text-g700 mb-3">認証に使う情報は、大きく3種類あります。覚えているもの（記憶情報）、持っているもの（所持情報）、体の特徴（生体情報）です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">呼び方</th>
                  <th className="p-3 text-left border-b-2 border-blue">意味</th>
                  <th className="p-3 text-left border-b-2 border-blue">例</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">二段階認証</td>
                  <td className="p-3 text-left text-g700">確認を2回行う。同じ種類の情報を2回使う場合も含む</td>
                  <td className="p-3 text-left text-g700">パスワード＋秘密の質問（どちらも記憶情報）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">二要素認証</td>
                  <td className="p-3 text-left text-g700">違う種類の情報を2つ使う</td>
                  <td className="p-3 text-left text-g700">パスワード＋スマホの認証アプリの数字（記憶情報＋所持情報）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">多要素認証</td>
                  <td className="p-3 text-left text-g700">違う種類の情報を2つ以上使う</td>
                  <td className="p-3 text-left text-g700">パスワード＋認証アプリ、パスワード＋指紋や顔など</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">総務省の子ども向けの解説は、違う種類を組み合わせる多要素認証のほうが、安全性がいっそう高まるとしています。サービスによって「二段階認証」「2ファクタ認証」「2要素認証」と呼び方は違います。選べる場合は、秘密の質問ではなく、認証アプリやスマホへの通知を選んでください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/hakusho-kids/safety/prepare/security/security_03.html", "総務省 情報通信白書 for Kids「2段階認証や多要素認証でセキュリティを高めよう」")}、{a("https://www.ipa.go.jp/security/anshin/measures/account_security.html", "IPA「不正ログイン対策特集ページ」")}。選び方は当サイトの見解です（{CHECKED}）</p>
          <h2 className="section-title">二段階認証が必要な理由</h2>
          <p className="text-sm text-g700 mb-3">令和7年に検挙された、他人のIDとパスワードを使う不正アクセスは399件でした。このうち77件は、フィッシングサイトから入手したパスワードが使われています。前の年の41件から増えました。パスワードを長くしても、偽の画面に自分で入力してしまうと相手に伝わります。2つ目の確認があれば、パスワードだけではログインできません。</p>
          <p className="text-sm text-g700 mb-3">ただし、二段階認証も万全ではありません。フィッシング対策協議会は、認証コードやワンタイムパスワードの入力を求められたときは、本当に必要な手続きかを一度立ち止まって確認するよう呼びかけています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/main_content/001059979.pdf", "国家公安委員会・総務省・経済産業省「不正アクセス行為の発生状況」（令和8年3月公表）")}、{a("https://www.antiphishing.jp/report/monthly/202610.html", "フィッシング対策協議会「2026/10 フィッシング報告状況」")}（{CHECKED}）</p>
          <h2 className="section-title">サービスごとの設定手順</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">サービス</th>
                  <th className="p-3 text-left border-b-2 border-blue">設定の場所</th>
                  <th className="p-3 text-left border-b-2 border-blue">2つ目の確認の方法</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Apple Account</td>
                  <td className="p-3 text-left text-g700">設定＞［ユーザ名］＞「サインインとセキュリティ」。多くのアカウントでは、すでに有効になっている</td>
                  <td className="p-3 text-left text-g700">信頼済みのデバイスや電話番号に届く6桁のコード</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Googleアカウント</td>
                  <td className="p-3 text-left text-g700">Googleアカウント＞［セキュリティとログイン］＞［2段階認証プロセスを有効にする］</td>
                  <td className="p-3 text-left text-g700">スマホへの通知、認証アプリ、セキュリティキーなど</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Instagram</td>
                  <td className="p-3 text-left text-g700">設定＞アカウントセンター＞［パスワードとセキュリティ］＞［二段階認証］</td>
                  <td className="p-3 text-left text-g700">認証アプリ（推奨）、SMS、WhatsApp</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">X</td>
                  <td className="p-3 text-left text-g700">設定とプライバシー＞［アカウント］＞［セキュリティ］＞［2要素認証］</td>
                  <td className="p-3 text-left text-g700">ショートメール、認証アプリ、セキュリティキー</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Roblox</td>
                  <td className="p-3 text-left text-g700">設定＞セキュリティのタブ。確認済みのメールアドレスが必要</td>
                  <td className="p-3 text-left text-g700">メール、認証アプリなど</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">Googleは、パスキー（指紋・顔・画面ロックを使うログイン方法）を使うと、2つ目の確認が省略されると説明しています。パスキーは端末の持ち主であることを確かめるため、パスワードのように人に教えてしまう心配が少ない方法です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/102660", "Apple「Apple Accountの2ファクタ認証」")}、{a("https://support.google.com/accounts/answer/185839?hl=ja", "Google アカウント ヘルプ「2段階認証プロセスを有効にする」")}、{a("https://www.facebook.com/help/instagram/566810106808145", "Instagram ヘルプ「二段階認証でMetaアカウントの安全を確保する」")}、{a("https://help.x.com/ja/managing-your-account/two-factor-authentication", "X ヘルプ「2要素認証を使用する方法」")}、{a("https://en.help.roblox.com/hc/en-us/articles/212459863-Add-2-Step-Verification-to-Your-Account", "Roblox ヘルプ「Add 2-Step Verification to Your Account」（英語）")}。画面の名称は、アプリの更新で変わることがあります（{CHECKED}）</p>
          <h2 className="section-title">子どものアカウントで設定するときの注意点</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>コードの届け先</strong>：子どもがスマホを持っていない場合は、保護者の電話番号やメールアドレスを届け先にします。</li>
            <li>・<strong>機種変更の前</strong>：古いスマホを手放す前に、届け先の電話番号と認証アプリを新しいスマホに移します。</li>
            <li>・<strong>予備のコード</strong>：Xは、登録のときに表示されるバックアップコードを保存するよう勧めています。紙に書き、保護者が保管してください。</li>
            <li>・<strong>Appleの解除</strong>：Apple Accountを作ったときから2ファクタ認証を使っている場合は、解除できません。</li>
            <li>・<strong>電話番号の反映</strong>：Googleは、追加した電話番号を信頼できる番号として確認するまでに、最長で7日かかることがあるとしています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.x.com/ja/managing-your-account/two-factor-authentication", "X ヘルプ「2要素認証を使用する方法」")}、{a("https://support.apple.com/ja-jp/102660", "Apple「Apple Accountの2ファクタ認証」")}、{a("https://support.google.com/accounts/answer/185839?hl=ja", "Google アカウント ヘルプ「2段階認証プロセスを有効にする」")}。1つ目と2つ目は当サイトの提案です（{CHECKED}）</p>
          <h2 className="section-title">家庭で決めておく約束</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・認証コードは、誰に聞かれても教えません。友だちのアカウントから頼まれた場合も同じです。</li>
            <li>・自分がログインしていないのにコードや通知が届いたら、承認せずに保護者に知らせます。Googleの通知では［いいえ］を選ぶと、ログインを止められます。</li>
            <li>・覚えのない通知が続くときは、公式のアプリからパスワードを変更します。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/accounts/answer/185839?hl=ja", "Google アカウント ヘルプ「2段階認証プロセスを有効にする」")}。約束の内容は当サイトの提案です（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.ipa.go.jp/security/anshin/measures/account_security.html", "IPA「不正ログイン対策特集ページ」")}、{a("https://support.apple.com/ja-jp/102660", "Apple「Apple Accountの2ファクタ認証」")}、{a("https://en.help.roblox.com/hc/en-us/articles/360000350706-Troubleshooting-2-Step-Verification", "Roblox ヘルプ「Troubleshooting 2-Step Verification」（英語）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/password-tsukaimawashi/" className="btn-primary">パスワードの使い回し</Link>
              <Link href="/knowledge/phishing-miwakekata/" className="btn-accent">フィッシング詐欺の見分け方</Link>
              <Link href="/knowledge/line-nottori/" className="btn-primary">LINEの乗っ取りの対処</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
