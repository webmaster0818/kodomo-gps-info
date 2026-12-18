import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "iPhoneのアプリ制限のかけ方｜iOS 27の許容時間・スケジュールとiOS 26の設定名、購入の承認、年齢区分をApple公式で確認【2026年12月】",
  description:
    "子どものiPhoneでアプリを制限する方法を、iOS 27の新しいスクリーンタイム（許容時間・スケジュール・常に許可）とiOS 26の設定名の対応、購入の承認制、5段階の年齢区分に分けてApple公式で確認しました。",
  keywords: ["iPhone アプリ 制限", "iPhone アプリ 制限 子供", "スクリーンタイム アプリ 制限", "iPhone アプリ インストール 制限"],
};

const CHECKED = '2026年12月18日確認';

const faqData = [
  {
    q: "iPhoneで特定のアプリだけ使えなくするには？",
    a: "iOS 27 では、ファミリーの設定の「アプリとウェブサイト」でアプリを「ブロック済み」にするか、「許容時間」でカテゴリ別に時間を割り当てます。iOS 26 以前は「アプリ使用時間の制限」で時間を決め、「休止時間中にブロック」と組み合わせます。",
  },
  {
    q: "子どもが勝手にアプリを入れられないようにできますか？",
    a: "「承認と購入のリクエスト」をオンにすると、ダウンロードと課金が保護者の承認制になります。13歳未満の子どもは初期設定でオンです。インストール自体を止めたい場合は「アプリとウェブサイト」の制限で許可しない設定にします。",
  },
  {
    q: "iOS 27 の新しい設定が出てきません。",
    a: "Apple によると、新しいペアレンタルコントロールを使うには、ファミリーのすべての機器を iOS 27 などのバージョン27以降にする必要があります。更新できない機器がある場合は、子どもの機器で以前のスクリーンタイムの設定を使います。",
  },
  {
    q: "スクリーンタイムのパスコードを子どもに知られたら？",
    a: "パスコードを変更してください。ファミリー共有で管理している場合は、保護者の機器から変更・リセットできます。ロック解除のパスコードと同じ数字にしないことも大切です。",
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

export default function IphoneAppSeigenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "iPhoneのアプリ制限のかけ方", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "iPhoneのアプリ制限のかけ方" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">iPhone</span>
            <span className="tag-pill bg-orange text-white">設定</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">iPhoneのアプリ制限のかけ方｜iOS 27とiOS 26の設定</h1>
          <p className="text-g600 text-lg">子どものiPhoneでアプリの時間・インストール・課金・年齢を制限する方法を、Apple の公式サポートで確認しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：保護者のiPhoneの「設定」→「ファミリー」→子どもの名前から、時間・インストール・年齢の3つを決めます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>時間</strong>：iOS 27 は「許容時間」と「スクリーンタイムのスケジュール」。iOS 26 は「アプリ使用時間の制限」と「休止時間」。</li>
              <li>・<strong>インストール・課金</strong>：「承認と購入のリクエスト」で保護者の承認制に（13歳未満は初期設定でオン）。</li>
              <li>・<strong>年齢</strong>：App Store の区分は 4+・9+・13+・16+・18+。</li>
              <li>・<strong>注意</strong>：iOS 27 の新設定は、家族の全機器を27以降にしないと使えません。</li>
            </ul>
          </div>

          <h2 className="section-title">制限の目的別：使う機能（iOS 27）</h2>
          <p className="text-sm text-g700 mb-3">Apple は iOS 27 でスクリーンタイムのペアレンタルコントロールを新しくし、設定の名前も変わりました。子どもの設定は、保護者の iPhone で「設定」→「ファミリー」→子どもの名前 から開きます。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">したいこと</th>
                  <th className="p-3 text-left border-b-2 border-blue">使う機能</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">アプリを使う時間を決める</td>
                  <td className="p-3 text-left text-g700">許容時間</td>
                  <td className="p-3 text-left text-g700">1日の合計と、エンターテインメント・ゲーム・ソーシャルメディアなどのカテゴリ別に時間を割り当てる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">夜や授業中は使えなくする</td>
                  <td className="p-3 text-left text-g700">スクリーンタイムのスケジュール</td>
                  <td className="p-3 text-left text-g700">登校前・学校の時間・放課後などの時間帯ごとに使えるアプリを選ぶ。平日と週末で分けられる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">連絡手段は残す</td>
                  <td className="p-3 text-left text-g700">常に許可</td>
                  <td className="p-3 text-left text-g700">時間切れでも使えるアプリと連絡先。初期設定で FaceTime・マップ・電話・メッセージは常に使える</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">勝手にインストール・課金させない</td>
                  <td className="p-3 text-left text-g700">アプリとウェブサイト の制限／承認と購入のリクエスト</td>
                  <td className="p-3 text-left text-g700">インストール・削除・購入・App Clip・Game Center を制限。購入は保護者の承認制にできる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">年齢に合わないアプリを出さない</td>
                  <td className="p-3 text-left text-g700">アプリの年齢制限</td>
                  <td className="p-3 text-left text-g700">4+・9+・13+・16+・18+ の区分で上限を決める</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">カメラなどの標準機能を止める</td>
                  <td className="p-3 text-left text-g700">コンテンツとプライバシーの制限 →その他の機能</td>
                  <td className="p-3 text-left text-g700">AirDrop・カメラなどの機能を許可またはブロック</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">この新しい設定は、ファミリーの<strong>すべての機器を iOS 27（iPadOS・macOS なども27）以降</strong>にしないと使えません。更新できない機器がある場合は、子どもの機器で直接、以前のスクリーンタイムの設定を使います（下の iOS 26 の表）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/105121", "Apple「お子様のiPhoneやiPadでペアレンタルコントロールを使う」（2026年10月27日公開）")}、{a("https://support.apple.com/ja-jp/guide/child-safety/azgjjn208bw9/web", "Apple 子どもの安全ガイド「許容時間」")}、{a("https://support.apple.com/ja-jp/guide/child-safety/j103x81xtz4g/web", "同「常に許可」")}、{a("https://support.apple.com/ja-jp/guide/child-safety/jymj24zqwaek/web", "同 アプリとGame Centerの制限")}、{a("https://support.apple.com/ja-jp/guide/child-safety/new8r0p02h10/web", "同 スクリーンタイムのスケジュール")}。表は当サイトの整理です（{CHECKED}）</p>
          <h2 className="section-title">iOS 26 以前の機器での名前</h2>
          <p className="text-sm text-g700 mb-3">iOS 26 の iPhone では、「設定」→「スクリーンタイム」→（ファミリーの）子どもの名前 から設定します。名前の対応は次のとおりです。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">iOS 27 の名前</th>
                  <th className="p-3 text-left border-b-2 border-blue">iOS 26 の名前</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">許容時間</td>
                  <td className="p-3 text-left text-g700">アプリ使用時間の制限 →制限を追加</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">スクリーンタイムのスケジュール</td>
                  <td className="p-3 text-left text-g700">休止時間（「休止時間中にブロック」で開けなくなる）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">常に許可</td>
                  <td className="p-3 text-left text-g700">常に許可（連絡先・許可されたアプリ）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">アプリとウェブサイト →制限</td>
                  <td className="p-3 text-left text-g700">コンテンツとプライバシーの制限 →iTunesおよびApp Storeでの購入</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">その他の機能</td>
                  <td className="p-3 text-left text-g700">許可されたアプリと機能（オフにした標準アプリはホーム画面から消える。削除はされない）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">使用時間延長のリクエスト</td>
                  <td className="p-3 text-left text-g700">時間延長の許可を求める（子ども側の表示）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">iOS 26 の「アプリ使用時間の制限」は、<strong>初期設定では制限に達しても無視できます</strong>。止めたいときは「休止時間中にブロック」などを合わせて使います。また iOS 26 では、メッセージを常に許可にしないと、休止時間中に緊急の番号や連絡先ともメッセージをやり取りできないことがあるとヘルプに書かれています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/guide/iphone/iphb0c7313c9/26/ios/26", "iPhoneユーザガイド iOS 26「スクリーンタイムで制限を設定する」")}、{a("https://support.apple.com/ja-jp/guide/iphone/ipha200da319/26/ios/26", "同「お子様のスクリーンタイムを設定する」")}、{a("https://support.apple.com/ja-jp/guide/iphone/iph3ff83f3b1/26/ios/26", "同「許可されたアプリと機能」")}。対応表は当サイトの整理です（{CHECKED}）</p>
          <h2 className="section-title">アプリの年齢区分は iOS 26 から5段階に</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">OS</th>
                  <th className="p-3 text-left border-b-2 border-blue">App Store の年齢区分</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iOS 26 以降</td>
                  <td className="p-3 text-left text-g700">4+／9+／13+／16+／18+</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iOS 26 より前</td>
                  <td className="p-3 text-left text-g700">4+／9+／12+／17+</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">Apple の開発者向け資料では、13+ の例に「ソーシャルメディア」、16+ の例に「無制限のWebアクセス」が挙げられています。子どもの年齢に合わせて上限を選ぶと、それより上の区分のアプリはインストールできず、表示もされなくなります。上限より上のアプリが必要なときは、子どもから保護者へ許可を求めるリクエストが届きます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://developer.apple.com/jp/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/", "Apple Developer「年齢制限指定の値と定義」")}、{a("https://support.apple.com/ja-jp/125399", "Apple「お子様のアプリのダウンロードと購入を承認する」")}（{CHECKED}）</p>
          <h2 className="section-title">購入とダウンロードを保護者の承認制にする</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 保護者の iPhone で「設定」→「ファミリー」→子どもの名前 を開きます。</li>
            <li>2. 「アプリとウェブサイト」→「制限」→「承認と購入のリクエスト」で「購入の承認を必要にする」をオンにします。</li>
            <li>3. 子どもがアプリを入れようとすると、保護者のメッセージに通知が届き、承認か拒否を選びます。</li>
          </ol>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>13歳未満</strong>の子どもは、「承認と購入のリクエスト」が初期設定でオンです。</li>
            <li>・対象はアプリのダウンロード、App 内課金、共有アプリの再ダウンロードです。</li>
            <li>・24時間以内に承認しないと、子どもはリクエストを送り直す必要があります。</li>
            <li>・時間延長のリクエストには「15分間許可」「1時間許可」「終日許可」で答え、断るときは「今はしない」を選びます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/105055", "Apple「承認と購入のリクエスト」")}、{a("https://support.apple.com/ja-jp/125399", "同「お子様のアプリのダウンロードと購入を承認する」")}、{a("https://support.apple.com/ja-jp/guide/child-safety/dq4vly6fq1je/web", "子どもの安全ガイド「使用時間延長のリクエスト」")}（{CHECKED}）</p>
          <h2 className="section-title">「アプリを非表示」「ロック」は子ども向けの制限とは別の機能</h2>
          <p className="text-sm text-g700 mb-3">アプリを長押しして選ぶ「Face IDを必要にする」「非表示にしてFace IDを必要にする」は、自分の iPhone のプライバシーを守る機能です。Apple によると、ファミリー共有の<strong>13歳未満の子どもはアプリをロック・非表示にできません</strong>。13歳以上17歳未満は使えますが、保護者はダウンロードしたアプリと使用時間を確認でき、スクリーンタイムで制限できます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/guide/iphone/iph00f208d05/26/ios/26", "iPhoneユーザガイド「アプリをロックする/非表示にする」")}（{CHECKED}）</p>
          <h2 className="section-title">スクリーンタイム・パスコードの決め方と、忘れたとき</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・スクリーンタイムのパスコードは、iPhone のロック解除のパスコードとは別の4桁です。</li>
            <li>・ファミリー共有で管理している場合、パスコードは子どもの機器ではなく保護者の機器で設定します。</li>
            <li>・忘れたときは、保護者の機器でリセットします。ファミリー共有を使わずに子どもの機器で設定した場合は、Apple Account での復旧を事前に設定していないとリセットできないことがあります。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/126533", "Apple「スクリーンタイムのパスコード」")}、{a("https://support.apple.com/ja-jp/108806", "同「スクリーンタイムを使う」")}、{a("https://support.apple.com/ja-jp/102677", "同「パスコードを忘れた場合」")}（{CHECKED}）</p>
          <h2 className="section-title">データ：OSの機能で制限している保護者は約2割</h2>
          <p className="text-sm text-g700 mb-3">こども家庭庁の令和7年度調査では、子どもがスマホでネットを使う10〜17歳の保護者2,506人のうち、85.8％が何らかの方法でネット利用を管理していました。ただし、<strong>機器の設定で時間を管理している人は20.8％</strong>、OS事業者のサービスでコンテンツを制限している人は18.9％でした。携帯電話会社などのフィルタリングは49.2％です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">学校段階</th>
                  <th className="p-3 text-left border-b-2 border-blue">機器の設定で時間管理</th>
                  <th className="p-3 text-left border-b-2 border-blue">OSのサービスでコンテンツ制限</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学生（433人）</td>
                  <td className="p-3 text-left text-g700">27.0％</td>
                  <td className="p-3 text-left text-g700">23.6％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中学生（1,070人）</td>
                  <td className="p-3 text-left text-g700">30.1％</td>
                  <td className="p-3 text-left text-g700">25.5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">高校生（995人）</td>
                  <td className="p-3 text-left text-g700">8.3％</td>
                  <td className="p-3 text-left text-g700">9.9％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">調査は Apple のスクリーンタイムを名指ししたものではなく、OS事業者のサービス全般を尋ねたものです。複数回答で、調査期間は令和7年11月1日〜12月18日です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査 調査結果（概要）」概要15・16")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://support.apple.com/ja-jp/105121", "Apple「お子様のiPhoneやiPadでペアレンタルコントロールを使う」")}、{a("https://support.apple.com/ja-jp/125399", "同「お子様のアプリのダウンロードと購入を承認する」")}、{a("https://support.apple.com/ja-jp/guide/child-safety/new8r0p02h10/web", "子どもの安全ガイド")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/parental-control/" className="btn-primary">ペアレンタルコントロールとは</Link>
              <Link href="/knowledge/smartphone-izon-app/" className="btn-accent">スマホ依存対策アプリ</Link>
              <Link href="/knowledge/app-kengen/" className="btn-primary">アプリの権限</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
