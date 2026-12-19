import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "子どもの検索履歴を確認する方法｜Google・Chrome・iPhoneのSafari・YouTubeで保護者が見られる範囲を公式ヘルプで整理【2026年12月】",
  description:
    "子どものスマホやタブレットの検索履歴・閲覧履歴を確認する方法を、Google のマイアクティビティとファミリーリンク、Chrome、iPhone の Safari とスクリーンタイム、YouTube の公式ヘルプで確認し、保護者の端末から見られる範囲を表にまとめました。",
  keywords: ["検索履歴 確認", "子供 検索履歴 確認", "ファミリーリンク 検索履歴", "iPhone 履歴 確認 子供", "YouTube 履歴 子供"],
};

const CHECKED = '2026年12月19日確認';

const faqData = [
  {
    q: "ファミリーリンクで子どもの検索履歴を親のスマホから見られますか？",
    a: "Google のヘルプでは、子どもの検索履歴と閲覧履歴は、子どもの端末でマイアクティビティを開いて確認する手順が案内されています。保護者のファミリーリンク アプリでは、検索サービス履歴の保存のオン・オフを切り替えられますが、履歴の一覧を表示する手順は記載されていませんでした（2026年12月19日確認）。",
  },
  {
    q: "シークレットモードやプライベートブラウズで見たページは確認できますか？",
    a: "Chrome のシークレットモードと Safari のプライベートブラウズで見たページは、端末の履歴に表示されません。ファミリーリンクで管理されているアカウントで Chrome にログインしている場合は、シークレットモードがオフになります。",
  },
  {
    q: "履歴が空なら、子どもはネットを使っていないということですか？",
    a: "そうとは限りません。Chrome や Safari の履歴、マイアクティビティの履歴は削除できます。シークレットモードやプライベートブラウズで見たページも履歴に残りません。iPhone では、スクリーンタイムで Web コンテンツの制限を設定していると、Safari の履歴を消去するボタンがグレイ表示になる場合があります。",
  },
  {
    q: "子どもに黙って履歴を確認してもよいですか？",
    a: "保護者が子どもの履歴を確認することの可否を定めた公的な基準は、今回確認できませんでした。こども家庭庁の調査では、家庭のルールの有無について親子の認識に差があり、高校生では本人44.3%、保護者58.3%が「ルールを決めている」と回答しています。当サイトでは、確認の目的と頻度を事前に子どもと話し合っておくことをおすすめしています。",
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

export default function KensakuRirekiKakuninPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "子どもの検索履歴を確認する方法", datePublished: '2026-12-19', dateModified: '2026-12-19', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "子どもの検索履歴を確認する方法" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">スマホ設定</span>
            <span className="tag-pill bg-orange text-white">保護者向け</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どもの検索履歴を確認する方法：Google・iPhone・YouTube</h1>
          <p className="text-g600 text-lg">子どものスマホ・タブレットの検索履歴や閲覧履歴を保護者が確認する方法と、保護者の端末から見られる範囲を、Google・Apple・YouTube の公式ヘルプで確認しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：検索履歴の中身は、子どもの端末（子どものアカウント）で一緒に確認する形が基本です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>Google 検索・YouTube</strong>：マイアクティビティに残ります。ファミリーリンクで保存のオン・オフや削除はできますが、内容の確認は子どもの端末でとヘルプに書かれています。</li>
              <li>・<strong>Chrome</strong>：過去90日分の閲覧履歴が端末に残ります。ファミリーリンクで管理されたアカウントではシークレットモードがオフになります。</li>
              <li>・<strong>iPhone</strong>：Safari の履歴は端末で確認します。保護者の端末ではスクリーンタイムの利用時間などを確認できます。</li>
              <li>・<strong>家庭のルール</strong>：確認の目的と頻度を、事前に子どもと話し合っておくことをおすすめします。</li>
            </ul>
          </div>

          <h2 className="section-title">保護者の端末から見られる範囲の比較</h2>
          <p className="text-sm text-g700 mb-3">子どもの検索履歴・閲覧履歴は、サービスによって残る場所が異なります。当サイトで各社の公式ヘルプを確認し、保護者が自分の端末から見られる範囲を下の表に整理しました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">確認したい履歴</th>
                  <th className="p-3 text-left border-b-2 border-blue">残る場所</th>
                  <th className="p-3 text-left border-b-2 border-blue">保護者の端末から</th>
                  <th className="p-3 text-left border-b-2 border-blue">子どもの端末で見る方法</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Google 検索</td>
                  <td className="p-3 text-left text-g700">Google アカウントのマイアクティビティ（検索サービス履歴）</td>
                  <td className="p-3 text-left text-g700">保存のオン・オフは変更できる。内容の確認は子どもの端末で行うとヘルプに記載</td>
                  <td className="p-3 text-left text-g700">マイアクティビティの「検索サービス履歴」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Chrome の閲覧履歴</td>
                  <td className="p-3 text-left text-g700">端末の Chrome（過去90日分）。同期と設定がオンならマイアクティビティにも</td>
                  <td className="p-3 text-left text-g700">ファミリーリンクの Chrome 管理の項目に、履歴を表示する機能の記載は見当たらない</td>
                  <td className="p-3 text-left text-g700">Chrome のメニューの「履歴」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Safari の閲覧履歴</td>
                  <td className="p-3 text-left text-g700">端末の Safari（同じ Apple Account の端末間で同期できる）</td>
                  <td className="p-3 text-left text-g700">ファミリー共有の保護者向け機能に、履歴を表示する機能の記載は見当たらない</td>
                  <td className="p-3 text-left text-g700">Safari のスタートページの「履歴」ボタン</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">スクリーンタイム（利用時間）</td>
                  <td className="p-3 text-left text-g700">Apple のスクリーンタイム</td>
                  <td className="p-3 text-left text-g700">1日あたりの平均、よく使われたアプリなどを確認できる（iOS 27 以降）</td>
                  <td className="p-3 text-left text-g700">設定アプリの「スクリーンタイム」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">YouTube の再生履歴・検索履歴</td>
                  <td className="p-3 text-left text-g700">Google アカウントのマイアクティビティ（YouTube の履歴）</td>
                  <td className="p-3 text-left text-g700">13歳未満の管理対象アカウントは、保存の停止と削除ができる。確認は子どもの端末でとヘルプに記載</td>
                  <td className="p-3 text-left text-g700">マイアクティビティの「YouTube の履歴」</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">「見当たらない」は、2026年12月19日時点の公式ヘルプに該当する説明を当サイトで確認できなかったという意味です。機能が追加される可能性があるため、実際の画面もあわせてご確認ください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/families/answer/7086922?hl=ja", "Google For Families ヘルプ「お子様の Google アカウントでの検索を管理する」")}、{a("https://support.google.com/families/answer/7087030?hl=ja", "同「Chrome とお子様の Google アカウント」")}、{a("https://support.google.com/chrome/answer/95589?hl=ja&co=GENIE.Platform%3DAndroid", "Google Chrome ヘルプ「Chrome の閲覧履歴を確認、削除する」")}、{a("https://support.apple.com/ja-jp/guide/child-safety/iqq3w0eqiq1j/web", "Apple「お子様のスクリーンタイムアクティビティを確認する」")}、{a("https://support.google.com/families/answer/10495678?hl=ja", "Google For Families ヘルプ「お子様向けの YouTube と YouTube Kids のオプションについて」")}（{CHECKED}）</p>
          <h2 className="section-title">Google の検索履歴：マイアクティビティで確認する</h2>
          <p className="text-sm text-g700 mb-3">Google の「マイアクティビティ」では、検索した内容、アクセスしたウェブサイト、視聴した動画などを一か所で表示・管理できます。アクティビティが保存されるのは、Google アカウントにログインしている状態のときです。</p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. Google アカウントに移動します。</li>
            <li>2. 左側の「データとプライバシー」を選択します。</li>
            <li>3. 「パーソナライズとアクティビティ」の「マイ アクティビティ」を選択します。</li>
            <li>4. 新しい順に表示された項目を確認します。上部の検索バーとフィルタで絞り込めます。</li>
          </ol>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・マイアクティビティには、全履歴を表示するときに<strong>追加の認証を求める設定</strong>があります。共有の端末でも、パスワードがないと履歴を見られない状態にできます。</li>
            <li>・Google は検索サービスの設定を更新中で、ヘルプの説明と画面が一致しない場合があると案内しています。項目名が「検索サービス履歴」ではなく「ウェブとアプリのアクティビティ」になっている場合があります。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/accounts/answer/7028918?hl=ja", "Google アカウント ヘルプ「アカウントのアクティビティを表示、管理する」")}（{CHECKED}）</p>
          <h2 className="section-title">ファミリーリンクでできること・できないこと</h2>
          <p className="text-sm text-g700 mb-3">Google ファミリーリンクで管理している子どものアカウントについて、ヘルプには次のように書かれています。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>検索サービス履歴の保存</strong>：保護者がファミリーリンク アプリの「管理」→「アカウント設定」→「検索サービス履歴」で、保存のオン・オフを切り替えられます。</li>
            <li>・<strong>履歴の中身の確認</strong>：子どもの端末でマイアクティビティにアクセスし、必要であれば子どもに自分のアカウントでログインしてもらい、「検索サービス履歴」を選ぶ手順が案内されています。既存のアカウントに後から管理機能を付けた場合は、子どもと一緒に操作する必要があります。</li>
            <li>・<strong>設定を変えられる人</strong>：アクティビティの設定を、保護者だけが変更できるようにするか、子どもにも変更を許可するかを選べます（「管理」→「アカウント設定」→「プライバシー設定」→「アカウント データの設定」）。</li>
            <li>・<strong>セーフサーチ</strong>：管理対象の子どものアカウントでは、セーフサーチのフィルタが初期設定で有効になり、ロックされます。変更できるのは保護者だけです。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">ヘルプの手順は「子どもの端末で見る」形になっており、保護者のファミリーリンク アプリに検索履歴の一覧を表示する手順は記載されていませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/families/answer/7086922?hl=ja", "Google For Families ヘルプ「お子様の Google アカウントでの検索を管理する」")}、{a("https://support.google.com/families/answer/7103262?hl=ja", "同「ファミリー リンクを使用してお子様の Google アカウントを管理する」")}（{CHECKED}）</p>
          <h2 className="section-title">Chrome の閲覧履歴とシークレットモード</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>確認の手順（Android）</strong>：Chrome の右上のその他アイコンから「履歴」をタップします。アドレスバーが下にある場合は、アドレスバーを上にスワイプして履歴アイコンをタップします。</li>
            <li>・<strong>残る範囲</strong>：過去90日間に Chrome でアクセスしたページが表示されます。シークレットモード中に見たページと、履歴から削除したページは表示されません。</li>
            <li>・<strong>マイアクティビティとの関係</strong>：Chrome にログインして履歴を同期し、「ウェブとアプリのアクティビティ」で「Chrome の履歴と Google サービスを使用するサイト、アプリ、デバイスでのアクティビティを含める」をオンにしている場合は、Chrome の閲覧履歴も Google アカウントに保存されます。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">ファミリーリンクで管理されているアカウントで Chrome にログインしている場合、シークレットモードはオフになります。ただし、Windows・Mac・Linux のパソコンでは、子どもが Chrome からログアウトして別のプロフィールに切り替えると、ファミリーリンクの設定が適用されない状態になります。iPhone・iPad では子どもが Chrome からログアウトできます。どの端末でも、設定が適用されない他のブラウザを使える場合があるとヘルプに書かれています。</p>
          <p className="text-sm text-g700 mb-3">なお、シークレットモードは記録が一切残らない仕組みではありません。Chrome のヘルプでは、アクセスしたウェブサイトや、学校・勤務先・インターネット サービス プロバイダなどネットワークを管理する組織には、シークレットモードでのアクティビティが知られる可能性があると説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/chrome/answer/95589?hl=ja&co=GENIE.Platform%3DAndroid", "Google Chrome ヘルプ「Chrome の閲覧履歴を確認、削除する」")}、{a("https://support.google.com/websearch/answer/54068?hl=ja", "Google 検索ヘルプ「ウェブとアプリのアクティビティの設定と管理」")}、{a("https://support.google.com/families/answer/7087030?hl=ja", "Google For Families ヘルプ「Chrome とお子様の Google アカウント」")}、{a("https://support.google.com/chrome/answer/95464?hl=ja", "Google Chrome ヘルプ「シークレット モードでブラウジングする」")}（{CHECKED}）</p>
          <h2 className="section-title">iPhone・iPad：Safari の履歴とスクリーンタイム</h2>
          <p className="text-sm text-g700 mb-3">Safari の閲覧履歴は、Safari のスタートページで「履歴」ボタンをタップすると表示されます。同じ Apple Account で iCloud にサインインしている端末どうしでは、履歴を最新の状態に保てます。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>プライベートブラウズ</strong>：プライベートタブで見たページは、iPhone の「履歴」に表示されません。プライベートブラウズは、パスコードや Face ID がないと開けないようにロックする設定もあります。</li>
            <li>・<strong>履歴の消去</strong>：設定アプリの「アプリ」→「Safari」→「履歴とWebサイトデータを消去」で消せます。このボタンがグレイ表示の場合は、スクリーンタイムで Web コンテンツの制限が設定されていないか確認するよう Apple は案内しています。</li>
            <li>・<strong>スクリーンタイム</strong>：自分の端末のスクリーンタイムでは、どのアプリやウェブサイトをどれだけの時間使ったかを確認できます。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">ファミリー共有で子どものスクリーンタイムを管理している保護者は、自分の iPhone・iPad の設定アプリで「ファミリー」→子どもの名前をタップすると、1日あたりの平均使用時間、よく使われたアプリ、端末を手に取った回数、通知の数を確認できます。この画面はiOS 27以降の新しいペアレンタルコントロールの説明で、ファミリーのすべての端末をiOS 27以降にアップデートする必要があります。保護者の端末で子どもの Safari の履歴（見たページの一覧）を表示する機能は、Apple の保護者向けの説明には見当たりませんでした。</p>
          <p className="text-sm text-g700 mb-3">見るサイトを保護者が把握したい場合は、「閲覧のリクエスト」が使えます。子どもが新しいウェブサイトを開くたびに承認を求める仕組みで、承認したサイトは「アプリとウェブサイト」の「許可」リストに並びます。13歳未満の子ども用アカウントでは初期設定でオン、「成人向けウェブサイトを制限」は18歳未満で初期設定でオンです（年齢は国や地域によって異なります）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/105082", "Apple サポート「iPhoneでSafariの閲覧履歴、キャッシュ、Cookieを消去する」")}、{a("https://support.apple.com/ja-jp/guide/iphone/iph1fbef4daa/ios", "iPhone ユーザガイド「ウェブをブラウズする」")}、{a("https://support.apple.com/ja-jp/guide/iphone/iphb01fc3c85/ios", "同「Safariでウェブをプライベートブラウズする」")}、{a("https://support.apple.com/ja-jp/guide/iphone/iphbfa595995/ios", "同「自分のスクリーンタイムを設定する」")}、{a("https://support.apple.com/ja-jp/guide/child-safety/iqq3w0eqiq1j/web", "子供と家族向けのAppleデバイス「お子様のスクリーンタイムアクティビティを確認する」")}、{a("https://support.apple.com/ja-jp/127512", "Apple サポート「閲覧のリクエスト」")}、{a("https://support.apple.com/ja-jp/105121", "同「ペアレンタルコントロールを設定してお子様のiPhoneやiPadを管理する」")}（{CHECKED}）</p>
          <h2 className="section-title">YouTube の再生履歴・検索履歴</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. マイアクティビティに移動し、Google アカウントにログインします。</li>
            <li>2. 「YouTube の履歴」をクリックします。</li>
            <li>3. 「履歴を管理する」をクリックすると、視聴した動画が表示されます。検索アイコンで履歴内を検索できます。</li>
          </ol>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・再生履歴の設定では、YouTube の再生履歴に加えて、YouTube の検索履歴を含めるかどうかも選べます。</li>
            <li>・再生履歴をオフにしている間に見た動画は、再生履歴に含まれません。</li>
            <li>・「削除」で再生履歴を消すと、選んだ期間の検索履歴も消えます。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">13歳未満の子ども向けの管理対象アカウント（日本も対象地域）では、保護者がファミリーリンク アプリの「管理」→「YouTube」、または YouTube アプリの「設定」→「ファミリー センター」から、「再生履歴を保存しない」「検索履歴を保存しない」の切り替えと、検索履歴・再生履歴の削除ができます。一方で、ヘルプには「お子様の再生履歴を確認するには、お子様のデバイスを使用する必要があります」と書かれています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtube/answer/95725?hl=ja", "YouTube ヘルプ「再生履歴の表示、削除、オン / オフの切り替え」")}、{a("https://support.google.com/families/answer/10495678?hl=ja", "Google For Families ヘルプ「お子様向けの YouTube と YouTube Kids のオプションについて」")}、{a("https://support.google.com/youtube/answer/10314940?hl=ja", "YouTube ヘルプ「YouTube の管理対象のお子様のアカウント（13 歳未満）とは」")}（{CHECKED}）</p>
          <h2 className="section-title">確認する前に家庭で決めておきたいこと</h2>
          <p className="text-sm text-g700 mb-3">こども家庭庁の「令和7年度 青少年のインターネット利用環境実態調査」（調査期間 2025年11月1日〜12月18日、10〜17歳の青少年とその保護者など）では、インターネット利用の家庭のルールについて、親子の認識の差が示されています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">対象</th>
                  <th className="p-3 text-left border-b-2 border-blue">「ルールを決めている」と回答した割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">青少年（10〜17歳）全体</td>
                  <td className="p-3 text-left text-g700">67.2%</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">青少年の保護者 全体</td>
                  <td className="p-3 text-left text-g700">75.9%</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">高校生本人</td>
                  <td className="p-3 text-left text-g700">44.3%</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">高校生の保護者</td>
                  <td className="p-3 text-left text-g700">58.3%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">同じ調査で、子どもがスマートフォンを使う保護者の85.8%が何らかの方法で利用を管理していると回答しています。多かった取組は、フィルタリング（49.2%）、対象年齢にあったサービスやアプリを使わせる（42.1%）、利用してよい時間や場所を決める（38.4%）でした。</p>
          <p className="text-sm text-g700 mb-3">児童の権利に関する条約の第16条は、児童が私生活や通信に対して恣意的に、または不法に干渉されないことを定めています。履歴の確認を禁じる規定ではありませんが、当サイトでは、確認する場合は目的（危ないサイトに入っていないかなど）と、確認する頻度を事前に子どもと話し合っておくことをおすすめしています。年齢が上がるにつれて、履歴を見るよりも、フィルタリングや「閲覧のリクエスト」など、事前に防ぐ設定に重点を移す方法もあります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査 調査結果（概要）」概要14・概要15")}、{a("https://www.cfa.go.jp/policies/youth-kankyou/internet_research/results-etc/", "同 調査票・調査結果等")}、{a("https://www.unicef.or.jp/about_unicef/about_rig_all.html", "日本ユニセフ協会「子どもの権利条約 全文（政府訳）」")}、{a("https://www.cfa.go.jp/policies/kodomo-kihon/", "こども家庭庁「こども基本法」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://support.google.com/families/answer/7086922?hl=ja", "Google For Families ヘルプ「お子様の Google アカウントでの検索を管理する」")}、{a("https://support.google.com/chrome/answer/95464?hl=ja", "Google Chrome ヘルプ「シークレット モードでブラウジングする」")}、{a("https://support.apple.com/ja-jp/105082", "Apple サポート「iPhoneでSafariの閲覧履歴、キャッシュ、Cookieを消去する」")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査（概要）」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/family-link-settei/" className="btn-primary">ファミリーリンクの設定</Link>
              <Link href="/knowledge/safari-seigen/" className="btn-accent">Safariの制限</Link>
              <Link href="/knowledge/safesearch-settei/" className="btn-primary">セーフサーチの設定</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
