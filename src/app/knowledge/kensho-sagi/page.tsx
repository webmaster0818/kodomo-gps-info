import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "懸賞詐欺の手口と見分け方｜「当選しました」のDMで聞かれたら偽物と考える情報と、企業6社の公式の注意・入力後の対処【2026年12月】",
  description:
    "SNSのプレゼント企画や当選メールを装う懸賞詐欺を、消費生活センターの相談事例と企業6社の公式のお知らせで整理しています。本物の当選連絡との違い、子どもが応募する前の確認、カード番号やパスワードを入力したときの対処と相談先も掲載しています。",
  keywords: ["懸賞詐欺", "懸賞詐欺 SNS", "当選しました 詐欺", "プレゼント企画 詐欺"],
};

const CHECKED = '2026年12月22日確認';

const faqData = [
  {
    q: "DMで「当選しました」と届いたら、すべて詐欺ですか？",
    a: "すべてではありません。有楽製菓やパナソニックのように、DMで当選を知らせ、フォームで発送先を聞く企業もあります。企業の公式サイトに載っているアカウントからの連絡かを確かめ、カード番号やパスワードを聞かれたら偽物と考えてください。",
  },
  {
    q: "当選金の受け取りに手数料が必要と言われました。払ってもよいですか？",
    a: "払わないでください。広島県の消費生活センターは、当選金を受け取るためなどと言って事前にお金を請求するのは詐欺だと説明しています。",
  },
  {
    q: "子どもが住所と名前だけ送ってしまいました。どうすればよいですか？",
    a: "相手をブロックし、続けて届く連絡や請求には応じないようにします。やり取りの画面を保存し、不安があれば消費者ホットライン188に相談してください。",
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

export default function KenshoSagiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "懸賞詐欺の手口と見分け方", datePublished: '2026-12-22', dateModified: '2026-12-22', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "懸賞詐欺の手口と見分け方" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">ネット詐欺</span>
            <span className="tag-pill bg-orange text-white">安全対策</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">懸賞詐欺とは？「当選しました」の手口と、本物の当選連絡との見分け方</h1>
          <p className="text-g600 text-lg">SNSのプレゼント企画や当選の連絡を装う詐欺の手口と見分け方、入力してしまったときの対処を、公的資料と企業の公式のお知らせで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">当選の連絡でカード番号・パスワード・認証コード・お金を求められたら、詐欺と考えて手を止めます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>応募していない懸賞に当選することはありません</strong>（埼玉県の説明）。</li>
              <li>・<strong>お金を先に払わせる</strong>：当選金を受け取るために事前にお金を請求するのは詐欺だと、広島県は説明しています。</li>
              <li>・<strong>DMというだけでは判断できない</strong>：本物の企業もDMで当選を知らせることがあります。送り主のアカウントと、聞かれる内容で確かめます。</li>
            </ul>
          </div>

          <h2 className="section-title">相談窓口に寄せられた手口</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">入口</th>
                  <th className="p-3 text-left border-b-2 border-blue">求められたこと</th>
                  <th className="p-3 text-left border-b-2 border-blue">被害</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">「当選者に100万円」というSNSの投稿。フォローすると当選のDMが届く</td>
                  <td className="p-3 text-left text-g700">バーチャルカードを作り、番号・有効期限・セキュリティコードが写った画面を送る</td>
                  <td className="p-3 text-left text-g700">10万円分を決済された（広島県）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">有名人の名前を使った賞金企画の当選メッセージ</td>
                  <td className="p-3 text-left text-g700">URLを開いて、クレジットカードの情報を登録する</td>
                  <td className="p-3 text-left text-g700">海外のサイトの会費として毎月5千円を請求された（埼玉県）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">「3億円当選」と表示されるメール</td>
                  <td className="p-3 text-left text-g700">事務手数料の2千円を電子マネーで払う。その後も名目を変えて請求が続く</td>
                  <td className="p-3 text-left text-g700">総額で約200万円を支払った（埼玉県）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">いずれも、当選という良い知らせの後に、受け取るための手続きとしてカード番号やお金を求めています。金額が小さい手数料から始まる例もあります。</p>
          <p className="text-sm text-g700 mb-3">国民生活センターは、手続き費用などの名目で高額なお金を請求するサイトを「利益誘引型のサイト」と呼び、2019年度は3,309件の相談があったと公表しています。当選金のほかに、悩みを聞く副業なども含む件数です。懸賞の詐欺だけの件数や、未成年だけの件数は見つかりませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pref.hiroshima.lg.jp/site/syouhiseikatsucenter/keihatsu07-0127.html", "広島県消費生活センター（2025年1月27日）")}、{a("https://www.pref.saitama.lg.jp/b0304/shohisoudan/jirei/fushin/20201215.html", "埼玉県（2026年2月19日）")}、{a("https://www.kokusen.go.jp/news/data/n-20200716_1.html", "国民生活センター（2020年7月16日）")}（{CHECKED}）</p>
          <h2 className="section-title">子どもが巻き込まれやすい誘い方</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>ゲームのアイテムやコイン</strong>：「アイテムをあげるから」とIDやパスワードを聞き、アカウントを乗っ取ります。総務省の事例集にも、ポイントと引き換えに教えて入れなくなった例があります。</li>
            <li>・<strong>偽のアンケート</strong>：プレゼントと引き換えに、名前や住所、電話番号を入力させます。</li>
            <li>・<strong>「〇万円プレゼント！」の投稿</strong>：当選の手続きとしてバーチャルカードを作らせ、チャージしたお金を使います。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">バーチャルカードはアプリだけで作れるものがあり、クレジットカードを持たない中高生も被害にあうおそれがあります。カードを持たせていないから大丈夫とは考えず、カードの番号の画面を人に送らないことを約束しておきます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.city.funabashi.lg.jp/gakkou/0001/takasato-e/0003/p137781_d/fil/R8_1.pdf", "船橋市の小学校の配布資料")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/game.html", "総務省「インターネットトラブル事例集」")}。バーチャルカードの注意は当サイトの整理です（{CHECKED}）</p>
          <h2 className="section-title">企業6社が公式に案内していること</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">企業</th>
                  <th className="p-3 text-left border-b-2 border-blue">公式のお知らせの内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">有楽製菓（ブラックサンダー）</td>
                  <td className="p-3 text-left text-g700">案内している公式アカウント以外から、お客様に連絡することはない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ソフトバンク</td>
                  <td className="p-3 text-left text-g700">グループ各社のSNS公式アカウントが、PayPay IDや個人情報を聞くことはない。公式マークだけで安全と判断しない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">すき家</td>
                  <td className="p-3 text-left text-g700">飲料会社とのキャンペーンを装う偽アカウントを確認。公式Xは @sukiya_jp</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">モスバーガー</td>
                  <td className="p-3 text-left text-g700">DMのURLには絶対にアクセスせず、偽アカウントをブロックする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">サンリオ</td>
                  <td className="p-3 text-left text-g700">2025年12月の時点でXのキャンペーンは行っていない。DMの削除とブロック、報告をすすめる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">デルタインターナショナル（ロカボナッツ）</td>
                  <td className="p-3 text-left text-g700">公式アカウントがクレジットカード情報を聞くことは一切ない。当選者に聞くのは氏名・住所・電話番号だけ</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">6社のうちデルタインターナショナルは、カード情報を聞かないことをはっきり書いています。一方で、氏名や住所は本物の当選でも発送のために必要です。個人情報を聞かれたら必ず偽物、とは言い切れません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.yurakuseika.co.jp/news/1786/", "有楽製菓（2026年1月26日）")}、{a("https://www.softbank.jp/sbnews/entry/20260611_01", "ソフトバンク（2026年6月11日）")}、{a("https://www.sukiya.jp/news/2026/10/NEWS1005.html", "すき家（2026年10月5日）")}、{a("https://www.mos.jp/topics/20251229_1/", "モスバーガー（2025年12月29日）")}、{a("https://www.sanrio.co.jp/information/20251208/", "サンリオ（2025年12月8日）")}、{a("https://www.delta-i.co.jp/locabonuts_campaign_2205", "デルタインターナショナル（2022年5月20日）")}。お知らせの時点の内容です。比較は当サイトの整理です（{CHECKED}）</p>
          <h2 className="section-title">本物の当選連絡との見分け方</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">確認する点</th>
                  <th className="p-3 text-left border-b-2 border-blue">本物でもあること</th>
                  <th className="p-3 text-left border-b-2 border-blue">偽物を疑うこと</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">連絡の方法</td>
                  <td className="p-3 text-left text-g700">公式アカウントのDMから、発送先の入力フォームに進む</td>
                  <td className="p-3 text-left text-g700">応募していないのに当選の連絡が来る。返信やコメントで急にDMへ誘う</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">聞かれる内容</td>
                  <td className="p-3 text-left text-g700">氏名、住所、電話番号</td>
                  <td className="p-3 text-left text-g700">カード番号、セキュリティコード、パスワード、SMSの認証コード、身分証の画像</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">お金</td>
                  <td className="p-3 text-left text-g700">—</td>
                  <td className="p-3 text-left text-g700">手数料、送料、税金などを先に払うよう求める</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">アカウント</td>
                  <td className="p-3 text-left text-g700">企業の公式サイトからリンクされている</td>
                  <td className="p-3 text-left text-g700">IDが1文字違う、開設が新しい、フォロワーの数が不自然</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">公式マークは判断材料の1つですが、栃木県警察は購入できるものもあると注意しています。DMのURLは開かず、企業の公式サイトを自分で検索し、そこに載っているSNSのアカウントと一致するかを確かめるのが確実です。</p>
          <p className="text-sm text-g700 mb-3">賞金が高額だからといって、それだけで偽物とも限りません。商品の購入などを条件にしないオープン懸賞には、金額の上限の定めがないためです。商品を買うことが条件の一般懸賞では、取引価額が5,000円以上の場合、景品は10万円が上限です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pref.tochigi.lg.jp/keisatu/n14/seikatu/documents/20260123092947.pdf", "栃木県警察（令和8年1月）")}、{a("https://www.yurakuseika.co.jp/follow-quote-repost_campaign/", "有楽製菓のXキャンペーン規約")}、{a("https://panasonic.jp/info/campaign_rules.html", "パナソニックのキャンペーン規約")}、{a("https://www.caa.go.jp/policies/policy/representation/fair_labeling/premium_regulation", "消費者庁「景品規制の概要」")}、{a("https://www.delta-i.co.jp/locabonuts_campaign_2205", "デルタインターナショナル（2022年5月20日）")}。表は、これらの資料をもとにした当サイトの整理です（{CHECKED}）</p>
          <h2 className="section-title">子どもが懸賞に応募する前の確認</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・応募できる年齢と、保護者の同意の要否を応募要項で確かめる。有楽製菓のXの規約では、15歳未満は保護者の同意が必要です。</li>
            <li>・応募に使うアカウントに、本名や学校名を載せない。</li>
            <li>・応募した懸賞の名前と日付を家族で控えておく。覚えのない当選の連絡に気づきやすくなります。</li>
            <li>・当選の連絡が来たら、返信する前に保護者に見せる。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.yurakuseika.co.jp/follow-quote-repost_campaign/", "有楽製菓のXキャンペーン規約")}。1つ目以外は当サイトの提案です（{CHECKED}）</p>
          <h2 className="section-title">入力した・支払ったときの対処</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">してしまったこと</th>
                  <th className="p-3 text-left border-b-2 border-blue">すること</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">カード番号を伝えた</td>
                  <td className="p-3 text-left text-g700">すぐにカード会社へ連絡し、請求の保留や番号の変更を頼む。バーチャルカードも発行元に連絡する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">パスワードを入力した</td>
                  <td className="p-3 text-left text-g700">そのサービスと、同じパスワードを使うほかのサービスのパスワードを変える</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">お金を払った</td>
                  <td className="p-3 text-left text-g700">決済サービスとカード会社に連絡し、警察に相談する。返金を約束する別の業者には頼まない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">住所や電話番号を伝えた</td>
                  <td className="p-3 text-left text-g700">相手をブロックし、不審な電話や請求に応じない。心配なときは消費生活センターに相談する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">カードで払った場合は、チャージバックという仕組みで返金される可能性があります。使えるかどうかはカード会社が判断し、期限もあるため、早めの連絡が大切です。</p>
          <p className="text-sm text-g700 mb-3">相談先は、消費者ホットライン 188 と、警察相談専用電話 #9110 です。偽アカウントは、Xでは第三者でも相手のプロフィールから報告できます。DMや支払いの画面は、削除する前に保存しておきます。</p>
          <p className="text-sm text-g700 mb-3">偽のサイトの確認は<Link href="/knowledge/nise-site-miwakekata/" className="text-blue underline">偽サイトの見分け方</Link>、メールやSMSの場合は<Link href="/knowledge/phishing-miwakekata/" className="text-blue underline">フィッシング詐欺の見分け方</Link>、アカウントに入れなくなったときは<Link href="/knowledge/account-nottori/" className="text-blue underline">アカウント乗っ取りの確認と対処</Link>で紹介しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pref.saitama.lg.jp/b0304/shohisoudan/jirei/fushin/20201215.html", "埼玉県（2026年2月19日）")}、{a("https://www.shouhiseikatu.metro.tokyo.lg.jp/manabitai/shouhisha/176/01.html", "東京都「わたしは消費者」176号")}、{a("https://help.x.com/ja/safety-and-security/report-x-impersonation", "Xヘルプセンター")}、{a("https://www.gov-online.go.jp/article/201309/entry-7508.html", "政府広報オンライン「#9110」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.yurakuseika.co.jp/follow-quote-repost_campaign/", "有楽製菓のXキャンペーン規約")}、{a("https://panasonic.jp/info/campaign_rules.html", "パナソニックのキャンペーン規約")}、{a("https://www.pref.hiroshima.lg.jp/site/syouhiseikatsucenter/keihatsu07-0127.html", "広島県消費生活センター（2025年1月27日）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/phishing-miwakekata/" className="btn-primary">フィッシング詐欺の見分け方</Link>
              <Link href="/knowledge/nise-site-miwakekata/" className="btn-accent">偽サイトの見分け方</Link>
              <Link href="/knowledge/one-click-sagi/" className="btn-primary">ワンクリック詐欺の対処</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
