import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "フェイクニュースの見分け方｜子どもと確認する4つの質問と、10代の40.9％が広めていた調査【2026年12月】",
  description:
    "フェイクニュースの見分け方を、総務省の教材の4つの確認項目で整理しています。10代が偽情報を広めた割合、拡散しなかった人がとった行動、AIで作られた画像への注意、家庭での練習方法、広めてしまったときの対応も掲載しています。",
  keywords: ["フェイクニュース 見分け方", "フェイクニュース 見分け方 子供", "偽情報 見分け方", "ファクトチェック やり方"],
};

const CHECKED = '2026年12月17日確認';

const faqData = [
  {
    q: "ファクトチェックとは何ですか？",
    a: "情報やニュースが事実に基づいているかを調べ、結果を公表する活動です。報道機関や非営利の団体などが行っています。結果は「正しい」「誤り」だけでなく、一部が不正確、根拠が不明などの段階に分かれています。",
  },
  {
    q: "AIで作られた画像は見分けられますか？",
    a: "見た目だけで確実に見分ける方法は、確認した公的資料には見当たりませんでした。発信した人、撮影された日時と場所、ほかの報道の有無を確認してください。",
  },
  {
    q: "検索結果の上に出る情報なら信じてよいですか？",
    a: "表示の順番は、正しさを保証するものではありません。発信元を開き、公的機関や報道機関など、責任を持って発信しているところの情報かどうかを確認してください。",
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

export default function FakeNewsMiwakekataPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "フェイクニュースの見分け方", datePublished: '2026-12-17', dateModified: '2026-12-17', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "フェイクニュースの見分け方" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">情報</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">フェイクニュースの見分け方｜子どもと確認する4つの質問</h1>
          <p className="text-g600 text-lg">偽の情報に子どもがだまされたり、広めたりしないための確認方法を、総務省の教材と調査で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">情報源・専門家・ほかの情報・画像の4つを確認し、分からなければ広めないことが基本です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>4つの質問</strong>：情報源はあるか、その分野の専門家か、ほかではどう言われているか、その画像は本物か。</li>
              <li>・<strong>10代の傾向</strong>：偽の情報に触れた10代の40.9％が、誰かに伝えていました。全年代で最も高い割合です。</li>
              <li>・<strong>大切な姿勢</strong>：「自分は見破れる」と思う人ほど、間違えやすい傾向があります。</li>
            </ul>
          </div>

          <h2 className="section-title">総務省の教材が示す4つの確認項目</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">確認すること</th>
                  <th className="p-3 text-left border-b-2 border-blue">見るポイント</th>
                  <th className="p-3 text-left border-b-2 border-blue">子どもへの聞き方（当サイト作成）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">情報源はあるか</td>
                  <td className="p-3 text-left text-g700">いつ、どこから発信されたか。根拠となる情報が今も残っているか</td>
                  <td className="p-3 text-left text-g700">「これ、最初に言ったのは誰？」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">その分野の専門家か</td>
                  <td className="p-3 text-left text-g700">必要な知識や資格があるか。関連する商品を売っていないか</td>
                  <td className="p-3 text-left text-g700">「この人は何に詳しい人？」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ほかではどう言われているか</td>
                  <td className="p-3 text-left text-g700">反対の意見や、誤りだと指摘する記事がないか</td>
                  <td className="p-3 text-left text-g700">「別のニュースでも言っている？」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">その画像は本物か</td>
                  <td className="p-3 text-left text-g700">AIで作られていないか。関係のない画像の使い回しではないか</td>
                  <td className="p-3 text-left text-g700">「この写真は、いつどこで撮ったもの？」</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">教材はさらに、知り合いの話だからという理由で信じていないか、表やグラフにおかしな点はないか、広めることで得をする人がいないか、ファクトチェックの結果はどうか、という4点も確認するよう勧めています。すべてを毎回調べることは難しいため、人に伝えたくなったときだけでも確認する習慣をつけると続けやすくなります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/special/nisegojouhou/", "総務省「インターネットとの向き合い方〜ニセ・誤情報にだまされないために〜第2版」")}。表の見るポイントは当サイトの要約です（{CHECKED}）</p>
          <h2 className="section-title">偽の情報に触れた10代の40.9％が、誰かに伝えていました</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年代</th>
                  <th className="p-3 text-left border-b-2 border-blue">偽・誤情報を正しいと思った割合</th>
                  <th className="p-3 text-left border-b-2 border-blue">誰かに伝えた割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">全体</td>
                  <td className="p-3 text-left text-g700">48.4％</td>
                  <td className="p-3 text-left text-g700">20.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">10代（15歳以上）</td>
                  <td className="p-3 text-left text-g700">51.4％</td>
                  <td className="p-3 text-left text-g700">40.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">20代</td>
                  <td className="p-3 text-left text-g700">52.3％</td>
                  <td className="p-3 text-left text-g700">25.6％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">30代</td>
                  <td className="p-3 text-left text-g700">46.7％</td>
                  <td className="p-3 text-left text-g700">28.1％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">40代</td>
                  <td className="p-3 text-left text-g700">46.1％</td>
                  <td className="p-3 text-left text-g700">25.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">50代</td>
                  <td className="p-3 text-left text-g700">42.4％</td>
                  <td className="p-3 text-left text-g700">10.8％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">総務省が2026年5月に行った調査です。「正しいと思った割合」は年代による差が小さい一方で、「伝えた割合」は10代が大きく上回りました。10代は、信じやすいというより、友だちや家族に伝えやすい年代といえます。そのため家庭では、見分ける練習に加えて、伝える前に止まる練習が役立ちます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/menu_news/s-news/01ryutsu05_02000193.html", "総務省「ICTリテラシーに係る実態調査の結果公表」（2026年7月14日）")}、{a("https://www.soumu.go.jp/main_content/001082043.pdf", "同 調査結果の概要")}。5頁。15歳以上の5,640人へのインターネット調査で、表は7件の偽・誤情報のうち1件以上を見聞きした1,984人の結果です。「伝えた」は家族や友人に話した場合も含みます。小中学生は対象に含まれません（{CHECKED}）</p>
          <h2 className="section-title">広めなかった人がとっていた行動</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">立ち止まったときの行動</th>
                  <th className="p-3 text-left border-b-2 border-blue">広めなかった人</th>
                  <th className="p-3 text-left border-b-2 border-blue">広めた人</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ウェブで検索した</td>
                  <td className="p-3 text-left text-g700">54.2％</td>
                  <td className="p-3 text-left text-g700">48.0％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">情報の参照元を確認した</td>
                  <td className="p-3 text-left text-g700">44.9％</td>
                  <td className="p-3 text-left text-g700">27.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">専門家の見解を確認した</td>
                  <td className="p-3 text-left text-g700">41.4％</td>
                  <td className="p-3 text-left text-g700">29.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">一度冷静に考えた</td>
                  <td className="p-3 text-left text-g700">37.9％</td>
                  <td className="p-3 text-left text-g700">22.7％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">差が大きかったのは、参照元の確認と、一度冷静に考えることでした。検索だけでは差が小さく、検索して出てきた情報の出どころまで見ることが大切だと読み取れます。広めなかった人の回答数は106人と少ないため、目安としてご覧ください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/main_content/001082043.pdf", "同 調査結果の概要")}。9頁。複数回答です（{CHECKED}）</p>
          <h2 className="section-title">「自分は見破れる」と思う人ほど注意が必要です</h2>
          <p className="text-sm text-g700 mb-3">同じ調査で、ディープフェイク（AIで作られた本物のような画像や動画）を「見破ることができる」と答えた人は、61.5％が情報についてのテスト5問に1問も正解できませんでした。回答者全体では39.5％です。見た目だけで偽物を見分けようとせず、「いつ、誰が出した画像か」を確認するほうが確実です。</p>
          <p className="text-sm text-g700 mb-3">総務省の教材は、「フェイクニュース」という言葉の意味は定まっていないとして、わざと作られた「ニセ情報」と、勘違いから広まる「誤情報」に分けて説明しています。友だちが送ってくる情報の多くは、悪意のない誤情報の場合があります。相手を責めずに「確認してみよう」と伝える言い方も、あわせて教えておくと安心です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/menu_news/s-news/01ryutsu05_02000193.html", "総務省「ICTリテラシーに係る実態調査の結果公表」（2026年7月14日）")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/special/nisegojouhou/", "総務省「インターネットとの向き合い方〜ニセ・誤情報にだまされないために〜第2版」")}（{CHECKED}）</p>
          <h2 className="section-title">家庭でできる練習</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 子どもが気になったニュースや動画を1つ選びます。</li>
            <li>2. 4つの質問を順番に確認し、分かったことを話します。</li>
            <li>3. 本当・うそ・まだ分からない、の3つから選びます。</li>
            <li>4. 「まだ分からない」ものは、人に送らないと決めます。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">災害のときは、助けを求める投稿や犯罪のうわさに、偽の情報が交じることがあります。避難の情報は、自治体や気象庁の公式ページで確認する、と先に決めておいてください。総務省は、ゲーム形式でICTリテラシーを学べる教材「リテプロ」も公開しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/special/nisegojouhou/", "総務省「インターネットとの向き合い方〜ニセ・誤情報にだまされないために〜第2版」")}、{a("https://ictliteracy-game.soumu.go.jp/", "総務省「リテプロ」")}。練習の手順は当サイトの提案です（{CHECKED}）</p>
          <h2 className="section-title">広めてしまったときの対応</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・投稿や共有を取り消し、送った相手に「間違いだった」と伝えます。</li>
            <li>・消す前に画面を保存し、いつ誰に送ったかを控えておきます。</li>
            <li>・特定の人を傷つける内容だった場合は、保護者が学校や相談窓口に連絡します。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">上記は当サイトの案内です。人の評判を傷つける情報は、広めただけでも責任を問われる場合があります。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/special/nisegojouhou/", "総務省「インターネットとの向き合い方〜ニセ・誤情報にだまされないために〜第2版」")}。2つ目と3つ目の回答は当サイトの案内です（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/filter-bubble/" className="btn-primary">おすすめ表示の仕組み</Link>
              <Link href="/knowledge/smartphone-literacy/" className="btn-accent">スマホリテラシーとは</Link>
              <Link href="/knowledge/sns-hibou-chushou/" className="btn-primary">SNSの誹謗中傷と責任</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
