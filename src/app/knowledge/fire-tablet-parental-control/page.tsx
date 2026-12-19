import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "Fireタブレットのペアレンタルコントロール設定方法｜機能制限の手順・子ども用プロフィール・利用時間の制限・Amazon Kids+の料金をAmazon公式ヘルプで確認【2026年12月】",
  description:
    "Fireタブレットの機能制限で制限できる8項目と設定手順、13歳未満向けの子ども用プロフィール、ペアレントダッシュボードでの利用時間・購入の管理、Amazon Kids+の料金、Google Play対応のAmazon キッズ タブレットとの違いをAmazon公式ヘルプでまとめました。",
  keywords: ["Fireタブレット ペアレンタルコントロール", "Fireタブレット 機能制限", "Amazon Kids 設定", "Fireタブレット 子供 制限"],
};

const CHECKED = '2026年12月19日確認';

const faqData = [
  {
    q: "Fireタブレットのペアレンタルコントロールはどこで設定しますか？",
    a: "機能制限は、クイック設定の設定アイコンから「プロフィールと機能制限」を開き、「現在のプロフィールへのアクセスをブロック」をオンにしてパスワードを設定します。13歳未満の子どもには、設定の「プロフィールとファミリーライブラリ」から子ども用プロフィールを作ることを Amazon は案内しています。",
  },
  {
    q: "機能制限のパスワードを忘れたらどうなりますか？",
    a: "Amazon のヘルプでは、Fire タブレットを工場出荷時の設定にリセットする必要があるとされています。ロック画面のパスワードとは別のものなので、控えを保管しておいてください。",
  },
  {
    q: "Fireタブレットで子どもの利用時間を制限できますか？",
    a: "子ども用プロフィールを作れば、ペアレントダッシュボードで1日の利用時間・使える時間帯・学習タイム・コンテンツの種類ごとの上限を設定できます。制限はその子のすべての Amazon Kids 対応端末に適用されます。",
  },
  {
    q: "Amazon Kids+に入らないとペアレンタルコントロールは使えませんか？",
    a: "子ども用プロフィール（Amazon Kids）とペアレントダッシュボードは追加料金なしで使えます。Amazon Kids+ は、子ども向けのコンテンツを広告なしで使える有料の定額サービスです。公式ページの表示はプライム会員が月額780円、プライム会員以外が月額980円でした（当ページの確認日時点）。",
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

export default function FireTabletParentalControlPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Fireタブレットのペアレンタルコントロール", datePublished: '2026-12-19', dateModified: '2026-12-19', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "Fireタブレットのペアレンタルコントロール" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">タブレット</span>
            <span className="tag-pill bg-orange text-white">ペアレンタルコントロール</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">Fireタブレットのペアレンタルコントロール設定方法</h1>
          <p className="text-g600 text-lg">Fire タブレットで子どもの利用を管理する方法を、Amazon.co.jp のヘルプと Amazon Kids+ の公式ページで確認しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：13歳未満は「子ども用プロフィール」、13歳以上は「機能制限」で管理します</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>機能制限</strong>：ウェブ・カメラ・位置情報・購入など8項目をパスワードでロック。パスワードを忘れると初期化が必要です。</li>
              <li>・<strong>子ども用プロフィール</strong>：最大4つ。年齢フィルター・ウェブ・カメラ・購入リクエストを保護者が管理します。</li>
              <li>・<strong>利用時間</strong>：ペアレントダッシュボードで1日の上限・使える時間帯・学習タイムを設定できます。</li>
              <li>・<strong>Amazon Kids+</strong>：有料の定額サービス。プロフィールとダッシュボード自体は追加料金なしで使えます。</li>
            </ul>
          </div>

          <h2 className="section-title">2つの仕組み：「機能制限」と「子ども用プロフィール（Amazon Kids）」</h2>
          <p className="text-sm text-g700 mb-3">Fire タブレットで子どもの利用を管理する方法は、大きく2つあります。Amazon のヘルプは、<strong>機能制限は13歳以上のユーザー向け</strong>、<strong>13歳未満の子どもには子ども用プロフィールの作成</strong>を案内しています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">機能制限</th>
                  <th className="p-3 text-left border-b-2 border-blue">子ども用プロフィール（Amazon Kids）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Amazon が想定する対象</td>
                  <td className="p-3 text-left text-g700">13歳以上のユーザー（大人用プロフィールに制限をかける）</td>
                  <td className="p-3 text-left text-g700">13歳未満の子ども</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">制限のかけ方</td>
                  <td className="p-3 text-left text-g700">パスワードで端末の機能をロックする</td>
                  <td className="p-3 text-left text-g700">子ども専用の画面を作り、保護者が見せるものを選ぶ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">料金</td>
                  <td className="p-3 text-left text-g700">追加料金なし</td>
                  <td className="p-3 text-left text-g700">追加料金なし（Amazon Kids+ は有料の定額サービス）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">遠隔での管理</td>
                  <td className="p-3 text-left text-g700">ヘルプに記載なし</td>
                  <td className="p-3 text-left text-g700">ペアレントダッシュボード（ウェブ・アプリ）で可能</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">利用時間の上限</td>
                  <td className="p-3 text-left text-g700">ヘルプに記載なし</td>
                  <td className="p-3 text-left text-g700">1日の上限・使える時間帯・学習タイムを設定できる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">表は、Amazon.co.jp ヘルプの各ページの記載を当サイトが並べたものです。「ヘルプに記載なし」は、当サイトが確認したヘルプページに記載が見当たらなかったという意味です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=G93XLZGRK98PQ9M4", "Amazon.co.jp ヘルプ「タブレットの機能制限について」")}、{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=GG2LBLF5V2T8XUX8", "同「Fireタブレットで機能制限を設定する」")}、{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=GHRVRLACAYKJXF7Y", "同「Amazon Kidsとは？」")}、{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=T68VFqFJIs6UdJJhzE", "同「Amazon Kidsで1日の利用時間制限、合計利用時間、学習タイムを優先機能を設定する」")}（{CHECKED}）</p>
          <h2 className="section-title">機能制限で制限できる項目と設定手順</h2>
          <p className="text-sm text-g700 mb-3">機能制限を有効にすると、アプリのダウンロードやウェブの閲覧などの操作に、パスワードが求められるようになります。ヘルプに挙げられている制限項目は次の8つです。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・ウェブの閲覧</li>
            <li>・メール、連絡先、カレンダーアプリ</li>
            <li>・Amazon ストアまたは Amazon ショッピングアプリからの注文</li>
            <li>・Prime Video のタイトルの再生</li>
            <li>・コンテンツタイプ（「アプリとゲーム」「本」「ミュージック」など）</li>
            <li>・ワイヤレス接続</li>
            <li>・カメラ</li>
            <li>・位置情報サービス</li>
          </ul>
          <p className="text-sm text-g700 mb-3">設定手順は、ヘルプでは次のとおり案内されています。</p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 画面の最上部から下に2回スワイプして、クイック設定を表示します。</li>
            <li>2. 設定アイコンをタップします。</li>
            <li>3. 「プロフィールと機能制限」を選択します。</li>
            <li>4. 「現在のプロフィールへのアクセスをブロック」をオンにします。</li>
            <li>5. パスワードを入力して確定します。</li>
            <li>6. 「終了」を選択します。有効になると、画面上部にロックアイコンが表示されます。</li>
          </ol>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>機能制限のパスワードは、ロック画面のパスワードとは別のものです。</strong></li>
            <li>・<strong>パスワードを忘れた場合は、工場出荷時の設定へのリセットが必要</strong>とヘルプに書かれています。控えを保管しておくことをおすすめします。</li>
            <li>・機能制限をオンにしても、成人向けのコンテンツは端末から削除されず、アプリとゲーム・ミュージック・本・Amazon ストアの検索結果に表示される場合があるとされています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=G93XLZGRK98PQ9M4", "Amazon.co.jp ヘルプ「タブレットの機能制限について」")}、{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=GG2LBLF5V2T8XUX8", "同「Fireタブレットで機能制限を設定する」")}（{CHECKED}）</p>
          <h2 className="section-title">13歳未満は子ども用プロフィールを作る</h2>
          <p className="text-sm text-g700 mb-3">子ども用プロフィールは最大4つまで作成でき、Amazon Kids は第5世代以降の Fire タブレットで利用できるとヘルプに書かれています。作成の手順は次のとおりです。</p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 設定メニューを開きます。</li>
            <li>2. 「プロフィールとファミリーライブラリ」をタップします。</li>
            <li>3. 「子供用プロフィールを追加」をタップします。</li>
            <li>4. 子どもの情報を入力し、「プロフィールを追加」を選択します。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">作成後は、画面右上の「おうちの人用メニュー」から、大人用プロフィールの PIN を入力して設定を変更します。ヘルプに載っている主な設定は次のとおりです。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">設定</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">年齢フィルター</td>
                  <td className="p-3 text-left text-g700">子ども用プロフィールごとにオンにし、年齢に合わせて調整する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">コンテンツの共有</td>
                  <td className="p-3 text-left text-g700">保護者のライブラリ・Amazon Kids+・端末内のデータ・ウェブコンテンツから、子どもに見せるものを選ぶ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">アプリ内課金リクエスト</td>
                  <td className="p-3 text-left text-g700">子どもからの購入リクエストの扱いを設定する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ストアへのアクセス</td>
                  <td className="p-3 text-left text-g700">ストアの利用を許可するかを設定する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ウェブ閲覧履歴</td>
                  <td className="p-3 text-left text-g700">「最近のアクティビティ」から子どものウェブの閲覧履歴を見る</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">カメラとフォトギャラリー</td>
                  <td className="p-3 text-left text-g700">有効・無効を切り替える</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">最大音量</td>
                  <td className="p-3 text-left text-g700">音量の上限を設定する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">子ども用プロフィールの PIN</td>
                  <td className="p-3 text-left text-g700">きょうだいが別の子ども用プロフィールに切り替えられないようにする</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">Amazon Kids の説明では、保護者が事前に承認したウェブサイトやウェブビデオへのアクセスなど、ウェブブラウザの動作も調整できるとされています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=G3MTGN25XVMNWTFX", "Amazon.co.jp ヘルプ「Fireタブレットで子供用プロフィールを作成する」")}、{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=TbkJ4QQXahrEp2Lrwn", "同「Fireタブレットの子ども用プロフィールの設定とは何ですか？」")}、{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=GHRVRLACAYKJXF7Y", "同「Amazon Kidsとは？」")}（{CHECKED}）</p>
          <h2 className="section-title">ペアレントダッシュボードで利用時間と購入を管理する</h2>
          <p className="text-sm text-g700 mb-3">ペアレントダッシュボードは、保護者がブラウザやスマートフォンのアプリから、子ども用プロフィールを遠隔で管理する画面です（ウェブ版は parents.amazon.co.jp）。利用時間の管理方法として、ヘルプには次の4つが挙げられています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">方法</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1日の利用時間制限</td>
                  <td className="p-3 text-left text-g700">1日に端末を使える時間を設定する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">スケジュール</td>
                  <td className="p-3 text-left text-g700">端末を使える時間帯を設定する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">学習タイム</td>
                  <td className="p-3 text-left text-g700">エンターテインメントを使う前に、教育コンテンツに使う時間を設定する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">アクティビティタイプごとの制限</td>
                  <td className="p-3 text-left text-g700">コンテンツの種類ごとに上限を設定する（各最大12時間）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・制限は子ども用プロフィールごとに設定され、その子のすべての Amazon Kids 対応端末に適用されます。</li>
            <li>・Amazon Kids+ の公式ページでは、1日のタブレットの利用時間を15分単位で設定できると案内されています。</li>
            <li>・ストアの利用を有効にした場合、子ども用プロフィールからの本やアプリの購入・ダウンロードは、保護者が承認または拒否する必要があります。リクエストが来ると、保護者にメールまたはテキストメッセージで通知が届きます。</li>
            <li>・「セレクションの拡大」を有効にすると、子ども向けではない可能性のあるアプリも子どもが表示・リクエストできるようになります（成人向けを除く）。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=T68VFqFJIs6UdJJhzE", "Amazon.co.jp ヘルプ「1日の利用時間制限…を設定する」")}、{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=GS9GMTVG6HU9CGXF", "同「保護者による購入承認について」")}、{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=201222340", "同「Amazon Kids+利用規約」")}、{a("https://www.amazon.co.jp/kidsplus", "Amazon Kids+ 公式ページ")}（{CHECKED}）</p>
          <h2 className="section-title">Amazon Kids と Amazon Kids+ の違い・料金</h2>
          <p className="text-sm text-g700 mb-3">Amazon Kids（子ども用プロフィールとペアレントダッシュボード）は追加料金なしで使えます。Amazon Kids+ は、年齢に合わせた本・ビデオ・ゲーム・アプリなどを広告なしで使える有料の定額サービスです。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">Amazon Kids</th>
                  <th className="p-3 text-left border-b-2 border-blue">Amazon Kids+</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">料金</td>
                  <td className="p-3 text-left text-g700">追加料金なし</td>
                  <td className="p-3 text-left text-g700">有料（下の料金表）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">使えるコンテンツ</td>
                  <td className="p-3 text-left text-g700">保護者のライブラリから共有したもの</td>
                  <td className="p-3 text-left text-g700">厳選カタログ（公式ページでは3〜12歳向け、数千点）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">広告</td>
                  <td className="p-3 text-left text-g700">追加したアプリには広告が表示される場合がある</td>
                  <td className="p-3 text-left text-g700">Kids+ のカタログ内は広告なし</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ペアレントダッシュボード</td>
                  <td className="p-3 text-left text-g700">使える</td>
                  <td className="p-3 text-left text-g700">使える</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">プラン</th>
                  <th className="p-3 text-left border-b-2 border-blue">公式ページの表示価格</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">プライム会員・月額</td>
                  <td className="p-3 text-left text-g700">780円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">プライム会員・年額</td>
                  <td className="p-3 text-left text-g700">6,800円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">プライム会員以外・月額</td>
                  <td className="p-3 text-left text-g700">980円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">プライム会員以外・年額</td>
                  <td className="p-3 text-left text-g700">9,800円</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・料金は、Amazon Kids+ の公式ページに表示されていた価格です。利用規約では、プライム会員になった・やめたときなどに料金が変わることがあるとされています。登録前に公式ページで最新の価格をご確認ください。</li>
            <li>・公式ページには「1か月無料」の体験の表示があります。無料体験の対象かどうかは、過去の利用履歴などで判断されると利用規約に書かれています。</li>
            <li>・無料体験や端末付属の期間が終わると、有料プランに自動で移行します。解約はウェブ版のペアレントダッシュボードか「メンバーシップおよび購読」から行い、ペアレントダッシュボードのスマートフォンアプリからは解約できないとヘルプに書かれています。</li>
            <li>・使わないまま18か月以上たった子ども用プロフィールは、自動的に削除されます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=GSFFLJ2DKV9VT6L2", "Amazon.co.jp ヘルプ「Amazon KidsとAmazon Kids+の違いは何ですか？」")}、{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=G202119910", "同「Amazon Kids+について」")}、{a("https://www.amazon.co.jp/kidsplus", "Amazon Kids+ 公式ページ")}、{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=201222340", "同「Amazon Kids+利用規約」（2026年10月8日更新）")}、{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=GRNCCGYTVEQVAUNT", "同「Amazon Kids+のサブスクリプションをキャンセルする」")}（{CHECKED}）</p>
          <h2 className="section-title">子ども向け端末は「Amazon キッズ タブレット」に（Google Play 対応）</h2>
          <p className="text-sm text-g700 mb-3">Amazon Kids+ の公式ページで子ども向け端末として案内されているのは、<strong>Amazon キッズ タブレット</strong>（3歳以上の未就学児向け・小学生向け）です。当サイトが確認した時点では、同ページに Fire タブレットのキッズモデルの記載は見当たりませんでした。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">Fire タブレット</th>
                  <th className="p-3 text-left border-b-2 border-blue">Amazon キッズ タブレット</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">アプリの入手先</td>
                  <td className="p-3 text-left text-g700">Amazon のアプリストア（Google Mobile Services は使えない）</td>
                  <td className="p-3 text-left text-g700">Amazon Kids+ ストアと Google Play ストア</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">子ども用プロフィール</td>
                  <td className="p-3 text-left text-g700">最大4つ</td>
                  <td className="p-3 text-left text-g700">最大4つ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">保護者の鍵</td>
                  <td className="p-3 text-left text-g700">機能制限のパスワード・大人用プロフィールの PIN</td>
                  <td className="p-3 text-left text-g700">保護者のパスコード（4桁以上）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">付属するもの（キッズ向け製品）</td>
                  <td className="p-3 text-left text-g700">—</td>
                  <td className="p-3 text-left text-g700">キッズ向けカバー、Amazon Kids+ 1年間、1年間の限定保証</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・Amazon キッズ タブレットは、商品ページで「Android タブレット」と説明され、Google Play のアプリを追加できます。子どもがアプリを追加するときは保護者の承認制です。</li>
            <li>・保護者は、子ども用プロフィールから Google Play ストアを使えるかどうかを、端末またはペアレントダッシュボードの「ストア」で切り替えられます。オフにしても、すでに入っているアプリは削除されません。</li>
            <li>・セットアップには、Amazon アカウントに加えて大人用の Google アカウントが必要です。子どもが使う場合は、後で Google が管理する子ども用アカウントでのサインインを求められるとヘルプに書かれています。</li>
            <li>・保護者のパスコードを忘れた場合は、Amazon アカウントのパスワードで再設定できます。</li>
            <li>・Amazon Kids+ の付属期間（1年間）が終わると、有料期間へ自動で更新されます。価格は変動するため、当ページには載せていません。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">Fire タブレットについては、Amazon の開発者向け FAQ に、Google のアプリ内課金などのサービスは Google Mobile Services が必要で、Fire タブレットでは使えないと書かれています。Google Play のファミリーリンクで管理したい場合は、Google Play に対応した端末かどうかを先に確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.amazon.co.jp/kidsplus", "Amazon Kids+ 公式ページ")}、{a("https://www.amazon.co.jp/dp/B0FLB8SDCG", "Amazon キッズ タブレット 8（対象年齢3歳以上）商品ページ")}、{a("https://www.amazon.co.jp/dp/B0FLBHSW8P", "Amazon キッズ タブレット 8（対象年齢6歳以上）商品ページ")}、{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=TmsenUGOFLpzHw9bed", "Amazon.co.jp ヘルプ「Amazon Kids Tabletのセットアップ方法」")}、{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=T0wlrzR64RptHuUsUA", "同「子ども用プロフィールのPlayストアへのアクセスを追加または削除する」")}、{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=TVkT17DJ73InLspmcl", "同「Amazon Kids Tabletで保護者のパスコードをリセットする」")}、{a("https://developer.amazon.com/ja/docs/fire-tablets/ft-faq.html", "Amazon Developer「Fireタブレットに関するよくある質問」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=GG2LBLF5V2T8XUX8", "Amazon.co.jp ヘルプ「Fireタブレットで機能制限を設定する」")}、{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=G3MTGN25XVMNWTFX", "同「Fireタブレットで子供用プロフィールを作成する」")}、{a("https://www.amazon.co.jp/gp/help/customer/display.html?nodeId=T68VFqFJIs6UdJJhzE", "同「1日の利用時間制限…を設定する」")}、{a("https://www.amazon.co.jp/kidsplus", "Amazon Kids+ 公式ページ")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/parental-control/" className="btn-primary">ペアレンタルコントロール</Link>
              <Link href="/knowledge/family-link-settei/" className="btn-accent">ファミリーリンクの設定</Link>
              <Link href="/knowledge/youtube-jikan-seigen/" className="btn-primary">YouTubeの時間制限</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
