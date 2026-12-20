import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "位置情報共有アプリの比較｜家族で使えるiPhone「探す」・Google ファミリー リンク・Life360と各社の見守りサービス【2026年12月】",
  description:
    "子どもの居場所を家族で確認できる位置情報共有アプリを比較しました。iPhone「探す」、Google マップ、ファミリー リンク、Life360、ドコモ・auの見守りサービスの費用・対応端末・注意点を各社の公式ページで確認しています。",
  keywords: "位置情報共有アプリ,位置情報 共有 アプリ 家族,子供 位置情報 アプリ,ファミリー共有 位置情報,Life360",
};

const CHECKED = '2026年12月20日確認';

const faqData = [
  {
    q: "子どもの居場所を無料で確認できるアプリはありますか？",
    a: "iPhoneは「探す」のファミリー共有、AndroidはGoogle ファミリー リンクやGoogle マップの現在地の共有を使えます。ファミリー リンクはApp Storeで無料と表示されています（2026年12月20日確認）。",
  },
  {
    q: "子どもがiPhoneでも、親がAndroidで位置を見られますか？",
    a: "ファミリー リンクでは子どものiPhone・iPadを管理できません。子どもがiPhoneの場合は、Appleのファミリー共有の「探す」を使う方法が公式に案内されています。",
  },
  {
    q: "子どもが位置情報の共有を勝手にオフにできますか？",
    a: "Appleは、スクリーンタイムのペアレンタルコントロールがオンの子どもは、自分の位置情報共有の設定を変更できないことがあると説明しています。",
  },
  {
    q: "Life360は無料で使えますか？",
    a: "App Storeでは無料で、アプリ内購入としてプレミアムプラン（¥900）などが表示されています。月額か年額かはApp Storeの表示ではわかりませんでした。",
  },
  {
    q: "携帯電話会社の見守りサービスとの違いは何ですか？",
    a: "ドコモのイマドコサーチは月額330円（見守る方のみ）、auの安心ナビは探す方が月額330円です。いずれも各社の回線やIDが前提です。",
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

export default function LocationSharingAppPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "位置情報共有アプリ", datePublished: '2026-12-20', dateModified: '2026-12-20', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "位置情報共有アプリ" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">スマホ</span>
            <span className="tag-pill bg-orange text-white">見守り</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">位置情報共有アプリの比較と家族での使い方</h1>
          <p className="text-g600 text-lg">子どもの居場所を家族で確認できる位置情報共有アプリ（iPhone「探す」、Google マップ、ファミリー リンク、Life360、携帯電話会社のサービス）の費用・対応端末・設定と注意点を、各社の公式ページで確認しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：iPhoneは「探す」、Androidはファミリー リンクが無料で始めやすい</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・iPhoneはファミリー共有の「探す」で家族の位置を共有。13歳未満の子どもの共有は保護者がアカウント作成時に選ぶ</li>
              <li>・AndroidはGoogle ファミリー リンクで位置確認と到着・出発の通知。iPhone・iPadは管理できない</li>
              <li>・携帯電話会社のサービスはドコモ・auとも月額330円（見守る側）</li>
            </ul>
          </div>

          <h2 className="section-title">家族で使える主な位置情報共有アプリ</h2>
          <p className="text-sm text-g700 mb-3">当サイトで、子どもの居場所を家族で確認するときによく使われる無料の機能と、携帯電話会社の有料サービスを、各社の公式ページで確認しました（2026年12月20日確認）。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">アプリ・サービス</th>
                  <th className="p-3 text-left border-b-2 border-blue">子どもが使う端末</th>
                  <th className="p-3 text-left border-b-2 border-blue">費用（公式の表示）</th>
                  <th className="p-3 text-left border-b-2 border-blue">主な機能</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone「探す」（ファミリー共有）</td>
                  <td className="p-3 text-left text-g700">iPhone（ライブ位置情報は共有元・共有先ともiOS 15以降）</td>
                  <td className="p-3 text-left text-g700">費用の記載なし（iPhoneの標準機能）</td>
                  <td className="p-3 text-left text-g700">ファミリーグループ（自分と最大5人）で位置情報を共有</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Google マップ「現在地の共有」</td>
                  <td className="p-3 text-left text-g700">Google マップアプリを入れた端末</td>
                  <td className="p-3 text-left text-g700">費用の記載なし</td>
                  <td className="p-3 text-left text-g700">共有する相手と期間を指定。バッテリー残量も相手に見える</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Google ファミリー リンク</td>
                  <td className="p-3 text-left text-g700">Android（6.0以降）・Chromebook・対応Fitbit。iPhone・iPadは管理できない</td>
                  <td className="p-3 text-left text-g700">App Storeで無料</td>
                  <td className="p-3 text-left text-g700">保護者が子どもの端末の位置を確認、到着・出発の通知</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Life360</td>
                  <td className="p-3 text-left text-g700">iPhone・Android</td>
                  <td className="p-3 text-left text-g700">App Storeで無料（アプリ内購入あり：プレミアムプラン ¥900、Silver Membership ¥700 など）</td>
                  <td className="p-3 text-left text-g700">場所アラート、位置情報履歴、SOSアラート</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ドコモ「イマドコサーチ」</td>
                  <td className="p-3 text-left text-g700">ドコモ回線の端末</td>
                  <td className="p-3 text-left text-g700">月額330円（見守る方のみ・初回31日間無料）</td>
                  <td className="p-3 text-left text-g700">見守る相手を5人まで登録</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">au「安心ナビ」</td>
                  <td className="p-3 text-left text-g700">au IDがあれば各種端末</td>
                  <td className="p-3 text-left text-g700">探す方 月額330円（新規は初月無料）</td>
                  <td className="p-3 text-left text-g700">子どもや家族の居場所を探す</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">Life360のアプリ内購入は、App Storeに金額が表示されていますが、月額か年額かは表示されていませんでした。Life360の公式サイトは当サイトの環境から取得できなかったため、料金はApp Storeの表示だけを載せています。auの「位置検索サポート」は2026年3月17日で提供を終了しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/105104", "Apple サポート 105104")}、{a("https://support.apple.com/ja-jp/108380", "Apple サポート 108380")}、{a("https://support.google.com/maps/answer/15437054?hl=ja", "Google マップ ヘルプ 15437054")}、{a("https://support.google.com/families/answer/7101025?hl=ja", "ファミリー リンク ヘルプ 7101025")}、{a("https://support.google.com/families/answer/7103413?hl=ja", "同 7103413")}、{a("https://apps.apple.com/jp/app/id384830320", "App Store「Life360」")}、{a("https://www.docomo.ne.jp/service/imadoco/", "ドコモ「イマドコサーチ」")}、{a("https://www.au.com/mobile/service/anshin-navi/", "au「安心ナビ」")}、{a("https://www.au.com/mobile/service/list/end/ichi-kensaku/", "au「位置検索サポート」提供終了")}（{CHECKED}）</p>
          <h2 className="section-title">iPhone「探す」：ファミリー共有で家族の位置を見る</h2>
          <p className="text-sm text-g700 mb-3">Appleによると、ファミリー共有の管理者がファミリーグループ全体の位置情報の共有を設定すると、管理者の位置情報が全員と共有され、その後、各メンバーが自分の位置情報をほかのメンバーと共有するかどうかを選びます。13歳未満の子どもの Apple Account は保護者が作成し、作成時に「探す」で子どもの位置情報をファミリー共有グループと共有するかどうかを選択します。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・子どもの「自動的に位置情報を共有」がオンの場合、子どもの位置情報を見られるのはファミリーグループの親・保護者だけ</li>
            <li>・スクリーンタイムのペアレンタルコントロールがオンの子どもは、自分の位置情報共有の設定を変更できないことがある</li>
            <li>・位置情報を共有する期間は「1時間」「その日の終わりまで」「無期限」などから選べる</li>
            <li>・共有を停止しても、停止された相手に通知は届かない</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/105107", "Apple サポート 105107")}、{a("https://support.apple.com/ja-jp/guide/iphone/iph6231f621a/ios", "iPhone ユーザガイド「ファミリー共有で位置情報を共有する」")}、{a("https://support.apple.com/ja-jp/102617", "Apple サポート 102617")}、{a("https://support.apple.com/ja-jp/105104", "Apple サポート 105104")}（{CHECKED}）</p>
          <h2 className="section-title">Google マップとファミリー リンク：Androidの子どもを見守る</h2>
          <p className="text-sm text-g700 mb-3">Google マップの「現在地の共有」は、初期設定ではオフです。共有する相手と期間を指定でき、「無効にするまで」を選ぶこともできます。リンクで共有する場合は最長24時間です。共有している相手には、名前と写真、最近の位置情報に加えて、端末のバッテリー残量や充電中かどうかも表示されます。</p>
          <p className="text-sm text-g700 mb-3">13歳未満の子どもの Google アカウントは、保護者がファミリー リンクで作成・管理します。ファミリー リンクでは子どものAndroid端末の位置を確認でき、決めた場所への到着・出発の通知も設定できます。ただし、管理者が一度に位置を確認できるのは1台の端末だけです。子どもが使うのがiPhone・iPadの場合は、ファミリー リンクでは管理できないため、Appleのファミリー共有を使います。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/maps/answer/15437054?hl=ja", "Google マップ ヘルプ 15437054")}、{a("https://support.google.com/accounts/answer/9363497?hl=ja", "Google アカウント ヘルプ 9363497")}、{a("https://support.google.com/families/answer/7103413?hl=ja", "ファミリー リンク ヘルプ 7103413")}、{a("https://support.google.com/families/answer/7101025?hl=ja", "同 7101025")}（{CHECKED}）</p>
          <h2 className="section-title">友だちとの位置共有で気をつけたいこと</h2>
          <p className="text-sm text-g700 mb-3">位置情報共有アプリは家族だけでなく、友だち同士でも使えます。子どもが友だちと位置を共有している場合は、次の点を家庭で確認してください。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・誰と共有しているかを定期的に一緒に見る。共有を停止しても相手に通知は届かない（iPhone「探す」の場合）</li>
            <li>・共有の期間を「無期限」にしない。必要なときだけ「1時間」などにする</li>
            <li>・iPhoneでは共有相手に移動の方向や速度も伝わり、Google マップでは端末のバッテリー残量も伝わることを知っておく</li>
            <li>・SNSに投稿する写真の位置情報にも注意する</li>
          </ul>
          <p className="text-sm text-g700 mb-3">政府広報オンラインは、自画撮りした画像に位置情報が入っていたり、学校の制服が写り込んだりすると、意図せず個人が特定されてトラブルや事件に巻き込まれるおそれがあると注意を呼びかけています。また、2025年12月30日からは改正ストーカー規制法により、紛失防止タグを使った位置情報の無承諾取得なども規制の対象に加わりました。子どもの持ち物に覚えのないタグが付いていないかも確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.gov-online.go.jp/article/201503/entry-7441.html", "政府広報オンライン 2025年6月26日")}、{a("https://www.npa.go.jp/bureau/safetylife/stalker/kaisei/index.html", "警察庁「ストーカー規制法が改正されました」")}（{CHECKED}）</p>
          <h2 className="section-title">スマホのアプリとGPS端末の使い分け</h2>
          <p className="text-sm text-g700 mb-3">位置情報共有アプリは、子どもがスマホを持っていれば追加の費用なしで始められます。一方で、スマホを持たせていない低学年の子ども、学校にスマホを持って行けない子どもには使えません。スマホを持たせる前の時期はGPS端末やキッズケータイ、持たせた後は位置情報共有アプリ、という使い分けもできます。GPS端末とスマホの違いは「GPS端末とスマホの比較」のページで、祖父母と見守りを分担する方法は「祖父母との見守り」のページで説明しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://support.apple.com/ja-jp/105107", "Apple サポート 105107")}、{a("https://support.google.com/families/answer/7103413?hl=ja", "ファミリー リンク ヘルプ 7103413")}、{a("https://apps.apple.com/jp/app/id384830320", "App Store「Life360」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/smartphone-vs-gps/" className="btn-primary">GPS端末とスマホの比較</Link>
              <Link href="/knowledge/grandparents/" className="btn-accent">祖父母との見守り</Link>
              <Link href="/knowledge/family-link-settei/" className="btn-primary">ファミリーリンクの設定</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
