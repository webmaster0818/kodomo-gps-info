import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "ロブロックスの年齢制限は何歳から？｜5〜8歳・9〜15歳・16歳以上で変わる遊べるゲームとチャットの条件を比較【2026年12月】",
  description:
    "ロブロックス（Roblox）の年齢制限を公式ヘルプで整理しています。5〜8歳・9〜15歳・16歳以上の違い、App StoreとGoogle Playの対象年齢、ゲームの区分、保護者が年齢別に設定できる項目も掲載しています。",
  keywords: ["ロブロックス 年齢制限", "ロブロックス 何歳から", "Roblox 年齢制限", "ロブロックス 対象年齢"],
};

const CHECKED = '2026年12月18日確認';

const faqData = [
  {
    q: "ロブロックスは小学生でも遊べますか？",
    a: "遊べます。小学生は、年齢によってRoblox Kids（5〜8歳）かRoblox Select（9〜15歳）になり、選ばれたゲームだけが表示されます。チャットには年齢確認と保護者の許可が必要です。",
  },
  {
    q: "年齢を高く登録するとどうなりますか？",
    a: "年齢確認をしない限り、16歳以上の年齢で登録しても、選ばれたゲームの外には出られず、チャットも使えません。年齢確認で登録と違う結果が出た場合は、確認後の年齢区分に変わります。",
  },
  {
    q: "年齢確認はどのように行いますか？",
    a: "顔の画像から年齢を推定する方法と、身分証明書を使う方法があります。身分証明書は13歳以上だけが使えます。Robloxは、顔の画像と動画を処理の後に削除すると説明しています。",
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

export default function RobloxNenreiSeigenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ロブロックスの年齢制限", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "ロブロックスの年齢制限" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">ゲーム</span>
            <span className="tag-pill bg-orange text-white">年齢制限</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ロブロックスの年齢制限｜年齢別に遊べるゲームと保護者の設定</h1>
          <p className="text-g600 text-lg">ロブロックス（Roblox）の年齢による違いを、公式ヘルプとアプリストアの表示で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">ロブロックスは5歳からの区分があり、5〜8歳、9〜15歳、16歳以上で、遊べるゲームとチャットの条件が変わります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>5〜8歳</strong>：刺激の少ないゲームだけを遊べます。チャットは、保護者が許可するまで使えません。</li>
              <li>・<strong>9〜15歳</strong>：選ばれたゲームだけを遊べます。12歳までは、チャットに保護者の許可が必要な機能があります。</li>
              <li>・<strong>16歳以上</strong>：18歳以上向けを除くゲームを遊べます。年齢確認が必要です。</li>
            </ul>
          </div>

          <h2 className="section-title">年齢別の違い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年齢</th>
                  <th className="p-3 text-left border-b-2 border-blue">アカウントの種類</th>
                  <th className="p-3 text-left border-b-2 border-blue">遊べるゲーム</th>
                  <th className="p-3 text-left border-b-2 border-blue">チャット</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">5〜8歳</td>
                  <td className="p-3 text-left text-g700">Roblox Kids</td>
                  <td className="p-3 text-left text-g700">「最小限」「軽度」の区分で、審査を通ったもの</td>
                  <td className="p-3 text-left text-g700">初期設定はオフ。年齢確認と、保護者の許可が必要</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">9〜12歳</td>
                  <td className="p-3 text-left text-g700">Roblox Select</td>
                  <td className="p-3 text-left text-g700">「中程度」までの区分で、審査を通ったもの</td>
                  <td className="p-3 text-left text-g700">年齢確認と、保護者の許可が必要</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">13〜15歳</td>
                  <td className="p-3 text-left text-g700">Roblox Select</td>
                  <td className="p-3 text-left text-g700">「中程度」までの区分で、審査を通ったもの</td>
                  <td className="p-3 text-left text-g700">年齢確認をすると、近い年齢の人などと使える</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">16〜17歳</td>
                  <td className="p-3 text-left text-g700">Roblox</td>
                  <td className="p-3 text-left text-g700">18歳以上向けを除くすべて</td>
                  <td className="p-3 text-left text-g700">年齢確認をすると使える</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">18歳以上</td>
                  <td className="p-3 text-left text-g700">Roblox</td>
                  <td className="p-3 text-left text-g700">すべて</td>
                  <td className="p-3 text-left text-g700">年齢確認をすると使える</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">年齢確認をしていない場合は、登録時に入力した生年月日で区分が決まります。9歳未満はRoblox Kids、9歳以上はRoblox Selectになり、どちらもチャットは使えません。16歳以上でも、年齢確認をしないと、選ばれたゲームの外には出られません。年齢の区切りと使える機能は、国や地域によって異なります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://en.help.roblox.com/hc/en-us/articles/48163847200532-What-are-Roblox-Kids-and-Roblox-Select", "Roblox ヘルプ「What are Roblox Kids and Roblox Select?」")}、{a("https://en.help.roblox.com/hc/en-us/articles/39143693116052-Understanding-Age-Checks-on-Roblox", "Roblox ヘルプ「Understanding Age Checks on Roblox」")}、{a("https://en.help.roblox.com/hc/en-us/articles/30428367965460-What-happens-as-my-child-or-teen-gets-older-on-Roblox", "Roblox ヘルプ「What happens as my child or teen gets older on Roblox?」")}。区分の日本語名は当サイトの訳です。公式ヘルプは英語です（{CHECKED}）</p>
          <h2 className="section-title">アプリストアの対象年齢とは別の基準です</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">表示する場所</th>
                  <th className="p-3 text-left border-b-2 border-blue">表示</th>
                  <th className="p-3 text-left border-b-2 border-blue">意味</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">App Store（日本）</td>
                  <td className="p-3 text-left text-g700">13＋</td>
                  <td className="p-3 text-left text-g700">Appleの基準による、アプリ全体の対象年齢</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Google Play（日本）</td>
                  <td className="p-3 text-left text-g700">12歳以上</td>
                  <td className="p-3 text-left text-g700">アプリ全体の対象年齢</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Robloxの中の区分</td>
                  <td className="p-3 text-left text-g700">5〜8歳・9〜15歳・16歳以上</td>
                  <td className="p-3 text-left text-g700">アカウントごとに、遊べるゲームとチャットを変えるための区分</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">ストアの表示は12歳以上・13歳以上ですが、Robloxには5〜8歳向けの区分もあります。スマホ側の機能でアプリを年齢によって制限していると、低年齢の子どもはインストールできないことがあります。許可する場合は、下の保護者の設定を先に済ませてください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://apps.apple.com/jp/app/roblox/id431946152", "App Store「Roblox」")}、{a("https://play.google.com/store/apps/details?id=com.roblox.client&hl=ja&gl=JP", "Google Play「Roblox」")}、{a("https://en.help.roblox.com/hc/en-us/articles/48163847200532-What-are-Roblox-Kids-and-Roblox-Select", "Roblox ヘルプ「What are Roblox Kids and Roblox Select?」")}。最後の2文は当サイトの案内です（{CHECKED}）</p>
          <h2 className="section-title">ゲームごとの区分</h2>
          <p className="text-sm text-g700 mb-3">Robloxのゲームは利用者が作るため、内容に差があります。ゲームの紹介ページで、次の区分を確認できます。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">区分（英語表記）</th>
                  <th className="p-3 text-left border-b-2 border-blue">含まれることがある内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">遊べる年齢</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">最小限（Minimal）</td>
                  <td className="p-3 text-left text-g700">たまに出る軽い暴力、現実的でない少量の血、軽い怖さ</td>
                  <td className="p-3 text-left text-g700">5歳から</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">軽度（Mild）</td>
                  <td className="p-3 text-left text-g700">繰り返し出る軽い暴力、現実的でない多めの血、軽い下品な冗談</td>
                  <td className="p-3 text-left text-g700">5歳から</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中程度（Moderate）</td>
                  <td className="p-3 text-left text-g700">中程度の暴力、現実的な少量の血、遊べない賭博の表現、中程度の怖さ</td>
                  <td className="p-3 text-left text-g700">9歳から</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">内容未確定（Content May Vary）</td>
                  <td className="p-3 text-left text-g700">制作者が詳しい質問票に答えていないもの</td>
                  <td className="p-3 text-left text-g700">16歳以上・年齢確認が必要</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">16＋</td>
                  <td className="p-3 text-left text-g700">社会・政治・宗教の敏感な話題、交流が中心のゲームなど</td>
                  <td className="p-3 text-left text-g700">16歳以上・年齢確認が必要</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">制限付き（Restricted）</td>
                  <td className="p-3 text-left text-g700">強い暴力、現実的な多量の血、恋愛の表現、酒、強い言葉など</td>
                  <td className="p-3 text-left text-g700">18歳以上・年齢確認が必要</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">敏感な話題のゲームは、保護者が許可すると年齢にかかわらず遊べます。反対に、区分が合っていても、Roblox KidsやRoblox Selectの審査を通っていないゲームは、初期設定では遊べません。</p>
          <p className="text-sm text-g700 mb-3">Robloxは、国ごとの審査機関の基準を使う仕組み（IARC）を2027年1月から順に導入するとしています。最初はオーストラリアで、日本での時期は記載がありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://en.help.roblox.com/hc/en-us/articles/8862768451604-Content-Maturity-Ratings", "Roblox ヘルプ「Content Maturity Ratings」")}、{a("https://en.help.roblox.com/hc/en-us/articles/48163847200532-What-are-Roblox-Kids-and-Roblox-Select", "Roblox ヘルプ「What are Roblox Kids and Roblox Select?」")}。区分の日本語名は当サイトの訳です（{CHECKED}）</p>
          <h2 className="section-title">保護者が設定できることと、変わる年齢</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">設定</th>
                  <th className="p-3 text-left border-b-2 border-blue">12歳まで</th>
                  <th className="p-3 text-left border-b-2 border-blue">13〜15歳</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">遊べるゲームの区分</td>
                  <td className="p-3 text-left text-g700">保護者が設定する</td>
                  <td className="p-3 text-left text-g700">特定のゲームの許可・ブロックは、保護者が続けられる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">チャット</td>
                  <td className="p-3 text-left text-g700">保護者が設定する</td>
                  <td className="p-3 text-left text-g700">ダイレクトチャットの設定は、保護者が続けられる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1日の利用時間</td>
                  <td className="p-3 text-left text-g700">保護者が15分単位で上限を決める</td>
                  <td className="p-3 text-left text-g700">本人が管理する。保護者は時間を見られる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">課金の上限</td>
                  <td className="p-3 text-left text-g700">保護者が月の上限を決める</td>
                  <td className="p-3 text-left text-g700">上限は使えなくなる。課金の通知は受け取れる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">利用者のブロック</td>
                  <td className="p-3 text-left text-g700">保護者が設定する</td>
                  <td className="p-3 text-left text-g700">本人が管理する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">13歳になると、利用時間の上限と課金の上限を保護者が決められなくなります。13歳の誕生日の前に、使う時間と金額の約束を決め直してください。課金は、AppleやGoogle Playの承認の設定で止めることもできます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://en.help.roblox.com/hc/en-us/articles/30428367965460-What-happens-as-my-child-or-teen-gets-older-on-Roblox", "Roblox ヘルプ「What happens as my child or teen gets older on Roblox?」")}、{a("https://en.help.roblox.com/hc/en-us/articles/30428310121620-Parental-Controls-Overview", "Roblox ヘルプ「Parental Controls Overview」")}。最後の2文は当サイトの提案です（{CHECKED}）</p>
          <h2 className="section-title">保護者の設定を始める手順</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 子どものアカウントで、正しい生年月日が登録されているかを確認します。</li>
            <li>2. 子どもの画面で［設定］＞［保護者による管理］を開き、［保護者を追加］を選びます。</li>
            <li>3. 保護者が、身分証明書かクレジットカードなどで年齢を確認します。</li>
            <li>4. リンクに同意すると、保護者の端末から設定を変えられるようになります。</li>
            <li>5. ［コンテンツの制限］で区分を選び、遊ばせたくないゲームをブロックします。</li>
            <li>6. ［支払いの制限］で、月の上限を入力します。</li>
          </ol>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・保護者のアカウントを作らず、子どもの端末で設定する「保護者モード」もあります。順に提供されているため、まだ使えない場合があります。</li>
            <li>・月の上限は、ギフトカードの利用には効きません。一部のゲーム機にも適用されないことがあります。</li>
            <li>・生年月日を誤って登録した場合、リンクした保護者が直せるのは1回だけです。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://en.help.roblox.com/hc/en-us/articles/30428321333140-Parents-How-to-Link-Your-Account", "Roblox ヘルプ「Parents: How to Link Your Account」")}、{a("https://en.help.roblox.com/hc/en-us/articles/30428310121620-Parental-Controls-Overview", "Roblox ヘルプ「Parental Controls Overview」")}、{a("https://en.help.roblox.com/hc/en-us/articles/4409125091348-Monthly-Spending-Limits", "Roblox ヘルプ「Monthly Spending Limits」")}、{a("https://en.help.roblox.com/hc/en-us/articles/30428248050068-Parental-Controls-FAQ", "Roblox ヘルプ「Parental Controls FAQ」")}、{a("https://en.help.roblox.com/hc/en-us/articles/39143693116052-Understanding-Age-Checks-on-Roblox", "Roblox ヘルプ「Understanding Age Checks on Roblox」")}。メニュー名は英語のヘルプを当サイトが訳したもので、日本語の画面とは異なる場合があります（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://en.help.roblox.com/hc/en-us/articles/48163847200532-What-are-Roblox-Kids-and-Roblox-Select", "Roblox ヘルプ「What are Roblox Kids and Roblox Select?」")}、{a("https://en.help.roblox.com/hc/en-us/articles/39143693116052-Understanding-Age-Checks-on-Roblox", "Roblox ヘルプ「Understanding Age Checks on Roblox」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/online-game-kiken/" className="btn-primary">オンラインゲームの危険性</Link>
              <Link href="/knowledge/kodomo-kakin-henkin/" className="btn-accent">子どもの課金の返金</Link>
              <Link href="/knowledge/parental-control/" className="btn-primary">ペアレンタルコントロール</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
