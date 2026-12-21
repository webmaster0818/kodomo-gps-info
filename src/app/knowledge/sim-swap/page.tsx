import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "SIMスワップとは？｜急に圏外になったときの確認と携帯4社の回線停止の電話番号・再発行の本人確認を比較【2026年12月】",
  description:
    "SIMスワップは、SIMの再発行などで電話番号を乗っ取る手口です。警察庁の被害件数、急に圏外になったときの確認、ドコモ・au・ソフトバンク・楽天モバイルの停止窓口と本人確認の違い、家族でできる予防を公式資料で確認しました。",
  keywords: "SIMスワップ,SIMスワップ 対策,SIMスワップ 圏外,SIMハイジャック",
};

const CHECKED = '2026年12月21日確認';

const faqData = [
  {
    q: "SIMスワップに遭うとどうなりますか？",
    a: "電話番号が相手のSIMに移るため、自分のスマホが圏外になり、SMSの確認コードも相手に届きます。銀行口座やSNSなどに入られるおそれがあります。",
  },
  {
    q: "急に圏外になったらSIMスワップですか？",
    a: "通信障害や端末の不具合の場合もあります。電源の入れ直しと障害情報の確認をして、障害がなく、身に覚えのない再発行や送金の通知が届いている場合は、すぐに携帯電話会社へ連絡してください。",
  },
  {
    q: "SIMスワップを防ぐ設定はありますか？",
    a: "SIMの再発行をあらかじめ止めておく設定は、携帯4社の公式サイトでは確認できませんでした。パスワードの使い回しをやめ、SMS以外の認証（パスキーなど）に切り替えることが予防になります。",
  },
  {
    q: "どこに連絡すればよいですか？",
    a: "まず携帯電話会社の停止窓口に連絡します。ドコモは0120-524-360、auは0120-925-314、ソフトバンクは0800-919-0113、楽天モバイルは0800-600-0500で、いずれも24時間受け付けています（2026年12月21日確認）。",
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

export default function SimSwapPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "SIMスワップとは", datePublished: '2026-12-21', dateModified: '2026-12-21', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "SIMスワップとは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">お役立ち</span>
            <span className="tag-pill bg-orange text-white">ネットトラブル</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">SIMスワップとは？｜気づくサインと携帯4社の停止窓口、家族でできる予防</h1>
          <p className="text-g600 text-lg">電話番号を乗っ取る「SIMスワップ」について、被害の件数、気づくサイン、携帯4社の連絡先と本人確認、予防の方法を整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：電話番号を乗っ取り、SMSの確認コードを盗む手口です。急に圏外になり不審な通知も届いたら、すぐ携帯電話会社へ連絡します</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・銀行の不正送金の被害は、令和4年に78件・約3億9,400万円、令和6年に11件・約4,600万円でした</li>
              <li>・携帯4社とも、24時間受け付ける回線停止の窓口があります</li>
              <li>・ワンタイムパスワードは、電話で聞かれても教えないことが基本です</li>
              <li>・パスキーは、SIM を乗っ取って SMS 認証を突破する攻撃にも耐性があると IPA が説明しています</li>
            </ul>
          </div>

          <h2 className="section-title">SIMスワップとは：電話番号ごと乗っ取られる手口</h2>
          <p className="text-sm text-g700 mb-3">警察庁は SIMスワップを、偽造した本人確認書類を使って他人になりすまし、MNP（携帯電話番号ポータビリティ）や SIMカードの再発行の手続きを行って、携帯電話番号を乗っ取る手口と説明しています。</p>
          <p className="text-sm text-g700 mb-3">電話番号を乗っ取られると、SMS で届く確認コードも相手の手元に届きます。その結果、銀行口座やキャッシュレス決済、SNS のアカウントに入られるおそれがあります。福岡県警察は、偽のメールで ID などを入力させ、電話でワンタイムパスワードを聞き出し、その後に携帯電話が圏外になる流れを紹介しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/publications/statistics/cybersecurity/data/R7/R07_cyber_jousei.pdf", "警察庁 令和7年のサイバー空間の脅威情勢（PDF）")}、{a("https://www.police.pref.fukuoka.jp/data/open/cnt/3/22941/1/HP_SIM.pdf", "福岡県警察（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">被害はどのくらい起きているか</h2>
          <p className="text-sm text-g700 mb-3">警察庁の統計から、SIMスワップによる銀行の不正送金の件数と被害額をまとめました。キャッシュレス決済や SNS の乗っ取りは含まれていません。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">期間</th>
                  <th className="p-3 text-left border-b-2 border-blue">件数</th>
                  <th className="p-3 text-left border-b-2 border-blue">被害額（概数）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和4年</td>
                  <td className="p-3 text-left text-g700">78件</td>
                  <td className="p-3 text-left text-g700">3億9,400万円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和5年</td>
                  <td className="p-3 text-left text-g700">4件</td>
                  <td className="p-3 text-left text-g700">3,400万円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和6年</td>
                  <td className="p-3 text-left text-g700">11件</td>
                  <td className="p-3 text-left text-g700">4,600万円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和7年上半期</td>
                  <td className="p-3 text-left text-g700">4件</td>
                  <td className="p-3 text-left text-g700">900万円</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">令和4年9月に警察庁と総務省が携帯電話会社に本人確認の強化を要請し、翌年は大きく減りました。しかし令和6年に再び確認され、同年5月に2度目の要請が行われています。1件当たりの被害額は、令和4年は約505万円、令和6年は約418万円です（当サイトの計算）。件数は少なくても、1件の被害が大きい手口です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/publications/statistics/cybersecurity/data/R7kami/R07_jyousei_date.xlsx", "警察庁 令和7年上半期 統計データ（Excel）")}、{a("https://www.npa.go.jp/publications/statistics/cybersecurity/data/R5/R05_cyber_jousei.pdf", "警察庁 令和5年（PDF）")}、{a("https://www.npa.go.jp/publications/statistics/cybersecurity/data/R6kami/R06_kami_cyber_jousei.pdf", "警察庁 令和6年上半期（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">気づくサイン：急に圏外になったら</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・スマホが突然「圏外」になり、電話や SMS の送受信ができなくなる。</li>
            <li>・身に覚えのない SIM の再発行の通知が届く。</li>
            <li>・身に覚えのない送金、カードの利用、パスワード変更のお知らせが届く。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">圏外になる原因には、通信障害や端末・SIM の不具合もあります。まず電源の入れ直しと、携帯電話会社の障害情報を確認してください。障害がなく、上のようなお知らせも届いている場合は、すぐに携帯電話会社へ連絡します。自分のスマホが使えないときは、Wi-Fi、パソコン、家族の電話、固定電話、公衆電話から連絡できます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.paypay-bank.co.jp/news/2026/0122-02.html", "PayPay銀行")}、{a("https://paypay.ne.jp/notice/20260123/s-01/", "PayPay")}、{a("https://www.docomo.ne.jp/faq/detail?faqId=239218", "NTTドコモ よくある質問")}（{CHECKED}）</p>
          <h2 className="section-title">携帯4社の回線停止の連絡先</h2>
          <p className="text-sm text-g700 mb-3">各社とも、紛失・盗難などのための24時間の停止窓口があります。家族のスマホや紙にも控えておくと、本人のスマホが使えないときに役立ちます。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">会社</th>
                  <th className="p-3 text-left border-b-2 border-blue">自社の携帯電話から</th>
                  <th className="p-3 text-left border-b-2 border-blue">一般電話などから</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ドコモ</td>
                  <td className="p-3 text-left text-g700">15712</td>
                  <td className="p-3 text-left text-g700">0120-524-360</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">au</td>
                  <td className="p-3 text-left text-g700">0077-7-113</td>
                  <td className="p-3 text-left text-g700">0077-7-113（つながらない場合は 0120-925-314）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ソフトバンク</td>
                  <td className="p-3 text-left text-g700">113</td>
                  <td className="p-3 text-left text-g700">0800-919-0113</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">楽天モバイル</td>
                  <td className="p-3 text-left text-g700">0800-600-0500</td>
                  <td className="p-3 text-left text-g700">0800-600-0500</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.docomo.ne.jp/faq/detail?faqId=145149", "NTTドコモ")}、{a("https://www.au.com/support/service/mobile/procedure/service/stopping/", "au")}、{a("https://www.softbank.jp/support/faq/view/10169", "ソフトバンク")}、{a("https://network.mobile.rakuten.co.jp/guide/sim-lost/", "楽天モバイル")}（{CHECKED}）</p>
          <h2 className="section-title">SIM再発行の本人確認はどう変わったか</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">会社</th>
                  <th className="p-3 text-left border-b-2 border-blue">SIM・eSIM の再発行の本人確認</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ドコモ</td>
                  <td className="p-3 text-left text-g700">2026年8月20日から、マイナンバーカードや運転免許証などの IC チップを使う確認を順次導入。UIMカード・eSIM の再発行も対象</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">au</td>
                  <td className="p-3 text-left text-g700">オンラインの eSIM 再発行は、マイナンバーカード認証または IC チップの読み取り</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ソフトバンク</td>
                  <td className="p-3 text-left text-g700">本人確認を強化する手続きに、SIM の交換・再発行と MNP 予約番号の発行を挙げている</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">楽天モバイル</td>
                  <td className="p-3 text-left text-g700">2026年12月16日以降、順次ワンタイムパスワードから本人確認書類に変更。eSIM の再発行後に注意喚起の SMS が届き、心当たりがなければ SMS 内の URL からキャンセルできる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">総務省によると、契約時の本人確認は、オンラインでは2026年4月1日から IC チップの読み取りが原則必須になりました。店頭など対面の契約は2027年4月からです。SIM の再発行に同じ義務が及ぶかどうかは、総務省の説明では確認できませんでした。</p>
          <p className="text-sm text-g700 mb-3">利用者があらかじめ SIM の再発行や MNP を止めておける設定は、4社の公式サイトでは確認できませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.docomo.ne.jp/binary/pdf/info/news_release/topics_260812_s1.pdf", "NTTドコモ（PDF）")}、{a("https://www.au.com/mobile/product/sim/esim/settings/reissue_recovery/", "au eSIM再発行")}、{a("https://www.softbank.jp/shop/support/necessary/id/", "ソフトバンク 本人確認書類")}、{a("https://network.mobile.rakuten.co.jp/information/news/service/3922/", "楽天モバイル（SIM再発行の本人確認の変更）")}、{a("https://network.mobile.rakuten.co.jp/faq/detail/00001406/", "楽天モバイル よくある質問")}、{a("https://www.soumu.go.jp/tokushusagi/id-check/", "総務省「携帯電話の本人確認ルール」")}（{CHECKED}）</p>
          <h2 className="section-title">家族でできる予防</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. <strong>ワンタイムパスワードを誰にも教えない</strong>：携帯電話会社や銀行を名乗る電話でも、伝えない。</li>
            <li>2. <strong>メールや SMS のリンクから ID・パスワードを入れない</strong>：公式アプリか、自分で登録したブックマークから開く。</li>
            <li>3. <strong>携帯電話会社の ID のパスワードを使い回さない</strong>：楽天モバイルは、フィッシングで ID とパスワードを知られ、eSIM として再発行された事案があると公表しています。</li>
            <li>4. <strong>SMS 以外の認証に切り替える</strong>：金融庁は、メールや SMS のワンタイムパスワードはリアルタイムフィッシングに弱いとしています。IPA は、パスキーは SIM を乗っ取って SMS 認証を突破する攻撃にも耐性があると説明しています。</li>
            <li>5. <strong>生年月日や電話番号を SNS に載せない</strong>：子どものプロフィールも一緒に見直す。</li>
          </ol>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.police.pref.fukuoka.jp/data/open/cnt/3/22941/1/HP_SIM.pdf", "福岡県警察（PDF）")}、{a("https://network.mobile.rakuten.co.jp/information/news/other/2675/", "楽天モバイル（eSIMの不正な再発行）")}、{a("https://www.fsa.go.jp/news/r7/sonota/20260416-2/02.pdf", "金融庁（PDF）")}、{a("https://www.ipa.go.jp/security/10threats/nq6ept000000g22h-att/kaisetsu_2024.pdf", "IPA 情報セキュリティ10大脅威 2024 解説書（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">子どものスマホで気をつけること</h2>
          <p className="text-sm text-g700 mb-3">子どもの回線を保護者の名義で契約している場合、携帯電話会社の ID も保護者のものになります。その ID が知られると、家族の回線にも影響するおそれがあります。子どもには、「確認コードを教えて」と言われたら、友だちからの連絡でも必ず保護者に見せるよう伝えてください。</p>
          <p className="text-sm text-g700 mb-3">子どもの回線に限った SIMスワップの公的な注意喚起や統計は、確認できませんでした。</p>
          <h2 className="section-title">被害に遭ったときの順番</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 携帯電話会社に連絡し、回線と不正な SIM の停止を依頼する。</li>
            <li>2. 銀行・証券・カード会社・キャッシュレス決済に連絡し、取引を止める。</li>
            <li>3. メールのパスワードを変更する。続いて、ほかのサービスのパスワードも変える。</li>
            <li>4. 警察に相談する。緊急でない相談は、警察相談専用電話 #9110 が使えます。</li>
          </ol>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.rakuten-sec.co.jp/web/info/info20260406-01.html", "楽天証券")}、{a("https://www.gov-online.go.jp/article/201309/entry-7508.html", "政府広報オンライン「#9110」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.npa.go.jp/publications/statistics/cybersecurity/data/R7/R07_cyber_jousei.pdf", "警察庁 令和7年のサイバー空間の脅威情勢（PDF）")}、{a("https://www.paypay-bank.co.jp/news/2026/0122-02.html", "PayPay銀行")}、{a("https://network.mobile.rakuten.co.jp/information/news/other/2675/", "楽天モバイル（eSIMの不正な再発行）")}、{a("https://www.docomo.ne.jp/faq/detail?faqId=145149", "NTTドコモ")}、{a("https://www.au.com/support/service/mobile/procedure/service/stopping/", "au")}、{a("https://www.softbank.jp/support/faq/view/10169", "ソフトバンク")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/passkey-toha/" className="btn-primary">パスキーとは？</Link>
              <Link href="/knowledge/nidankai-ninsho/" className="btn-accent">二段階認証とは？</Link>
              <Link href="/knowledge/phishing-miwakekata/" className="btn-primary">フィッシングの見分け方</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
