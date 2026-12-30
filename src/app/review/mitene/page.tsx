import type { Metadata } from 'next';
import Link from 'next/link';
import { MiteneAffText, MiteneAffBanner, MiteneAffBannerSlim } from '@/components/AffiliateMitene';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'みてねみまもりGPSの口コミ・評判｜App Store直近500件の集計・オリコン3位と3機種の違い【2026年12月】',
  description:
    'みてねみまもりGPSの口コミ・評判を、2026年オリコン顧客満足度（総合75.0点・3位、回答4,952人）、App Store 4.2・Google Play 4.3と直近500件のレビュー集計で整理しました。3機種別の検証の点数と料金も掲載しています。',
};

const faqData = [
  { q: 'みてねみまもりGPSの評判はどうですか？', a: '2026年オリコン顧客満足度ランキング（子ども見守りGPS）では総合75.0点で3位（みもりGPSトークと同点）、評価項目では「初期設定のしやすさ」79.2点・「GPS端末の使いやすさ」78.9点が2位、「位置情報の精度」70.0点は5位でした。アプリの評価は、App Storeが4.2（約9.6万件）、Google Playが4.3（9,770件）です（いずれも2026年12月30日確認。オリコンは2026年11月12日確認）。エリア通知やボタン操作の手軽さを評価する声が多い一方、位置の更新の遅れや誤差を指摘する声もあります。' },
  { q: 'みてねみまもりGPSの口コミはどこで読めますか？', a: 'オリコン顧客満足度の企業ページ（life.oricon.co.jp）に利用者の口コミが、App StoreとGoogle Playのアプリページにレビューが掲載されています。機種（MG05／トーク／トークPlus）によって機能が異なるため、どの機種に対する口コミかを確認したうえで参考にされることをおすすめします。当ページでは口コミの転載・創作は行わず、傾向の要約と出典・確認日のみを掲載しています。' },
  { q: 'みてねみまもりGPSの月額料金はいくら？', a: '公式ヘルプの名称で、GPSプラン（位置情報のみ）が月額528円（税込）、ボイスメッセージ付GPSプラン（トーク・トークPlus）が月額748円（税込）です（2026年12月7日確認）。' },
  { q: '3機種のうち評価が高いのはどれですか？', a: 'マイベストの検証（子ども見守りGPS 12商品・2026年12月30日確認）では、トークPlus（MB06）が4.55で5位、お知らせボタンモデル（MG05）が4.45で8位、トーク（MT05）が4.35で10位です。コストの低さはMG05の4.71、機能の充実度はトークPlusの5.00が3機種で最も高く、通信システムの精度は3機種とも5.00で同点です。' },
  { q: 'あとからトークなしの安いプランに変更できますか？', a: '変更できません。利用中のプランを変更する機能は、2025年8月のアプリ更新（バージョン1.12.0）で提供が停止されました（App Storeのバージョン履歴・2026年12月30日確認）。月額はMG05が528円、トークとトークPlusが748円と機種で決まるため、購入前にトーク機能の要否を決めておくことをおすすめします。' },
  { q: 'トークとトークPlusの違いは何ですか？', a: 'どちらもボイスメッセージを送り合える機種です。トークPlus（MB06・2026年発売）は、これに防犯ブザーとディスプレイが加わったモデルで、防犯ブザーが作動すると保護者のスマートフォンに通知が届きます。本体はトーク（MT05）が5,680円、トークPlusが7,480円で、月額はどちらも748円です（2026年11月12日 公式サイト確認）。' },
  { q: 'バッテリーはどれくらい持ちますか？', a: '公式の製品仕様では、お知らせボタンモデル（MG05）は省エネモードで最大2ヶ月、高頻度モードで最大1ヶ月です。トーク対応機種（MT05・MB06）は、トークを1日2往復使う条件で省エネモード最大3週間、高頻度モード最大2週間です（2026年10月25日確認）。いずれも位置情報の更新頻度や使い方によって変動します。更新間隔を長めに設定すると、バッテリーの持ちが向上します。' },
  { q: '本体価格はいくらですか？', a: '本体価格（税込）は、お知らせボタン搭載モデル（MG05）5,280円、トーク（MT05）5,680円、トークPlus（MB06）7,480円です。月額通信費は、GPS端末をアプリに登録してお支払情報（クレジットカード／キャリア決済）を登録した日から発生します（公式ヘルプ・2026年12月7日確認）。時期によっては、キャンペーンによる割引が実施される場合もあります。' },
  { q: '何人で見守りできますか？', a: '公式のよくある質問では、見守る人の数に制限はなく、何人でも追加できると案内されています。複数のGPS端末をひとつの画面でまとめて管理でき、端末の数にも制限はありません。移動履歴は3ヶ月間保存されます（2026年11月16日確認）。' },
  { q: '学校に持って行っても大丈夫？', a: '持ち込みの可否は学校ごとに異なります。公式サイトも「学校へ持ち込む場合は、学校のルールをご確認ください」と案内しています。MG05・MT05は幅・高さ50mmの大きさです。トークPlus（MB06）は防犯ブザー（約85dB）を搭載しているため、学校で持つ場合は扱い方をお子さまと確認しておくと安心です（公式サイト・2026年11月16日確認）。' },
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

export default function MitenePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "みてねみまもりGPSの口コミ・評判と3機種レビュー", "datePublished": "2026-03-15", "dateModified": "2026-12-30", "author": {"@type": "Organization", "name": "子供見守りGPS最新情報 編集部", "url": "https://gps-kodomo.com/"}, "publisher": {"@type": "Organization", "name": "子供見守りGPS最新情報"}}) }} />
      <Breadcrumb items={[{ name: 'GPS端末レビュー', href: '/review/' }, { name: 'みてねみまもりGPS' }]} />

      {/* Hero */}
      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-orange text-white">利用者数No.1（公式表記）</span>
            <span className="tag-pill bg-blue text-white">月額528円〜</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">
            みてねみまもりGPSの口コミ・評判と3機種レビュー
          </h1>
          <p className="text-g600 text-lg">MIXI提供 | オリコン顧客満足度 総合3位（2026年） | バッテリー最大2カ月（MG05・省エネモード）</p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          {/* 結論box */}
          <div className="rounded-2xl border-l-4 border-blue bg-blue-light/40 p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">家族アルバム「みてね」のMIXIが運営し、3機種から選べるサービスです。大手企業が運営する安心感を重視するご家庭に適しています。</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>強み</strong>：東証プライム上場の<strong>MIXI（旧ミクシィ）</strong>が運営しています。用途に応じて<strong>3機種（MG05・トーク・トークPlus）</strong>から選べます。</li>
              <li>・<strong>弱み</strong>：トーク・通話を使う場合は上位プランとなり、月額が上がります。位置精度に特化した設計ではありません。</li>
              <li>・<strong>評判</strong>：2026年オリコン顧客満足度で<strong>総合75.0点・3位</strong>（回答4,952人）、アプリの評価は<strong>App Store 4.2（約9.6万件）・Google Play 4.3（9,770件）</strong>です（12月30日確認）。初期設定・端末の使いやすさの評価が高く、位置情報の精度は6社中5位でした。機種別では、マイベストの検証でトークPlusが12商品中5位、MG05が8位、トークが10位です（<a href="#model-review" className="text-blue underline">機種別の評価</a>）。</li>
              <li>・<strong>料金</strong>：月額<strong>528円〜748円</strong>です（機種により異なります）。</li>
              <li>・<strong>適したご家庭</strong>：大手企業が運営する安心感を重視するご家庭、将来トーク機能も使いたいご家庭です。<strong>適さないご家庭</strong>：最安値や位置精度を最優先するご家庭です。</li>
            </ul>
            <p className="text-xs text-g500 mt-3">出典：みてねみまもりGPS公式（製品・料金ページ）。料金・仕様は変更される場合があります。お申し込み前に、公式サイトにて最新情報をご確認ください。<Link href="/#ranking" className="text-blue underline">他機種との比較ランキングはこちら</Link></p>
          </div>
          <MiteneAffBannerSlim className="mt-4 mb-2" />

          <h2 className="section-title">口コミ・評判（第三者の調査とアプリ評価）</h2>
          <p className="text-g600 mb-4 text-sm">当サイトでは、出典を確認できる第三者の調査・検証記事と、アプリストアや通販サイトの評価のみを掲載しています。個別の口コミの転載・創作は行っていません。オリコンの値は2026年11月12日の確認です。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-g200 bg-blue-light text-left">
                  <th className="py-2 px-2 text-g700">指標</th>
                  <th className="py-2 px-2 text-g700">みてねみまもりGPS</th>
                  <th className="py-2 px-2 text-g700">出典</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['総合得点・順位', '75.0点・3位（みもりGPSトークと同点）', '2026年 オリコン顧客満足度 子ども見守りGPS'],
                  ['初期設定のしやすさ', '79.2点・2位', '同上'],
                  ['GPS端末の使いやすさ', '78.9点・2位', '同上'],
                  ['アプリの使いやすさ', '76.9点・3位', '同上'],
                  ['費用', '73.1点・3位', '同上'],
                  ['サポートサービス', '70.1点・4位', '同上'],
                  ['位置情報の精度', '70.0点・5位', '同上'],
                  ['推奨意向／継続意向', '89.6点／93.6点', '同上'],
                  ['アプリの評価（iPhone）', '4.2（約9.6万件・2026年12月30日確認）', 'App Store「みてねみまもりGPS」（MIXI, Inc.）'],
                  ['アプリの評価（Android）', '4.3（9,770件・2026年12月30日確認）', 'Google Play「みてねみまもりGPS」（MIXI, Inc.）'],
                  ['商品レビュー（トーク MT05）', '4.29（1,024件。星5 576件／星4 297件／星3 67件／星2 40件／星1 44件）', '楽天市場 ミクシィ楽天市場店（2026年12月7日確認）'],
                ].map(([k, v, src]) => (
                  <tr key={k} className="border-b border-g100">
                    <td className="py-2 px-2 font-semibold text-g700">{k}</td>
                    <td className="py-2 px-2">{v}</td>
                    <td className="py-2 px-2 text-xs text-g500">{src}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-4">オリコンの調査は、子ども見守りGPSの利用者4,952人の回答に基づくランキングです（総合1位は75.9点、2位のまもサーチは75.1点）。ランキングページの更新日は2026年2月2日です。調査方法の詳細は、オリコン顧客満足度の公式サイトをご確認ください。</p>
          <div className="grid sm:grid-cols-2 gap-4 mb-3">
            <div className="bg-green-light rounded-xl p-5">
              <h3 className="font-bold text-green-dark mb-2">評価されている点（口コミの傾向）</h3>
              <ul className="space-y-1.5 text-sm text-g700">
                <li>・設定した範囲を出入りしたときの通知が役立つ</li>
                <li>・子どもからのメッセージ送信やボタン操作が簡単</li>
                <li>・バッテリーが長持ちし、操作がシンプル</li>
              </ul>
            </div>
            <div className="bg-orange-light rounded-xl p-5">
              <h3 className="font-bold text-orange-dark mb-2">気になる点として挙がる声</h3>
              <ul className="space-y-1.5 text-sm text-g700">
                <li>・位置情報の更新が遅れたり、誤差が大きかったりすることがある</li>
                <li>・電波状況によって現在地を確認できない場合がある</li>
                <li>・電池切れに気づきにくい、本体の大きさが気になる</li>
                <li>・問い合わせへの回答が遅かった</li>
              </ul>
            </div>
          </div>
          <p className="text-xs text-g400 mb-8">傾向は、オリコン顧客満足度の企業ページ（life.oricon.co.jp/rank-child-gps/company/mitene/）に掲載された利用者の口コミ18件を当サイトで要約したものです。位置情報の精度の評価が他の項目より低い点は、オリコンの項目別得点（6社中5位）とも一致しています。精度を重視する場合は、<Link href="/compare/accuracy/" className="text-blue underline">測位精度の比較</Link>もあわせてご確認ください。</p>
          <div className="card-hover p-5 mb-8">
            <h3 className="font-bold text-g800 mb-2">楽天市場のレビュー30件を当サイトで読んだ結果（2026年12月7日）</h3>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・対象：ミクシィ楽天市場店「みてねみまもりGPSトーク（MT05）」のレビュー1ページ目に表示された30件（注文日は主に2026年2月〜5月。星5が21件、星4が9件）</li>
              <li>・位置情報について：「正確」「到着の通知が届く」と評価する投稿が7件、「学校に着いた通知が来ないことがある」「誤作動が年に数回ある」が各1件でした。</li>
              <li>・電池について：「充電の減りが早い」「週1回は充電が必要」とする投稿が2件ありました。</li>
              <li>・その他：トーク（ボイスメッセージ）の音が聞き取りやすいという投稿、専用ケースが売り切れていたという投稿（2件）がありました。</li>
              <li>・注意点：30件中20件に、投稿者のお友だち紹介コード（入力すると月額の初月分が無料になる仕組み）が記載されていました。投稿者にも特典がある可能性があるため、評価の高さは割り引いて読むことをおすすめします。</li>
            </ul>
            <p className="text-xs text-g400 mt-3">出典：楽天市場 みんなのレビュー（ミクシィ楽天市場店・みてねみまもりGPSトーク MT05）。件数・平均・星の内訳は2026年12月7日の表示値で、傾向は1ページ目の30件を当サイトが読んで数えたものです（全1,024件の集計ではありません）。</p>
          </div>
          <div className="card-hover p-5 mb-8">
            <h3 className="font-bold text-g800 mb-2">App Storeの直近500件のレビューを当サイトで集計した結果（2026年12月18日）</h3>
            <p className="text-sm text-g700 mb-3">App Storeの総合評価4.2（約9.6万件）は、星だけの評価も含めた累計の値です。本文つきのレビューに限ると、2026年7月1日〜12月16日に投稿された直近500件の平均は<strong>2.72</strong>で、累計の評価とは傾向が異なります。</p>
            <div className="overflow-x-auto mb-3">
              <table className="w-full text-sm min-w-0">
                <thead>
                  <tr className="border-b-2 border-g200 bg-blue-light text-left">
                    <th className="py-2 px-2 text-g700">星</th>
                    <th className="py-2 px-2 text-g700">件数</th>
                  </tr>
                </thead>
                <tbody>
                  {[['★5', '104件'], ['★4', '65件'], ['★3', '90件'], ['★2', '67件'], ['★1', '174件']].map(([k, v]) => (
                    <tr key={k} className="border-b border-g100"><td className="py-2 px-2">{k}</td><td className="py-2 px-2">{v}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・★1〜2の241件で多かった話題：アプリの不具合・アップデート後の不調（54件）、到着・出発の通知が来ない／遅い（47件）、位置が更新されない・反映が遅い（36件）、位置のずれ（34件）、電池・充電の通知（24件）、トーク（23件）、料金・解約（19件）、問い合わせへの対応（10件）。</li>
              <li>・具体的には「学校にいるはずなのに遠くの場所を示す」「数分〜10分前の位置が表示される」「2学期から学校到着の通知が来なくなった」といった内容が見られました。</li>
              <li>・★4〜5の169件では、トーク（ボイスメッセージ）で子どもと連絡が取れる点（23件）や、通知で登下校がわかる点（21件）を評価する投稿がありました。</li>
              <li>・月別の平均は7月2.65、9月2.69、10月2.85、11月2.75、12月（16日まで・23件）3.00でした。</li>
            </ul>
            <p className="text-xs text-g400 mt-3">出典：Apple が公開している App Store（日本）のレビュー一覧（みてねみまもりGPS・新しい順の上限500件）を2026年12月18日に取得し、当サイトで集計しました。話題の分類は本文のキーワードによるもので、1件が複数の話題に該当する場合があります。アプリのレビューは全機種（MG05・トーク・トークPlus）共通で、不満のある方ほど本文を書き込みやすい傾向がある点にご注意ください。</p>
          </div>

          <h2 id="model-review" className="section-title">機種別の評価（マイベストの検証とアプリオの実機レビュー）</h2>
          <p className="text-g600 mb-4 text-sm">アプリの評価やオリコンの得点は、3機種をまとめた値です。機種ごとの違いは、マイベストが子ども見守りGPS 12商品を比べた検証の点数で確認できます。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm min-w-0">
              <thead>
                <tr className="border-b-2 border-g200 bg-blue-light text-left">
                  <th className="py-2 px-2 text-g700">検証の項目</th>
                  <th className="py-2 px-2 text-g700">MG05</th>
                  <th className="py-2 px-2 text-g700">トーク</th>
                  <th className="py-2 px-2 text-g700">トークPlus</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['総合（12商品中の順位）', '4.45 (8位)', '4.35 (10位)', '4.55 (5位)'],
                  ['コストの低さ', '4.71', '3.93', '3.88'],
                  ['通信システムの精度', '5.00', '5.00', '5.00'],
                  ['更新頻度の調整しやすさ', '4.15', '4.15', '4.15'],
                  ['機能の充実度', '4.25', '4.40', '5.00'],
                ].map(([k, a, b, c]) => (
                  <tr key={k} className="border-b border-g100">
                    <td className="py-2 px-2 font-semibold text-g700">{k}</td>
                    <td className="py-2 px-2">{a}</td>
                    <td className="py-2 px-2">{b}</td>
                    <td className="py-2 px-2">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・3機種の点差は、費用と機能から生じています。通信システムの精度と更新頻度の調整しやすさは同点です。</li>
            <li>・費用を抑える場合はMG05、防犯ブザーまで1台にまとめる場合はトークPlusの点数が高くなっています。</li>
            <li>・「通信システムの精度」は12商品中11商品が満点で、差がつきにくい項目です。利用者が答えたオリコンの「位置情報の精度」は6社中5位です。評価の方法が異なるため、当サイトでは両方を掲載しています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：<a href="https://my-best.com/31639" target="_blank" rel="noopener nofollow" className="text-blue underline">マイベスト「子ども見守りGPSのおすすめ人気ランキング」</a>（2026年12月24日更新・2026年12月30日確認）。コストの検証は2026年7月24日時点の情報にもとづくと記載されています。</p>

          <div className="card-hover p-5 mb-8">
            <h3 className="font-bold text-g800 mb-2">アプリオ編集部がトーク（MT05）を約1週間使った結果</h3>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>通知</strong>：学校をみまもりスポットに登録したところ、登校時・下校時ともすぐに通知が届き、通知漏れはありませんでした。</li>
              <li>・<strong>電池</strong>：約1週間の使用で残量は約80％でした。トークはほとんど使っていない条件です。</li>
              <li>・<strong>電車での移動</strong>：途中で約15分間、測位できない時間がありました。同時に持たせたBoTトークは、電車の移動中も更新されていました。</li>
              <li>・<strong>トークの受信</strong>：カバンやランドセルの中に入れていると、届いても気づかないことが多いとしています。</li>
              <li>・<strong>取り付け</strong>：付属のストラップはランドセルに付けるには長めで、短くする工夫が必要としています。</li>
            </ul>
            <p className="text-xs text-g400 mt-3">出典：<a href="https://appllio.com/mitene-gps-review" target="_blank" rel="noopener nofollow" className="text-blue underline">アプリオ「みてねみまもりGPSトークってどう？」</a>（2026年4月24日付・2026年12月30日確認）を当サイトで要約しました。1つの家庭での結果です。同サイトは、広告主との取引関係にもとづき対価を受け取ることがあると明記しています。</p>
          </div>

          <h2 className="section-title">口コミで挙がる不満と、アプリで確認できること</h2>
          <p className="text-g600 mb-4 text-sm">App Storeのレビューで挙がった話題（位置・トーク・料金）について、MIXIが公開しているアプリの更新履歴から、関係する機能を整理しました。</p>
          <div className="space-y-3 mb-3">
            {[
              ['位置がずれる', 'アプリの「位置精度の調整」にある「有効な測位レベル」で、地図に表示する測位の精度を選べます（2024年7月のバージョン1.9.0で追加）。高精度の位置だけを表示することも、除外されていた低精度の位置を含めることもできます。'],
              ['位置が更新されない', '地図画面の「最終測位」の時刻をタップすると、測位履歴が開きます。GPS・Wi-Fiなどの測位方式と精度を時系列で確認でき、誤差が大きく地図に表示されなかった測位もわかります（2023年4月のバージョン1.7.0で追加）。'],
              ['トーク（ボイスメッセージ）を残したい', '端末から届いたボイスメッセージをダウンロードできます（2025年10月のバージョン1.13.0で追加）。'],
              ['料金プランを変えたい', '利用中のプランを変更する機能は、2025年8月のバージョン1.12.0で提供を停止しています。月額は機種で決まるため、購入前にトーク機能の要否を決めておく必要があります。'],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-g200 p-4">
                <h3 className="font-bold text-g800 text-sm mb-1">{k}</h3>
                <p className="text-sm text-g700">{v}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-g700 mb-3">通知が届かない場合や、位置が更新されない場合の確認手順は、<Link href="/knowledge/mitene-not-updating/" className="text-blue underline">みてねみまもりGPSが更新されないときの確認方法</Link>にまとめています。</p>
          <p className="text-xs text-g400 mb-8">出典：App Store「みてねみまもりGPS」のバージョン履歴（2026年12月30日確認）。確認時点の最新は12月14日公開のバージョン1.17.0で、ログイン時の二段階認証が追加されています。</p>

          <h2 className="section-title">みてねみまもりGPSとは</h2>
          <p className="text-g600 mb-6">
            みてねみまもりGPSは、MIXI（旧ミクシィ）が提供する子供用GPS端末です。
            家族向けアプリ「みてね」の知見を活かした使いやすさが特徴です。公式サイトでは「利用者数No.1」と表記しています（公式サイトの注記：No.1ロケーションアプリ、26年度1月〜26年度9月までの合計・日系パブリッシャー・iOS&Android合算・Sensor Tower調べ。2026年11月12日確認）。
            月額528円からの手頃な料金設定と、お知らせボタンモデル（MG05）では省エネモードで最大2カ月持続するバッテリーが特徴です（トーク対応機種は最大3週間）。
            ボイスメッセージを送り合えるトーク（MT05・2025年発売）に加え、2026年には防犯ブザーとディスプレイを搭載したトークPlus（MB06）が発売されました。
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="card-hover p-5">
              <h3 className="font-bold text-blue mb-3">基本スペック</h3>
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ['提供元', 'MIXI（旧ミクシィ）'],
                    ['月額料金', '528円（MG05）/ 748円（トーク・トークPlus）（税込）'],
                    ['本体価格', '5,280円〜7,480円（税込・機種により異なります）'],
                    ['測位方式', 'GNSS L1/L5デュアルバンド（GPS・みちびき・BeiDou・Galileo・GLONASS）＋A-GPS＋Wi-Fi・携帯基地局＋SBAS'],
                    ['バッテリー', '最大2ヶ月（MG05・省エネモード）／トーク対応機種は最大3週間'],
                    ['通信回線', 'LTE Cat.M1（ドコモ・KDDI・SoftBank。圏外時に自動で切り替え）'],
                    ['防水', '生活防水・防塵（IP55。トークPlusはIP54）'],
                    ['サイズ', '幅50×高さ50×厚み22mm（MG05・MT05）'],
                    ['重量', '61g（MG05）／63g（MT05）／89g（MB06）'],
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
              <h3 className="font-bold text-blue mb-3">料金プラン</h3>
              <div className="space-y-3">
                <div className="bg-blue-light rounded-xl p-4">
                  <p className="font-bold text-blue">GPSプラン</p>
                  <p className="text-2xl font-extrabold text-g800">月額 528円<span className="text-sm font-normal text-g500">（税込）</span></p>
                  <p className="text-sm text-g600 mt-1">位置確認・移動履歴・エリア通知</p>
                </div>
                <div className="bg-orange-light rounded-xl p-4">
                  <p className="font-bold text-orange">ボイスメッセージ付GPSプラン</p>
                  <p className="text-2xl font-extrabold text-g800">月額 748円<span className="text-sm font-normal text-g500">（税込）</span></p>
                  <p className="text-sm text-g600 mt-1">GPSプランの機能＋ボイスメッセージ（トーク・トークPlus）</p>
                </div>
              </div>
            </div>
          </div>

          {/* 機種比較 */}
          <h2 className="section-title">3機種の違い（MG05 / トーク / トークPlus）</h2>
          <p className="text-g600 mb-4 text-sm">みてねみまもりGPSには、現在3つの型番があります。トーク機能の要否と防犯ブザーの有無で選ぶことが基本です（本体価格・月額は2026年12月7日に公式サイト mitene.us/gps の定価を再確認。キャンペーン期間中は割引される場合があります）。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-g200 bg-blue-light text-left">
                  <th className="py-2 px-2 text-g700">機種</th>
                  <th className="py-2 px-2 text-g700">本体/月額(税込)</th>
                  <th className="py-2 px-2 text-g700">トーク</th>
                  <th className="py-2 px-2 text-g700">特徴</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-g100"><td className="py-2 px-2 font-semibold text-g700 whitespace-nowrap">MG05</td><td className="py-2 px-2">5,280円/月528円</td><td className="py-2 px-2">なし(お知らせボタン)</td><td className="py-2 px-2">最安。位置確認中心のご家庭向け。電池最大約2カ月</td></tr>
                <tr className="border-b border-g100"><td className="py-2 px-2 font-semibold text-g700 whitespace-nowrap">トーク(MT05)</td><td className="py-2 px-2">5,680円/月748円</td><td className="py-2 px-2">あり(音声40秒・無制限)</td><td className="py-2 px-2">双方向ボイスメッセージ対応。共働き・外出が多いご家庭向け</td></tr>
                <tr><td className="py-2 px-2 font-semibold text-g700 whitespace-nowrap">トークPlus(MB06)</td><td className="py-2 px-2">7,480円/月748円</td><td className="py-2 px-2">あり</td><td className="py-2 px-2">最新機種。防犯ブザー(約85dB)+ディスプレイ搭載。やや大型の89g・電池最大約3週間</td></tr>
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-g200 bg-blue-light text-left">
                  <th className="py-2 px-2 text-g700">機種</th>
                  <th className="py-2 px-2 text-g700">1年間の総額</th>
                  <th className="py-2 px-2 text-g700">3年間の総額</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-g100"><td className="py-2 px-2 font-semibold text-g700">MG05</td><td className="py-2 px-2">11,616円</td><td className="py-2 px-2">24,288円</td></tr>
                <tr className="border-b border-g100"><td className="py-2 px-2 font-semibold text-g700">トーク(MT05)</td><td className="py-2 px-2">14,656円</td><td className="py-2 px-2">32,608円</td></tr>
                <tr><td className="py-2 px-2 font-semibold text-g700">トークPlus(MB06)</td><td className="py-2 px-2">16,456円</td><td className="py-2 px-2">34,408円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-6">当サイトの試算です。公式サイトの定価（本体＋月額×12か月／36か月、税込。2026年12月7日確認）で計算しており、キャンペーン割引やお友だち紹介コードによる初月無料は含めていません。</p>
          <div className="card-hover p-5 mb-8">
            <h3 className="font-bold text-g800 mb-2">機種の選び方</h3>
            <ul className="space-y-2 text-sm text-g700">
              <li>・<strong>在宅のご家庭・コスト重視</strong> → MG05が適しています（お知らせボタンのみで足りる場合に適した最安の機種です）。</li>
              <li>・<strong>お子さまと連絡を取りたい</strong> → トーク（MT05）が適しています。音声メッセージで「今どこ？」といったやりとりが可能です。</li>
              <li>・<strong>防犯ブザーも1台にまとめたい</strong> → トークPlus（MB06）が適しています。ただし、89gとやや重く、電池は約3週間と短めです。また、学校では音や画面が友人の関心を引く可能性があります。</li>
            </ul>
            <p className="text-xs text-g400 mt-3">全機種ともL1/L5デュアルバンドGNSS+Wi-Fi+基地局測位に対応しています。見守る大人の人数に制限はありません。出典: みてねみまもりGPS公式 製品仕様（mitene.us/gps/spec）2026年11月12日確認</p>
          </div>

          <div className="text-center mb-10">
            <MiteneAffText />
          </div>

          {/* Features */}
          <h2 className="section-title">主な機能</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {[
              { icon: '', title: 'リアルタイム位置確認', desc: 'アプリからいつでもお子さまの現在地を確認できます。測位はGNSS（L1/L5）・Wi-Fi・携帯基地局を組み合わせています。オリコン顧客満足度の「位置情報の精度」は6社中5位でした。' },
              { icon: '', title: '移動履歴の自動記録', desc: '1日の移動経路を自動で記録します。通学路の確認や行動パターンの把握に役立ちます。' },
              { icon: '', title: 'エリア通知', desc: '学校や自宅など、設定したエリアへの出入りを自動で通知します。到着・出発をすぐに把握できます。' },
              { icon: '', title: 'ボイスメッセージ', desc: '音声メッセージや定型文で、お子さまとやりとりできます。トーク・トークPlusの端末のトークボタンで送信できます。' },
              { icon: '', title: 'バッテリー長持ち', desc: 'お知らせボタンモデル（MG05）は省エネモードで最大2ヶ月持続します。トーク対応機種（MT05・MB06）は最大3週間です（公式の製品仕様）。' },
              { icon: '', title: '複数人見守り', desc: '見守る人の数に制限はなく、何人でも追加できます（公式のよくある質問）。' },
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
                <li>・月額528円〜の料金（税込）</li>
                <li>・お知らせボタンモデル（MG05）はバッテリーが省エネモードで最大2ヶ月持ち、充電の手間が少ない点</li>
                <li>・公式サイトで「利用者数No.1」と表記（Sensor Tower調べ・ロケーションアプリ・26年度1月〜9月）</li>
                <li>・「みてね」アプリの使いやすいUI</li>
                <li>・トークPlus対応でコミュニケーションも可能</li>
                <li>・GNSS（L1/L5デュアルバンド）・Wi-Fi・基地局を組み合わせた測位</li>
                <li>・幅・高さ50mmの小型サイズ（MG05は61g）でランドセルに入れやすい点</li>
              </ul>
            </div>
            <div className="bg-orange-light rounded-xl p-6">
              <h3 className="font-bold text-orange-dark mb-3">デメリット</h3>
              <ul className="space-y-2 text-sm text-g700">
                <li>・トーク機能を使う場合は月額748円の機種が必要</li>
                <li>・防犯ブザーはトークPlus（MB06）のみ搭載（MG05・MT05は非搭載）</li>
                <li>・解約すると端末内のSIMが無効になり、同じ端末で再契約できない点</li>
                <li>・屋内での精度がやや落ちる場合がある点</li>
                <li>・通話機能は非対応</li>
              </ul>
            </div>
          </div>

          {/* How to use */}
          <h2 className="section-title">使い方・設定手順</h2>
          <div className="space-y-4 mb-8 max-w-2xl">
            {[
              { step: 1, title: '本体を購入', desc: '公式サイトまたはECサイトで本体（5,280円〜7,480円・機種により異なります）を購入します。' },
              { step: 2, title: 'アプリをダウンロード', desc: 'iOS/Android向けの「みてねみまもりGPS」アプリをインストールします。' },
              { step: 3, title: 'アカウント登録・端末登録', desc: 'アプリの案内に従い、GPS端末を登録します。月額通信費は、端末の登録とお支払情報の登録をした日から発生します（公式ヘルプ・2026年12月7日確認）。' },
              { step: 4, title: '見守り設定', desc: 'エリア通知や更新頻度を設定します。見守り人の追加も可能です。' },
              { step: 5, title: 'ランドセルに入れて完了', desc: 'お子さまのランドセルやポケットに入れると、見守りが始まります。' },
            ].map((s) => (
              <div key={s.step} className="flex gap-4 items-start card-hover p-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue text-white flex items-center justify-center font-bold text-sm">
                  {s.step}
                </span>
                <div>
                  <h3 className="font-bold text-g800 text-sm">{s.title}</h3>
                  <p className="text-sm text-g600">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <h2 className="section-title">おすすめのご家庭／適さないご家庭</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="card-hover p-5">
              <h3 className="font-bold text-blue mb-2">おすすめのご家庭</h3>
              <ul className="space-y-1.5 text-sm text-g700">
                <li>・大手（MIXI）運営の安心感を重視したいご家庭</li>
                <li>・家族アルバム「みてね」を利用しており、連携したいご家庭</li>
                <li>・まずGPSから始め、将来トーク・通話も検討したいご家庭（3機種から選択可能）</li>
                <li>・ご家族全員で見守りを共有したいご家庭</li>
              </ul>
            </div>
            <div className="card-hover p-5">
              <h3 className="font-bold text-orange-dark mb-2">適さないご家庭</h3>
              <ul className="space-y-1.5 text-sm text-g700">
                <li>・月額・本体価格を最安に抑えたいご家庭</li>
                <li>・屋内・地下での位置精度を最優先したいご家庭（3測位対応機種をおすすめします）</li>
                <li>・当初からトーク・通話が必須のご家庭（上位プランが前提となります）</li>
              </ul>
            </div>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-sm text-g600 mt-3">みてねみまもりGPSを含む主要5機種の海外利用の可否（公式FAQ）と、海外旅行中の代わりの方法は<Link href="/knowledge/international/" className="text-blue underline">子供用GPSは海外で使える？</Link>でまとめています。</p>

          {/* CTA */}
          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">みてねみまもりGPSが気になる方へ</h2>
            <p className="text-g600 mb-6 text-sm">月額528円〜、公式サイトで「利用者数No.1」と表記しているGPS端末です。他機種との比較もあわせてご確認ください。</p>
            <MiteneAffBanner className="mb-4" />
            <div className="mb-6"><MiteneAffText /></div>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/" className="btn-primary">他の機種と比較する</Link>
              <Link href="/review/bot-talk/" className="btn-accent">次のレビュー: BoTトーク</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
