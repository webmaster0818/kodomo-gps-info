import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "iPadのアクセスガイドの使い方｜子どもを1つのアプリに固定する設定・時間制限・解除の手順をApple公式で確認【2026年12月】",
  description:
    "iPadのアクセスガイドで、子どもが使うアプリを1つに固定する方法をApple公式の手順で整理しました。画面の一部・ボタンの無効化、時間制限、終了の方法、iPhoneとの違いを確認できます。",
  keywords: "iPad アクセスガイド,アクセスガイド 子供,アクセスガイド 時間制限,アクセスガイド 解除",
};

const CHECKED = '2026年12月19日確認';

const faqData = [
  {
    q: "iPadのアクセスガイドはどこで設定しますか？",
    a: "「設定」＞「アクセシビリティ」＞「アクセスガイド」でオンにします。パスコードと時間制限の初期設定もこの画面で行います。",
  },
  {
    q: "アクセスガイドが3回押しで始まりません。",
    a: "「設定」＞「アクセシビリティ」＞「アクセスガイド」がオンになっているか確認してください。オンになっていない場合、トップボタン（またはホームボタン）を3回押しても開始画面は表示されません。",
  },
  {
    q: "時間制限が終わるとどうなりますか？",
    a: "「制限時間が終了しました」という全画面のメッセージが表示され、アプリを操作できなくなります。続けるには、ボタンを3回押してパスコードなどで認証します。",
  },
  {
    q: "パスコードを忘れたらどうすればよいですか？",
    a: "Face IDまたはTouch IDによる終了をオンにしていれば、認証で終了できます。どちらも設定していない場合については、Appleの記事に手順の記載がないため、Appleサポートへの問い合わせをおすすめします。",
  },
  {
    q: "子どもがアクセスガイドを自分で解除できますか？",
    a: "終了にはアクセスガイドのパスコード、またはFace ID・Touch IDの認証が必要です。iPadのパスコードと同じ数字にしない、子どもの顔や指を登録したiPadではFace ID・Touch IDによる終了をオフにする、といった設定にしておくと安全です。",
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

export default function IpadAccessGuidePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "iPadのアクセスガイド", datePublished: '2026-12-19', dateModified: '2026-12-19', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "iPadのアクセスガイド" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">iPad</span>
            <span className="tag-pill bg-orange text-white">設定方法</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">iPadのアクセスガイドの使い方｜子どもを1つのアプリに固定する</h1>
          <p className="text-g600 text-lg">iPadのアクセスガイドを使うと、子どもに貸している間、開いたアプリ以外を使えないようにできます。設定の場所・開始と終了の手順・時間制限を、Appleのサポート記事とiPad ユーザガイドで確認しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：「設定」＞「アクセシビリティ」＞「アクセスガイド」をオンにし、アプリを開いてトップボタンを3回押します</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・画面の一部・タッチ全体・音量ボタン・キーボードを個別に無効にできます</li>
              <li>・「時間制限」を設定すると、終了時刻に操作できなくなります</li>
              <li>・終了にはアクセスガイドのパスコード、またはFace ID・Touch IDが必要です</li>
              <li>・iPhoneではアクセスガイド中に緊急通報サービスが機能しません</li>
            </ul>
          </div>

          <h2 className="section-title">アクセスガイドでできること</h2>
          <p className="text-sm text-g700 mb-3">アクセスガイドは、iPadを一時的に1つのアプリだけで使えるようにするアクセシビリティ機能です。Appleはこの機能の用途として「お子様に自分のデバイスを使わせる場合」を挙げています。開いているアプリから別のアプリへ移れなくなるほか、画面の一部やボタンを無効にし、使える時間を区切ることができます。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">できること</th>
                  <th className="p-3 text-left border-b-2 border-blue">設定の場所・項目名（Apple公式の表記）</th>
                  <th className="p-3 text-left border-b-2 border-blue">子どもに使わせるときの例</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1つのアプリに固定</td>
                  <td className="p-3 text-left text-g700">開始したアプリから、ホーム画面や他のアプリへ移れない</td>
                  <td className="p-3 text-left text-g700">動画アプリだけ・学習アプリだけを使わせる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">画面の一部を無効化</td>
                  <td className="p-3 text-left text-g700">開始時に、無効にしたい範囲を指で丸く囲む</td>
                  <td className="p-3 text-left text-g700">広告・購入ボタン・設定ボタンの位置を押せなくする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">タッチ全体を無効化</td>
                  <td className="p-3 text-left text-g700">「セッションの設定」で「タッチ」をオフ</td>
                  <td className="p-3 text-left text-g700">動画を見るだけにする（画面に触れても反応しない）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ボタンを無効化</td>
                  <td className="p-3 text-left text-g700">「トップボタン」「ボリュームボタン」をオフ（ホームボタンのある機種は「ホームボタン」）</td>
                  <td className="p-3 text-left text-g700">音量を上げられないようにする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">画面の向きを固定</td>
                  <td className="p-3 text-left text-g700">「動作」をオフ</td>
                  <td className="p-3 text-left text-g700">寝転がって見ても縦横が切り替わらない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">キーボードを無効化</td>
                  <td className="p-3 text-left text-g700">「ソフトウェアキーボード」をオフ</td>
                  <td className="p-3 text-left text-g700">検索欄やチャットに文字を入力させない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">時間制限</td>
                  <td className="p-3 text-left text-g700">「時間制限」をオンにして時間を設定</td>
                  <td className="p-3 text-left text-g700">終了時刻になると全画面のメッセージが出て操作できなくなる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/111795", "Apple サポート「iPhoneまたはiPadでアクセスガイドを使う」")}、{a("https://support.apple.com/ja-jp/guide/ipad/ipada16d1374/ipados", "iPad ユーザガイド「アクセスガイドでiPadを1つのアプリにロックする」")}（{CHECKED}）</p>
          <h2 className="section-title">iPadでの設定と開始の手順</h2>
          <p className="text-sm text-g700 mb-3">最初に一度だけ機能をオンにし、その後は使わせたいアプリを開いてから開始します。手順はiPad ユーザガイド（iPadOS 27・26）とApple サポートの記事に基づいています。</p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 「設定」＞「アクセシビリティ」＞「アクセスガイド」を開き、「アクセスガイド」をオンにします。</li>
            <li>2. 「パスコード設定」で「アクセスガイドのパスコードを設定」をタップし、保護者だけが知っているパスコードを決めます。必要に応じて「Face ID」または「Touch ID」で終了できるようにします。</li>
            <li>3. 子どもに使わせたいアプリを開きます。</li>
            <li>4. <strong>トップボタン</strong>（ホームボタンのあるiPadは<strong>ホームボタン</strong>）をすばやく3回押します。Siriに「アクセスガイドをオンにして」と話しかけて開始することもできます。</li>
            <li>5. 無効にしたい画面の範囲を指で囲み、「オプション」（または「セッションの設定」）でボタン・タッチ・時間制限などを選びます。</li>
            <li>6. 「開始」をタップします。パスコードを設定していない場合は、ここで設定を求められます。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">終了するときは、トップボタン（またはホームボタン）を3回押してパスコードを入力するか、Face ID・Touch IDで認証し、「終了」をタップします。iOS 18・iPadOS 18以前では、3回ではなく2回押します。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/guide/ipad/ipada16d1374/ipados", "iPad ユーザガイド「アクセスガイドでiPadを1つのアプリにロックする」")}、{a("https://support.apple.com/ja-jp/111795", "Apple サポート 111795")}（{CHECKED}）</p>
          <h2 className="section-title">iPhoneとの違いと注意点</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">iPad</th>
                  <th className="p-3 text-left border-b-2 border-blue">iPhone</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">開始するボタン</td>
                  <td className="p-3 text-left text-g700">トップボタン（ホームボタンのある機種はホームボタン）を3回押す</td>
                  <td className="p-3 text-left text-g700">サイドボタン（ホームボタンのある機種はホームボタン）を3回押す</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">緊急通報</td>
                  <td className="p-3 text-left text-g700">iPad ユーザガイドには記載なし</td>
                  <td className="p-3 text-left text-g700">アクセスガイド中は衝突事故検出と緊急通報サービスが機能しない（Apple サポート・iPhone ユーザガイド）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Bluetoothヘッドフォンの音量</td>
                  <td className="p-3 text-left text-g700">iPadOS 26.1以降、「ボリュームボタン」をオフにするとヘッドフォン側の音量操作も無効</td>
                  <td className="p-3 text-left text-g700">iOS 26.1以降、同じ</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">子どもに渡すのがiPhoneの場合は、アクセスガイドを使っている間は緊急通報ができない点に注意が必要です。外出時に連絡手段として持たせる端末では、アクセスガイドではなくスクリーンタイムの制限を使う方が適しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/111795", "Apple サポート 111795")}、{a("https://support.apple.com/ja-jp/guide/iphone/iph7fad0d10/26/ios/26", "iPhone ユーザガイド（iOS 26）「アクセスガイドでiPhoneを1つのアプリにロックする」")}（{CHECKED}）</p>
          <h2 className="section-title">スクリーンタイムとの使い分け</h2>
          <p className="text-sm text-g700 mb-3">アクセスガイドはその場で1つのアプリに固定する機能で、保護者が手元で開始・終了します。スクリーンタイム（iOS 27・iPadOS 27では「設定」＞「ファミリー」から設定）は、アプリごとの使用時間・休止時間・年齢に応じたコンテンツの制限を、子どもの端末に継続してかける機能です。Appleの公式ページには両者を比較した説明はないため、以下は当サイトで機能の内容から整理したものです。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>短時間だけ貸す</strong>（外食中に動画を見せる・学習アプリだけを使わせる）：アクセスガイド</li>
            <li>・<strong>子ども専用のiPadで毎日の使い方を決める</strong>：スクリーンタイム（使用時間の上限・購入の承認・ウェブサイトの制限）</li>
            <li>・<strong>両方を組み合わせる</strong>：スクリーンタイムで年齢に合わない内容を制限したうえで、特定の場面だけアクセスガイドで固定する</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/105121", "Apple サポート「ペアレンタルコントロールを設定してお子様のiPhoneやiPadを管理する」")}。比較は当サイトによる整理（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://support.apple.com/ja-jp/111795", "Apple サポート 111795")}、{a("https://support.apple.com/ja-jp/guide/ipad/ipada16d1374/ipados", "iPad ユーザガイド")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/iphone-app-seigen/" className="btn-primary">iPhoneのアプリ制限</Link>
              <Link href="/knowledge/parental-control/" className="btn-accent">ペアレンタルコントロールとは</Link>
              <Link href="/knowledge/youtube-jikan-seigen/" className="btn-primary">YouTubeの時間制限</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
