import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "Jiffcy（ジフシー）とは？｜入力中の文字が見えるテキスト通話アプリ・LINEとの違いと対象年齢、保護者の設定を公式で確認【2026年12月】",
  description:
    "Jiffcyは、入力中の文字が1文字ずつ相手に見えるテキスト通話アプリです。LINEとの違い、履歴が残ること、対象年齢、QRコードやリンクから知らない人とつながる可能性、保護者の設定を公式資料で確認しました。",
  keywords: "Jiffcy,ジフシー,Jiffcy とは,Jiffcy 何歳から,Jiffcy LINE 違い",
};

const CHECKED = '2026年12月21日確認';

const faqData = [
  {
    q: "Jiffcyは何歳から使えますか？",
    a: "利用規約に最低年齢の数字はなく、未成年者は親権者等の同意を得て利用するとされています。年齢の表示はApp Storeが13+、Google Playが12歳以上です（2026年12月21日確認）。",
  },
  {
    q: "JiffcyとLINEの違いは何ですか？",
    a: "Jiffcyのテキスト通話は、相手を呼び出して始まり、入力した文字が1文字ずつ変換前から相手に表示されます。LINEのトークは、送信したメッセージが表示され、それぞれのタイミングで返信します。",
  },
  {
    q: "Jiffcyの履歴は残りますか？",
    a: "運営会社は2024年10月に、テキスト通話の履歴が残るようになると発表しています。保存期間は公表資料で確認できませんでした。",
  },
  {
    q: "Jiffcyは無料ですか？",
    a: "App Store・Google Playとも無料で入手できます。App Storeのページにアプリ内課金の表示は見当たりませんでした（2026年12月21日確認）。",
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

export default function JiffcyTohaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Jiffcy（ジフシー）とは", datePublished: '2026-12-21', dateModified: '2026-12-21', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "Jiffcy（ジフシー）とは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">お役立ち</span>
            <span className="tag-pill bg-orange text-white">アプリ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">Jiffcy（ジフシー）とは？｜LINEとの違いと保護者が知っておきたい注意点</h1>
          <p className="text-g600 text-lg">入力中の文字が相手に見えるアプリ「Jiffcy」について、LINE との違い、対象年齢、注意点、保護者の設定を公式の資料で整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：入力した文字が1文字ずつ相手に見える「テキスト通話」のアプリです。未成年の利用には保護者の同意が必要です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・電話のように呼び出して始まり、書き直す前の文字も相手に見えます</li>
              <li>・年齢の表示は App Store が13+、Google Play が12歳以上です。利用規約に最低年齢の数字はありません</li>
              <li>・テキスト通話の履歴は残ります（2024年10月の公式発表）</li>
              <li>・QR コードや ID、写真機能のリンクを SNS に載せないことが、知らない人とつながらないための基本です</li>
            </ul>
          </div>

          <h2 className="section-title">Jiffcyとは：入力中の文字がそのまま相手に見える「テキスト通話」</h2>
          <p className="text-sm text-g700 mb-3">Jiffcy（ジフシー）は、株式会社Jiffcy が提供する無料のアプリです。電話のように相手を呼び出し、相手が応じると、入力した文字が1文字ずつ変換前から相手の画面に表示されます。声を出さずに通話のような会話ができる点が特徴です。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>グループ</strong>：2025年6月に、最大4人のグループでのテキスト通話が追加されました。</li>
            <li>・<strong>写真・動画（Dots）</strong>：友だちと写真や動画を残す機能です。2026年11月に動画に対応し、1日1枚だった送信の制限がなくなりました。</li>
            <li>・<strong>ブラウザ版の Dots</strong>：共有されたリンクから、アプリを入れず、友だち追加もせずに参加できます。</li>
            <li>・<strong>利用が多い時間帯</strong>：運営会社の2025年7月の発表では、どの世代も22時台が最も多いとされています（母数の記載はありません）。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://prtimes.jp/main/html/rd/p/000000080.000036471.html", "Jiffcy 発表（2026年7月28日）")}、{a("https://prtimes.jp/main/html/rd/p/000000030.000036471.html", "Jiffcy 発表（2025年6月19日）")}、{a("https://prtimes.jp/main/html/rd/p/000000093.000036471.html", "Jiffcy 発表（2026年11月26日）")}、{a("https://prtimes.jp/main/html/rd/p/000000085.000036471.html", "Jiffcy 発表（2026年9月15日）")}、{a("https://prtimes.jp/main/html/rd/p/000000033.000036471.html", "Jiffcy 発表（2025年7月30日）")}（{CHECKED}）</p>
          <h2 className="section-title">LINEとの違い</h2>
          <p className="text-sm text-g700 mb-3">公式の資料で確認できた範囲で、LINE のトークと比べました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">Jiffcy（テキスト通話）</th>
                  <th className="p-3 text-left border-b-2 border-blue">LINE（トーク）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">相手への見え方</td>
                  <td className="p-3 text-left text-g700">入力した文字が1文字ずつ、変換前から表示される</td>
                  <td className="p-3 text-left text-g700">送信したメッセージが表示される</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">始め方</td>
                  <td className="p-3 text-left text-g700">相手を呼び出し、相手が応じると始まる</td>
                  <td className="p-3 text-left text-g700">それぞれのタイミングで送り、返信する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">送った後の取り消し</td>
                  <td className="p-3 text-left text-g700">入力した時点で相手に見える。履歴の取り消しは公式の説明を確認できず</td>
                  <td className="p-3 text-left text-g700">送信取消は標準で1時間以内、LYPプレミアム会員は7日以内</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">履歴</td>
                  <td className="p-3 text-left text-g700">2024年10月の発表で、履歴が残るようになった</td>
                  <td className="p-3 text-left text-g700">トークルームに残る</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">子どもに伝えておきたいのは、<strong>書き直す前の文字も相手に見える</strong>ことです。送信ボタンを押す前に読み返すことができないため、感情的な言葉や個人情報がそのまま伝わる場合があります。「履歴は残らない」と思い込まないことも大切です。運営会社は、安全性を高めるため履歴が残るようにしたと発表しています。保存される期間は公表資料で確認できませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://prtimes.jp/main/html/rd/p/000000080.000036471.html", "Jiffcy 発表（2026年7月28日）")}、{a("https://prtimes.jp/main/html/rd/p/000000030.000036471.html", "Jiffcy 発表（2025年6月19日）")}、{a("https://prtimes.jp/main/html/rd/p/000000026.000036471.html", "Jiffcy 発表（2024年10月30日）")}、{a("https://help.line.me/line/smartphone/sp?lang=ja&contentId=20007159", "LINE ヘルプ「送信取消」")}（{CHECKED}）</p>
          <h2 className="section-title">何歳から使えるか</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">確認した場所</th>
                  <th className="p-3 text-left border-b-2 border-blue">年齢の表示</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">利用規約</td>
                  <td className="p-3 text-left text-g700">年齢の数字は書かれていない。未成年者は、親権者等の同意を得たうえで利用する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">App Store</td>
                  <td className="p-3 text-left text-g700">13+（メッセージとチャット、ユーザ生成コンテンツを含む）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Google Play</td>
                  <td className="p-3 text-left text-g700">12歳以上（保護者の指導を推奨・ユーザー インタラクション）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">利用規約に最低年齢の数字はありませんが、18歳未満の子どもが使うには保護者の同意が必要です。ストアの表示から考えると、小学生には勧めにくいアプリです。登録時に年齢を確認する仕組みがあるかどうかは、公式の資料で確認できませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://jiffcy.com/jiffcy_terms", "Jiffcy 利用規約")}、{a("https://apps.apple.com/jp/app/jiffcy/id6443536642", "App Store「Jiffcy」")}、{a("https://play.google.com/store/apps/details?id=com.anaguma.jiffcyapp&hl=ja", "Google Play「Jiffcy」")}（{CHECKED}）</p>
          <h2 className="section-title">知らない人とつながる可能性</h2>
          <p className="text-sm text-g700 mb-3">運営会社は2024年7月の発表で、友だちになった人同士でしかやり取りができない仕組みなど、安全対策を重視してきたと説明しています。利用規約も、面識のない第三者との出会いや交際を目的とする行為を禁止しています。</p>
          <p className="text-sm text-g700 mb-3">一方で、友だちの追加に使える QR コードがあり、2026年3月からは好きなユーザーIDを取得できるようになりました。QR コードや ID を SNS に載せると、面識のない人から連絡が来るきっかけになります。ブラウザ版の Dots は友だち追加をしなくても参加できるため、リンクを公開の場所に載せない約束も必要です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://prtimes.jp/main/html/rd/p/000000023.000036471.html", "Jiffcy 発表（2024年7月12日）")}、{a("https://jiffcy.com/jiffcy_terms", "Jiffcy 利用規約")}、{a("https://prtimes.jp/main/html/rd/p/000000080.000036471.html", "Jiffcy 発表（2026年7月28日）")}、{a("https://prtimes.jp/main/html/rd/p/000000066.000036471.html", "Jiffcy 発表（2026年3月23日）")}、{a("https://prtimes.jp/main/html/rd/p/000000085.000036471.html", "Jiffcy 発表（2026年9月15日）")}（{CHECKED}）</p>
          <h2 className="section-title">集める情報は、ストアによって表示が違う</h2>
          <p className="text-sm text-g700 mb-3">App Store では、名前・電話番号・連絡先・写真やメッセージなどの項目が「ユーザに関連付けられたデータ」として表示されています。一方、Google Play には「データは収集されません」と表示されています。どちらも開発元の申告に基づく表示で、内容が食い違っています。</p>
          <p className="text-sm text-g700 mb-3">利用規約では、投稿した内容をサービスの改善やプロモーションのために利用することがあるとしています。連絡先や写真へのアクセスは、必要になったときだけ許可する方法が安心です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://apps.apple.com/jp/app/jiffcy/id6443536642", "App Store「Jiffcy」")}、{a("https://play.google.com/store/apps/details?id=com.anaguma.jiffcyapp&hl=ja", "Google Play「Jiffcy」")}、{a("https://jiffcy.com/jiffcy_terms", "Jiffcy 利用規約")}（{CHECKED}）</p>
          <h2 className="section-title">子どもが使うときの保護者の設定</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">端末</th>
                  <th className="p-3 text-left border-b-2 border-blue">できること</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone（iOS 26）</td>
                  <td className="p-3 text-left text-g700">スクリーンタイムの「アプリ使用時間の制限」で、個々のアプリの使用時間を制限できます</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone（iOS 27）</td>
                  <td className="p-3 text-left text-g700">「許容時間」でカテゴリ別の時間を決め、「アプリとウェブサイト」で特定のアプリを許可またはブロックできます</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Android（ファミリー リンク）</td>
                  <td className="p-3 text-left text-g700">アプリごとに1日の上限を決めたり、ブロックしたりできます。ブロックは約5分後、またはインターネット接続時に有効になります</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">iPhone の「コミュニケーションの制限」の説明に挙げられているのは、電話・FaceTime・メッセージです。Jiffcy のような他社のアプリでの相手まで制限できるとは書かれていないため、アプリの使用時間やブロックの設定で管理します。</p>
          <p className="text-sm text-g700 mb-3">アカウントは、利用規約でいつでも削除して退会できるとされています。ブロック・通報の手順は、公式サイトの公開資料では確認できませんでした。使い始める前に、アプリの設定画面で親子一緒に確かめておくことをおすすめします。緊急通報には使えないため、いざというときの連絡手段は別に用意してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/guide/iphone/iphb0c7313c9/26/ios/26", "iPhone ユーザガイド（iOS 26）アプリ使用時間の制限")}、{a("https://support.apple.com/ja-jp/guide/iphone/iph4df1c0dad/26/ios/26", "同 コミュニケーションの制限")}、{a("https://support.apple.com/ja-jp/105121", "Apple サポート 105121")}、{a("https://support.google.com/families/answer/7103028?hl=ja", "Google For Families ヘルプ 7103028")}、{a("https://support.google.com/families/answer/15957417?hl=ja", "Google For Families ヘルプ 15957417")}、{a("https://jiffcy.com/jiffcy_terms", "Jiffcy 利用規約")}（{CHECKED}）</p>
          <h2 className="section-title">家族で決めておきたいルール</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 友だちに追加するのは、直接会ったことのある人だけにする。</li>
            <li>2. QR コード・ユーザーID・Dots のリンクを SNS に載せない。</li>
            <li>3. 住所、学校名、パスワードは入力しない。打った時点で相手に見えることを忘れない。</li>
            <li>4. 夜に使う時間の終わりを決める。寝る前は通知を止める。</li>
            <li>5. 嫌な言葉が届いたら、画面を残して保護者に見せる。</li>
          </ol>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://jiffcy.com/jiffcy_terms", "Jiffcy 利用規約")}、{a("https://apps.apple.com/jp/app/jiffcy/id6443536642", "App Store「Jiffcy」")}、{a("https://play.google.com/store/apps/details?id=com.anaguma.jiffcyapp&hl=ja", "Google Play「Jiffcy」")}、{a("https://prtimes.jp/main/html/rd/p/000000080.000036471.html", "Jiffcy 発表（2026年7月28日）")}、{a("https://prtimes.jp/main/html/rd/p/000000026.000036471.html", "Jiffcy 発表（2024年10月30日）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kids-smartphone-line/" className="btn-primary">キッズスマホとLINE</Link>
              <Link href="/knowledge/line-kodomo-seigen/" className="btn-accent">LINEの子ども向け制限</Link>
              <Link href="/knowledge/net-tomo/" className="btn-primary">ネット友だちとの付き合い方</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
