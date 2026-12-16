import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "スマホのウイルス感染を確認する方法｜「感染しました」の警告は偽物の可能性・AndroidとiPhoneの確認手順と感染時の対処【2026年12月】",
  description:
    "子どものスマホに「ウイルスに感染しました」と出たときの見分け方と、AndroidとiPhoneの確認手順を公式ヘルプとIPAの資料で整理しています。不正なアプリを入れた場合の6つの対処、偽の警告の相談件数も掲載しています。",
  keywords: ["スマホ ウイルス感染 確認", "スマホ ウイルス 確認", "スマホ ウイルス 警告", "スマホ ウイルス感染 子供"],
};

const CHECKED = '2026年12月17日確認';

const faqData = [
  {
    q: "サイトを見ていたら「ウイルスに感染しました」と出ました。感染していますか？",
    a: "サイトの閲覧中に突然表示される警告は、偽物の可能性があります。IPAは、内容に根拠はなく、ブラウザのタブを閉じることで対処できると案内しています。表示に従ってアプリを入れたり、電話をしたりしないでください。",
  },
  {
    q: "不正なアプリを入れてしまいました。スマホを買い替える必要がありますか？",
    a: "IPAは、端末を初期化することで不正なアプリの影響を取り除けるため、買い替えの必要はないと説明しています。初期化の前に、届いたSMSの確認と、必要なデータの保存を行ってください。",
  },
  {
    q: "iPhoneもウイルスに感染しますか？",
    a: "Appleは、iOSに組み込まれた機能がマルウェアやウイルスから端末を保護すると説明しています。ただし、不正な改造をすると保護が働かなくなります。また、偽のサイトに情報を入力する被害は、iPhoneでも起こります。",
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

export default function SmartphoneVirusKakuninPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "スマホのウイルス感染の確認方法", datePublished: '2026-12-17', dateModified: '2026-12-17', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "スマホのウイルス感染の確認方法" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">スマホ</span>
            <span className="tag-pill bg-orange text-white">セキュリティ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">スマホのウイルス感染を確認する方法｜警告が出たときの見分け方と対処</h1>
          <p className="text-g600 text-lg">子どものスマートフォンがウイルスに感染していないかを確認する手順を、Google・Appleの公式ヘルプとIPAの資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">サイトを見ている途中に突然出る「ウイルスに感染しました」は、偽の警告の可能性があります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>警告が出たとき</strong>：画面の中は押さず、ブラウザのタブを閉じます。</li>
              <li>・<strong>Android</strong>：Google Playプロテクトを確認し、覚えのないアプリを削除します。</li>
              <li>・<strong>iPhone</strong>：覚えのないアプリと構成プロファイルがないかを確認します。</li>
            </ul>
          </div>

          <h2 className="section-title">偽の警告と、本物の可能性がある通知の違い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">表示の出方</th>
                  <th className="p-3 text-left border-b-2 border-blue">考えられること</th>
                  <th className="p-3 text-left border-b-2 border-blue">対応</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">サイトを見ている途中に、突然「ウイルスを検出」と出る</td>
                  <td className="p-3 text-left text-g700">偽の警告。IPAは、内容に根拠がないと説明しています</td>
                  <td className="p-3 text-left text-g700">タブを閉じる。表示されたアプリは入れない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">電話番号が表示され、すぐ電話するよう求められる</td>
                  <td className="p-3 text-left text-g700">サポートを装う詐欺</td>
                  <td className="p-3 text-left text-g700">電話をしない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Google Playプロテクトから、有害なアプリの通知が届く</td>
                  <td className="p-3 text-left text-g700">端末の機能による検出</td>
                  <td className="p-3 text-left text-g700">Google Playストアを自分で開き、Playプロテクトの画面で確認する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">自分で入れたセキュリティアプリが通知する</td>
                  <td className="p-3 text-left text-g700">アプリによる検出</td>
                  <td className="p-3 text-left text-g700">通知からではなく、アプリを開いて確認する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">警告の画面では、「キャンセル」や「閉じる」を押しても次の画面に進む場合があります。SafariとChromeでは、タブ選択のアイコンを長押しし、「タブを閉じる」を選びます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ipa.go.jp/security/anshin/attention/2022/mgdayori20221025.html", "IPA「スマートフォンの偽セキュリティ警告から自動継続課金アプリのインストールへ誘導する手口」（2022年10月）")}、{a("https://support.google.com/googleplay/answer/2812853?hl=ja", "Google Playヘルプ「Google Playプロテクト」")}。3・4行目の対応は当サイトの提案です（{CHECKED}）</p>
          <h2 className="section-title">Androidで確認する手順</h2>
          <p className="text-sm text-g700 mb-3">Googleは、ポップアップ広告がしつこく表示される、動作が非常に遅い、空き容量が以前より減っている、送った覚えのないメッセージが連絡先に届いている、といった状態を、有害なソフトウェアが入っている可能性がある兆候に挙げています。ただし、動作の遅さや容量の不足は、ほかの原因でも起こります。次の順に確認します。</p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. Google Playストアを開き、右上のプロフィールのアイコン＞［Play プロテクト］＞［設定］で、［Play プロテクトによるアプリのスキャン］がオンになっているかを確認します。初期設定はオンです。</li>
            <li>2. 設定アプリ＞［システム］＞［ソフトウェア アップデート］で、更新があれば適用します。</li>
            <li>3. 設定アプリのアプリの一覧で、覚えのないアプリや、Google Playストア以外から入れたアプリを確認し、不要なものを削除します。ホーム画面に表示されないアプリもあるため、必ず一覧から確認します。</li>
            <li>4. ブラウザでGoogleの「セキュリティ診断」を開き、アカウントの問題を確認します。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">これらを行っても兆候が続く場合、Googleは、端末のリセットか、メーカーへの相談が必要になる場合があると案内しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/accounts/answer/9924802?hl=ja&co=GENIE.Platform%3DAndroid", "Googleアカウント ヘルプ「マルウェアや安全ではないソフトウェアを削除する」")}、{a("https://support.google.com/googleplay/answer/2812853?hl=ja", "Google Playヘルプ「Google Playプロテクト」")}、{a("https://www.ipa.go.jp/security/anshin/attention/2021/mgdayori20211222.html", "IPA「宅配便業者に加えて通信事業者をかたる偽SMS」（2021年12月）")}（{CHECKED}）</p>
          <h2 className="section-title">iPhoneで確認する手順</h2>
          <p className="text-sm text-g700 mb-3">Appleは、iOSに組み込まれた機能がマルウェアやウイルスから端末を保護すると説明しています。一方で、iOSを不正に改造する「脱獄」をすると、この保護が働かなくなります。子どものiPhoneでは、次の点を確認します。</p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 覚えのないアプリがないかを確認し、不要なものはアイコンを長押しして削除します。</li>
            <li>2. 「設定」＞「一般」の中にある、VPNとデバイス管理の項目を開き、覚えのない構成プロファイルがないかを確認します。学校や保護者が入れたものは削除しないでください。</li>
            <li>3. 「設定」＞「一般」＞「ソフトウェアアップデート」で、最新の版に更新します。</li>
            <li>4. サブスクリプションの一覧で、覚えのない契約がないかを確認します。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">IPAが公開している偽のSMSの資料でも、iPhoneでは、不正なアプリを入れさせるのではなく、偽のサイトでIDやパスワードを入力させる手口が紹介されています。iPhoneでは、入力した情報がないかを子どもに確かめることも大切です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/guide/iphone/iph9385bb26a/ios", "Apple iPhoneユーザガイド「iOSの不正な変更」")}・{a("https://support.apple.com/ja-jp/guide/iphone/iph6c493b19/ios", "同「構成プロファイル」")}、{a("https://www.ipa.go.jp/security/anshin/attention/2021/mgdayori20211222.html", "IPA「宅配便業者に加えて通信事業者をかたる偽SMS」（2021年12月）")}、{a("https://www.ipa.go.jp/security/anshin/attention/2022/mgdayori20221025.html", "IPA「スマートフォンの偽セキュリティ警告から自動継続課金アプリのインストールへ誘導する手口」（2022年10月）")}。確認の項目は当サイトがまとめたものです（{CHECKED}）</p>
          <h2 className="section-title">Androidに不正なアプリを入れてしまったときの対処</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. <strong>機内モードにする</strong>：Wi-Fiもオフにします。SMSの勝手な送信や、情報の送信を止めるためです。</li>
            <li>2. <strong>届いたSMSとメールを確認する</strong>：サービスの登録や変更の通知が届いていないかを見ます。初期化するとSMSが消えるため、先に確認します。</li>
            <li>3. <strong>不正なアプリを削除する</strong>：設定アプリのアプリの一覧から削除します。</li>
            <li>4. <strong>端末を初期化する</strong>：IPAは、影響の範囲が分からないため、削除だけでなく初期化を勧めています。復元には、不正なアプリを入れる前のバックアップを使います。</li>
            <li>5. <strong>パスワードを変更する</strong>：初期化した後に、Googleアカウントと利用しているサービスのパスワードを変えます。</li>
            <li>6. <strong>請求を確認する</strong>：キャリア決済に覚えのない請求がないかを、携帯電話会社に確認します。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">初期化をすれば不正なアプリの影響を取り除けるため、IPAは、端末を買い替える必要はないと説明しています。偽のサイトを開いただけで、アプリのインストールも情報の入力もしていない場合は、被害にはつながらないとしています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ipa.go.jp/security/anshin/attention/2021/mgdayori20211222.html", "IPA「宅配便業者に加えて通信事業者をかたる偽SMS」（2021年12月）")}。2021年の資料のため、操作の画面は機種によって異なる場合があります（{CHECKED}）</p>
          <h2 className="section-title">偽の警告の相談は、前年の同じ時期の約1.8倍です</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">期間</th>
                  <th className="p-3 text-left border-b-2 border-blue">「ウイルス検出の偽警告」の相談件数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2025年7〜9月</td>
                  <td className="p-3 text-left text-g700">647件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2025年10〜12月</td>
                  <td className="p-3 text-left text-g700">789件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2026年1〜3月</td>
                  <td className="p-3 text-left text-g700">1,154件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2026年4〜6月</td>
                  <td className="p-3 text-left text-g700">1,428件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2026年7〜9月</td>
                  <td className="p-3 text-left text-g700">1,160件</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">IPAの窓口に寄せられた個人からの相談の件数で、パソコンの相談も含みます。2026年7〜9月は、相談全体の34.4％を占め、最も多い手口でした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ipa.go.jp/security/anshin/reports/2026q3outline.html", "IPA 安心相談窓口 2026年第3四半期の相談状況")}。約1.8倍は当サイトの計算です（1,160÷647）（{CHECKED}）</p>
          <h2 className="section-title">子どもに伝えておきたいこと</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・「ウイルスに感染した」と出たら、何も押さずに保護者に見せます。</li>
            <li>・アプリは、App StoreかGoogle Playからだけ入れます。SMSに書かれたリンクからは入れません。</li>
            <li>・警告から入れたアプリで有料の契約をした場合、アプリを削除しても解約にはなりません。IPAは、週900円や年24,200円の例を紹介しています。保護者が契約の一覧を確認します。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ipa.go.jp/security/anshin/attention/2022/mgdayori20221025.html", "IPA「スマートフォンの偽セキュリティ警告から自動継続課金アプリのインストールへ誘導する手口」（2022年10月）")}。1つ目と2つ目は当サイトの提案です（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-3">請求の画面が出た場合は「<Link href="/knowledge/one-click-sagi/" className="text-blue underline">ワンクリック詐欺の対処法</Link>」、アプリに許可した情報の見直しは「<Link href="/knowledge/app-kengen/" className="text-blue underline">アプリの権限の見直し方</Link>」をご覧ください。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.ipa.go.jp/security/anshin/attention/2022/mgdayori20221025.html", "IPA「スマートフォンの偽セキュリティ警告から自動継続課金アプリのインストールへ誘導する手口」（2022年10月）")}、{a("https://www.ipa.go.jp/security/anshin/attention/2021/mgdayori20211222.html", "IPA「宅配便業者に加えて通信事業者をかたる偽SMS」（2021年12月）")}、{a("https://support.apple.com/ja-jp/guide/iphone/iph9385bb26a/ios", "Apple iPhoneユーザガイド「iOSの不正な変更」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/one-click-sagi/" className="btn-primary">ワンクリック詐欺の対処法</Link>
              <Link href="/knowledge/app-kengen/" className="btn-accent">アプリの権限の見直し方</Link>
              <Link href="/knowledge/nise-site-miwakekata/" className="btn-primary">偽サイトの見分け方</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
