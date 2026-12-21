import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "モザイクアプローチとは｜子どものSNS投稿の断片から学校や住まいが分かる理由と、公的資料8点が挙げる手がかり・投稿前の確認【2026年12月】",
  description:
    "モザイクアプローチとは、SNSの断片的な投稿を集めて組み合わせ、個人を特定することです。用語の由来、総務省や警察などが挙げる写真や投稿の手がかりの比較、中高生の公開状況、投稿前に確認したい点、位置情報の設定、相談先を整理しています。",
  keywords: ["モザイクアプローチ", "モザイクアプローチ とは", "モザイクアプローチ SNS", "SNS 特定 子供"],
};

const CHECKED = '2026年12月22日確認';

const faqData = [
  {
    q: "モザイクアプローチは違法ですか？",
    a: "公開されている情報を集めること自体を名指しで禁じる法律は、当サイトでは確認できていません。集めた情報を無断で公開したり、つきまとったりした場合は、プライバシーの侵害やストーカー規制法などが問題になることがあります。個別の判断は警察や弁護士に相談してください。",
  },
  {
    q: "位置情報をオフにすれば特定されませんか？",
    a: "防ぎきれません。総務省は、写真の中の建物や地域の行事からも生活範囲は推測できると説明しています。背景、制服、投稿の時刻も合わせて確認してください。",
  },
  {
    q: "鍵アカウントなら安心ですか？",
    a: "見る人を限る効果はありますが、栃木県教育委員会は、公開・非公開に関わらず、意図しない形で情報が広まるリスクがあると説明しています。守りたい情報は載せないことが基本です。",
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

export default function MosaicApproachPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "モザイクアプローチとは", datePublished: '2026-12-22', dateModified: '2026-12-22', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "モザイクアプローチとは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">安全対策</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">モザイクアプローチとは？SNSの投稿から子どもの身元が分かる理由と防ぎ方</h1>
          <p className="text-g600 text-lg">モザイクアプローチの意味と、公的資料が挙げている手がかり、子どもの投稿で確認しておきたい点を整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">SNSの文章・写真・動画から少しずつ情報を集めて組み合わせ、個人を特定することです</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>1つでは分からなくても</strong>：制服、背景、投稿の時刻などが重なると、学校や生活範囲が推測されやすくなります。</li>
              <li>・<strong>位置情報をオフにするだけでは不十分</strong>：総務省は、建物や地域の行事からも生活範囲は推測できると説明しています。</li>
              <li>・<strong>家庭の約束</strong>：場所が分かる写真は、その場では投稿せず、帰った後に公開範囲を限って載せます。</li>
            </ul>
          </div>

          <h2 className="section-title">言葉の意味と由来</h2>
          <p className="text-sm text-g700 mb-3">福井県は青少年向けの資料で、モザイクアプローチを、SNSなどに投稿された文章や画像、動画などから少しずつ情報を集めて組み合わせ、個人を特定することと説明しています。1枚ずつでは意味の分からない小片が、並べると絵になるモザイクにたとえた言葉です。</p>
          <p className="text-sm text-g700 mb-3">もともとは情報公開の分野でも使われる言葉です。大阪市の手引は、ほかの情報と照らし合わせると個人が分かる場合も非公開の対象に含める判断の方法を、モザイク・アプローチと呼んでいます。SNSの投稿について使う場合は、この考え方を、公開された投稿の側から見たものといえます。</p>
          <p className="text-sm text-g700 mb-3">警察庁や総務省の資料では、この用語による定義は確認できませんでした。ただし総務省の事例集は、ほかのアカウントやSNSの内容を組み合わせると、その人の行動が分かってしまうと、同じ仕組みを説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pref.fukui.lg.jp/doc/kenan/seisyounenikusei/seisyounenikusei2022_d/fil/01.pdf", "福井県「青少年のネット非行・被害対策情報」（2022年4月8日）")}、{a("https://www.city.osaka.lg.jp/somu/cmsfiles/contents/0000005/5705/jyouhoukoukaijyoureikaisyakuunyounotebiki0606.pdf", "大阪市「情報公開条例 解釈・運用の手引」21頁")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case17.html", "総務省「インターネットトラブル事例集」事例17")}。モザイクのたとえと由来の関係の説明は当サイトの整理です（{CHECKED}）</p>
          <h2 className="section-title">公的資料が挙げている手がかりと防ぎ方</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">資料</th>
                  <th className="p-3 text-left border-b-2 border-blue">手がかりとして挙げているもの</th>
                  <th className="p-3 text-left border-b-2 border-blue">勧めている対策</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">総務省 事例17</td>
                  <td className="p-3 text-left text-g700">背景、写り込み、友だちの投稿、複数のアカウントやSNS</td>
                  <td className="p-3 text-left text-g700">鍵アカウントなどで見る人を限る。不安なら大人に相談する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">総務省 個人情報の事例</td>
                  <td className="p-3 text-left text-g700">電柱や看板の文字、瞳に映ったもの、建物、地域の行事</td>
                  <td className="p-3 text-left text-g700">特定の人とだけ共有する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">総務省 2021年版</td>
                  <td className="p-3 text-left text-g700">その場での投稿から分かる不在や留守番</td>
                  <td className="p-3 text-left text-g700">公開は帰った後にする。スタンプやぼかしを使う</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">福井県</td>
                  <td className="p-3 text-left text-g700">店名などの看板、電柱、マンホール、瞳に映った景色</td>
                  <td className="p-3 text-left text-g700">固有名詞を含む投稿に注意する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">栃木県教育委員会</td>
                  <td className="p-3 text-left text-g700">制服（学校名）、背景（自宅・行動範囲）、投稿時間（生活リズム）</td>
                  <td className="p-3 text-left text-g700">守りたい情報は、そもそもネットに出さない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警視庁</td>
                  <td className="p-3 text-left text-g700">写真の風景（自宅を特定された事例あり）</td>
                  <td className="p-3 text-left text-g700">住所・名前・写真などの公開を控える</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">京都府警察</td>
                  <td className="p-3 text-left text-g700">学校名、自宅の写真、GPSの位置情報</td>
                  <td className="p-3 text-left text-g700">閲覧を制限する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">IPA</td>
                  <td className="p-3 text-left text-g700">写真のデータに残る位置情報（Exif）</td>
                  <td className="p-3 text-left text-g700">SNSでの扱いを確認し、必要に応じて削除する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">8点の資料に共通するのは、顔や名前を隠しても安全とは限らないという点です。背景や風景は、総務省・栃木県・警視庁など複数の資料が挙げています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case17.html", "総務省「インターネットトラブル事例集」事例17")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/personal.html", "同 個人情報に関する事例")}、{a("https://www.soumu.go.jp/main_content/000805434.pdf", "同 2021年版（27頁）")}、{a("https://www.pref.fukui.lg.jp/doc/kenan/seisyounenikusei/seisyounenikusei2022_d/fil/01.pdf", "福井県「青少年のネット非行・被害対策情報」（2022年4月8日）")}、{a("https://www.pref.tochigi.lg.jp/m01/kyouikuiinkai/documents/2603teireikaihoukoku1.pdf", "栃木県教育委員会の資料（2026年3月12日）")}、{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/cyber/security/personal_info.html", "警視庁（2026年7月21日更新）")}、{a("https://www.pref.kyoto.jp/fukei/anzen/seiki_h/cyber/documents/7sns.pdf", "京都府警察")}、{a("https://www.ipa.go.jp/security/10threats/eid2eo0000005231-att/yougoyashikumi_2025.pdf", "IPA「情報セキュリティ10大脅威 2025 用語や仕組み」")}。比較と共通点の整理は当サイトによるものです（{CHECKED}）</p>
          <h2 className="section-title">学校名や地域を載せている中高生の割合</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">中学生（256人）</th>
                  <th className="p-3 text-left border-b-2 border-blue">高校生（268人）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">鍵アカウントを利用している</td>
                  <td className="p-3 text-left text-g700">43.6％</td>
                  <td className="p-3 text-left text-g700">46.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">住んでいる地域を載せている</td>
                  <td className="p-3 text-left text-g700">9.3％</td>
                  <td className="p-3 text-left text-g700">7.6％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">学校名を載せている</td>
                  <td className="p-3 text-left text-g700">3.7％</td>
                  <td className="p-3 text-left text-g700">7.6％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">学年・年齢を載せている</td>
                  <td className="p-3 text-left text-g700">14.6％</td>
                  <td className="p-3 text-left text-g700">9.4％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">本名で利用している</td>
                  <td className="p-3 text-left text-g700">6.5％</td>
                  <td className="p-3 text-left text-g700">9.2％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">顔が分かるプロフィール画像</td>
                  <td className="p-3 text-left text-g700">5.1％</td>
                  <td className="p-3 text-left text-g700">7.0％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">SNSなどに投稿している中高生への調査（2024年1〜2月）の結果です。鍵アカウントを使っている人は、中高生とも半数に届きません。1項目ずつの割合は低くても、地域と学年のように組み合わさると対象は絞られます。</p>
          <p className="text-sm text-g700 mb-3">警察庁の統計では、令和7年にSNSがきっかけで犯罪の被害にあった18歳未満は1,566人で、74.2％は子ども本人が最初に投稿していました。投稿の内容には「プロフィールのみ」（210人）や「日常生活」（173人）もあります。これは面識のない相手と知り合って被害にあった人数で、投稿から身元を特定された件数ではありません。特定された被害の全国の件数は見つかりませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/main_content/000955177.pdf", "総務省「我が国における青少年のインターネット利用に係る調査」（2024年6月・17頁）")}、{a("https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenhikoujyokyo.pdf", "警察庁「令和7年における少年非行及び子供の性被害の状況」")}（{CHECKED}）</p>
          <h2 className="section-title">投稿する前に親子で確認したい6項目</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 制服、名札、校章、部活動のユニフォームが写っていないか</li>
            <li>2. 窓の外、看板、駅名、表札が写っていないか</li>
            <li>3. 今いる場所や、家に一人でいることが分からないか</li>
            <li>4. 毎日同じ時刻・同じ道の投稿になっていないか</li>
            <li>5. プロフィールの学年・地域と合わせると、学校が絞られないか</li>
            <li>6. 友だちの投稿やコメントに、名前や学校名が書かれていないか</li>
          </ol>
          <p className="text-sm text-g700 mb-3">見直すときは、1つの投稿だけでなく、プロフィールと過去の投稿をまとめて親子で眺めてみてください。気になる投稿は、削除するか非公開にします。項目は、上の資料をもとに当サイトがまとめたものです。</p>
          <p className="text-sm text-g700 mb-3">保護者が載せる写真にも同じことがいえます。写り込みや他の子どもの扱いは<Link href="/knowledge/kodomo-shashin-sns/" className="text-blue underline">子どもの写真をSNSに載せるときの注意点</Link>で紹介しています。</p>
          <h2 className="section-title">位置情報と公開範囲の設定</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">対象</th>
                  <th className="p-3 text-left border-b-2 border-blue">設定</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone：カメラの記録を止める</td>
                  <td className="p-3 text-left text-g700">［設定］＞［プライバシーとセキュリティ］＞［位置情報サービス］＞［カメラ］＞［しない］</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone：送るときに外す</td>
                  <td className="p-3 text-left text-g700">写真を選んで共有ボタン＞［オプション］＞［位置情報］をオフ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Google フォト：共有アルバム</td>
                  <td className="p-3 text-left text-g700">アルバムを開いて共有＞［オプション］＞［写真の撮影場所を共有する］をオフ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Instagram</td>
                  <td className="p-3 text-left text-g700">16歳未満は初期設定で非公開。緩めるには保護者の承認が必要</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">X</td>
                  <td className="p-3 text-left text-g700">未成年のアカウントは初期設定でポストが非公開。本人が変更できる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">位置情報を外しても、写っているものから場所が推測されることはあります。Google フォトも、ランドマークなどから撮影場所を推定すると説明しています。また、栃木県教育委員会は、非公開のアカウントでも安全とは言えないとしています。設定は、投稿の中身の確認と合わせて使うものと考えてください。</p>
          <p className="text-sm text-g700 mb-3">子どもが年齢を偽って登録していると、年齢に応じた初期設定は働きません。登録した生年月日も確認しておきます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/guide/personal-safety/ips0d7a5df82/web", "Apple「写真で位置情報メタデータを管理する」（2026年9月）")}、{a("https://support.google.com/photos/answer/6153599?hl=ja&co=GENIE.Platform%3DAndroid", "Google フォト ヘルプ")}、{a("https://about.fb.com/ja/news/2025/01/instagram-teen-accounts-in-japan/", "Meta「ティーンアカウントを日本でも導入開始」（2025年1月21日）")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/pdf/r7_report.pdf", "総務省の報告書（2026年3月25日・88頁）")}、{a("https://www.pref.tochigi.lg.jp/m01/kyouikuiinkai/documents/2603teireikaihoukoku1.pdf", "栃木県教育委員会の資料（2026年3月12日）")}。Xの設定は総務省の報告書の表によります。年齢を偽った場合の説明は当サイトの整理です（{CHECKED}）</p>
          <h2 className="section-title">特定された・つきまとわれたときの相談先</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>名前や住所を無断で公開された</strong>：違法・有害情報相談センター（総務省の委託事業）が、削除の方法などを助言しています。</li>
            <li>・<strong>つきまとい、脅し、家の近くに来た</strong>：警察相談専用電話 #9110。危険が迫っているときは110番に通報します。</li>
            <li>・<strong>いじめや友だち関係が関わっている</strong>：こどもの人権110番 0120-007-110（平日8:30〜17:15・無料）。大人も相談できます。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">投稿を消す前に、相手の書き込みやアカウント名、日時が分かる画面を保存しておくと、相談のときに説明しやすくなります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://ihaho.jp/", "違法・有害情報相談センター")}、{a("https://www.moj.go.jp/JINKEN/jinken112.html", "法務省「こどもの人権110番」")}、{a("https://www.gov-online.go.jp/article/201309/entry-7508.html", "政府広報オンライン「#9110」（2026年3月3日更新）")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/personal.html", "同 個人情報に関する事例")}、{a("https://www.pref.tochigi.lg.jp/m01/kyouikuiinkai/documents/2603teireikaihoukoku1.pdf", "栃木県教育委員会の資料（2026年3月12日）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-shashin-sns/" className="btn-primary">子どもの写真とSNS</Link>
              <Link href="/knowledge/net-stalker/" className="btn-accent">ネットストーカーとは</Link>
              <Link href="/knowledge/digital-tattoo/" className="btn-primary">デジタルタトゥーとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
