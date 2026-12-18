import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "Safariの制限のかけ方｜iOS 27とiOS 26の設定手順・成人向けサイトの制限・許可したサイトだけにする方法をApple公式で確認【2026年12月】",
  description:
    "子どものiPhone・iPadのSafariで見られるサイトを制限する方法を、iOS 27とiOS 26の画面の表記で整理しました。3段階の制限、特定サイトのブロック、閲覧のリクエスト、Macの設定を確認できます。",
  keywords: "Safari 制限,Safari 制限 子供,Safari 年齢制限,Safari フィルタリング",
};

const CHECKED = '2026年12月19日確認';

const faqData = [
  {
    q: "Safariで特定のサイトだけを見られなくするには？",
    a: "iOS 27では「設定」＞「ファミリー」＞子どもの名前＞「アプリとウェブサイト」の「追加」からサイト名を入力し、ブロックします。iOS 26では「Webコンテンツ」で「成人向けWebサイトを制限」を選び、「常に許可しない」にURLを追加します。",
  },
  {
    q: "子どもが見たいサイトを開けないと言っています。",
    a: "「承認済みウェブサイトのみ」（iOS 26では「許可されたWebサイトのみ」）になっている可能性があります。iOS 27では子どもがリクエストを送ると保護者に「メッセージ」で届くので、内容を確認して承認してください。",
  },
  {
    q: "iOS 27にしたら「コンテンツとプライバシーの制限」のWebコンテンツが見つかりません。",
    a: "iOS 27ではウェブサイトの制限が「設定」＞「ファミリー」＞子どもの名前＞「アプリとウェブサイト」＞「制限」＞「フィルタリング」に移っています。",
  },
  {
    q: "Safariの制限はChromeにも効きますか？",
    a: "Appleは「閲覧のリクエスト」が「Safariおよびその他の対応ブラウザアプリ」で使えるとしていますが、対応ブラウザの一覧は公開していません。ほかのブラウザのインストールに承認が必要になるよう、「承認と購入のリクエスト」も設定しておくと確実です。",
  },
  {
    q: "Googleのセーフサーチとは何が違いますか？",
    a: "セーフサーチは検索結果から成人向けの内容を除く設定で、Safariの制限はサイトそのものへのアクセスを止める設定です。両方を組み合わせると、検索結果とサイトの両方で制限できます。",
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

export default function SafariSeigenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Safariの制限", datePublished: '2026-12-19', dateModified: '2026-12-19', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "Safariの制限" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">iPhone</span>
            <span className="tag-pill bg-orange text-white">設定方法</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">Safariの制限のかけ方｜子どものiPhone・iPadで見られるサイトを決める</h1>
          <p className="text-g600 text-lg">子どものiPhone・iPadのSafariは、スクリーンタイムの設定で見られるサイトを3段階で制限できます。iOS 27とiOS 26で設定の場所が違うため、Appleのサポート記事とユーザガイドで両方の手順を確認しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：iOS 27は「ファミリー」＞「アプリとウェブサイト」＞「制限」＞「フィルタリング」、iOS 26は「スクリーンタイム」＞「コンテンツとプライバシーの制限」＞「Webコンテンツ」です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・制限は「制限なし」「成人向けを制限」「許可したサイトのみ」の3段階です</li>
              <li>・13歳未満は「閲覧のリクエスト」、18歳未満は「成人向けウェブサイトを制限」が初めからオンです（iOS 27）</li>
              <li>・子どものリクエストは保護者に「メッセージ」で届き、24時間以内に応答します</li>
              <li>・ほかのブラウザへの効き方は公式に一覧がないため、アプリの承認も併用します</li>
            </ul>
          </div>

          <h2 className="section-title">Safariの制限は3段階から選びます</h2>
          <p className="text-sm text-g700 mb-3">子どものiPhone・iPadのSafariで見られるウェブサイトは、スクリーンタイムの設定で3段階から選んで制限します。iOS 27・iPadOS 27（2026年秋公開）で設定の場所と項目名が変わったため、両方の表記を並べました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">制限の強さ</th>
                  <th className="p-3 text-left border-b-2 border-blue">iOS 27・iPadOS 27の項目名</th>
                  <th className="p-3 text-left border-b-2 border-blue">iOS 26・iPadOS 26の項目名</th>
                  <th className="p-3 text-left border-b-2 border-blue">見られるサイト</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">弱い</td>
                  <td className="p-3 text-left text-g700">制限なし</td>
                  <td className="p-3 text-left text-g700">制限なし</td>
                  <td className="p-3 text-left text-g700">すべてのサイト</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中</td>
                  <td className="p-3 text-left text-g700">成人向けウェブサイトを制限</td>
                  <td className="p-3 text-left text-g700">成人向けWebサイトを制限</td>
                  <td className="p-3 text-left text-g700">Appleが成人向けと検出したサイト以外。個別に「許可しない」サイトを追加できる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">強い</td>
                  <td className="p-3 text-left text-g700">承認済みウェブサイトのみ</td>
                  <td className="p-3 text-left text-g700">許可されたWebサイトのみ</td>
                  <td className="p-3 text-left text-g700">保護者が許可したサイトだけ。iOS 27では子どもから「閲覧のリクエスト」を送れる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">Appleのサポート記事127512では「アダルトウェブサイトを制限」と表記されており、同じ設定でもページによって名称が異なります。実際の画面の表記を優先してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/guide/child-safety/jymj24zqwaek/web", "子供と家族向けのAppleデバイス「アプリやウェブサイトへのアクセスをブロックする/許可する」")}、{a("https://support.apple.com/ja-jp/127512", "Apple サポート 127512")}、{a("https://web.archive.org/web/20260811220311/https://support.apple.com/ja-jp/105121", "Apple サポート 105121（2026年8月11日時点の版・Internet Archive）")}（{CHECKED}）</p>
          <h2 className="section-title">iOS 27・iPadOS 27での設定手順</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 保護者のiPhoneまたは子どものiPhoneで「設定」を開き、「ファミリー」をタップして子どもの名前をタップします。</li>
            <li>2. 「アプリとウェブサイト」をタップし、「制限」（記事によっては「機能制限」）をタップします。</li>
            <li>3. 「ウェブサイト」の項目まで下にスクロールし、「フィルタリング」をタップします。</li>
            <li>4. 「承認済みウェブサイトのみ」または「成人向けウェブサイトを制限」を選びます。スクリーンタイムのパスコードを求められたら入力します。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">特定のサイトだけを許可・ブロックするときは、「アプリとウェブサイト」の「追加」ボタンからサイト名を入力します。登録したサイトは「許可」「ブロック済み」のタブに分かれて表示されます。</p>
          <p className="text-sm text-g700 mb-3">13歳未満の子ども用アカウントでは「閲覧のリクエスト」（承認済みウェブサイトのみ）が、18歳未満では「成人向けウェブサイトを制限」が初めからオンになっています（年齢は国や地域によって異なります）。新しい仕組みを使うには、ファミリーのすべての端末をiOS 27・iPadOS 27・macOS 27以降にする必要があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/105121", "Apple サポート 105121")}、{a("https://support.apple.com/ja-jp/127512", "Apple サポート 127512")}、{a("https://support.apple.com/ja-jp/guide/child-safety/jymj24zqwaek/web", "子供と家族向けのAppleデバイス")}（{CHECKED}）</p>
          <h2 className="section-title">iOS 26・iPadOS 26での設定手順</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 「設定」＞「スクリーンタイム」を開き、「ファミリー」で子どもの名前をタップします。</li>
            <li>2. 「コンテンツとプライバシーの制限」をタップし、スクリーンタイムのパスコードを入力します。</li>
            <li>3. 「App Store、メディア、Web、およびゲーム」＞「Webコンテンツ」をタップします。</li>
            <li>4. 「制限なし」「成人向けWebサイトを制限」「許可されたWebサイトのみ」のいずれかを選びます。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">特定のサイトを見せたくない場合は、「成人向けWebサイトを制限」を選んだうえで、「常に許可しない」の横の「Webサイトを追加」からURLを入力します。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://web.archive.org/web/20260811220311/https://support.apple.com/ja-jp/105121", "Apple サポート 105121（2026年8月11日時点の版・Internet Archive）")}、{a("https://support.apple.com/ja-jp/guide/iphone/iph3ff83f3b1/26/ios/26", "iPhone ユーザガイド（iOS 26）「iPhoneでアプリ、アプリのダウンロード、Webサイト、購入をブロックする」")}（{CHECKED}）</p>
          <h2 className="section-title">閲覧のリクエストの流れ（iOS 27）</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・子どもが許可されていないサイトを開くと、「アクセス権を確認」から保護者に承認を求められます。</li>
            <li>・保護者には「メッセージ」でリクエストが届き、自分のiPhone・iPad・Macから承認または却下します。</li>
            <li>・子どもの端末の前にいる場合は、スクリーンタイムのパスコードを入力してその場で承認することもできます。</li>
            <li>・<strong>24時間以内に応答しないと、子どもはもう一度リクエストを送る必要があります。</strong></li>
            <li>・承認したサイトは「許可」の一覧に入り、あとから「ウェブサイトをブロック」で取り消せます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/127512", "Apple サポート「「閲覧のリクエスト」機能でお子様がアクセスするウェブサイトを承認する」")}（{CHECKED}）</p>
          <h2 className="section-title">Mac・ほかのブラウザ・Safariそのものを使わせない場合</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>Mac（macOS Tahoe 26）</strong>：「システム設定」＞「スクリーンタイム」で子どもを選び、「コンテンツとプライバシー」＞「App Store、メディア、Web、およびゲーム」で「無制限アクセス」「成人向けWebサイトを制限」「許可されたWebサイトのみ」から選びます。macOS 27では「システム設定」＞「ファミリー」＞「アプリとウェブサイト」＞「制限」＞「フィルタリング」です。</li>
            <li>・<strong>Chromeなどほかのブラウザ</strong>：Appleは「閲覧のリクエスト」がiOS 27などの「Safariおよびその他の対応ブラウザアプリ」で使えると説明していますが、どのブラウザが対応しているかは記載していません。ほかのブラウザを入れさせない場合は、App Storeの「承認と購入のリクエスト」を併用します。</li>
            <li>・<strong>Safariを使わせない</strong>：iOS 26では「コンテンツとプライバシーの制限」＞「許可されたアプリと機能」で標準のアプリをオフにでき、オフにしたアプリはホーム画面に表示されなくなります（削除はされません）。ただし、Appleの記事にはSafariを例に挙げた記載はなく、iOS 27でSafariを非表示にする手順も公式ページでは確認できませんでした。</li>
            <li>・<strong>プライベートブラウズ</strong>：制限によってプライベートブラウズが使えなくなるかどうかは、確認した範囲のAppleの記事には記載がありません。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/guide/mac-help/mchlbcf0dfe2/26/mac/26", "Mac ユーザガイド（macOS Tahoe 26）「Macのスクリーンタイムで「App Store、メディア、Web、およびゲーム」設定を変更する」")}、{a("https://support.apple.com/ja-jp/105121", "Apple サポート 105121")}、{a("https://support.apple.com/ja-jp/guide/iphone/iph3ff83f3b1/26/ios/26", "iPhone ユーザガイド（iOS 26）")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://support.apple.com/ja-jp/105121", "Apple サポート 105121")}、{a("https://support.apple.com/ja-jp/127512", "Apple サポート 127512")}、{a("https://support.apple.com/ja-jp/guide/iphone/iph3ff83f3b1/26/ios/26", "iPhone ユーザガイド（iOS 26）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/iphone-app-seigen/" className="btn-primary">iPhoneのアプリ制限</Link>
              <Link href="/knowledge/safesearch-settei/" className="btn-accent">セーフサーチの設定方法</Link>
              <Link href="/knowledge/parental-control/" className="btn-primary">ペアレンタルコントロールとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
