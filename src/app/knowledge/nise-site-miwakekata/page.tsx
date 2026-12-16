import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "偽サイトの見分け方｜国民生活センター・警察庁・消費者庁の確認項目を比較、子どもの買い物で見る8項目と注文後の支払い方法別の対処【2026年12月】",
  description:
    "偽サイトの見分け方を、国民生活センター・警察庁・消費者庁が示す確認項目の比較で整理しています。子どもがネットで買い物をする前に見る8項目、注文してしまった後の支払い方法別の対処も掲載しています。",
  keywords: ["偽サイト 見分け方", "偽サイト 見分け方 子供", "偽通販サイト", "偽サイト 注文してしまった"],
};

const CHECKED = '2026年12月16日確認';

const faqData = [
  {
    q: "httpsで始まるサイトなら安全ですか？",
    a: "安全とは限りません。「https」は通信が暗号化されている印で、運営者が信頼できることを示すものではありません。総務省のマニュアルも、本物のURLに似せた偽のURLの場合があるため、URL全体を確認するよう案内しています。",
  },
  {
    q: "偽サイトで注文してしまいました。最初に何をすればよいですか？",
    a: "支払いに使った会社へ連絡します。クレジットカードはカード会社、銀行振込は振込先の金融機関、〇〇ペイは決済サービスの会社です。そのうえで、消費者ホットライン188と警察に相談してください。",
  },
  {
    q: "名前や住所だけ入力した場合はどうなりますか？",
    a: "すぐに金銭の被害につながるとは限りませんが、別の詐欺の連絡に使われるおそれがあります。知らない相手からのメールや電話に応じず、身に覚えのない荷物は受け取らないようにします。パスワードも入力した場合は変更してください。",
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

export default function NiseSiteMiwakekataPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "偽サイトの見分け方", datePublished: '2026-12-16', dateModified: '2026-12-16', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "偽サイトの見分け方" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">詐欺対策</span>
            <span className="tag-pill bg-orange text-white">買い物</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">偽サイトの見分け方｜子どもがネットで買い物をする前の確認項目</h1>
          <p className="text-g600 text-lg">偽の通販サイトを見分ける確認項目と、注文してしまった後の対処を、公的機関の資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">「極端に安い」「日本語が不自然」「URLがおかしい」は、3つの機関が共通して挙げる特徴です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>買う前</strong>：価格、日本語、URL、支払い方法、事業者の住所と連絡先を確認します。</li>
              <li>・<strong>1つも当てはまらなくても安全とは限りません</strong>：国民生活センターも、該当しない偽サイトがあると説明しています。</li>
              <li>・<strong>注文した後</strong>：支払い方法によって連絡先が異なります。早いほど返金の可能性が高まります。</li>
            </ul>
          </div>

          <h2 className="section-title">3つの機関が挙げる確認項目の比較</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">確認項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">国民生活センター</th>
                  <th className="p-3 text-left border-b-2 border-blue">警察庁</th>
                  <th className="p-3 text-left border-b-2 border-blue">消費者庁</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">価格が極端に安い、値引きが大きい</td>
                  <td className="p-3 text-left text-g700">○</td>
                  <td className="p-3 text-left text-g700">○</td>
                  <td className="p-3 text-left text-g700">○</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">日本語の表現や字体が不自然</td>
                  <td className="p-3 text-left text-g700">○</td>
                  <td className="p-3 text-left text-g700">○</td>
                  <td className="p-3 text-left text-g700">○</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">URLがおかしい</td>
                  <td className="p-3 text-left text-g700">○ 正式な表記と少し違う</td>
                  <td className="p-3 text-left text-g700">○ ドメインに違和感</td>
                  <td className="p-3 text-left text-g700">○ 日本国外のドメイン</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">支払い方法が限られている</td>
                  <td className="p-3 text-left text-g700">○</td>
                  <td className="p-3 text-left text-g700">○</td>
                  <td className="p-3 text-left text-g700">△ 個人名義の口座に注意</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">住所や会社の情報がない、または虚偽</td>
                  <td className="p-3 text-left text-g700">○</td>
                  <td className="p-3 text-left text-g700">○</td>
                  <td className="p-3 text-left text-g700">△ 名称を検索して確認</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">連絡先が問い合わせフォームやフリーメールだけ</td>
                  <td className="p-3 text-left text-g700">○</td>
                  <td className="p-3 text-left text-g700">—</td>
                  <td className="p-3 text-left text-g700">—</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">「本日限り」などと購入を急がせる</td>
                  <td className="p-3 text-left text-g700">—</td>
                  <td className="p-3 text-left text-g700">○</td>
                  <td className="p-3 text-left text-g700">—</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">フリマサイトなどの画像や説明文を使い回している</td>
                  <td className="p-3 text-left text-g700">—</td>
                  <td className="p-3 text-left text-g700">—</td>
                  <td className="p-3 text-left text-g700">○</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">価格、日本語、URLの3項目は、3つの機関がそろって挙げています。時間がないときは、まずこの3つを確認してください。「—」は、比較した資料の確認項目に記載がないという意味で、その機関が否定しているものではありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.kokusen.go.jp/news/data/n-20230130_1.html", "国民生活センター「その通販サイト本物ですか！？」（2023年1月30日）")}、{a("https://www.npa.go.jp/bureau/cyber/countermeasures/fake-shop.html", "警察庁 偽ショッピングサイト・詐欺サイト対策")}、{a("https://www.caa.go.jp/notice/assets/consumer_policy_cms103_260804_02.pdf", "消費者庁 注意喚起（令和8年8月4日）")}。比較と△の判断は当サイトによるものです（{CHECKED}）</p>
          <h2 className="section-title">子どもと一緒に確認する8項目</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. ほかの店と比べて、安すぎないか。</li>
            <li>2. 売り切れや限定の商品が、なぜかこのサイトだけで買えないか。</li>
            <li>3. 説明文の日本語や漢字の字体がおかしくないか。</li>
            <li>4. アドレスのつづりが、公式のものと少し違っていないか。</li>
            <li>5. 会社名・住所・電話番号が書かれているか。住所を検索して、無関係の場所が出てこないか。</li>
            <li>6. 支払いが銀行振込だけ、振込先が個人の名前、となっていないか。</li>
            <li>7. 「〇〇ペイ」で、お店への「支払う」ではなく、個人あての「送る」を求められていないか。</li>
            <li>8. サイト名で検索して、偽サイトの注意情報が出てこないか。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">1つでも当てはまるときは、注文せずに保護者に見せる約束にしておきます。「https://」で始まっていることや鍵のマークは、通信が暗号化されている印で、お店が本物である証明にはなりません。検索結果の上位やSNSの広告に偽サイトが出る場合もあります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.kokusen.go.jp/news/data/n-20230130_1.html", "国民生活センター「その通販サイト本物ですか！？」（2023年1月30日）")}、{a("https://www.npa.go.jp/bureau/cyber/countermeasures/fake-shop.html", "警察庁 偽ショッピングサイト・詐欺サイト対策")}、{a("https://www.caa.go.jp/notice/assets/consumer_policy_cms103_260804_02.pdf", "消費者庁 注意喚起（令和8年8月4日）")}、{a("https://www.kokusen.go.jp/news/data/n-20251118_1.html", "国民生活センター「〇〇ペイで返金します」詐欺（2025年11月18日）")}、{a("https://www.kokusen.go.jp/news/data/n-20260617_1.html", "同「悪質通販サイトにご注意ください」（2026年6月17日）")}をもとに当サイトが作成（{CHECKED}）</p>
          <h2 className="section-title">サイトを調べられるサービス</h2>
          <p className="text-sm text-g700 mb-3">警察庁は、サイトの危険性を確認できるサービスとして「{a("https://sagicheck.jp/", "SAGICHECK")}」を案内しています。URLを入力すると判定が表示されます。同サービスは、判定結果は完璧ではなく、参考として使うよう説明しています。安全と表示された場合も、上の8項目とあわせて判断してください。</p>
          <p className="text-sm text-g700 mb-3">国民生活センターの越境消費者センターも、相談をもとにした「悪質通販サイト情報」を公表しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/cyber/countermeasures/fake-shop.html", "警察庁 偽ショッピングサイト・詐欺サイト対策")}、{a("https://sagicheck.jp/", "SAGICHECK")}、{a("https://www.kokusen.go.jp/news/data/n-20260617_1.html", "国民生活センター「悪質通販サイトにご注意ください」（2026年6月17日）")}（{CHECKED}）</p>
          <h2 className="section-title">注文してしまった後の対処</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">支払い方法</th>
                  <th className="p-3 text-left border-b-2 border-blue">すぐに行うこと</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">クレジットカード</td>
                  <td className="p-3 text-left text-g700">カード会社に連絡し、支払いの停止を依頼する。利用明細も確認する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">銀行振込</td>
                  <td className="p-3 text-left text-g700">振込先の金融機関に連絡し、振り込め詐欺救済法による救済を求めると伝える。警察にも届け出る</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">代金引換</td>
                  <td className="p-3 text-left text-g700">注文直後なら、キャンセルの連絡をする。届いた場合は、送り状の依頼人が注文先と違うときなどに、代金を払わず受け取りを断る</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">コード決済（〇〇ペイ）</td>
                  <td className="p-3 text-left text-g700">決済サービスの会社に申し出て、警察にも相談する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">IDやパスワードを入力した</td>
                  <td className="p-3 text-left text-g700">同じID・パスワードを使うすべてのサービスで変更する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">サイトのURLと画面、振込の記録、メールのやり取りは、相談のときに必要です。消さずに保存してください。相談先は、消費者ホットライン188と警察相談専用電話 #9110 です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.kokusen.go.jp/news/data/n-20230130_1.html", "国民生活センター「その通販サイト本物ですか！？」（2023年1月30日）")}、{a("https://www.npa.go.jp/bureau/cyber/countermeasures/fake-shop.html", "警察庁 偽ショッピングサイト・詐欺サイト対策")}、{a("https://www.kokusen.go.jp/news/data/n-20251118_1.html", "国民生活センター「〇〇ペイで返金します」詐欺（2025年11月18日）")}（{CHECKED}）</p>
          <h2 className="section-title">「欠品なので〇〇ペイで返金します」は詐欺の手口です</h2>
          <p className="text-sm text-g700 mb-3">注文の後に「欠品のため返金する」と連絡し、LINEの友だち登録や画面の共有を求め、返金の手続きに見せかけて送金させる手口があります。国民生活センターの事例では、6,000円の商品の返金手続きのつもりで、13万円を送金していました。</p>
          <p className="text-sm text-g700 mb-3">消費者庁が2026年8月に公表した事例でも、返金のためとしてスマートフォンの遠隔操作を求められています。返金のために、LINEの登録や画面の共有、遠隔操作を求められたら応じないでください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.kokusen.go.jp/news/data/n-20251118_1.html", "国民生活センター「〇〇ペイで返金します」詐欺（2025年11月18日）")}、{a("https://www.caa.go.jp/notice/assets/consumer_policy_cms103_260804_02.pdf", "消費者庁 注意喚起（令和8年8月4日）")}（{CHECKED}）</p>
          <h2 className="section-title">偽サイトの報告は1年で約1.4倍</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年</th>
                  <th className="p-3 text-left border-b-2 border-blue">警察庁への偽サイト等の情報報告件数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和3年</td>
                  <td className="p-3 text-left text-g700">29,475件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和4年</td>
                  <td className="p-3 text-left text-g700">381,831件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和5年</td>
                  <td className="p-3 text-left text-g700">487,849件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和6年</td>
                  <td className="p-3 text-left text-g700">728,269件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和7年</td>
                  <td className="p-3 text-left text-g700">1,033,675件</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">都道府県警察などが相談等を通じて把握したURLの件数で、通販を装うサイトのほか、実在の企業をまねて情報を盗むフィッシングサイトも含みます。被害の件数ではありません。</p>
          <p className="text-sm text-g700 mb-3">国民生活センターの調査では、未成年者の相談は、年齢が低いうちはオンラインゲームが多く、年齢が高くなるにつれて洋服や運動靴などのネット通販が増える傾向があります。自分で買い物を始める時期に、確認の方法を伝えておくことが大切です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.police.pref.nara.jp/cmsfiles/contents/0000003/3629/R07_cyber_jousei.pdf", "警察庁「令和7年におけるサイバー空間をめぐる脅威の情勢等について」（奈良県警察掲載）")}32頁、{a("https://www.kokusen.go.jp/news/data/n-20250305_1.html", "国民生活センター「未成年者の消費者トラブルについての現況調査」")}。倍率は当サイトの計算です（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.kokusen.go.jp/news/data/n-20230130_1.html", "国民生活センター「その通販サイト本物ですか！？」（2023年1月30日）")}、{a("https://www.npa.go.jp/bureau/cyber/countermeasures/fake-shop.html", "警察庁 偽ショッピングサイト・詐欺サイト対策")}、{a("https://www.soumu.go.jp/main_content/000989921.pdf", "総務省「公衆Wi-Fi利用者向け 簡易マニュアル」（令和7年2月版）")}4頁。3つ目の回答には当サイトの見解を含みます（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/one-click-sagi/" className="btn-primary">ワンクリック詐欺の対処法</Link>
              <Link href="/knowledge/free-wifi-kiken/" className="btn-accent">フリーWi-Fiの危険性</Link>
              <Link href="/knowledge/smartphone-literacy/" className="btn-primary">スマホリテラシーとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
