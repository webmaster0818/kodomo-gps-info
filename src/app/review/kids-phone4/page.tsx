import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'キッズフォン4（ソフトバンク）の料金・仕様｜本体29,520円・月額748円・117g・2周波GPSとキッズフォン3との違い【2026年11月】',
  description:
    'ソフトバンクのキッズフォン4を、公式の製品ページ・料金プランページ・重要事項説明書の記載で整理しています。本体価格29,520円（820円×36回）、基本プラン2月額748円、位置ナビ月額220円、2周波GPS・防水IPX5/IPX8などの仕様と、キッズフォン3との違いをまとめています。',
  keywords: ['キッズフォン4', 'キッズフォン4 料金', 'キッズフォン4 キッズフォン3 違い', 'ソフトバンク キッズフォン', '位置ナビ'],
};

const PRODUCT = 'https://www.softbank.jp/mobile/products/mimamorimobile/kids-phone4/';
const PLAN = 'https://www.softbank.jp/mobile/price_plan/kids-phone/';
const JUSETSU = 'https://www.softbank.jp/mobile/set/common/p/pdf/kids-phone/kihon-plan2-kids-phone4.pdf';
const CHECKED = '2026年12月22日確認';

const specs: [string, string][] = [
  ['発売日', '2026年2月20日（製造：ZTE Corporation）'],
  ['本体価格', '総額29,520円（820円×36回・実質年率0％。ソフトバンクオンラインショップ・ソフトバンクショップ直営店で36回払いの場合）'],
  ['サイズ・重さ', '約56×109×14.2mm・約117g'],
  ['ディスプレイ', '約3.6インチ（TFT液晶・HD 1280×720ドット）'],
  ['バッテリー', '2000mAh（電池の持ちは約1週間とソフトバンクが案内）'],
  ['連続通話・待受', '連続通話 約926分（4G LTE）／連続待受 4G LTE 約260時間・4G（AXGP）約285時間（静止時）'],
  ['充電', '約61分（USB Type-C PD-PPS対応ACアダプタ）・端子は USB Type-C・ワイヤレス充電は非対応'],
  ['カメラ', 'メイン約800万画素・サブ約500万画素'],
  ['防水・防塵', 'IPX5／IPX8・IP6X'],
  ['耐衝撃', 'MIL-STD-810G Method 516.6 Procedure IV 準拠の落下試験に基づき、独自に高さ1.80mからコンクリート面へ26方面の落下試験を実施'],
  ['SIM・Wi-Fi', 'eSIM・Wi-Fi 2.4GHz（IEEE 802.11 b/g/n）'],
  ['非対応の機能', 'おサイフケータイ・Bluetooth・世界対応ケータイ（海外利用）'],
];

const diff: [string, string, string][] = [
  ['発売日', '2023年1月27日', '2026年2月20日'],
  ['サイズ', '約52×105×14.9mm', '約56×109×14.2mm'],
  ['重さ', '約115g（ブザーストラップ含む）', '約117g'],
  ['ディスプレイ', '約3.5インチ', '約3.6インチ'],
  ['バッテリー', '1700mAh', '2000mAh'],
  ['連続待受（4G LTE）', '約255時間', '約260時間'],
  ['充電時間', '約65分', '約61分'],
  ['防水・防塵', 'IPX5／IPX7・IP5X', 'IPX5／IPX8・IP6X'],
  ['GPS', '公式の記載なし', '2周波GPS（従来のキッズフォンより位置精度が向上と案内）'],
  ['新しい機能', '—', 'メールスタンプ（195種類）・これなにAI'],
];

const faqData = [
  {
    q: 'キッズフォン4の月額料金はいくらですか？',
    a: 'ソフトバンクの料金プランページでは、キッズフォン4で使う「基本プラン2（キッズフォン）」が月額748円（税込）と案内されています。製品ページでは、機種代金820円（36回払い）と合わせた毎月の支払い目安を1,568円（2〜37カ月目）としています。保護者のスマートフォンから居場所を確認する位置ナビは、保護者側で月額220円です（2026年12月22日確認）。',
  },
  {
    q: 'キッズフォン3とどちらを選べばよいですか？',
    a: 'ソフトバンクが違いとして案内しているのは、2周波GPSによる位置精度の向上、メールスタンプ、これなにAI です。スペック表を比べると、キッズフォン4は電池が1700mAhから2000mAhに増え、防水がIPX8・防塵がIP6Xになっています。重さは約115gから約117gです。月額料金はどちらも基本プラン2（キッズフォン）の748円です。',
  },
  {
    q: '保護者がソフトバンク以外でも使えますか？',
    a: '重要事項説明書では、連絡先に設定できる携帯電話はソフトバンク・ワイモバイルに限らず最大99台までとされています。一方、位置ナビで居場所を検索するには、保護者がソフトバンクまたはワイモバイルの回線で位置ナビ（月額220円）に加入する必要があります。12歳未満のキッズフォン4を検索する場合は「位置ナビ検索者設定」（無料）の申込みも必要です。',
  },
  {
    q: 'LINE やインターネットは使えますか？',
    a: '使えません。製品ページでは、ウェブサイトの閲覧やアプリケーションの追加ができないと案内されています。保護者が登録した相手とだけ電話やメールができ、知らない相手からの連絡はブロックされます。',
  },
  {
    q: '海外で使えますか？',
    a: '重要事項説明書に「キッズフォン4は海外でのご利用はできません」と記載されています。料金プランページの基本プラン2（キッズフォン）にも「海外では利用できません」とあります。',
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

export default function KidsPhone4Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'キッズフォン4（ソフトバンク）の料金・仕様', datePublished: '2026-11-29', dateModified: '2026-12-22', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'GPS端末レビュー', href: '/review/' }, { name: 'キッズフォン4' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-orange text-white">キッズケータイ</span>
            <span className="tag-pill bg-blue text-white">ソフトバンク</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">キッズフォン4（ソフトバンク）の料金・仕様とキッズフォン3との違い</h1>
          <p className="text-g600 text-lg">ソフトバンク公式の製品ページ・料金プランページ・重要事項説明書の記載をもとに、料金・仕様・見守り機能を整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：2026年2月発売のソフトバンクの最新キッズケータイで、月額748円は従来機と同じです</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>料金</strong>：本体29,520円（820円×36回）、基本プラン2（キッズフォン）月額748円。保護者側の位置ナビ月額220円を合わせると、回線と位置確認で毎月968円（税込）が目安です（機種代金は別）。</li>
              <li>・<strong>キッズフォン3からの変更点</strong>：2周波GPS、電池2000mAh、防水IPX8・防塵IP6X、メールスタンプ、これなにAI。</li>
              <li>・<strong>注意点</strong>：位置ナビの検索には保護者のソフトバンクかワイモバイル回線が必要です。ウェブ閲覧・アプリの追加はできず、海外でも使えません。</li>
            </ul>
          </div>

          <h2 className="section-title">キッズフォン4の主な仕様</h2>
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
            出典：{a(PRODUCT, 'ソフトバンク「キッズフォン4」製品ページ（料金・基本スペック・詳細スペック）')}（{CHECKED}）。連続通話・待受時間は電波を正常に受信できる静止状態での平均的な利用時間で、使用環境により半分以下になることがあると記載されています。
          </p>

          <h2 className="section-title">料金の内訳</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">金額（税込）</th>
                  <th className="p-3 text-left border-b-2 border-blue">備考</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold text-g800">機種代金</td><td className="p-3 text-g700">820円×36回（総額29,520円）</td><td className="p-3 text-g700">オンラインショップ・直営店で36回払いの場合</td></tr>
                <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold text-g800">基本プラン2（キッズフォン）</td><td className="p-3 text-g700">月額748円</td><td className="p-3 text-g700">1回5分以内の国内通話は無料（ソフトバンク携帯電話宛）・超過は22円/30秒。家族割引の同一家族グループ内の国内通話は無料</td></tr>
                <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold text-g800">位置ナビ（保護者側）</td><td className="p-3 text-g700">月額220円</td><td className="p-3 text-g700">セキュリティパック・基本パックなどに加入中なら、その料金内で利用可</td></tr>
                <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold text-g800">SMS送信</td><td className="p-3 text-g700">3.3円/通</td><td className="p-3 text-g700">ソフトバンク携帯電話宛は無料（みまもりカメラ宛は3.3円/通）・受信は無料</td></tr>
                <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold text-g800">契約解除料</td><td className="p-3 text-g700">528円</td><td className="p-3 text-g700">2026年7月1日以降の新規・のりかえで、回線提供開始月から12カ月以内に解約した場合</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a(PRODUCT, '製品ページ')}・{a(PLAN, '基本プラン2（キッズフォン）')}（{CHECKED}）。料金プランページでは、対象の料金プランの家族がいる場合に6ヵ月間748円を割り引く「基本プラン2（キッズフォン）セット割」も案内されています。適用されると、回線の月額は翌請求月から6カ月間0円になります。申し込みが必要で、終了日は未定とされています。</p>

          <h2 className="section-title">見守り機能</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>位置ナビ</strong>：子どもの現在地と、過去3日分の位置情報を地図で確認できます。</li>
            <li>・<strong>タイマー通知・エリア通知</strong>：指定した時間の位置情報や、指定した場所への出入りを自動で知らせます（位置ナビの機能）。</li>
            <li>・<strong>ただいま通知</strong>：自宅などの Wi-Fi を登録すると、子どもが家に着いた・出たことをメールで知らせます。</li>
            <li>・<strong>タッチでメール</strong>：電車やバスで交通系ICカードをタッチしたことを知らせます。</li>
            <li>・<strong>撮影機能付き防犯ブザー</strong>：ブザーを引っ張ると、位置情報と周囲を撮影した写真が保護者に自動で送信されます。</li>
            <li>・<strong>遠隔ロック・アラーム</strong>：保護者のスマートフォンから特別なメールを送ると、端末をロックしたり、音を鳴らしたりできます。</li>
            <li>・<strong>利用制限とレポート</strong>：指定した時間になると利用を制限でき、利用状況は毎週メールで届きます。</li>
            <li>・<strong>連絡相手の制限</strong>：保護者が登録した人とだけ電話やメールができ、知らない人からの連絡はブロックされます。連絡先は最大99台まで設定できます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a(PRODUCT, '製品ページ')}・{a(JUSETSU, 'キッズフォン4 重要事項説明書（PDF）')}（{CHECKED}）。これなにAI は ZTEジャパン株式会社が第三者提供の生成AIを利用して提供する機能で、保護者が機能のオン・オフを設定でき、回答は必ずしも正しいとは限らないと注記されています。</p>

          <h2 className="section-title">キッズフォン3との違い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">キッズフォン3</th>
                  <th className="p-3 text-left border-b-2 border-blue">キッズフォン4</th>
                </tr>
              </thead>
              <tbody>
                {diff.map(([k, v3, v4]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800">{k}</td>
                    <td className="p-3 text-g700">{v3}</td>
                    <td className="p-3 text-g700">{v4}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a(PRODUCT, 'キッズフォン4 製品ページ')}・{a('https://www.softbank.jp/mobile/products/mimamorimobile/kids-phone3/', 'キッズフォン3 製品ページ')}（{CHECKED}）。表は両機種のスペック表を当サイトで並べたもので、ソフトバンクの比較表ではありません。キッズフォン3の詳細は「<Link href="/review/kids-phone3/" className="text-blue underline">キッズフォン3のレビュー</Link>」をご覧ください。</p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              ドコモ・au のキッズケータイとの比較は「<Link href="/compare/carrier/" className="text-blue underline">キャリア別比較</Link>」、位置確認だけでよい場合の専用端末は「<Link href="/compare/2026-ranking/" className="text-blue underline">子供用GPSの比較</Link>」で整理しています。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記のソフトバンク公式ページ・重要事項説明書（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/review/kids-phone3/" className="btn-primary">キッズフォン3のレビュー</Link>
              <Link href="/knowledge/kids-keitai-kishuhenko/" className="btn-accent">キッズケータイの機種変更</Link>
              <Link href="/compare/carrier/" className="btn-primary">キャリア別比較</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
