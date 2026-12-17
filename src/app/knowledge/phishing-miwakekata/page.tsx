import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "フィッシング詐欺の見分け方｜見た目では判別できない4つの理由と、子どもでも守れる「リンクを開かない」確認手順【2026年12月】",
  description:
    "フィッシング詐欺の見分け方を、フィッシング対策協議会と警察庁の資料で整理しています。差出人やURLで判別が難しい理由、文面の例、子どもでも守れる確認の手順、2026年の月別の報告件数、入力した後の対処も掲載しています。",
  keywords: ["フィッシング詐欺 見分け方", "フィッシングメール 見分け方", "フィッシング SMS 見分け方", "フィッシング詐欺 子供"],
};

const CHECKED = '2026年12月18日確認';

const faqData = [
  {
    q: "リンクを開いただけで被害に遭いますか？",
    a: "警察庁は、偽サイトでIDやパスワードを入力したり、不正なアプリを入れたりした事例を紹介しています。開いただけの場合は、入力せずに画面を閉じてください。OSやアプリの弱点が悪用されることもあるため、最新の状態に更新しておくことも大切です。",
  },
  {
    q: "本物のメールかどうかを、送信元に電話して確かめてもよいですか？",
    a: "メールに書かれた電話番号は使わないでください。公式サイトやカードの裏面など、自分で調べた番号に連絡します。",
  },
  {
    q: "小学生にはどのように教えればよいですか？",
    a: "「見分ける」ことより、「リンクは開かずに保護者に見せる」という約束を先に決めるほうが実行しやすいと当サイトは考えています。総務省の事例集も、アクセスする前に必ず公式サイトで確認するよう案内しています。",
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

export default function PhishingMiwakekataPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "フィッシング詐欺の見分け方", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "フィッシング詐欺の見分け方" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">セキュリティ</span>
            <span className="tag-pill bg-orange text-white">トラブル</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">フィッシング詐欺の見分け方｜子どもでも守れる確認の手順</h1>
          <p className="text-g600 text-lg">フィッシング詐欺のメールやSMSの見分け方と確認の手順を、フィッシング対策協議会・警察庁などの資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">見た目だけで本物かどうかを見分けることは、非常に困難です。メールやSMSのリンクは開かず、いつものアプリから確認してください</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>見た目は手がかりになりません</strong>：差出人・日本語の自然さ・鍵マーク・画面のデザインは、どれも本物そっくりにできます。</li>
              <li>・<strong>確認の方法</strong>：公式アプリか、登録済みのブックマークから開き、同じお知らせが出ているかを見ます。</li>
              <li>・<strong>入力してしまったとき</strong>：すぐにパスワードを変え、カード会社や銀行に連絡します。</li>
            </ul>
          </div>

          <h2 className="section-title">見た目で見分けられない4つの理由</h2>
          <p className="text-sm text-g700 mb-3">フィッシング対策協議会は、「見分け方のコツはありますか」という質問に対し、本物と見分けがつかないことが多く、判別は非常に困難だと回答しています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">見分けに使われがちな点</th>
                  <th className="p-3 text-left border-b-2 border-blue">あてにならない理由</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">差出人の名前・メールアドレス</td>
                  <td className="p-3 text-left text-g700">本物と同じ表記に偽装することは簡単である</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">日本語の不自然さ</td>
                  <td className="p-3 text-left text-g700">正規のメールの複製や、AIで作った自然な日本語が使われる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">URLの鍵マーク</td>
                  <td className="p-3 text-left text-g700">偽サイトでも証明書を簡単に取得でき、鍵マークが表示されることがある</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">サイトの見た目</td>
                  <td className="p-3 text-left text-g700">本物のサイトは簡単に複製できる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">2026年10月に協議会の調査用メールアドレスに届いたフィッシングメールでは、約30.6％が、実在するサービスのメールアドレスを使った「なりすまし」でした。差出人のアドレスが本物と同じでも、安全とはいえません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.antiphishing.jp/consumer/abt_phishing.html", "フィッシング対策協議会「フィッシングとは」")}、{a("https://www.antiphishing.jp/report/monthly/202610.html", "フィッシング対策協議会「2026/10 フィッシング報告状況」")}（{CHECKED}）</p>
          <h2 className="section-title">疑ったほうがよい文面の例</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">名乗る相手</th>
                  <th className="p-3 text-left border-b-2 border-blue">文面の例</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">宅配業者</td>
                  <td className="p-3 text-left text-g700">荷物を届けに来たが不在だったため持ち帰った、という知らせ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">通販サイト</td>
                  <td className="p-3 text-left text-g700">不正なログインが確認されたため、アカウントをロックしたという知らせ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">クレジットカード会社</td>
                  <td className="p-3 text-left text-g700">カード情報の確認や、期限切れを知らせるもの</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">銀行</td>
                  <td className="p-3 text-left text-g700">「重要なお知らせ」という件名のメール</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">官公庁</td>
                  <td className="p-3 text-left text-g700">申告の参考になる情報を格納した、という知らせ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">電気・ガス・水道</td>
                  <td className="p-3 text-left text-g700">料金が未納になっているという知らせ</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">共通するのは、「至急」「失効します」などと急がせて、リンクを開かせようとする点です。2026年10月の報告では、国税庁をかたるものが約26.1％で最も多く、Amazonをかたるものが約16.4％で続きました。SMSから誘導する手口の報告も増える傾向にあります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/cyber/countermeasures/phishing.html", "警察庁「フィッシング対策」")}、{a("https://www.antiphishing.jp/report/monthly/202610.html", "フィッシング対策協議会「2026/10 フィッシング報告状況」")}（{CHECKED}）</p>
          <h2 className="section-title">子どもでも守れる確認の手順</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. メールやSMSのリンクは開きません。</li>
            <li>2. いつも使っている公式アプリか、ブックマークした公式サイトを自分で開きます。</li>
            <li>3. 同じお知らせがアプリやサイトに出ているかを確認します。出ていなければ、メールを削除します。</li>
            <li>4. 判断に迷うときは、画面を保護者に見せます。返信や電話はしません。</li>
            <li>5. アプリのインストールを求められたら、画面を閉じます。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">パスワードの自動入力も手がかりになります。パスワードの管理機能は、登録した本物のサイトとドメイン名が違う偽サイトでは、通常はIDとパスワードを自動で入力しません。いつも自動で入る画面で入らないときは、入力をやめてください。</p>
          <p className="text-sm text-g700 mb-3">フィッシング対策協議会は、思い込んでいるとき、急いでいるとき、疲れているときに被害に遭いやすいとしています。通販で買い物をした直後に届く宅配業者のSMSは、その例です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.antiphishing.jp/consumer/abt_phishing.html", "フィッシング対策協議会「フィッシングとは」")}、{a("https://www.antiphishing.jp/report/monthly/202610.html", "フィッシング対策協議会「2026/10 フィッシング報告状況」")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case15.html", "総務省 インターネットトラブル事例集「事例15 個人情報の再設定など不安をあおるメールに要注意！」")}。手順は当サイトが整理したものです（{CHECKED}）</p>
          <h2 className="section-title">2026年の報告件数は10か月で約109万件です</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">月</th>
                  <th className="p-3 text-left border-b-2 border-blue">報告件数</th>
                  <th className="p-3 text-left border-b-2 border-blue">月</th>
                  <th className="p-3 text-left border-b-2 border-blue">報告件数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1月</td>
                  <td className="p-3 text-left text-g700">202,350件</td>
                  <td className="p-3 text-left text-g700">6月</td>
                  <td className="p-3 text-left text-g700">72,370件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2月</td>
                  <td className="p-3 text-left text-g700">57,096件</td>
                  <td className="p-3 text-left text-g700">7月</td>
                  <td className="p-3 text-left text-g700">66,119件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">3月</td>
                  <td className="p-3 text-left text-g700">122,381件</td>
                  <td className="p-3 text-left text-g700">8月</td>
                  <td className="p-3 text-left text-g700">82,338件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">4月</td>
                  <td className="p-3 text-left text-g700">151,112件</td>
                  <td className="p-3 text-left text-g700">9月</td>
                  <td className="p-3 text-left text-g700">94,661件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">5月</td>
                  <td className="p-3 text-left text-g700">126,061件</td>
                  <td className="p-3 text-left text-g700">10月</td>
                  <td className="p-3 text-left text-g700">116,580件</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">10か月の合計は1,091,068件です。月によって3倍以上の差がありますが、8月から10月までは3か月続けて増えています。この件数は協議会に寄せられた報告の数で、被害の件数ではありません。子どもに届いた件数の内訳は公表されていません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.antiphishing.jp/report/monthly/", "フィッシング対策協議会「月次報告書」（2026年1月〜10月の各月）")}。合計と比較は当サイトの計算です（{CHECKED}）</p>
          <h2 className="section-title">開いてしまった・入力してしまったときの対処</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">状況</th>
                  <th className="p-3 text-left border-b-2 border-blue">すること</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">リンクを開いただけ</td>
                  <td className="p-3 text-left text-g700">何も入力せずに画面を閉じる。アプリを入れるよう求められても応じない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">IDとパスワードを入力した</td>
                  <td className="p-3 text-left text-g700">公式アプリからパスワードを変える。同じパスワードを使うほかのサービスも、すべて変える</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">カード番号を入力した</td>
                  <td className="p-3 text-left text-g700">カード会社に連絡する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">銀行の情報を入力した</td>
                  <td className="p-3 text-left text-g700">銀行に連絡する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">アプリを入れてしまった</td>
                  <td className="p-3 text-left text-g700">登録した電話番号に、同じ内容のSMSが大量に送られることがある。通信を切り、携帯電話会社の窓口に相談する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">被害に遭った場合は、最寄りの警察署か、警察庁のオンライン受付窓口に相談します。偽サイトを見つけただけの場合は、インターネット・ホットラインセンターの「フィッシング110番」に通報できます。子どもには、入力してしまっても叱らないことを先に伝えておくと、早く打ち明けやすくなります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/cyber/countermeasures/phishing.html", "警察庁「フィッシング対策」")}。1行目と、通信を切る・携帯電話会社に相談するという対処、最後の一文は当サイトの案内です（{CHECKED}）</p>
          <h2 className="section-title">被害を減らすための設定</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・携帯電話会社の迷惑メッセージブロックを使い、不審なSMSを届きにくくします。</li>
            <li>・よく使う公式サイトを、子どものスマホのブックマークに登録しておきます。</li>
            <li>・サービスごとに違うパスワードにします。</li>
            <li>・パスキーや多要素認証を使えるサービスでは、設定しておきます。</li>
            <li>・OSとアプリを新しい状態に保ちます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/cyber/countermeasures/phishing.html", "警察庁「フィッシング対策」")}、{a("https://www.antiphishing.jp/report/monthly/202610.html", "フィッシング対策協議会「2026/10 フィッシング報告状況」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.npa.go.jp/bureau/cyber/countermeasures/phishing.html", "警察庁「フィッシング対策」")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case15.html", "総務省 インターネットトラブル事例集「事例15 個人情報の再設定など不安をあおるメールに要注意！」")}。2つ目の回答は当サイトの案内です（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/nise-site-miwakekata/" className="btn-primary">偽サイトの見分け方</Link>
              <Link href="/knowledge/nidankai-ninsho/" className="btn-accent">二段階認証とは</Link>
              <Link href="/knowledge/one-click-sagi/" className="btn-primary">ワンクリック詐欺の対処</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
