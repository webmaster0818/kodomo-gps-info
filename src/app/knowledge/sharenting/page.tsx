import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "シェアレンティングとは？子どもの写真をSNSに載せるリスクと投稿前の決めごと｜日本の保護者の調査とフランスの法律も確認【2026年12月】",
  description:
    "シェアレンティングは、保護者が子どもの写真や日常をSNSに投稿することを指す言葉です。1年以内に投稿した保護者が約4割という2022年の調査、子どもに起こりうること、フランスの2024年の法律、投稿前に家庭で決めたい6つのことを整理しました。",
  keywords: ["シェアレンティング", "シェアレンティング とは", "シェアレンティング リスク", "子どもの写真 SNS 親"],
};

const CHECKED = '2026年12月24日確認';

const faqData = [
  {
    q: "鍵アカウントなら載せても大丈夫ですか？",
    a: "見る人は減りますが、安全とは言い切れません。CNILは、公開範囲を限っていても、つながっている人が共有することで広まる場合があると説明しています。水着や入浴中の写真は、鍵アカウントでも載せないでください。",
  },
  {
    q: "何歳から子どもに聞けばよいですか？",
    a: "決まった年齢はありません。フランスの法律は、年齢と成熟度に応じて子どもを参加させるとしています。写真を見せて「これを載せてもいい？」と聞き、答えられる年齢になったら始める方法があります。",
  },
  {
    q: "日本では違法になりますか？",
    a: "保護者による投稿だけを対象にした法律は、当サイトが確認した範囲では見当たりませんでした。ただし、ほかの子どもが写っている場合などは、肖像権やプライバシーの問題になることがあります。具体的な争いがあるときは、弁護士に相談してください。",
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

export default function SharentingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "シェアレンティング", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "シェアレンティング" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">保護者向け</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">シェアレンティングとは：子どもの写真を載せる前に決めたいこと</h1>
          <p className="text-g600 text-lg">シェアレンティングの意味とリスク、海外の法律、家庭での決めごとを、フランスのデータ保護機関と総務省の資料などで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">保護者が子どもの写真や日常を、SNSなどに投稿することです</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・2022年の調査では、1年以内に子どもの写真や動画を投稿した保護者は約4割でした。</li>
              <li>・場所の特定・無断の転載・AIによる加工のほか、成長した本人が嫌がる可能性があります。</li>
              <li>・家族に見せるだけなら、SNSではなくメッセージアプリで送る方法が勧められています。</li>
            </ul>
          </div>

          <h2 className="section-title">シェアレンティングの意味</h2>
          <p className="text-sm text-g700 mb-3">シェアレンティング（sharenting）は、英語のshare（共有する）とparenting（子育て）を組み合わせた言葉です。保護者が子どもの写真・動画や日常の様子を、SNSなどに投稿することを指します。</p>
          <p className="text-sm text-g700 mb-3">投稿そのものが悪いという意味ではありません。問題になるのは、子どもが自分で判断できない時期に、子どもの情報が公開され、後から消しにくくなる点です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cnil.fr/en/sharing-photos-and-videos-your-child-social-networks-what-risks", "CNIL（フランスのデータ保護機関）")}。2つ目の段落は資料をもとにした当サイトの整理です（{CHECKED}）</p>
          <h2 className="section-title">日本の保護者の調査：1年以内に投稿した人は約4割</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">この1年の投稿</th>
                  <th className="p-3 text-left border-b-2 border-blue">割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">投稿していない</td>
                  <td className="p-3 text-left text-g700">47％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">顔が分かる形で投稿した</td>
                  <td className="p-3 text-left text-g700">22.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">顔が分からない形で投稿した</td>
                  <td className="p-3 text-left text-g700">17.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">以前は投稿していたが、1年以内はしていない</td>
                  <td className="p-3 text-left text-g700">12.2％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">1年以内に投稿した人は、顔が分かる形と分からない形を合わせて40.6％です（当サイト計算）。投稿した人の6割以上は、子どもに掲載することを伝えていませんでした。投稿をやめた人の理由で最も多かったのは「将来子どもが不利益な目にあう可能性があるため」の55％です。</p>
          <p className="text-sm text-g700 mb-3">弁護士ドットコムの会員のうち、18歳未満の子どもがいる328人が答えた2022年8月の調査です。日本の保護者全体の割合を示すものではありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.bengo4.com/corporate/news/article/ntsw1b605gh", "弁護士ドットコム「子どもの写真投稿に関する実態調査」（2022年）")}（{CHECKED}）</p>
          <h2 className="section-title">子どもに起こりうること</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">時期</th>
                  <th className="p-3 text-left border-b-2 border-blue">起こりうること</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">投稿してすぐ</td>
                  <td className="p-3 text-left text-g700">写真の背景や位置情報から、住んでいる地域や、よく行く場所が推測される</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">広まった後</td>
                  <td className="p-3 text-left text-g700">知らない人に保存・転載される。なりすましのアカウントに使われる。AIで性的な画像に加工される</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">成長した後</td>
                  <td className="p-3 text-left text-g700">からかいやいじめの材料になる。本人が望まない情報が残り、進学や就職に影響する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">フランスのデータ保護機関CNILは、公開範囲を友人に限っていても、友人が共有することで広まる場合があると説明しています。CNILが紹介する2018年のイギリスの調査では、13歳の子どもの親は、それまでに平均1,300枚の写真を投稿していました。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cnil.fr/en/sharing-photos-and-videos-your-child-social-networks-what-risks", "CNIL（フランスのデータ保護機関）")}。表は資料の内容を当サイトで時期ごとに整理したものです（{CHECKED}）</p>
          <h2 className="section-title">フランスは2024年の法律で、子どもの肖像の保護を強化</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・両親は、子どもの肖像に関する権利を共同で守る</li>
            <li>・年齢と成熟度に応じて、子ども本人をその判断に参加させる</li>
            <li>・両親の意見が合わないとき、裁判官は、もう一方の親の同意なしに写真を公開することを禁じられる</li>
            <li>・公開によって子どもの尊厳が大きく傷つく場合、肖像に関する権利の行使を親以外に委ねることがある</li>
          </ul>
          <p className="text-sm text-g700 mb-3">2024年2月19日の法律です。日本では、保護者による子どもの写真の投稿だけを対象にした法律は、当サイトが確認した範囲では見当たりませんでした。法律がないことは、子どもの権利に配慮しなくてよいという意味ではありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cnil.fr/en/sharing-photos-and-videos-your-child-social-networks-what-risks", "CNIL（フランスのデータ保護機関）")}、{a("https://www.service-public.fr/particuliers/vosdroits/F38464?lang=en", "フランス政府「Service Public」（2026年4月27日確認版）")}。日本語は当サイトの要約です（{CHECKED}）</p>
          <h2 className="section-title">投稿する前に決めておくこと</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 家族だけに見せたい写真は、SNSではなくメッセージアプリやメールで送ります。</li>
            <li>2. 両親で、載せてよい写真の範囲を決めます。祖父母や友人にも伝えます。</li>
            <li>3. 水着・入浴中・着替えの写真は載せません。</li>
            <li>4. 顔が写らない向きで撮るか、顔を隠します。</li>
            <li>5. 話せる年齢になったら、載せてよいかを毎回本人に聞きます。嫌だと言われたら載せません。</li>
            <li>6. すでに投稿した写真を年に1回見直し、不要なものを消します。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">1〜5はCNILの助言をもとに、6は当サイトの提案として加えました。CNILは、SNSで子どもの写真を共有すること自体を、特に公開アカウントでは強く控えるよう勧めています。</p>
          <p className="text-sm text-g700 mb-3">ほかの子どもが写っている写真について、総務省は事前の掲載許可が必須だとしています。写り込みの確認や、iPhone・Googleフォトで位置情報を消す手順は「子どもの写真をSNSに載せるときの注意点」で説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cnil.fr/en/sharing-photos-and-videos-your-child-social-networks-what-risks", "CNIL（フランスのデータ保護機関）")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/preschool/seikatsu/4/", "総務省「園の様子をネットに上げる保護者」")}（{CHECKED}）</p>
          <h2 className="section-title">子どもに「消して」と言われたら</h2>
          <p className="text-sm text-g700 mb-3">まず投稿を削除し、ほかのSNSやアルバムの共有リンクも確認します。親族や友人が載せている場合は、保護者から削除を頼みます。理由を問いただすより、先に消す方が、子どもは次も相談しやすくなります。</p>
          <p className="text-sm text-g700 mb-3">知らない人に転載された場合は、画面とURLを記録し、SNSの通報機能から削除を求めます。性的な画像に加工された場合や、脅されている場合は、警察に相談してください。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.cnil.fr/en/sharing-photos-and-videos-your-child-social-networks-what-risks", "CNIL（フランスのデータ保護機関）")}、{a("https://www.service-public.fr/particuliers/vosdroits/F38464?lang=en", "フランス政府「Service Public」（2026年4月27日確認版）")}、{a("https://www.bengo4.com/corporate/news/article/ntsw1b605gh", "弁護士ドットコム「子どもの写真投稿に関する実態調査」（2022年）")}。2つ目の回答の後半は当サイトの提案です（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-shashin-sns/" className="btn-primary">子どもの写真をSNSに載せる注意点</Link>
              <Link href="/knowledge/mosaic-approach/" className="btn-accent">モザイクアプローチ</Link>
              <Link href="/knowledge/digital-tattoo/" className="btn-primary">デジタルタトゥー</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
