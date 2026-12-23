import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { MyfirstAffText } from '@/components/AffiliateMyfirst';

export const metadata: Metadata = {
  title: 'myFirst Foneの評判・口コミ｜楽天50件を全件集計・料金【2026年12月】',
  description:
    'myFirst Fone（腕時計型キッズGPS）を公式ストアの情報でレビューします。S4は34,800円・M1は14,800円（税込）、専用SIM（myFirst Free SIM・月額980円）が必要で、電話番号での通話はできません。機能・料金・注意点を解説します。',
};

const faqData = [
  { q: 'myFirst Foneの口コミ・評判はどうですか？', a: '楽天市場の「myFirst 楽天市場店」で販売されているmyFirst Fone R2（eSIM）のレビューは50件・平均3.64です（星5が12件、星4が19件、星3が10件、星2が7件、星1が2件。2026年12月23日確認）。当サイトが全50件を読んで数えたところ、通話・ビデオ通話やチャットで連絡が取れる点を評価する声が多い一方、初期設定・説明書の分かりにくさが13件、位置情報の精度への不満が13件、通話・通信の途切れが8件、電池の持ちへの不満が7件ありました。' },
  { q: 'myFirst Foneで通話はできますか？', a: '保護者のスマートフォンの「myFirst Circle」アプリを通じて、音声通話とビデオ通話ができます（データ通信またはWi-Fi経由）。データ専用SIMのため、電話番号を使ったダイヤル通話はできません（公式ストア・FAQ、2026年11月11日確認）。' },
  { q: 'myFirst Foneの月額料金はいくら？', a: '通信には専用の「myFirst Free SIM」の契約が必要です。公式ストアでは、毎月更新でいつでも解約できる月額プラン980円（税込）と、年間一括払い8,580円（税込・月額換算715円）の2つが案内されています。年間プランは途中で解約しても部分返金はありません（2026年12月7日確認）。S4・R2・M1はいずれも他社のSIMでは使えません。M1は初回30日間無料と案内されています。' },
  { q: '保証やサポートはありますか？', a: '公式ストアでは、購入から1年間のメーカー保証と、メール・電話による日本語サポートが案内されています（2026年12月7日確認）。楽天市場のレビューでも、設定で分からない点を公式LINEに問い合わせて翌営業日までに回答を得たという投稿がありました。' },
  { q: 'SOS機能はどう使うの？', a: 'S4には「ワンタッチSOSボタン」があり、緊急時に簡単な操作で保護者などに通知できると公式に記載されています。授業中に機能を止める「クラスモード」中も、SOS機能は使えます（2026年11月11日確認）。具体的な操作方法は取扱説明書でご確認ください。' },
  { q: 'カメラ機能はありますか？', a: 'はい。S4は5MP、M1は前面2MPのカメラを搭載しています。ビデオ通話のほか、写真やボイスメモをアプリで共有できます（公式ストア、2026年11月11日確認）。' },
  { q: '防水性能はありますか？', a: 'S4は「生活防水 IPX8」、M1は「生活防水 IP67」と公式ストアに記載されています（2026年11月11日確認）。S4は「完全防水ではありません。水中での長時間使用や入浴・シャワーでの使用はお控えください」と案内されています。' },
  { q: '対象年齢は何歳くらい？', a: '公式ストアでは対象年齢4歳から、S4の推奨年齢は5〜12歳と案内されています（2026年11月11日確認）。腕時計型のため、ランドセルに入れ忘れることがありません。' },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
};

export default function MyFirstFonePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "myFirst Fone レビュー", "datePublished": "2026-03-15", "dateModified": "2026-12-23", "author": {"@type": "Organization", "name": "子供見守りGPS最新情報 編集部", "url": "https://gps-kodomo.com/"}, "publisher": {"@type": "Organization", "name": "子供見守りGPS最新情報"}}) }} />
      <Breadcrumb items={[{ name: 'GPS端末レビュー', href: '/review/' }, { name: 'myFirst Fone' }]} />

      {/* Hero */}
      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-orange text-white">腕時計型</span>
            <span className="tag-pill bg-blue text-white">通話・ビデオ通話</span>
            <span className="tag-pill bg-green text-white">SOS搭載</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">
            myFirst Foneの評判・口コミとレビュー
          </h1>
          <p className="text-g600 text-lg">腕時計型GPS | 通話・ビデオ通話対応 | カメラ付き | SOS機能</p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="section-title">myFirst Foneとは</h2>
          <p className="text-g600 mb-6">
            myFirst Foneは、腕時計型の子供用GPSスマートウォッチです。
            公式ストアでは現在、S4・R2・M1の3機種を扱っています。一般的なGPS端末との違いは、保護者のアプリとの音声通話・ビデオ通話やカメラを備えている点です。
            通信には専用の「myFirst Free SIM」（月額980円）が必要で、データ専用のため電話番号での通話はできません。
            「GPSだけでは機能が足りないが、スマートフォンを持たせるにはまだ早い」とお考えのご家庭向けの端末です。
            本ページの仕様は2026年11月11日・26日に、本体価格と通信プランは2026年12月7日に、公式ストア（jp.myfirst.tech）の製品ページとFAQで確認した内容です。
          </p>

          <div className="rounded-2xl border-l-4 border-blue bg-blue-light/40 p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">評判の要点：連絡手段としての評価は高く、位置情報の精度と初期設定に不満が集まっています</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>レビューの数値</strong>：楽天市場のmyFirst Fone R2（eSIM）は<strong>50件・平均3.64</strong>です（2026年12月23日確認）。</li>
              <li>・<strong>評価されている点</strong>：アプリ経由の音声通話・ビデオ通話・チャットで、スマートフォンを持たせずに連絡が取れる点です。</li>
              <li>・<strong>不満が多い点</strong>：当サイトが全50件を数えたところ、初期設定・説明書の分かりにくさが13件、位置情報の精度が13件、通話・通信の途切れが8件、電池の持ちが7件でした。</li>
              <li>・<strong>費用</strong>：本体はM1 14,800円／R2 18,800円／S4 34,800円、通信料は月額980円または年間8,580円（月額換算715円）です（いずれも税込・公式ストア）。</li>
              <li>・<strong>適したご家庭</strong>：位置確認よりも、子どもと通話で連絡を取ることを重視するご家庭です。位置の正確さを最優先する場合は、<Link href="/compare/accuracy/" className="text-blue underline">測位精度の比較</Link>もあわせてご確認ください。</li>
            </ul>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="card-hover p-5">
              <h3 className="font-bold text-blue mb-3">基本スペック</h3>
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ['提供元', 'myFirst（マイファースト）'],
                    ['端末タイプ', '腕時計型スマートウォッチ'],
                    ['本体価格（税込）', 'M1 14,800円／R2 18,800円／S4 34,800円（公式ストア・2026年12月7日確認）'],
                    ['SIM', 'myFirst Free SIM必須（他社SIM不可）。M1はnanoSIM、R2・S4はeSIM'],
                    ['通信料（税込）', '月額プラン980円／年間一括8,580円（月額換算715円・途中解約の返金なし）'],
                    ['測位方式', 'GPS・Wi-Fi・基地局（LBS）。S4はL1/L5のデュアルバンドGPS'],
                    ['位置の更新', '最短5分間隔（公式FAQ）'],
                    ['通話', 'アプリ経由の音声・ビデオ通話（電話番号での通話は不可）'],
                    ['カメラ', 'S4 5MP／M1 前面2MP'],
                    ['防水', 'S4 生活防水IPX8／R2 生活防水IPX8（水深3m・最大5分）／M1 生活防水IP67'],
                    ['重さ・電池', 'S4 48g・605mAh／R2 約48g・605mAh（連続通話 約6時間・2026年11月26日確認）／M1 47g・730mAh（待機最大24時間）'],
                    ['SOS', 'S4はワンタッチSOSボタン'],
                  ].map(([k, v]) => (
                    <tr key={k} className="border-b border-g100">
                      <td className="py-2 font-semibold text-g700 w-1/3">{k}</td>
                      <td className="py-2 text-g600">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="card-hover p-5">
              <h3 className="font-bold text-blue mb-3">コミュニケーション機能</h3>
              <div className="space-y-3">
                <div className="bg-orange-light rounded-xl p-4">
                  <p className="font-bold text-orange">音声通話</p>
                  <p className="text-sm text-g600 mt-1">保護者のスマートフォンの「myFirst Circle」アプリから通話できます。電話番号での通話はできません。</p>
                </div>
                <div className="bg-blue-light rounded-xl p-4">
                  <p className="font-bold text-blue">ビデオ通話</p>
                  <p className="text-sm text-g600 mt-1">インカメラで、お子さまの顔を見ながら通話できます。</p>
                </div>
                <div className="bg-green-light rounded-xl p-4">
                  <p className="font-bold text-green-dark">SOSボタン</p>
                  <p className="text-sm text-g600 mt-1">S4は、緊急時に簡単な操作で保護者などに通知できます（公式記載）。</p>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews */}
          <h2 className="section-title">口コミ・評判（楽天市場のレビューを当サイトで集計）</h2>
          <p className="text-g600 mb-4 text-sm">当サイトでは、出典を確認できるレビューの件数と傾向のみを掲載しています。個別の口コミの転載・創作は行っていません。対象は、楽天市場の公式ショップ「myFirst 楽天市場店」で販売されているmyFirst Fone R2（eSIM）のレビューです（2026年12月23日確認）。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-g200 bg-blue-light text-left">
                  <th className="py-2 px-2 text-g700">項目</th>
                  <th className="py-2 px-2 text-g700">内容</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['レビュー件数・平均', '50件・平均3.64（5点満点。12月7日は46件・平均3.59）'],
                  ['星の内訳（全50件）', '星5 12件／星4 19件／星3 10件／星2 7件／星1 2件'],
                  ['当サイトが読んだ範囲', '全50件（2ページ分。注文日 2024年4月〜2026年12月）'],
                  ['注文年別の平均（当サイト算出）', '2024年注文 31件・平均3.68／2025年注文 2件・平均2.00／2026年注文 17件・平均3.76'],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b border-g100">
                    <td className="py-2 px-2 font-semibold text-g700 w-1/3">{k}</td>
                    <td className="py-2 px-2">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mb-3">
            <div className="bg-green-light rounded-xl p-5">
              <h3 className="font-bold text-green-dark mb-2">評価されている点（50件の傾向）</h3>
              <ul className="space-y-1.5 text-sm text-g700">
                <li>・音声通話・ビデオ通話・チャットで、スマートフォンを持たせずに連絡が取れる</li>
                <li>・腕に着けたままなので、キッズ携帯のように置き忘れ・紛失の心配が少ない</li>
                <li>・子どもが操作をすぐに覚え、喜んで着けている</li>
                <li>・画面がきれいで、音楽再生や写真など機能が多い</li>
              </ul>
            </div>
            <div className="bg-orange-light rounded-xl p-5">
              <h3 className="font-bold text-orange-dark mb-2">不満として挙がった点（50件中の件数）</h3>
              <ul className="space-y-1.5 text-sm text-g700">
                <li>・初期設定・eSIM開通・説明書の分かりにくさ：13件</li>
                <li>・位置情報の精度（ずれる・場所が飛ぶ・反映が遅い）：13件</li>
                <li>・通話・通信の途切れ、つながりにくさ：8件</li>
                <li>・電池の持ち・減りの早さ：7件</li>
                <li>・故障・初期不良（電源が入らない・ボタンが反応しない・液晶）：3件</li>
                <li>・画面の切り替えで違うメッセージを送ってしまう：2件</li>
                <li>・移動履歴の欠け・時刻が表示されない：1件</li>
              </ul>
            </div>
          </div>
          <p className="text-xs text-g400 mb-8">出典：楽天市場 みんなのレビュー「myFirst Fone R2 (eSIM)」（myFirst 楽天市場店）。件数・平均・星の内訳は2026年12月23日の表示値です。傾向と件数は、全50件を当サイトが読んで分類したものです（1件が複数の項目に当てはまる場合があります）。サポートについては、問い合わせへの回答の早さ・丁寧さを評価する投稿が3件、保証期間内の液晶の不具合が対象外とされたという投稿が1件ありました。各レビューにはショップからの返信が付いています。R2以外の機種（M1・S4）とは画面やSIMの方式が異なるため、機種ごとの違いもあわせてご確認ください。</p>

          {/* Features */}
          <h2 className="section-title">主な機能</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {[
              { icon: '', title: '音声・ビデオ通話', desc: '保護者と直接通話できます。ビデオ通話でお子さまの様子も確認できます。' },
              { icon: '', title: 'カメラ機能', desc: '撮影した写真をアプリに送信できます。お子さまの目線での記録が残せます。' },
              { icon: '', title: 'SOS緊急通知', desc: 'S4はワンタッチSOSボタンで、緊急時に保護者などへ通知できます。' },
              { icon: '', title: '位置確認・エリア通知', desc: 'GPS・Wi-Fi・基地局の3つの方法で測位し、学校や自宅などのエリアへの出入りを通知します（更新は最短5分間隔）。' },
              { icon: '⌚', title: 'クラスモード（S4）', desc: '学校や勉強時間中は、SOS以外の機能を自動で止められます。ゲームやSNSなどの外部アプリはインストールできません。' },
              { icon: '', title: '音楽再生（S4）', desc: 'MP3プレーヤーとスピーカーを搭載し、最大1,500曲を保存できます（公式記載）。' },
            ].map((f) => (
              <div key={f.title} className="card-hover p-4">
                <h3 className="font-bold text-g800 text-sm mb-1">{f.title}</h3>
                <p className="text-sm text-g600">{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Pros & Cons */}
          <h2 className="section-title">メリット・デメリット</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="bg-green-light rounded-xl p-6">
              <h3 className="font-bold text-green-dark mb-3">メリット</h3>
              <ul className="space-y-2 text-sm text-g700">
                <li>・音声通話・ビデオ通話でリアルタイムに会話可能</li>
                <li>・SOSボタンによる緊急時の備え</li>
                <li>・腕時計型で置き忘れの心配なし</li>
                <li>・カメラ付きでビデオ通話や写真撮影に対応</li>
                <li>・生活防水（S4 IPX8／R2 IPX8／M1 IP67）</li>
                <li>・授業中はクラスモードでSOS以外の機能を止められる（S4）</li>
              </ul>
            </div>
            <div className="bg-orange-light rounded-xl p-6">
              <h3 className="font-bold text-orange-dark mb-3">デメリット</h3>
              <ul className="space-y-2 text-sm text-g700">
                <li>・本体価格はS4が34,800円と高め（M1は14,800円）</li>
                <li>・専用SIM（月額980円）が必要で、手持ちのSIMは使えない</li>
                <li>・電話番号での通話はできない（アプリ経由のみ）</li>
                <li>・学校での使用が制限される場合がある点</li>
                <li>・M1の待機時間は最大24時間（公式）で、毎日の充電が前提</li>
                <li>・楽天市場のレビュー（R2）では、位置情報の精度と初期設定への不満が多い</li>
              </ul>
            </div>
          </div>

          {/* FAQ */}
          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}

          {/* CTA */}
          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">myFirst Foneをご検討中の方へ</h2>
            <p className="text-g600 mb-6 text-sm">腕時計型GPSと通話機能を備え、スマートフォンを持たせる前の選択肢となる端末です。</p>
            <div className="mb-6"><MyfirstAffText /></div>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/" className="btn-primary">他の機種と比較する</Link>
              <Link href="/purpose/watch-type/" className="btn-accent">腕時計型GPS特集を見る</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
