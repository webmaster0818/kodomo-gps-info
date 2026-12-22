import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "不審者の特徴は見た目より行動｜声かけの言葉・時間帯・場所を4県の公表資料で比較、子どもへの教え方【2026年12月】",
  description:
    "不審者は普通の格好をしていることが多く、見た目では見分けられません。静岡県警の1,366件では声かけ・つきまとい・撮影が約7割でした。声かけの言葉、起きやすい時間帯と場所、子どもに教える離れる合図、通報で伝えることをまとめました。",
  keywords: ["不審者 特徴", "不審者 見分け方", "不審者 声かけ 例", "不審者 時間帯"],
};

const CHECKED = '2026年12月23日確認';

const faqData = [
  {
    q: "マスクやサングラスの人は不審者ですか？",
    a: "それだけでは判断できません。神奈川県教育委員会の資料は、怪しまれないよう普通の格好をしている場合が多いと説明しています。ついてくる、個人情報を聞くなどの行動があるかで判断してください。",
  },
  {
    q: "道を聞かれただけでも逃げたほうがよいですか？",
    a: "近づかずに距離を保つことが大切です。埼玉県は、道を尋ねられても不用意に近づかないよう呼びかけています。「大人に聞いてください」と答えて離れる方法を、家庭で練習しておくと安心です。",
  },
  {
    q: "不審者情報はどこで確認できますか？",
    a: "都道府県の警察がウェブサイト、メール、防犯アプリなどで公表しています。お住まいの地域の警察の公式サイトで、配信の方法を確認してください。",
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

export default function FushinshaTokuchoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "不審者の特徴", datePublished: '2026-12-23', dateModified: '2026-12-23', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "不審者の特徴" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">小学生</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">不審者の特徴：見た目ではなく行動で判断する</h1>
          <p className="text-g600 text-lg">子どもへの声かけやつきまといに多い行動・言葉・時間帯を、県や県警の公表資料で整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">見た目では見分けられません。「何をしてきたか」で判断し、離れます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・静岡県警の1,366件では、声かけ27.0％、つきまとい24.0％、写真撮影18.4％でした（2025年）。</li>
              <li>・声かけの内容は「何年生？」「おうちはどこ？」など、個人情報を聞くものが最も多くなっています。</li>
              <li>・4県とも、下校の時間帯と道路での発生が目立ちます。</li>
            </ul>
          </div>

          <h2 className="section-title">不審者は見た目では見分けられない：普通の格好が多い</h2>
          <p className="text-sm text-g700 mb-3">「帽子とサングラスの人」「黒い服の人」を思い浮かべる子どもは少なくありません。神奈川県教育委員会の防犯教育の資料は、こうしたイメージを取り上げたうえで、実際には周りに怪しまれないよう普通の格好をしている場合が多いと教える例を載せています。</p>
          <p className="text-sm text-g700 mb-3">見た目を目印にすると、普通の服装の人への警戒がゆるみます。反対に、何もしていない人を外見だけで疑うことにもなります。子どもには「どんな人か」ではなく「何をしてきたか」で判断するよう伝えることが大切です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://anzenkyouiku.mext.go.jp/todoufuken/data/14kanagawa/14-02/14-02-1.pdf", "神奈川県教育委員会「学校における防犯教育指導資料」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">行動の特徴：声かけ・つきまとい・撮影で約7割</h2>
          <p className="text-sm text-g700 mb-3">静岡県警察は、2025年に通報された18歳以下への不審者情報1,366件を行為別に公表しています。割合は当サイトが計算しました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">行為</th>
                  <th className="p-3 text-left border-b-2 border-blue">件数</th>
                  <th className="p-3 text-left border-b-2 border-blue">割合</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">声かけ</td>
                  <td className="p-3 text-left text-g700">369件</td>
                  <td className="p-3 text-left text-g700">27.0％</td>
                  <td className="p-3 text-left text-g700">誘う、話しかける</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">つきまとい</td>
                  <td className="p-3 text-left text-g700">328件</td>
                  <td className="p-3 text-left text-g700">24.0％</td>
                  <td className="p-3 text-left text-g700">ついてくる、追いかける</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">写真撮影</td>
                  <td className="p-3 text-left text-g700">252件</td>
                  <td className="p-3 text-left text-g700">18.4％</td>
                  <td className="p-3 text-left text-g700">カメラなどで無断で撮影する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">わいせつ</td>
                  <td className="p-3 text-left text-g700">212件</td>
                  <td className="p-3 text-left text-g700">15.5％</td>
                  <td className="p-3 text-left text-g700">痴漢、性器の露出、卑わいな言動</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">脅迫・暴行</td>
                  <td className="p-3 text-left text-g700">81件</td>
                  <td className="p-3 text-left text-g700">5.9％</td>
                  <td className="p-3 text-left text-g700">脅す、殴る、つかむ、物を投げつける</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">連れ去り</td>
                  <td className="p-3 text-left text-g700">4件</td>
                  <td className="p-3 text-left text-g700">0.3％</td>
                  <td className="p-3 text-left text-g700">連れ去ろうとする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">その他</td>
                  <td className="p-3 text-left text-g700">120件</td>
                  <td className="p-3 text-left text-g700">8.8％</td>
                  <td className="p-3 text-left text-g700">上記以外</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">話しかけられる場面だけでなく、黙ってついてくる、無断で撮影するといった行為も多くあります。長野県でも、2025年の502件のうち撮影が121件（24.1％）、つきまといが95件（18.9％）でした。「知らない人と話さない」という約束だけでは、こうした場面に対応できません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pref.shizuoka.jp/police/kurashi/bohan/kodomo/geko/2007318.html", "静岡県警察「不審者事案の発生状況（令和7年）」")}、{a("https://www.pref.nagano.lg.jp/police/anshin/kodomojosei/kodomo/documents/r7koekake-kodomo.pdf", "長野県警察「令和7年中の子供に対する声かけ事案の発生状況」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">声かけの言葉：多いのは「何年生？」「おうちはどこ？」</h2>
          <p className="text-sm text-g700 mb-3">静岡県警察の資料では、声かけ369件の内容は次のとおりでした。お菓子などで誘う言葉より、個人情報を聞く言葉のほうがやや多くなっています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">声かけの種類</th>
                  <th className="p-3 text-left border-b-2 border-blue">件数</th>
                  <th className="p-3 text-left border-b-2 border-blue">例</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">個人情報を聞く</td>
                  <td className="p-3 text-left text-g700">113件</td>
                  <td className="p-3 text-left text-g700">「何年生なの？」「おうちはどこ？」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">誘う</td>
                  <td className="p-3 text-left text-g700">100件</td>
                  <td className="p-3 text-left text-g700">「お菓子をあげるよ」「車に乗らないか」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">呼びかける</td>
                  <td className="p-3 text-left text-g700">29件</td>
                  <td className="p-3 text-left text-g700">「かわいいね」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">卑わいな言動</td>
                  <td className="p-3 text-left text-g700">22件</td>
                  <td className="p-3 text-left text-g700">いやらしいことを言う</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">怒鳴る</td>
                  <td className="p-3 text-left text-g700">17件</td>
                  <td className="p-3 text-left text-g700">大声で叫ぶ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">内容が不明</td>
                  <td className="p-3 text-left text-g700">9件</td>
                  <td className="p-3 text-left text-g700">聞き取れない、意味が分からない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">道を尋ねる</td>
                  <td className="p-3 text-left text-g700">7件</td>
                  <td className="p-3 text-left text-g700">「駅はどこかな？」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">その他</td>
                  <td className="p-3 text-left text-g700">72件</td>
                  <td className="p-3 text-left text-g700">上記以外</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">岐阜県の資料にも「お母さんたちいないの」「お家はどこ」「○○君、知ってるよ」といった例があります。名前を呼ばれても、知り合いとは限りません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pref.shizuoka.jp/police/kurashi/bohan/kodomo/geko/2007318.html", "静岡県警察「不審者事案の発生状況（令和7年）」")}、{a("https://www.pref.gifu.lg.jp/uploaded/attachment/481584.pdf", "岐阜県「中学生以下の子供に対する声掛け事案等の発生状況」令和7年12月末（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">起きやすい時間と場所：4県の資料を比較</h2>
          <p className="text-sm text-g700 mb-3">公表資料から、時間帯、場所、一人でいたかどうかを並べました。対象の年齢と時間の区切りが県ごとに違うため、県どうしの多い少ないを比べる表ではありません。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">県（対象）</th>
                  <th className="p-3 text-left border-b-2 border-blue">下校の時間帯</th>
                  <th className="p-3 text-left border-b-2 border-blue">場所</th>
                  <th className="p-3 text-left border-b-2 border-blue">一人のとき</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">静岡県（18歳以下・1,366件）</td>
                  <td className="p-3 text-left text-g700">15〜18時が573件（41.9％）</td>
                  <td className="p-3 text-left text-g700">道路が1,000件（73.2％）</td>
                  <td className="p-3 text-left text-g700">812件（59.4％）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">長野県（高校生などを含む・502件）</td>
                  <td className="p-3 text-left text-g700">15〜18時が272件（54.2％）</td>
                  <td className="p-3 text-left text-g700">道路が351件（69.9％）</td>
                  <td className="p-3 text-left text-g700">確認した範囲に記載なし</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">岐阜県（中学生以下・489件）</td>
                  <td className="p-3 text-left text-g700">15〜18時が299件（61.1％）</td>
                  <td className="p-3 text-left text-g700">路上が402件（約82％）</td>
                  <td className="p-3 text-left text-g700">記載なし</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">埼玉県（18歳未満）</td>
                  <td className="p-3 text-left text-g700">15〜17時が約4割</td>
                  <td className="p-3 text-left text-g700">路上が約7割</td>
                  <td className="p-3 text-left text-g700">約6割</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">4県とも、下校の時間帯と道路に集まる点は共通しています。静岡県の小学生743件を学年別に見ると、低学年132件、中学年373件、高学年149件（ほかに不明など89件）で、中学年が最も多くなりました。一人で行動する範囲が広がる時期にも、改めて話しておきたい内容です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pref.shizuoka.jp/police/kurashi/bohan/kodomo/geko/2007318.html", "静岡県警察「不審者事案の発生状況（令和7年）」")}、{a("https://www.pref.nagano.lg.jp/police/anshin/kodomojosei/kodomo/documents/r7koekake-kodomo.pdf", "長野県警察「令和7年中の子供に対する声かけ事案の発生状況」（PDF）")}、{a("https://www.pref.gifu.lg.jp/uploaded/attachment/481584.pdf", "岐阜県「中学生以下の子供に対する声掛け事案等の発生状況」令和7年12月末（PDF）")}、{a("https://www.pref.saitama.lg.jp/a0311/bouhanjyohou/kodomonoanzentaisaku.html", "埼玉県「子供をねらった不審者対策」")}。静岡県・長野県の割合と、岐阜県の時間帯の割合は当サイトの計算です（{CHECKED}）</p>
          <h2 className="section-title">子どもに教える「離れる合図」</h2>
          <p className="text-sm text-g700 mb-3">公表資料に多い行為をもとに、子どもがその場で判断しやすい形に当サイトがまとめました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">相手の行動</th>
                  <th className="p-3 text-left border-b-2 border-blue">子どもがすること</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">名前・学年・家の場所を聞いてくる</td>
                  <td className="p-3 text-left text-g700">答えずに離れる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">物をあげる、手伝ってほしいと言う</td>
                  <td className="p-3 text-left text-g700">理由が何でも断る</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">後ろをついてくる</td>
                  <td className="p-3 text-left text-g700">家に直行せず、店や「こども110番の家」など大人のいる場所に入る</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">スマートフォンを向けてくる</td>
                  <td className="p-3 text-left text-g700">その場を離れ、家の人に話す</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">車から声をかけてくる</td>
                  <td className="p-3 text-left text-g700">近づかず、車の進む方向と逆に逃げる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">体に触る、つかもうとする</td>
                  <td className="p-3 text-left text-g700">大声を出すか防犯ブザーを鳴らして逃げる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">新潟市は、相手と自分が思い切り腕を伸ばしても届かない距離を保つよう教えています。言葉で説明するだけでなく、親子で向かい合って距離を試すと覚えやすくなります。</p>
          <p className="text-sm text-g700 mb-3">知っている人でも「何か変だな」と感じたら、同じように離れてよいと伝えてください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.city.niigata.lg.jp/kurashi/bohan/bouhan_index/kisotishiki/kodomo.html", "新潟市「子どもを犯罪から守るために」")}、{a("https://anzenkyouiku.mext.go.jp/todoufuken/data/14kanagawa/14-02/14-02-1.pdf", "神奈川県教育委員会「学校における防犯教育指導資料」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">遭遇した後に伝える「特徴」：分かる範囲で構いません</h2>
          <p className="text-sm text-g700 mb-3">警察へ知らせるときは、見た目の特徴も役に立ちます。ただし、子どもに相手を観察させるために、その場に残らせないでください。逃げた後に、覚えていることだけを聞き取ります。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・いつ、どこで起きたか</li>
            <li>・何をされたか、何を言われたか</li>
            <li>・相手の服装や持ち物、おおよその年齢や背の高さ</li>
            <li>・車や自転車の色と形、ナンバー、逃げた方向</li>
          </ul>
          <p className="text-sm text-g700 mb-3">宮崎県警察は、相手の顔やナンバーが分からなくても、大まかな時間と場所だけでほかの情報と照合できるとして、ささいなことでも知らせるよう呼びかけています。危険が迫っているときや直後は110番、急がない相談は「#9110」が窓口です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pref.miyazaki.lg.jp/police/kodomonoanzen/higaitaisaku/kodomoanzen22_4.html", "宮崎県警察「被害に遭わないために」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://anzenkyouiku.mext.go.jp/todoufuken/data/14kanagawa/14-02/14-02-1.pdf", "神奈川県教育委員会「学校における防犯教育指導資料」（PDF）")}、{a("https://www.pref.saitama.lg.jp/a0311/bouhanjyohou/kodomonoanzentaisaku.html", "埼玉県「子供をねらった不審者対策」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/ikanoosushi/" className="btn-primary">いかのおすしの教え方</Link>
              <Link href="/knowledge/fushinsha-joho-app/" className="btn-accent">不審者情報アプリ</Link>
              <Link href="/knowledge/kodomo-110ban-no-ie/" className="btn-primary">こども110番の家</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
