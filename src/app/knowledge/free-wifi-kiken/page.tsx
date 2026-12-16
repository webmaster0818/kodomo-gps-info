import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "フリーWi-Fiの危険性｜子どものスマホで避けたい使い方と、自動接続をオフにする手順・偽のWi-Fiを知らない人60％の調査を総務省の資料で確認【2026年12月】",
  description:
    "フリーWi-Fiの危険性を、総務省の簡易マニュアルと2026年の利用者調査で整理しています。子どもに伝えたい「してよいこと・避けること」の一覧、iPhoneとAndroidで自動接続を防ぐ手順も掲載しています。",
  keywords: ["フリーWi-Fi 危険性", "フリーWi-Fi 子供", "公衆Wi-Fi 危険", "フリーWi-Fi 安全な使い方"],
};

const CHECKED = '2026年12月16日確認';

const faqData = [
  {
    q: "フリーWi-Fiにつないだだけで危険ですか？",
    a: "つないだだけで必ず被害に遭うわけではありません。危険が高まるのは、偽のWi-Fiにつないだり、暗号化されていないページでパスワードや個人情報を入力したりした場合です。提供者のわからないWi-Fiにはつながないようにします。",
  },
  {
    q: "パスワードがあるWi-Fiなら安全ですか？",
    a: "安全とは限りません。総務省のマニュアルは、店内に掲示されるなど全員が同じパスワードを使う方式では、条件がそろえば通信を解読されるため、暗号化されていない場合と同じように注意が必要だと説明しています。",
  },
  {
    q: "フリーWi-Fiでパスワードを入力してしまいました。",
    a: "自宅のWi-Fiか携帯電話の回線に切り替え、入力したサービスのパスワードを変更します。同じパスワードを使っているほかのサービスも変更し、身に覚えのないログインがないかを確認してください。",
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

export default function FreeWifiKikenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "フリーWi-Fiの危険性", datePublished: '2026-12-16', dateModified: '2026-12-16', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "フリーWi-Fiの危険性" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">ネットの安全</span>
            <span className="tag-pill bg-orange text-white">設定</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">フリーWi-Fiの危険性｜子どもに伝えたい使い方と設定</h1>
          <p className="text-g600 text-lg">フリーWi-Fiで起こり得る被害と、子どものスマートフォンで行う設定を、総務省の資料と各社の公式ヘルプで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">提供者のわからないWi-Fiにはつながず、つないだ先でパスワードや個人情報を入力しないことが基本です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>主な危険</strong>：通信の内容を見られることと、偽のWi-Fiでパスワードを盗まれることの2つです。</li>
              <li>・<strong>設定</strong>：自宅以外のWi-Fiに自動で接続しないようにします。</li>
              <li>・<strong>鍵のマークだけで判断しない</strong>：URLが本物に似せた偽物の場合があるため、アドレス全体を確認します。</li>
            </ul>
          </div>

          <h2 className="section-title">フリーWi-Fiで起こり得る被害</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">危険</th>
                  <th className="p-3 text-left border-b-2 border-blue">起こること</th>
                  <th className="p-3 text-left border-b-2 border-blue">防ぎ方</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">通信の盗み見</td>
                  <td className="p-3 text-left text-g700">暗号化されていないWi-Fiや、全員が同じパスワードを使うWi-Fiでは、通信の内容を読み取られるおそれがある</td>
                  <td className="p-3 text-left text-g700">「https://」で始まるページだけを使い、個人情報は入力しない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">偽のWi-Fi</td>
                  <td className="p-3 text-left text-g700">本物と同じ名前のWi-Fiを設置し、SNSの偽のログイン画面に誘導して、IDとパスワードを盗む</td>
                  <td className="p-3 text-left text-g700">掲示された名前と照らし合わせる。ログインを求められたらURLを確認する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">アカウントの乗っ取り</td>
                  <td className="p-3 text-left text-g700">盗まれたIDで、本人になりすました投稿をされる</td>
                  <td className="p-3 text-left text-g700">同じパスワードを使い回さず、二要素認証を設定する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">総務省のマニュアルは、旅先で見知らぬWi-Fiにつなぎ、SNSのIDとパスワードを入力した人が、数日後に自分の名前で覚えのない誹謗中傷を投稿されていた、という例を挙げています。これは説明のための想定例です。LINEのアカウントが心配な場合は「<Link href="/knowledge/line-nottori/" className="text-blue underline">LINEの乗っ取りの確認方法</Link>」をご覧ください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/main_content/000989921.pdf", "総務省「公衆Wi-Fi利用者向け 簡易マニュアル」（令和7年2月版）")}3〜6頁（{CHECKED}）</p>
          <h2 className="section-title">偽のWi-Fiを知らない人は60％</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">総務省の調査項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">結果</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">偽のアクセスポイントの問題を知らなかった</td>
                  <td className="p-3 text-left text-g700">60％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Wi-Fiの名前（SSID）を常に、またはおおむね確認する</td>
                  <td className="p-3 text-left text-g700">60％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">暗号化されているかを常に、またはおおむね確認する</td>
                  <td className="p-3 text-left text-g700">30％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">パスワード不要のWi-Fiを見つけたら、提供者が不明でも使う（最低限にとどめる人を含む）</td>
                  <td className="p-3 text-left text-g700">35％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">提供する側が、利用者へのセキュリティの注意を「特に説明していない」</td>
                  <td className="p-3 text-left text-g700">42％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">最後の項目を除き、公衆Wi-Fiを使う15歳以上の532人への調査（2026年2月）です。提供する側の結果は、自治体や企業など766件の回答によるものです。使う側の過半数が偽のWi-Fiを知らず、提供する側の4割以上も説明をしていないため、家庭で先に伝えておく必要があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/main_content/001082205.pdf", "総務省「令和7年度 無線LAN利用者実態調査」概要版")}6・7頁、{a("https://www.soumu.go.jp/main_content/001082207.pdf", "同「無線LAN提供者実態調査」概要版")}6頁。35％は「最低限にとどめる」24％と「利用する」11％を当サイトが合計した値です（{CHECKED}）</p>
          <h2 className="section-title">子どもに伝えたい使い方の一覧</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">フリーWi-Fiでの操作</th>
                  <th className="p-3 text-left border-b-2 border-blue">目安</th>
                  <th className="p-3 text-left border-b-2 border-blue">理由</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">動画や天気、乗換案内を見る</td>
                  <td className="p-3 text-left text-g700">提供者がわかるWi-Fiであれば利用できる</td>
                  <td className="p-3 text-left text-g700">見られても困る内容が少ない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">調べものをする</td>
                  <td className="p-3 text-left text-g700">アドレスが「https://」で始まるページに限る</td>
                  <td className="p-3 text-left text-g700">通信の内容が暗号化される</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">SNSやゲームに新しくログインする</td>
                  <td className="p-3 text-left text-g700">避ける</td>
                  <td className="p-3 text-left text-g700">偽の画面でIDとパスワードを盗まれるおそれがある</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">名前・住所・学校名を入力する</td>
                  <td className="p-3 text-left text-g700">避ける</td>
                  <td className="p-3 text-left text-g700">盗み見や偽のページによる流出を防ぐ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">買い物や課金をする</td>
                  <td className="p-3 text-left text-g700">避ける</td>
                  <td className="p-3 text-left text-g700">カードや決済の情報が含まれる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">パスワードなしで使えるWi-Fiに、とりあえずつなぐ</td>
                  <td className="p-3 text-left text-g700">避ける</td>
                  <td className="p-3 text-left text-g700">誰が設置したか確認できない</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">急いでログインや入力をする必要があるときは、Wi-Fiをオフにして携帯電話の回線を使うように伝えます。通信量を抑えたい場合は、動画を自宅のWi-Fiで事前に保存しておく方法もあります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/main_content/000989921.pdf", "総務省「公衆Wi-Fi利用者向け 簡易マニュアル」（令和7年2月版）")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case14.html", "総務省 インターネットトラブル事例集 事例14")}をもとに当サイトが作成（{CHECKED}）</p>
          <h2 className="section-title">自動接続を防ぐ設定</h2>
          <p className="text-sm text-g700 mb-3">総務省のマニュアルは、自宅など日常的に使うWi-Fi以外は、自動で接続する設定を無効にするよう勧めています。一度つないだ店舗などのWi-Fiは、次の手順で見直します。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">機種</th>
                  <th className="p-3 text-left border-b-2 border-blue">手順</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone・iPad</td>
                  <td className="p-3 text-left text-g700">［設定］＞［Wi-Fi］＞［編集］で、対象のWi-Fiの詳細情報ボタンを押し、［自動接続］をオフにするか、［このネットワーク設定を削除］を選ぶ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Android</td>
                  <td className="p-3 text-left text-g700">［設定］＞［ネットワークとインターネット］＞［インターネット］で、保存済みのWi-Fiを長押しし、［削除］を選ぶ</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">Androidは機種によって項目の名前が異なります。学校や勤務先などが管理する端末では、設定を変更できない場合があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/main_content/000989921.pdf", "総務省「公衆Wi-Fi利用者向け 簡易マニュアル」（令和7年2月版）")}4頁、{a("https://support.apple.com/ja-jp/102480", "Appleサポート")}、{a("https://support.google.com/android/answer/9075847?hl=ja", "Androidヘルプ")}（{CHECKED}）</p>
          <h2 className="section-title">接続前と接続後の確認</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 店舗や施設の掲示で、Wi-Fiの名前と提供者を確認します。</li>
            <li>2. 端末に表示された名前が、掲示と同じかを確認します。同じ名前でも偽物の場合があるため、これだけでは判断しません。</li>
            <li>3. ログイン画面が出たら、アドレスが「https://」で始まり、いつものアドレスと同じかを全体で確認します。</li>
            <li>4. 「接続が安全ではありません」などの表示が続くときは、そのWi-Fiの利用をやめます。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">携帯電話会社が契約者に提供しているWi-Fiには、SIMの情報で認証する安全性の高い方式を使うものがあります。契約中の会社のサービスが使える場所では、そちらを優先します。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/main_content/000989921.pdf", "総務省「公衆Wi-Fi利用者向け 簡易マニュアル」（令和7年2月版）")}4〜6頁（{CHECKED}）</p>
          <h2 className="section-title">災害時の「00000JAPAN」</h2>
          <p className="text-sm text-g700 mb-3">災害や大規模な通信障害のときは、「00000JAPAN」という名前の無料Wi-Fiが開放されることがあります。誰でもすぐに使えるように、認証も暗号化もありません。安否の確認や情報の入手にとどめ、パスワードや個人情報は入力しないようにします。家族との連絡方法は「<Link href="/knowledge/saigai-dengon-dial-171/" className="text-blue underline">災害用伝言ダイヤル171の使い方</Link>」でも紹介しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/main_content/000989921.pdf", "総務省「公衆Wi-Fi利用者向け 簡易マニュアル」（令和7年2月版）")}2頁（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.soumu.go.jp/main_content/000989921.pdf", "総務省「公衆Wi-Fi利用者向け 簡易マニュアル」（令和7年2月版）")}。3つ目の対応は当サイトの案内です（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/line-nottori/" className="btn-primary">LINEの乗っ取りの確認</Link>
              <Link href="/knowledge/nise-site-miwakekata/" className="btn-accent">偽サイトの見分け方</Link>
              <Link href="/knowledge/smartphone-literacy/" className="btn-primary">スマホリテラシーとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
