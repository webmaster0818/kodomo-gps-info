import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "SNSの肖像権とは？｜友だちや子どもの写真を無断で投稿するとどうなるか・確認の仕方と削除の手順【2026年12月】",
  description:
    "SNSに人の写真を載せるときの肖像権を、総務省と法務省の資料で整理しています。違法かどうかを判断する要素、友だちの写真や背景に写った人の扱い、投稿前の聞き方、無断で載せられたときの削除の手順と相談先も掲載しています。",
  keywords: ["肖像権 SNS", "肖像権 SNS 友達", "肖像権 子供 写真", "写真 無断 投稿 SNS"],
};

const CHECKED = '2026年12月17日確認';

const faqData = [
  {
    q: "顔を隠せば、無断で載せてもよいですか？",
    a: "顔が見えなくても、服装・場所・一緒に写っている人などから本人だと分かることがあります。隠した場合も、載せる前に本人へ確認することをお勧めします。",
  },
  {
    q: "友だちだけに公開する場合も許可は必要ですか？",
    a: "公開の範囲が狭くても、見た人が保存して広める可能性があります。範囲にかかわらず、許可を得てから載せてください。",
  },
  {
    q: "自分の子どもの写真を載せるのも問題になりますか？",
    a: "総務省のサイトは、自分の子どもの写真でも、子どもの意思や気持ちを尊重し、承諾を得るよう案内しています。子どもから消してほしいと言われた場合は、早めに削除してください。",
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

export default function ShozokenSnsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "SNSの肖像権", datePublished: '2026-12-17', dateModified: '2026-12-17', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "SNSの肖像権" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">写真</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">SNSの肖像権とは｜友だちの写真を無断で投稿するとどうなる？</h1>
          <p className="text-g600 text-lg">友だちや子どもの写真をSNSに載せるときの肖像権の考え方と、トラブルを防ぐ方法を、総務省と法務省の資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">肖像権は誰にでもある権利です。写っている人に無断で投稿すると、肖像権の侵害にあたる場合があります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>対象</strong>：有名人に限りません。友だちにも、自分の子どもにも認められます。</li>
              <li>・<strong>判断</strong>：場所・目的・写り方などを総合して決まり、「無断なら必ず違法」とは限りません。</li>
              <li>・<strong>対策</strong>：投稿する前に、写っている人に「どこに載せるか」まで伝えて許可を得ます。</li>
            </ul>
          </div>

          <h2 className="section-title">肖像権の意味と、著作権との違い</h2>
          <p className="text-sm text-g700 mb-3">総務省のサイトは、肖像権を、無断で写真を撮られたり、撮られた写真を無断で公表・利用されたりしないように主張できる権利と説明しています。1枚の写真には、2つの権利が関わることがあります。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">権利</th>
                  <th className="p-3 text-left border-b-2 border-blue">誰が持つか</th>
                  <th className="p-3 text-left border-b-2 border-blue">無断で載せた場合の例（当サイト作成）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">肖像権</td>
                  <td className="p-3 text-left text-g700">写っている人</td>
                  <td className="p-3 text-left text-g700">友だちの顔が分かる写真を、許可なく投稿する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">著作権</td>
                  <td className="p-3 text-left text-g700">写真を撮った人など</td>
                  <td className="p-3 text-left text-g700">友だちが撮った写真を保存し、自分の投稿に使う</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">友だちが撮ったクラスの集合写真を載せる場合は、撮った人と写っている人の両方に確認が必要になることがあります。肖像権は、法律の条文に名前があるものではなく、裁判の判決を通じて認められてきた権利です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/ict-mirai/keyword/portrait-rights-violation/", "総務省「知っておきたい16のキーワード 肖像権侵害」")}、{a("https://www.moj.go.jp/content/001468286.pdf", "法務省「肖像、声等の無断利用による民事責任の在り方に関する検討会 取りまとめ報告書」（第1.1版・2026年8月）")}。肖像権が判決で認められてきたことは、法務省の報告書50頁をもとに当サイトが要約しました（{CHECKED}）</p>
          <h2 className="section-title">違法になるかどうかは、何で決まるか</h2>
          <p className="text-sm text-g700 mb-3">最高裁判所の2005年（平成17年）の判決は、無断の撮影が違法になるかどうかを、次の点を総合して判断するとしています。写された人の不利益が、社会生活のうえで我慢すべき限度を超えるかどうかが基準です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">判断の要素</th>
                  <th className="p-3 text-left border-b-2 border-blue">子どもの写真での考え方の例（当サイト作成）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">写された人の社会的な立場</td>
                  <td className="p-3 text-left text-g700">一般の子どもは、公表される理由が小さい</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">写された活動の内容</td>
                  <td className="p-3 text-left text-g700">着替え中や泣いている場面は、不利益が大きい</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">場所</td>
                  <td className="p-3 text-left text-g700">自宅や更衣室など、私的な場所は特に注意が必要</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">目的と必要性</td>
                  <td className="p-3 text-left text-g700">「面白いから」という理由では、必要性を説明しにくい</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">撮り方</td>
                  <td className="p-3 text-left text-g700">隠し撮りや、嫌がっているのに撮る行為は問題になりやすい</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">同じ判決は、撮影が違法とされる場合、その写真を公表する行為も違法になるとしています。撮影に問題がなくても、公表の目的や方法によって、公表だけが違法と判断されることがあるという見解や裁判例も、法務省の報告書に紹介されています。「撮ってよいと言われた」ことと「載せてよいと言われた」ことは別だと、子どもに伝えてください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.moj.go.jp/content/001468286.pdf", "法務省「肖像、声等の無断利用による民事責任の在り方に関する検討会 取りまとめ報告書」（第1.1版・2026年8月）")}。50〜52頁。判決は法廷での撮影についてのもので、SNSの投稿の事案ではありません。個別の写真が違法かどうかは、当サイトでは判断できません（{CHECKED}）</p>
          <h2 className="section-title">よくある場面ごとの注意点</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">場面</th>
                  <th className="p-3 text-left border-b-2 border-blue">注意点</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">友だちと撮った写真</td>
                  <td className="p-3 text-left text-g700">許可を得てから載せる。総務省の事例集も、友人の写真を許可なく掲載すると、肖像権などの侵害にあたる可能性があるとしている</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">友だちの投稿にあった写真</td>
                  <td className="p-3 text-left text-g700">載せることを許可した相手は、元の投稿者だけ。保存して別のSNSに載せると、肖像権と著作権の両方の問題になる場合がある</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">有名人の写真をプロフィールに使う</td>
                  <td className="p-3 text-left text-g700">肖像権などの侵害にあたる可能性がある</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">背景に知らない人が写った写真</td>
                  <td className="p-3 text-left text-g700">顔が分かる大きさなら、切り取るか、ぼかしを入れる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">運動会や発表会の写真</td>
                  <td className="p-3 text-left text-g700">ほかの子どもが写ることが多い。学校や園の決まりを先に確認する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">自分の子どもの写真</td>
                  <td className="p-3 text-left text-g700">子どもの気持ちを尊重し、承諾を得る。幼い場合は、将来への影響を考えて慎重に判断する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case07.html", "総務省 インターネットトラブル事例集 事例7")}、{a("https://www.soumu.go.jp/ict-mirai/keyword/portrait-rights-violation/", "総務省「知っておきたい16のキーワード 肖像権侵害」")}。背景に写った人と、運動会・発表会の行は、当サイトの提案です（{CHECKED}）</p>
          <h2 className="section-title">投稿する前の聞き方</h2>
          <p className="text-sm text-g700 mb-3">「載せていい？」だけでは、相手はどこまで公開されるかが分かりません。次の3つを伝えると、後の行き違いを減らせます（当サイトの提案）。</p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. <strong>どの写真か</strong>：実際の画像を見せます。加工した場合は、加工した後のものを見せます。</li>
            <li>2. <strong>どこに載せるか</strong>：アプリの名前と、誰が見られるか（全員・友だちだけ）を伝えます。</li>
            <li>3. <strong>いつ消せるか</strong>：「嫌になったら言ってね。すぐ消すよ」と伝えます。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">返事がない場合は、許可を得ていないものとして扱います。小学生どうしの場合は、相手の保護者にも確認しておくと安心です。</p>
          <h2 className="section-title">無断で載せられたときの手順</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 投稿の画面・URL・日時・アカウント名を保存します。</li>
            <li>2. 投稿した人に、削除してほしいと伝えます。子どもどうしの場合は、保護者や学校を通します。</li>
            <li>3. 応じてもらえない場合は、SNSの報告の機能や、専用の窓口から削除を依頼します。</li>
            <li>4. 解決しない場合は、公的な窓口に相談します。</li>
          </ol>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">相談先</th>
                  <th className="p-3 text-left border-b-2 border-blue">相談できること</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">違法・有害情報相談センター（ihaho.jp）</td>
                  <td className="p-3 text-left text-g700">自分の写真が許可なく掲載されている場合などの、削除の依頼の方法</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">最寄りの法務局（人権相談）</td>
                  <td className="p-3 text-left text-g700">プライバシーの侵害などについての、削除の依頼の方法の助言</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">こどもの人権110番 0120-007-110</td>
                  <td className="p-3 text-left text-g700">子どもの人権についての相談。平日8時30分〜17時15分、無料</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">性的な画像の場合は、対応を急ぐ必要があります。相手とやり取りを続けず、警察に相談してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/ict-mirai/keyword/portrait-rights-violation/", "総務省「知っておきたい16のキーワード 肖像権侵害」")}、{a("https://ihaho.jp/", "違法・有害情報相談センター")}、{a("https://www.moj.go.jp/JINKEN/jinken88.html", "法務省「インターネット上の人権侵害」")}、{a("https://www.moj.go.jp/JINKEN/jinken112.html", "法務省「こどもの人権110番」")}。手順の1と、性的な画像についての案内は当サイトによるものです（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.soumu.go.jp/ict-mirai/keyword/portrait-rights-violation/", "総務省「知っておきたい16のキーワード 肖像権侵害」")}。1つ目と2つ目の回答は当サイトの案内です（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-shashin-sns/" className="btn-primary">子どもの写真をSNSに載せる前に</Link>
              <Link href="/knowledge/digital-tattoo/" className="btn-accent">デジタルタトゥーと削除申請</Link>
              <Link href="/knowledge/sns-narisumashi/" className="btn-primary">SNSのなりすまし</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
