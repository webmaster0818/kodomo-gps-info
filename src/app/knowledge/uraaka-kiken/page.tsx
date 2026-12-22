import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "裏垢の危険性｜子どもの裏アカウントで注意したい4つの点・中高生が持つ理由と割合・保護者が気づいたときの対応【2026年12月】",
  description:
    "裏垢（裏アカウント）の危険性を、警察庁の統計・総務省の事例集・民間調査で整理しました。中高生が持つ理由で最も多いのは「知られたくない感情を言えるから」です。鍵付きでも防げないことと、保護者が気づいたときの対応も説明します。",
  keywords: ["裏垢 危険", "裏アカ 危険性", "裏垢 中学生", "裏アカウント 保護者"],
};

const CHECKED = '2026年12月22日確認';

const faqData = [
  {
    q: "裏垢を持つことは違法ですか？",
    a: "別のアカウントを持つことを禁じる法律は見当たりません。ただし、特定の人の名誉を傷つける投稿や、他人になりすます行為は、普段のアカウントと同じように責任を問われることがあります。サービスごとの年齢条件や規約も守る必要があります。",
  },
  {
    q: "匿名の裏垢なら、誰が書いたか分かりませんか？",
    a: "分からないとは限りません。権利を侵害された人は、情報流通プラットフォーム対処法の条件を満たす場合に、投稿者の情報の開示を事業者に請求できます。写真や文章の手がかりから、周囲の人に気づかれることもあります。",
  },
  {
    q: "保護者が裏垢を探してもよいですか？",
    a: "お子さまの年齢や状況によって判断が分かれます。無断で探すと信頼関係に影響する場合があるため、日ごろから見守りの範囲を話し合っておくことをおすすめします。脅迫や誘い出しなど、危険が疑われるときは安全の確保を優先してください。",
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

export default function UraakaKikenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "裏垢の危険性", datePublished: '2026-12-22', dateModified: '2026-12-22', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "裏垢の危険性" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">中高生</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">裏垢の危険性と、子どもの裏アカウントに気づいたときの対応</h1>
          <p className="text-g600 text-lg">子どもの裏アカウントについて、公的な統計と調査で分かることと、家庭での対応をまとめました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">問題は「裏垢があること」より「誰に何を見せているか」です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・SNSがきっかけの被害にあった18歳未満は令和7年に1,566人で、74.2％は本人が最初に投稿していました。</li>
              <li>・鍵付きにしても、承認した相手による保存や転載は防げません。</li>
              <li>・気づいたときは、削除を迫る前に「知らない相手・写真・個人が分かる投稿」の3点を確認します。</li>
            </ul>
          </div>

          <h2 className="section-title">裏垢とは</h2>
          <p className="text-sm text-g700 mb-3">裏垢（裏アカ・裏アカウント）は、家族や友人に知らせている普段のアカウントとは別に、存在を知らせずに使うSNSのアカウントを指す言葉です。国の機関による定義は、当サイトでは見当たりませんでした。趣味専用のアカウントのように、危険とはいえない使い方も含まれます。</p>
          <p className="text-sm text-g700 mb-3">確認したいのは、アカウントの数ではなく、誰に見られる状態で何を投稿しているかです。</p>
          <h2 className="section-title">裏垢を持つ割合：女子高校生で69.9％（2019年の調査）</h2>
          <p className="text-sm text-g700 mb-3">フィルタリング会社のデジタルアーツが2019年4月に、携帯電話やスマートフォンを持つ10〜18歳618人に行った調査の結果です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">区分</th>
                  <th className="p-3 text-left border-b-2 border-blue">裏アカウントを持っている割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">全体</td>
                  <td className="p-3 text-left text-g700">39.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">高校生（女子）</td>
                  <td className="p-3 text-left text-g700">69.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">高校生（男子）</td>
                  <td className="p-3 text-left text-g700">46.6％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中学生（女子）</td>
                  <td className="p-3 text-left text-g700">41.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中学生（男子）</td>
                  <td className="p-3 text-left text-g700">29.1％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学生（女子）</td>
                  <td className="p-3 text-left text-g700">21.4％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学生（男子）</td>
                  <td className="p-3 text-left text-g700">31.1％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">7年以上前の民間調査のため、現在の割合としては扱えません。同じ条件の新しい調査や、国による調査は見当たりませんでした。割合は「1つ〜2つ」と「3つ以上」を当サイトで合計しています。</p>
          <p className="text-sm text-g700 mb-3">持っている理由で最も多かったのは「顔のわかる相手に知られたくない感情や言いたいことが言えるから」で、全体の40.1％でした。投稿などの内容は「趣味、好きな芸能人・アーティストなどの情報」が47.0％で最多です。悪いことに使うためではなく、本音や趣味の置き場所として使う子どもが多いことが分かります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.daj.jp/company/release/data/2019/052401_reference.pdf", "デジタルアーツ 第12回 未成年者の携帯電話・スマートフォン利用実態調査（PDF）")}、{a("https://www.daj.jp/company/release/common/data/2019/052401.pdf", "同 発表資料（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">裏垢で注意したい4つの危険</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">危険</th>
                  <th className="p-3 text-left border-b-2 border-blue">根拠になる資料</th>
                  <th className="p-3 text-left border-b-2 border-blue">確認したいこと</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">知らない相手とつながる</td>
                  <td className="p-3 text-left text-g700">SNSがきっかけで犯罪の被害にあった18歳未満は、令和7年に1,566人。うち1,162人（74.2％）は子ども本人が最初に投稿していた</td>
                  <td className="p-3 text-left text-g700">フォロワーに会ったことのない人がいるか</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">写真を求められる</td>
                  <td className="p-3 text-left text-g700">SNSで特定の相手とやり取りする女子高校生の18.6％が、自分の顔や体の写真・動画を求められていた（2019年）</td>
                  <td className="p-3 text-left text-g700">DMを誰から受け取れる設定か</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">本人が特定される</td>
                  <td className="p-3 text-left text-g700">総務省の事例集は「本名でなくても、個人の特定は可能です」と説明している</td>
                  <td className="p-3 text-left text-g700">制服・校舎・最寄り駅・行事の日程が写っていないか</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">書いたことの責任を問われる</td>
                  <td className="p-3 text-left text-g700">権利を侵害された人は、法律の条件を満たせば、投稿者の情報の開示を事業者に請求できる</td>
                  <td className="p-3 text-left text-g700">特定の人の悪口や写真を載せていないか</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">警察庁の人数は、SNSがきっかけになった被害の全体です。裏垢だけを数えた統計はなく、裏垢を使うと被害にあいやすいことを示す数字でもありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenhikoujyokyo.pdf", "警察庁「令和7年における少年非行及び子供の性被害の状況」（PDF）")}、{a("https://www.daj.jp/company/release/common/data/2019/052401.pdf", "同 発表資料（PDF）")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/", "総務省「インターネットトラブル事例集」")}、{a("https://laws.e-gov.go.jp/law/413AC0000000137", "e-Gov 法令検索 情報流通プラットフォーム対処法")}（{CHECKED}）</p>
          <h2 className="section-title">「鍵をかけているから大丈夫」とは限らない</h2>
          <p className="text-sm text-g700 mb-3">投稿を承認した相手だけに見せる設定（非公開・鍵付き）にすると、見られる範囲を狭められます。ただし、次の点は防げません。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・承認した相手が画面を保存し、別の場所に載せること</li>
            <li>・承認した相手が、名乗っているとおりの人物とは限らないこと</li>
            <li>・プロフィールの名前・画像・自己紹介から、通っている学校や普段のアカウントが推測されること</li>
          </ul>
          <p className="text-sm text-g700 mb-3">見られて困る内容は、非公開のアカウントにも載せないことが基本になります。</p>
          <h2 className="section-title">子どもの裏垢に気づいたときの対応</h2>
          <p className="text-sm text-g700 mb-3">以下は、上の調査と資料をもとに当サイトがまとめた手順です。</p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. <strong>すぐに問い詰めない</strong>：知られたくない気持ちの置き場所になっている場合があります。削除を強く求めると、別のアカウントを作って隠す可能性もあります。</li>
            <li>2. <strong>危険の有無を分けて聞く</strong>：会ったことのない人とのやり取り、写真を求められた経験、個人が分かる投稿の3点を確認します。</li>
            <li>3. <strong>設定を一緒に見直す</strong>：公開範囲、DMを受け取る相手、位置情報、フォロワーの一覧を確認します。</li>
            <li>4. <strong>残す場合の約束を決める</strong>：会ったことのない人と会わない、写真を送らない、人の悪口を書かない、困ったら相談する、の4点が目安です。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">写真を送ってしまった、脅されている、会う約束をしているといった場合は、やり取りを消さずに保存し、警察相談専用電話「#9110」や最寄りの警察署に相談してください。身の危険が迫っているときは110番です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenhikoujyokyo.pdf", "警察庁「令和7年における少年非行及び子供の性被害の状況」（PDF）")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenhikoujyokyo.pdf", "警察庁「令和7年における少年非行及び子供の性被害の状況」（PDF）")}、{a("https://laws.e-gov.go.jp/law/413AC0000000137", "e-Gov 法令検索 情報流通プラットフォーム対処法")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/mosaic-approach/" className="btn-primary">投稿から特定される仕組み</Link>
              <Link href="/knowledge/kodomo-sns-trouble/" className="btn-accent">子どものSNSトラブルの統計</Link>
              <Link href="/knowledge/sns-hibou-chushou/" className="btn-primary">SNSの誹謗中傷と責任</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
