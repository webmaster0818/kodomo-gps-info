import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "子どものスマホ没収・取り上げ｜学校のルール、守れなかったときのルールを作る家庭60.4％、取り上げる代わりに使える機能【2026年12月】",
  description:
    "子どものスマホを没収する前に知っておきたいことを整理しました。学校の持ち込みルール（文部科学省の通知）、「守れなかったときのルール」を作る家庭の割合60.4％（東京都調査）、取り上げで起きうること、iPhone・Androidで取り上げる代わりに使える機能を紹介します。",
  keywords: ["スマホ 没収", "スマホ 取り上げ", "子供 スマホ 没収", "スマホ 預ける"],
};

const CHECKED = '2026年12月25日確認';

const faqData = [
  {
    q: "学校でスマホを取り上げられたら、いつ返してもらえますか？",
    a: "学校や自治体のルールによって異なります。文部科学省の通知では「登校後に預かり下校時に返却」が例として挙げられ、前橋市の例では保護者に返すとしています。学校に確認してください。",
  },
  {
    q: "取り上げる期間は、どのくらいが適切ですか？",
    a: "公的な基準はありません。東京都の資料の例は「毎日○時以降は保護者に預ける」という形です。期間よりも、親子で事前に決めておくことが大切です。",
  },
  {
    q: "取り上げたら子どもが暴れてしまいます。",
    a: "暴言や暴力が続く場合は、子どもだけでなく保護者も相談できる窓口があります。精神保健福祉センターや、ゲーム・ネット依存の相談機関に相談してください。",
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

export default function SmartphoneBosshuPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "子どものスマホの没収", datePublished: '2026-12-25', dateModified: '2026-12-25', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "子どものスマホの没収" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">スマホ</span>
            <span className="tag-pill bg-orange text-white">ルール</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どものスマホの没収：学校のルールと、取り上げる前に確認したいこと</h1>
          <p className="text-g600 text-lg">学校での扱い、家庭で守れなかったときのルール、取り上げる代わりの機能を、文部科学省・東京都・厚生労働科学研究と各社の公式ヘルプで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">取り上げる前に、守れなかったときのルールを親子で決めておくことが勧められています</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・学校へのスマホの持ち込みは小中学校で原則禁止で、認める場合も「預かって下校時に返す」などの扱いです。</li>
              <li>・ルールを作っている家庭のうち、守れなかったときのルールも作っているのは60.4％でした（東京都）。</li>
              <li>・iPhoneの休止時間やファミリーリンクのロックを使えば、連絡手段を残したまま利用を止められます。</li>
            </ul>
          </div>

          <h2 className="section-title">学校でのスマホ：持ち込みは原則禁止、認める場合は「預かって返す」</h2>
          <p className="text-sm text-g700 mb-3">文部科学省の2020年7月の通知は、学校へのスマホ・携帯電話の持ち込みについて、学校の種類ごとに次の考え方を示しています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">学校</th>
                  <th className="p-3 text-left border-b-2 border-blue">原則</th>
                  <th className="p-3 text-left border-b-2 border-blue">持ち込む場合の扱いの例</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">小学校</td>
                  <td className="p-3 text-left text-g700">原則禁止</td>
                  <td className="p-3 text-left text-g700">登下校の安全などのため、保護者の申請で認めることも考えられる。校内での使用禁止や、登校後に預かり下校時に返す</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">中学校</td>
                  <td className="p-3 text-left text-g700">原則禁止</td>
                  <td className="p-3 text-left text-g700">ルールを生徒・保護者と作る、管理方法と紛失時の責任を明確にする、フィルタリングを設定するなど4つの条件で認める</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">高等学校</td>
                  <td className="p-3 text-left text-g700">校内での使用を制限</td>
                  <td className="p-3 text-left text-g700">授業中の使用禁止など。持ち込みの禁止も考えられる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">通知には「没収」という言葉はありません。保管の方法として、本人の鞄、鍵付きのロッカー、学校がまとめて保管する、などの例が挙げられています。前橋市の同意確認書の例では、ルールを守れない場合に学校が預かり、保護者に返すことが書かれています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/a_menu/shotou/seitoshidou/20261204-ope_dev04-1.pdf", "文部科学省「学校における携帯電話の取扱い等について（通知）」（令和2年7月31日・PDF）")}、{a("https://www.city.maebashi.gunma.jp/material/files/group/96/keitaileaflet.pdf", "前橋市教育委員会 携帯電話の取扱い等に関するガイドライン（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">家庭のルールで「守れなかったとき」を決めている割合</h2>
          <p className="text-sm text-g700 mb-3">東京都が2024年1月に都内の小中高生の保護者を対象に行った調査では、スマホを使う子どもの家庭のうち、家庭内のルールを作っているのは61.1％でした。そのうち、「守れなかった場合のルール」も作っている家庭は60.4％です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">子どもの学年</th>
                  <th className="p-3 text-left border-b-2 border-blue">守れなかった場合のルールを作っている</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">小学1〜3年生</td>
                  <td className="p-3 text-left text-g700">70.8％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">小学4〜6年生</td>
                  <td className="p-3 text-left text-g700">62.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">中学生</td>
                  <td className="p-3 text-left text-g700">57.8％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">高校生</td>
                  <td className="p-3 text-left text-g700">51.4％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">全体</td>
                  <td className="p-3 text-left text-g700">60.4％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">この割合は、ルールを作っている家庭（982人）に対するものです。スマホを使う子どもの家庭全体でみると、約37％になります（当サイトの計算）。「取り上げる」という内容に限った割合は、調査されていません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.seikatubunka.metro.tokyo.lg.jp/documents/d/seikatubunka/r5zenbun", "東京都「家庭における青少年のスマートフォン等の利用等に関する調査」報告書（令和6年2月）47・52頁")}（{CHECKED}）</p>
          <h2 className="section-title">公的資料が示す「守れなかったとき」の決め方</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・東京都「ファミリeルール」は、守れなかったときのルール（メタルール）を決めておくよう勧めています。ただし「これは罰則ではなく、約束を破ったときに自ら責任を取るためのもの」とし、子ども自身に宣言させることを大切にしています。例として「毎日○時○分以降は、機器を保護者に預けます」が挙げられています。</li>
            <li>・国の9府省庁の資料は、保護者が一方的に決めたルールは長続きしないとし、守れなかったときは「話し合い 改善しよう」としています。</li>
            <li>・岡山県の資料には、「守れなければ1週間使用禁止」というルールの例があります。同じ資料で、子どもが納得するように一緒に考えることを求めています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.e-rule.metro.tokyo.lg.jp/uploads/2026/03/e3961b520840607b40cf97044016219d.pdf", "東京都「ファミリeルール」宣言書・3つのコツ（PDF）")}、{a("https://www.soumu.go.jp/main_content/000734093.pdf", "内閣府・総務省ほか「ネット・スマホのある時代の子育て」（PDF）")}、{a("https://www.pref.okayama.jp/uploaded/life/309033_1385172_misc.pdf", "岡山県「スマホ購入前に家庭のルールづくりを！」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">取り上げることで起きうること</h2>
          <p className="text-sm text-g700 mb-3">ゲームへの依存の相談に応じる機関向けの厚生労働科学研究のガイドラインには、次のような記載があります。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・「ゲーム機を取り上げたり、時間を制限したりしようとすると、暴言・暴力が起こり手に負えなくなる」という相談がある。</li>
            <li>・暴言・暴力の大半は、無理やり取り上げる、やめさせようとすることへの反応である。</li>
            <li>・罰として取り上げると、親子の会話が「返す、返さない」だけになり、強いストレスを生む。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">これはゲームにのめり込んでいる子どもについての相談の場面の記載で、全ての子どもに当てはまるものではありません。それでも、取り上げることが話し合いの代わりにならない点は、どの家庭にも参考になります。民法821条は、親が子の監護・教育にあたって、子の人格を尊重し、年齢と発達の程度に配慮するよう定めています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://mhlw-grants.niph.go.jp/system/files/report_pdf/202218008A-buntan2.pdf", "厚生労働科学研究 令和4年度 分担研究報告書（ゲーム依存相談対応ガイドライン）46〜50頁（PDF）")}、{a("https://laws.e-gov.go.jp/law/129AC0000000089", "e-Gov 民法")}。最後の段落の前半は当サイトの見解です（{CHECKED}）</p>
          <h2 className="section-title">取り上げる代わりに使える機能</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">端末</th>
                  <th className="p-3 text-left border-b-2 border-blue">機能</th>
                  <th className="p-3 text-left border-b-2 border-blue">できること</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">iPhone（iOS 26）</td>
                  <td className="p-3 text-left text-g700">スクリーンタイムの「休止時間」</td>
                  <td className="p-3 text-left text-g700">決めた時間に、許可したアプリと連絡先以外を使えなくする。「明日まで休止時間をオンにする」でその場で止めることもできる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">iPhone（iOS 27）</td>
                  <td className="p-3 text-left text-g700">「スクリーンタイムのスケジュール」</td>
                  <td className="p-3 text-left text-g700">iOS 27では、設定→ファミリー→子どもの名前から設定する方式に変わっている</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Android</td>
                  <td className="p-3 text-left text-g700">ファミリーリンクの「ロック」</td>
                  <td className="p-3 text-left text-g700">保護者のスマホから子どもの端末をロックする。通話プランがあれば、電話への応答と緊急通報はできる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Android</td>
                  <td className="p-3 text-left text-g700">「休息時間」「スクールタイム」</td>
                  <td className="p-3 text-left text-g700">夜間や授業中に使える機能を絞る。休息時間中も通話はできる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">端末ごと取り上げると、緊急時に連絡が取れなくなります。機能で時間を区切れば、家族への連絡は残したまま利用を止められます。設定の詳しい手順は「iPhoneのアプリ制限」と「ファミリーリンクの設定」で紹介しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/guide/iphone/iphb0c7313c9/26/ios/26", "Apple「iPhoneのスクリーンタイムにスケジュールを設定する」（iOS 26）")}、{a("https://support.google.com/families/answer/7103340?hl=ja", "Google ファミリーリンク「お子様の利用時間を管理する」")}、{a("https://support.google.com/families/answer/15938652?hl=ja", "Google「お子様のデバイスでスケジュールを設定する」")}。最後の段落の前半は当サイトの見解です（{CHECKED}）</p>
          <h2 className="section-title">取り上げる前に確認したいこと</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. ルールと「守れなかったとき」を、子どもと一緒に決めて紙に書いてあるか。</li>
            <li>2. 守れなかった理由を、まず子どもから聞いたか。</li>
            <li>3. 預ける期間と、返す条件を先に伝えたか。</li>
            <li>4. 連絡手段がなくならないよう、機能での制限で代えられないか。</li>
          </ol>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.e-rule.metro.tokyo.lg.jp/uploads/2026/03/e3961b520840607b40cf97044016219d.pdf", "東京都「ファミリeルール」宣言書・3つのコツ（PDF）")}、{a("https://www.soumu.go.jp/main_content/000734093.pdf", "内閣府・総務省ほか「ネット・スマホのある時代の子育て」（PDF）")}。1〜4は各資料をもとに当サイトが整理した提案です（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.mext.go.jp/a_menu/shotou/seitoshidou/20261204-ope_dev04-1.pdf", "文部科学省「学校における携帯電話の取扱い等について（通知）」（令和2年7月31日・PDF）")}、{a("https://www.e-rule.metro.tokyo.lg.jp/uploads/2026/03/e3961b520840607b40cf97044016219d.pdf", "東京都「ファミリeルール」宣言書・3つのコツ（PDF）")}、{a("https://mhlw-grants.niph.go.jp/system/files/report_pdf/202218008A-buntan2.pdf", "厚生労働科学研究 令和4年度 分担研究報告書（ゲーム依存相談対応ガイドライン）46〜50頁（PDF）")}。2つ目・3つ目の回答の後半は当サイトの見解です（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-primary">子どものスマホのルール</Link>
              <Link href="/knowledge/iphone-app-seigen/" className="btn-accent">iPhoneのアプリ制限</Link>
              <Link href="/knowledge/family-link-settei/" className="btn-primary">ファミリーリンクの設定</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
