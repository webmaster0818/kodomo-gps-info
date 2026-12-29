import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { MyfirstAffText } from '@/components/AffiliateMyfirst';

export const metadata: Metadata = {
  title: 'myFirst Fone R1・R1sとは｜公式ストアの販売状況（R1sは処分特価9,980円）・使えるSIM・アプリ移行の注意点【2026年11月】',
  description:
    'myFirst Fone R1sは公式ストアで2色とも売り切れです（2026年12月30日確認）。楽天市場の公式店のレビュー13件の集計、重さ53g・電池580mAhの仕様、使えるSIM、後継のM1・M2との違いを公式情報で整理しています。',
  keywords: ['myFirst Fone R1', 'myFirst Fone R1s', 'マイファーストフォン R1', 'キッズスマートウォッチ', 'SIM'],
};

const STORE_R1S = 'https://jp.myfirst.tech/products/clearance-myfirst-fone-r1s';
const FONE_SERIES = 'https://jp.myfirst.tech/collections/myfirst-fone-series';
const FAQ_URL = 'https://jp.myfirst.tech/pages/myfirst-fone-faq';
const SIMCARD_URL = 'https://jp.myfirst.tech/pages/myfirst-fone-about-sim-card';
const CHECKED = '2026年11月17日確認';
const CHECKED2 = '2026年12月19日確認';
const SPEC_GLOBAL = 'https://www.myfirst.tech/myfirst-fone-r1s/';
const RAKUTEN_REVIEW = 'https://review.rakuten.co.jp/item/1/423322_10000001/1.1/';
const KAKAKU = 'https://kakaku.com/item/J0000045255/';
const STORE_M2 = 'https://jp.myfirst.tech/products/myfirst-fone-m2';

const r1sFeatures: [string, string][] = [
  ['通信', '4G LTE。nanoSIM機種（SIMの入れ替えが可能）'],
  ['対応回線', '日本国内のドコモ回線・ソフトバンク回線のみ（au回線は不可）'],
  ['主な機能', 'GPSによる位置確認、音声通話・ビデオ通話（保護者の専用アプリと連携）'],
  ['心拍数モニター', '設定した範囲を超えるとアラートを発信'],
  ['文字盤', 'アニメーションや撮影した写真を設定可能'],
  ['アラーム', '保護者の声を録音してアラーム音に設定可能'],
  ['MP3プレーヤー', '内蔵。骨伝導イヤホン（別売）と組み合わせて使用可能'],
  ['耐水', '生活耐水（日常の水濡れ）。メーカーの海外向けページでは IPX8 と記載'],
  ['重さ・電池', '重さ53g、電池容量580mAh、通話の連続使用は約6時間（メーカーの海外向け製品ページの記載）'],
  ['技適', '取得済み（技適番号 210-152231）'],
  ['付属品', 'カラビナ・ネックストラップ・ポーチは、仕様変更により現在販売中の製品には付属しない'],
];

const faqData = [
  {
    q: 'myFirst Fone R1 は今も公式ストアで買えますか？',
    a: '2026年11月17日に myFirst Japan 公式ストアの商品ページ一覧（サイトマップ）を確認したところ、R1 の商品ページはありませんでした。myFirst Fone 本体の商品ページがあったのは S4・R2・M1 と、処分特価の R1s です。R1 を他の販売店で購入する場合、公式FAQでは「R1や一部販売店で取り扱う機種には myFirst FreeSIM が付属していない場合がある」と案内されています。',
  },
  {
    q: 'R1s の価格はいくらですか？',
    a: '公式ストアの「【処分特価】myFirst Fone R1s」は9,980円で、2026年12月30日の確認時点ではスペースブルー・コットンキャンディーの2色とも「売り切れ」と表示されています。商品ページには、在庫限りの販売で完売後の再入荷は未定と記載されています。楽天市場の公式店も売り切れで、価格.comに掲載された最安価格は17,907円でした（いずれも2026年12月19日確認）。別途、通信用のSIMが必要です。',
  },
  {
    q: 'R1s の口コミ・評判はどうですか？',
    a: '楽天市場の公式店（myFirst 楽天市場店）には13件のレビューがあり、平均は3.85です（★5が4件・★4が5件・★3が3件・★1が1件、2026年12月19日確認）。通話・ビデオ通話ができる点や、腕に着けるので置き忘れにくい点を評価する声が多い一方、初期設定やSIMの開通で手間取ったという記載が7件、充電が毎日必要・1日もたないという記載が4件ありました。価格.comのレビューは0件です。',
  },
  {
    q: 'R1s の電池はどのくらいもちますか？',
    a: '日本の公式ストアの商品ページには電池持ちの記載がありません。メーカーの海外向け製品ページでは電池容量580mAh・通話の連続使用は約6時間と記載されています。楽天市場の公式店は、レビューへの返信で「通常使用で14時間前後が目安」と案内しています（2025年2月18日の返信）。レビューにも「毎日充電が必要」という記載が複数あります。',
  },
  {
    q: 'R1s が買えない場合、代わりになる機種はありますか？',
    a: '2026年12月30日時点で、myFirst Japan 公式ストアの myFirst Fone シリーズでは M1（14,800円）・M2（17,800円）・R2（18,800円）・S4（34,800円）が販売中です。ただし M1・R2・S4 は在庫のある色が1色ずつです（M1 サクラピンク・R2 ブルーベリー・S4 スペースブルー）。公式ストアの年始の発送は2027年1月4日からと案内されています。R1s と同じく nanoSIM を入れ替えて使いたい場合は、nanoSIM 付属の M1・M2 が候補になります（M2 は2026年12月9日に商品ページが公開）。機能の違いは「myFirst Fone のレビュー」で整理しています。',
  },
  {
    q: 'R1・R1s で電話番号を使った通話はできますか？',
    a: 'myFirst FreeSIM（データSIM）を使う場合はできません。他社の電話番号付き音声SIMを使う場合は、Circleアプリのキッズアカウントに電話番号が登録されているか確認するよう公式FAQで案内されています。ただし、公式の対応SIM表では Y!mobile SIM の音声通話は R1s・R1c で動作しないことを確認したと記載されています（2026年4月時点）。',
  },
  {
    q: '旧アプリ「myFirst Fone」で使っていた R1 はどうなりますか？',
    a: '2024年9月1日以降、myFirst Fone の端末は旧アプリでは使えず、新しい「myFirst Circle」アプリへの移行が必要です。R1・R1s を「Fone OS」に更新した後は、旧アプリのアカウントではなく、Circleアプリで新規アカウントを作成するよう公式FAQで案内されています。',
  },
  {
    q: '「時計が削除されました」という通知が届きます。',
    a: 'myFirst Fone R1 に搭載されている「デバイス外れアラート」の通知です。不要な場合は、メイン管理者のアプリでキッズアカウント内の「デバイス外れアラート」をオフにします。サブ管理者からは設定できません（公式FAQ）。',
  },
  {
    q: 'R1・R1s を海外で使えますか？',
    a: '公式FAQ（R1sのよくある質問）では、日本国内で販売している製品は日本国内のドコモ回線・ソフトバンク回線のみに対応していると案内されています。海外で現地のSIMを使うと利用できる可能性はあるものの、日本以外での使用は保証の対象外です。',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function MyfirstFoneR1sPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'myFirst Fone R1・R1sとは', datePublished: '2026-11-17', dateModified: '2026-12-30', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'GPS端末レビュー', href: '/review/' }, { name: 'myFirst Fone R1・R1s' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-orange text-white">腕時計型</span>
            <span className="tag-pill bg-blue text-white">myFirst Fone</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">myFirst Fone R1・R1sの販売状況と使う前の注意点</h1>
          <p className="text-g600 text-lg">myFirst Japan 公式ストアの商品ページとよくある質問の記載をもとに、R1・R1s の現在の扱いと、SIM・アプリの注意点を整理しています（{CHECKED}。販売状況は2026年12月30日確認、レビューは{CHECKED2}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：R1s は公式ストアで2色とも売り切れです（2026年12月30日確認）。R1 は公式ストアに商品ページがありません</h2>
            <p className="text-g600">
              R1・R1s は、SIMを入れ替えられる <strong>nanoSIM 機種</strong>です。使える回線は<strong>ドコモ回線・ソフトバンク回線のみ</strong>で、保護者側は <strong>myFirst Circle アプリ</strong>が必要です（旧アプリは終了）。R1s は公式ストアの処分特価（9,980円）が<strong>2色とも売り切れ</strong>で、再入荷は未定と記載されています。同じ nanoSIM 機種を選ぶ場合は、公式ストアで販売中の <strong>M1（14,800円）・M2（17,800円）</strong>が比較対象になります。
            </p>
          </div>

          <h2 className="section-title">公式ストアでの扱い（2026年12月30日時点）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">機種</th>
                  <th className="p-3 text-left border-b-2 border-blue">公式ストアの掲載</th>
                  <th className="p-3 text-left border-b-2 border-blue">SIMの種類</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 align-top">
                  <td className="p-3 font-bold text-g800">myFirst Fone R1s</td>
                  <td className="p-3 text-g700">【処分特価】9,980円の商品ページは残っていますが、スペースブルー・コットンキャンディーとも「売り切れ」表示。再入荷は未定。シリーズ一覧には表示されていません</td>
                  <td className="p-3 text-g700">nanoSIM</td>
                </tr>
                <tr className="border-b border-gray-100 align-top">
                  <td className="p-3 font-bold text-g800">myFirst Fone R1</td>
                  <td className="p-3 text-g700">商品ページの掲載なし（公式FAQ・取扱説明書一覧には記載あり）</td>
                  <td className="p-3 text-g700">nanoSIM</td>
                </tr>
                <tr className="border-b border-gray-100 align-top">
                  <td className="p-3 font-bold text-g800">S4・R2・M1・M2</td>
                  <td className="p-3 text-g700">販売中（M1 14,800円・M2 17,800円・R2 18,800円・S4 34,800円）。M2 は2色とも在庫あり。M1 はサクラピンク、R2 はブルーベリー、S4 はスペースブルー以外の色が「売り切れ」表示。M2 は2026年12月9日に商品ページが公開</td>
                  <td className="p-3 text-g700">S4・R2はeSIM／M1・M2はnanoSIM</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：myFirst Japan 公式ストア「<a href={STORE_R1S} target="_blank" rel="noopener noreferrer" className="text-blue underline">【処分特価】myFirst Fone R1s</a>」「<a href={FONE_SERIES} target="_blank" rel="noopener noreferrer" className="text-blue underline">myFirst Fone シリーズ</a>」・「<a href={STORE_M2} target="_blank" rel="noopener noreferrer" className="text-blue underline">myFirst Fone M2</a>」（2026年12月30日確認）、商品ページ一覧（サイトマップ）・「<a href={FAQ_URL} target="_blank" rel="noopener noreferrer" className="text-blue underline">よくある質問</a>」（{CHECKED}）。在庫と価格は変わるため、購入時に公式ストアでご確認ください。
          </p>

          <div className="card-hover p-5 mb-8">
            <h3 className="font-bold text-g800 mb-2">公式ストアの年末年始の発送と問い合わせ</h3>
            <p className="text-sm text-g700">
              myFirst Japan の休業期間は2026年12月26日〜2027年1月4日です。公式オンラインストアの注文は休業中も受け付けていますが、年内の出荷は12月29日の注文分までで、その後の注文は1月4日から順次発送されます。メール・フォームの問い合わせへの対応は1月5日からです。
            </p>
            <p className="text-xs text-g400 mt-2">出典：myFirst Japan「<a href="https://jp.myfirst.tech/blogs/news-1/2026121401" target="_blank" rel="noopener noreferrer" className="text-blue underline">【更新】クリスマスのお届け・年末年始の休業期間について</a>」（2026年12月30日確認）</p>
          </div>

          <h2 className="section-title">myFirst Fone R1s の主な特徴（公式ストア・FAQの記載）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <tbody>
                {r1sFeatures.map(([k, v]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <th className="p-3 text-left text-g800 w-1/3 bg-blue-light/40">{k}</th>
                    <td className="p-3 text-g700">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：myFirst Japan 公式ストア「<a href={STORE_R1S} target="_blank" rel="noopener noreferrer" className="text-blue underline">【処分特価】myFirst Fone R1s</a>」、「<a href={FAQ_URL} target="_blank" rel="noopener noreferrer" className="text-blue underline">よくある質問</a>」（「myFirst Fone R1s」のよくある質問・{CHECKED}）。重さ・電池容量・通話時間・IPX8 は日本の公式ストアに記載がないため、メーカー（myFirst）の海外向け製品ページ「<a href={SPEC_GLOBAL} target="_blank" rel="noopener noreferrer" className="text-blue underline">myFirst Fone R1s</a>」（{CHECKED2}）の記載を掲載しています。日本の公式ストアの耐水の表記は「生活耐水」です。
          </p>

          <h2 className="section-title">楽天市場の公式店のレビュー13件の集計（2026年12月19日確認）</h2>
          <p className="text-sm text-g700 mb-3">myFirst Japan が出店する「myFirst 楽天市場店」の R1s の商品には、13件のレビューがあり、平均は3.85です。当サイトで13件（2024年7月〜2026年4月の投稿）をすべて読み、星の分布と、書かれている内容を数えました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">件数（13件中）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 align-top"><td className="p-3 text-g800">星の分布</td><td className="p-3 text-g700">★5：4件／★4：5件／★3：3件／★2：0件／★1：1件</td></tr>
                <tr className="border-b border-gray-100 align-top"><td className="p-3 text-g800">初期設定・SIMの開通で手間取った</td><td className="p-3 text-g700">7件（1〜2時間かかった、アプリからSIMを開通できなかった、SIMが読み込まれずサポートとやり取りした、など）</td></tr>
                <tr className="border-b border-gray-100 align-top"><td className="p-3 text-g800">設定は問題なくできた</td><td className="p-3 text-g700">3件</td></tr>
                <tr className="border-b border-gray-100 align-top"><td className="p-3 text-g800">充電が毎日必要・1日もたない</td><td className="p-3 text-g700">4件（うち1件は、急速充電用のアダプターでは充電できなかったという記載）</td></tr>
                <tr className="border-b border-gray-100 align-top"><td className="p-3 text-g800">低学年の腕には大きい</td><td className="p-3 text-g700">2件（画面が小さく操作しづらいという記載も1件）</td></tr>
                <tr className="border-b border-gray-100 align-top"><td className="p-3 text-g800">位置のずれ・履歴の間隔</td><td className="p-3 text-g700">2件（「若干のずれは誤差の範囲」「移動の履歴は5分おき」）</td></tr>
                <tr className="border-b border-gray-100 align-top"><td className="p-3 text-g800">4G のみの対応（5G の SIM を契約してから気づいた等）</td><td className="p-3 text-g700">2件</td></tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-2 text-sm text-g700 mb-3 list-disc pl-5">
            <li>良い点としては、通話・ビデオ通話ができること、腕に着けるので置き忘れにくいこと、クラスモードや定型文が使えることを挙げる声がありました。</li>
            <li>★1の1件は、SIMの読み込みとアプリの同期ができず、サポートからの返信も途絶えたため使用をやめたという内容です。</li>
            <li>ショップは返信で、充電は「通常使用で14時間前後が目安」と案内しています（2025年2月18日）。</li>
            <li>価格.comの R1s のページはレビュー0件で、最安価格は17,907円でした（{CHECKED2}）。公式ストアの処分特価（9,980円）より高いため、購入前に価格を比べることをおすすめします。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">
            出典：楽天市場「<a href={RAKUTEN_REVIEW} target="_blank" rel="noopener noreferrer" className="text-blue underline">myFirst Fone R1s のレビュー（myFirst 楽天市場店）</a>」、価格.com「<a href={KAKAKU} target="_blank" rel="noopener noreferrer" className="text-blue underline">myFirst Fone R1s</a>」（{CHECKED2}）。件数は当サイトがレビュー本文を読んで数えたもので、1件が複数の項目に当てはまる場合があります。購入者の一部の声であり、すべての利用者の評価を表すものではありません。
          </p>

          <h2 className="section-title">使う前に確認したい4つの点</h2>
          <ul className="space-y-3 text-sm text-g700 mb-3">
            <li>
              <strong>1. SIMが必要です</strong>：専用の myFirst FreeSIM（日本で開通した場合 月額980円・データ無制限・電話番号なし）か、公式の対応表にあるドコモ回線・ソフトバンク回線のSIMを用意します。nanoSIM 機種の FreeSIM は、端末を起動する前に公式サイトの「開通・解約ページ」で開通手続きをします。R1 や一部販売店の商品には FreeSIM が付属していない場合があります。
            </li>
            <li>
              <strong>2. 他社SIMの音声通話は動かない場合があります</strong>：公式の対応表では、Y!mobile SIM の音声通話は R1s・R1c で動作しないことを確認したと記載されています（2026年4月時点）。データ通信は動作確認済みのSIMがあります。詳しくは「<Link href="/knowledge/myfirst-fone-sim/" className="text-blue underline">myFirst Fone で使えるSIM</Link>」で整理しています。
            </li>
            <li>
              <strong>3. 保護者のアプリは myFirst Circle です</strong>：旧アプリ「myFirst Fone」はサービスを終了しています。Fone OS に更新した R1・R1s は、Circleアプリで新規アカウントを作成して使います（「<Link href="/knowledge/myfirst-circle/" className="text-blue underline">myFirst Circleアプリとは</Link>」）。
            </li>
            <li>
              <strong>4. 端末のソフトウェアを最新にします</strong>：公式FAQに掲載された最新バージョンは、R1・R1s が 2.1.6、R1c が 2.1.5 です（2026年5月8日時点）。R1・R1s・R1c の保護フィルムは R2 にも貼れますが、R2 の画面より少し小さく、隙間が生じると案内されています。
            </li>
          </ul>
          <p className="text-xs text-g400 mb-8">
            出典：myFirst Japan「<a href={FAQ_URL} target="_blank" rel="noopener noreferrer" className="text-blue underline">よくある質問</a>」「<a href={SIMCARD_URL} target="_blank" rel="noopener noreferrer" className="text-blue underline">myFirst Fone 対応SIMカード</a>」（{CHECKED}）
          </p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              <strong>ご注意</strong>：本ページは myFirst Japan 公式ページの記載を整理したもので、R1s の在庫・価格は変わる場合があります。販売中の S4・M1 の料金・機能は「<Link href="/review/myfirst-fone/" className="text-blue underline">myFirst Fone のレビュー</Link>」で整理しています。腕時計型のほかの機種は「<Link href="/purpose/watch-type/" className="text-blue underline">腕時計型で選ぶ</Link>」もご覧ください。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">
            出典：myFirst Japan 公式ストア「<a href={STORE_R1S} target="_blank" rel="noopener noreferrer" className="text-blue underline">【処分特価】myFirst Fone R1s</a>」、「<a href={FAQ_URL} target="_blank" rel="noopener noreferrer" className="text-blue underline">よくある質問</a>」「<a href={SIMCARD_URL} target="_blank" rel="noopener noreferrer" className="text-blue underline">対応SIMカード</a>」（{CHECKED}）。販売状況・レビュー・重さと電池は本文の出典（{CHECKED2}）
          </p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="mb-6"><MyfirstAffText /></div>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/review/myfirst-fone/" className="btn-primary">myFirst Fone（S4・M1）のレビュー</Link>
              <Link href="/knowledge/myfirst-fone-sim/" className="btn-accent">myFirst Fone で使えるSIM</Link>
              <Link href="/knowledge/myfirst-circle/" className="btn-primary">myFirst Circleアプリ</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
