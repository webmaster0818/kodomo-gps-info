import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { AnshinNaviAffText } from '@/components/AffiliateAnshinNavi';

export const metadata: Metadata = {
  title: 'mamorino6（au）のレビュー｜月額847円・101g・GPS・カメラ連動防犯ブザー・安心ナビの仕様と料金【2026年11月】',
  description:
    'auのmamorino6を、au公式の製品ページ・スペック・料金プランの記載で整理しています。ジュニアケータイプランME月額847円（割引適用で660円）、安心ナビ月額330円、重さ約101g・防水IPX5/IPX8などの仕様と、GPS・カメラ連動防犯ブザーなどの見守り機能をまとめています。',
  keywords: ['mamorino6', 'マモリーノ6', 'au', 'キッズケータイ', 'レビュー'],
};

const PRODUCT = 'https://www.au.com/mobile/product/featurephone/mamorino6/';
const SPEC = 'https://www.au.com/mobile/product/featurephone/mamorino6/spec/';
const PLAN = 'https://www.au.com/mobile/charge/juniorphone-me/';
const PLAN_N = 'https://www.au.com/mobile/charge/juniorphone-n/';
const COCO = 'https://www.855756.com/mobile-mamorino/';
const KAKAKU = 'https://kakaku.com/item/J0000040556/';
const MINHYO = 'https://minhyo.jp/aukddi-kids';
const CHECKED = '2026年12月22日確認';
const DEVICE = 'https://www.au.com/mobile/service/anshin-navi/enabled-device/';

const specs: [string, string][] = [
  ['発売日', '2023年2月10日（メーカー：SHARP）'],
  ['サイズ', '約W55×H105×D14.1mm（最厚部14.8mm）'],
  ['重さ', '約101g'],
  ['ディスプレイ', '約3.4インチ（TFT液晶・960×540）'],
  ['バッテリー', '1,540mAh'],
  ['連続待受時間', '約380時間（日本国内使用時）'],
  ['連続通話時間', '約640分（音声通話時・日本国内使用時）'],
  ['充電時間', '約130分（TypeC共通ACアダプタ02）'],
  ['カメラ', 'メイン約500万画素・サブ約200万画素（mamorinoシリーズ初のカメラ搭載）'],
  ['防水・防塵', 'IPX5／IPX8・IP6X（泡タイプのハンドソープで洗える）'],
  ['耐衝撃', 'MIL-STD-810H Method 516.8 準拠の試験（高さ1.22mから鋼板に26方向で落下）'],
  ['SIM', 'nanoSIM／eSIM（どちらか片方で利用。eSIMで使う場合、保護者が居場所を確認する安心ナビ（げんざいち）は使えません：au公式・2027年1月2日確認）'],
];

const faqData = [
  {
    q: 'mamorino6の口コミ・評判はどうですか？',
    a: '価格.comのmamorino6のレビューは3件で、満足度は1.90です（★4が1件、★1が2件・2026年12月22日確認）。不満は「位置が100〜150mほどずれる」「見守りサービスを使うと電池が1〜2日しか持たない」、好意的な声は「居場所の特定・防犯ブザー・自動の電話発信など必要なものがそろっている」という内容です。件数が少ないため、傾向として断定できる数ではありません。',
  },
  {
    q: 'ジュニアケータイプランMEとNはどちらを選べばよいですか？',
    a: '写真やスタンプを送れる＋メッセージを使う場合はME（月額847円・割引適用で660円）です。通話とSMSだけで足りる場合は、月額が110円安いN（737円・割引適用で550円）も選べます。auは、mamorino6での＋メッセージのスムーズな利用にはMEをすすめています。防犯ブザー連動の画像送信は＋メッセージの利用が条件のため、写真を受け取りたい場合もMEが向いています。',
  },
  {
    q: 'mamorino6の月額料金はいくらですか？',
    a: 'au公式の料金プランページでは、「ジュニアケータイプランME」が月額847円（税込）で、au PAY カードお支払い割（－187円）の適用で660円と案内されています。加入条件は、申し込み時点で小学生以下の方が推奨機種（mamorino6）を利用することです。小学生以下の条件を満たさない場合は「ケータイプラン」で利用できます。＋メッセージを使わない場合は、月額737円（割引適用で550円）の「ジュニアケータイプランN」も選べます（2026年12月22日確認）。',
  },
  {
    q: '保護者のスマホから居場所を確認するのにお金はかかりますか？',
    a: '製品ページでは、保護者のスマートフォンや携帯電話から簡単な操作でGPSを使って居場所を確認できる「居場所通知」が案内されています。移動経路の確認や設定した時間の居場所確認などができる「安心ナビ」は有料で、新規の場合は初月無料、その後は月額330円（税込）です。',
  },
  {
    q: '防犯ブザーを鳴らすと何が起きますか？',
    a: '防犯ブザーを引くと大音量でブザーが鳴り、ライトが点滅します。同時に保護者に自動で電話を発信し、お子さまの位置情報とカメラで撮影したその場の画像を送信すると製品ページに記載されています（画像の送信は、お子さまと保護者が＋メッセージを利用中の場合）。セコムの「ココセコム」と連動させることもできます（セコムへの申し込みが必要）。',
  },
  {
    q: '家族との通話は無料ですか？',
    a: 'ジュニアケータイプランMEは、家族間での国内通話・国内SMSの送受信と、＋メッセージを無料で利用できると案内されています（同一の「家族割」への加入が必要）。家族以外への国内通話は終日22円／30秒です。',
  },
  {
    q: 'mamorino6でアプリやインターネットは使えますか？',
    a: 'Google Play ストアやGmail、EZwebサイトは利用できないと製品ページに記載されています。通話や＋メッセージ・SMSは、保護者が登録した相手（最大50件）とのみ可能です。',
  },
  {
    q: '解約金はかかりますか？',
    a: '料金プランページでは、2025年10月1日以降に新規契約した回線を1年以内に解約した場合、ジュニアケータイプランMEは660円、ジュニアケータイプランNは550円の契約解除料がかかると案内されています（2025年9月30日までに新規契約した回線は条件が異なります。au公式・2027年1月2日確認）。',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function Mamorino6Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'mamorino6（au）のレビュー', datePublished: '2026-11-24', dateModified: '2027-01-02', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'GPS端末レビュー', href: '/review/' }, { name: 'mamorino6' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-orange text-white">キッズケータイ</span>
            <span className="tag-pill bg-blue text-white">au</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">mamorino6（au）のレビュー</h1>
          <p className="text-g600 text-lg">au公式の製品ページ・スペックページ・料金プランページの記載をもとに、料金・仕様・見守り機能と、子ども用GPS端末との違いを整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：防犯ブザーと位置・写真の送信を1台にまとめたい小学生以下のご家庭向けの選択肢です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>料金</strong>：ジュニアケータイプランME月額847円（au PAY カードお支払い割で660円）。移動経路などを確認する安心ナビを使う場合は月額330円が加わります（本体代金は別）。</li>
              <li>・<strong>口コミ</strong>：価格.comのレビューは3件・満足度1.90で、位置のずれと電池の持ちへの不満が挙げられています。</li>
              <li>・<strong>できること</strong>：登録した相手（最大50件）との通話・＋メッセージ、GPS・カメラ連動防犯ブザー、おうちWi-Fi通知、保護者からのマナーモード解除。</li>
              <li>・<strong>注意点</strong>：ジュニアケータイプランMEの加入条件は「申し込み時点で小学生以下」です。重さは約101gで、位置確認だけの子ども用GPS端末より重くなります。</li>
            </ul>
          </div>

          <h2 className="section-title">mamorino6の主な仕様</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <tbody>
                {specs.map(([k, v]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <th className="p-3 text-left font-bold text-g800 whitespace-nowrap bg-blue-light/40">{k}</th>
                    <td className="p-3 text-g700">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={SPEC} target="_blank" rel="noopener noreferrer" className="text-blue underline">au「mamorino6 スペック＆サービス」</a>、<a href={PRODUCT} target="_blank" rel="noopener noreferrer" className="text-blue underline">製品ページ</a>（{CHECKED}）。連続通話時間・連続待受時間は電波を正常に受信できる静止状態での平均的な利用可能時間で、使い方により大きく変動すると記載されています。耐衝撃・洗浄は無破損・無故障を保証するものではありません。
          </p>

          <h2 className="section-title">料金の内訳</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">月額（税込）</th>
                  <th className="p-3 text-left border-b-2 border-blue">備考</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 align-top">
                  <td className="p-3 font-bold text-g800">ジュニアケータイプランME</td>
                  <td className="p-3 text-g700">847円（au PAY カードお支払い割で660円）</td>
                  <td className="p-3 text-g700">申し込み時点で小学生以下の方が推奨機種 mamorino6 を利用する場合。家族間の国内通話・国内SMSと＋メッセージは無料</td>
                </tr>
                <tr className="border-b border-gray-100 align-top">
                  <td className="p-3 font-bold text-g800">ジュニアケータイプランN（mamorino6でも選択可）</td>
                  <td className="p-3 text-g700">737円（au PAY カードお支払い割で550円）</td>
                  <td className="p-3 text-g700">推奨機種はmamorino5・mamorino4。家族間の国内通話・国内SMSは無料。通信速度は最大128kbps（MEは最大1Mbps）</td>
                </tr>
                <tr className="border-b border-gray-100 align-top">
                  <td className="p-3 font-bold text-g800">安心ナビ（任意）</td>
                  <td className="p-3 text-g700">330円</td>
                  <td className="p-3 text-g700">保護者の端末から申し込み。新規は初月無料。移動経路の確認や設定した時間の居場所確認など7つの機能</td>
                </tr>
                <tr className="border-b border-gray-100 align-top">
                  <td className="p-3 font-bold text-g800">ココセコム（任意）</td>
                  <td className="p-3 text-g700">月額基本料金は不要</td>
                  <td className="p-3 text-g700">セコムへの申し込みが必要。セコムかけつけは1回5,500円（30分を超えると30分ごとに5,500円を追加）、電話での位置情報提供は1回220円</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={PLAN} target="_blank" rel="noopener noreferrer" className="text-blue underline">au「ジュニアケータイプランME」</a>・<a href={PLAN_N} target="_blank" rel="noopener noreferrer" className="text-blue underline">「ジュニアケータイプランN」</a>、<a href={DEVICE} target="_blank" rel="noopener noreferrer" className="text-blue underline">安心ナビ 対応機種（eSIMの注意・2027年1月2日確認）</a>、<a href={PRODUCT} target="_blank" rel="noopener noreferrer" className="text-blue underline">mamorino6 製品ページ（安心ナビ・注記）</a>、<a href={COCO} target="_blank" rel="noopener noreferrer" className="text-blue underline">セコム「mamorino」</a>（{CHECKED}）。別途、電話ユニバーサルサービス料などがかかります。au PAY カードお支払い割は「スマイルハート割引」と重ねて適用できないと記載されています。本体代金は契約状況や購入店で異なるため掲載していません。
          </p>

          <p className="text-sm text-g600 mb-3">安心ナビの口コミ（App Storeレビューの集計）・対応機種・au以外の回線での利用条件は、<Link href="/review/anshin-navi/" className="text-blue underline">安心ナビ（au）の口コミ・評判</Link>のページにまとめています。</p>
          <div className="mb-8"><AnshinNaviAffText /></div>

          <h2 className="section-title">mamorino6の口コミ・評判</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">掲載先</th>
                  <th className="p-3 text-left border-b-2 border-blue">評価・件数</th>
                  <th className="p-3 text-left border-b-2 border-blue">見るときの注意</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 align-top">
                  <td className="p-3 font-bold text-g800">価格.com（mamorino6）</td>
                  <td className="p-3 text-g700">満足度1.90（3件：★4が1件・★1が2件）</td>
                  <td className="p-3 text-g700">mamorino6だけの評価。件数が少なく、1件の影響が大きい</td>
                </tr>
                <tr className="border-b border-gray-100 align-top">
                  <td className="p-3 font-bold text-g800">みん評（auキッズ携帯）</td>
                  <td className="p-3 text-g700">3.21（53件）</td>
                  <td className="p-3 text-g700">mamorinoシリーズ全体の集計で、mamorino4・5など旧機種への投稿を含む</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>位置のずれ</strong>：価格.comに「直線距離で100〜150mほどずれる」という投稿があります（2025年6月）。au公式も、地下街・建物内・ビル陰などでは位置情報の精度が悪くなる場合があると案内しています。</li>
            <li>・<strong>電池の持ち</strong>：価格.comに「見守りサービスを使うと1〜2日しか持たず、毎晩の充電が必要」という投稿があります（2025年3月）。公式の連続待受時間は約380時間ですが、静止状態での目安です。</li>
            <li>・<strong>良い点</strong>：価格.comに「居場所の特定、防犯ブザー、自動の電話発信など、必要なものがそろっている」「電池の持ちも良い」という投稿があります（2024年7月）。電池については評価が分かれています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={KAKAKU} target="_blank" rel="noopener noreferrer" className="text-blue underline">価格.com「mamorino6」</a>、<a href={MINHYO} target="_blank" rel="noopener noreferrer" className="text-blue underline">みん評「auキッズ携帯（マモリーノなど）」</a>（{CHECKED}）。投稿の内容は当サイトで要約しています。居場所確認アプリの口コミは「<Link href="/review/anshin-navi/" className="text-blue underline">安心ナビ（au）の口コミ・評判</Link>」をご覧ください。
          </p>

          <h2 className="section-title">見守りに使える機能</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>GPS・カメラ連動防犯ブザー</strong>：ブザーを引くと大音量で鳴り、ライトが点滅します。同時に保護者へ自動で電話を発信し、位置情報とその場の画像を送信します。</li>
            <li>・<strong>居場所通知</strong>：保護者のスマートフォンや携帯電話から、GPS機能を使ってお子さまの居場所を確認できます。</li>
            <li>・<strong>おうちWi-Fi通知</strong>：自宅のWi-Fiのアクセスポイントを検知して、お子さまの帰宅を保護者に通知します。</li>
            <li>・<strong>電池残量の通知・遠隔操作</strong>：電池残量が少なくなると保護者にメッセージで通知します。保護者からメッセージを送ると、mamorino6から大きな音を鳴らしたりマナーモードを解除したりできます。</li>
            <li>・<strong>ココセコム連携</strong>：セコムへの申し込みで、防犯ブザーの連動発信先をココセコムにできます（現場急行サービスは1回ごとに別料金）。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={PRODUCT} target="_blank" rel="noopener noreferrer" className="text-blue underline">mamorino6 製品ページ</a>（{CHECKED}）。GPSなど衛星の電波を受信しづらい地下街・建物内・ビル陰などでは、位置情報の精度が悪くなる場合があると記載されています。
          </p>

          <h2 className="section-title">子ども用GPS端末との違い</h2>
          <p className="text-sm text-g700 mb-3">
            mamorino6は、通話・＋メッセージができる点と、カメラ連動の防犯ブザーを備える点が、位置確認が中心の子ども用GPS端末との大きな違いです。一方で、重さは約101gで、当サイトで公式の値を確認しているあんしんウォッチャー（約53g）やみてねみまもりGPS MG05（61g）と比べると重くなります。
          </p>
          <p className="text-sm text-g700 mb-8">
            通話できる端末は、学校によって持ち込みのルールが異なります。購入前に学校のルールを確認することをおすすめします。詳しくは「<Link href="/compare/gps-vs-phone/" className="text-blue underline">GPSとキッズケータイの比較</Link>」「<Link href="/knowledge/school-rules/" className="text-blue underline">小学校のGPS持ち込みルール</Link>」をご覧ください。
          </p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              ドコモ・ソフトバンクのキッズケータイとの比較は「<Link href="/review/kids-phone/" className="text-blue underline">キッズケータイとGPS端末の比較</Link>」、各機種は「<Link href="/review/ky-41c/" className="text-blue underline">KY-41C（ドコモ）</Link>」「<Link href="/review/kids-phone3/" className="text-blue underline">キッズフォン3（ソフトバンク）</Link>」にまとめています。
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
            出典：<a href={PRODUCT} target="_blank" rel="noopener noreferrer" className="text-blue underline">mamorino6 製品ページ</a>、<a href={SPEC} target="_blank" rel="noopener noreferrer" className="text-blue underline">スペック＆サービス</a>、<a href={PLAN} target="_blank" rel="noopener noreferrer" className="text-blue underline">ジュニアケータイプランME</a>（{CHECKED}）
          </p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/compare/carrier/" className="btn-primary">キャリア別比較</Link>
              <Link href="/review/kids-phone/" className="btn-accent">キッズケータイとGPS端末の比較</Link>
              <Link href="/knowledge/smartphone-vs-gps/" className="btn-primary">スマホとGPSどっちがいい？</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
