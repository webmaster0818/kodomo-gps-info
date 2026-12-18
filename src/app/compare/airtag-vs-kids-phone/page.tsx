import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'AirTag（エアタグ）とキッズケータイの違い｜子供の見守りに使えるかを公式情報で比較【2026年12月】',
  description:
    'AirTag（エアタグ・第2世代）とキッズケータイを子供の見守りの観点で比較しました。位置がわかる仕組み、通話、防犯ブザー、保護者のスマホの条件、24か月の費用、持ち主から離れたAirTagが鳴る仕組みを、Appleと各キャリアの公式情報で確認しています（2026年12月18日確認）。',
};

const faqData = [
  {
    q: 'AirTagをキッズケータイの代わりにできますか？',
    a: 'AirTagには通話・メッセージ・防犯ブザーの機能がなく、居場所も近くにあるApple製デバイスを通じて「探す」ネットワークで分かる仕組みのため、キッズケータイの代わりにはなりません。Appleの製品ページでも、鍵やバッグなどの持ち物を探す用途として案内されています。連絡手段が必要な場合はキッズケータイか、音声メッセージや通話に対応した子供用GPSが候補になります。',
  },
  {
    q: '子供のランドセルにAirTagを入れると音が鳴りますか？',
    a: 'Appleのサポートページでは、持ち主の手元を離れたAirTagをしばらく持ち歩いていることが検出されると、持ち歩いている人のデバイスに通知が表示されるか、AirTagから音が鳴ると案内しています。これは、相手に気づかれないように人の居場所を把握する行為を防ぐための機能です。保護者と離れて登下校する子どもが持つと、音が鳴ったり、周囲の人のスマートフォンに通知が出たりする可能性があります。',
  },
  {
    q: 'AirTagを使うのに必要なものは何ですか？',
    a: 'AirTagの設定と位置の確認には、Apple Accountでサインインした iPhone または iPad が必要です。保護者のスマートフォンがAndroidの場合は、AirTagで子どもの持ち物の位置を確認できません。キッズケータイは、ドコモのイマドコサーチなら保護者がドコモ以外の回線でも使えますが、ソフトバンクの位置ナビは保護者側がソフトバンクかワイモバイルである必要があります。',
  },
  {
    q: '費用はどれくらい違いますか？',
    a: 'AirTag（第2世代）はApple公式で1個5,480円、4個入り18,400円（税込）で、月額料金はかかりません。キッズケータイは本体価格に加えて回線の月額（660円〜847円）と位置確認サービスがかかり、24か月の単純計算で約37,840円〜52,752円でした（au mamorino6 は割引適用時の下限、ドコモ KY-41C は本体価格を確認できなかったため除外）。',
  },
  {
    q: 'AirTagとキッズケータイを併用する意味はありますか？',
    a: 'キッズケータイで連絡と居場所の確認を行い、AirTagは傘や自転車、鍵などの持ち物の置き忘れ対策に使う、という役割分担なら機能が重なりません。ただし、子どもが持ち歩く持ち物に付けた場合も、上記の「迷惑な追跡」の通知や音の仕組みは同じように働きます。',
  },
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

const rows: [string, string, string, string][] = [
  ['位置がわかる仕組み', '近くを通る他人のiPhone・iPad・Mac（「探す」ネットワーク）がAirTagを検知して位置を送る。端末自体にGPS・携帯回線はない', '本体のGPSと携帯回線。キャリアの位置確認サービスで検索', '本体のGPS（GNSS）と携帯回線。機種ごとの専用アプリ'],
  ['通話', '×', '○（登録した家族などと音声通話）', '機種による（多くは×。音声メッセージ対応機種あり）'],
  ['子どもからの連絡', '×', '○（電話・SMSなど）', '音声メッセージ・お知らせボタンなど（機種による）'],
  ['防犯ブザー', '×（持ち物を探すためのスピーカーのみ）', '○（3機種とも搭載）', '一部の機種のみ'],
  ['エリアへの出入り通知', '×（持ち物の置き忘れ通知のみ）', '位置確認サービスによる', '○（多くの機種）'],
  ['保護者のスマホ', 'iPhone・iPad（Apple Account）が必要', 'イマドコサーチは他社回線でも可／位置ナビは保護者がソフトバンクかワイモバイル', '機種ごとのアプリ（キャリアを問わない機種が中心）'],
  ['重さ', '11.8g', '約101g〜117g', '約39g〜72g'],
  ['電池', 'CR2032（交換式）で1年以上（Apple公式）', '連続待受 約260〜380時間（静止時の規格値）', '最大2か月の機種あり'],
  ['本体価格（税込）', '5,480円（1個）／18,400円（4個入り）', '22,000円〜29,520円（確認できた2機種）', '5,280円〜11,000円（主な3機種）'],
  ['月額（税込）', '0円', '660円〜847円＋位置確認サービス', '528円〜748円'],
  ['24か月の単純計算', '5,480円', '約37,840円〜52,752円', '約17,952円〜23,936円'],
];

export default function AirtagVsKidsPhonePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'AirTag（エアタグ）とキッズケータイの違い｜子供の見守りに使えるか、子供用GPSを含め3種類で比較', datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: '比較', href: '/compare/' }, { name: 'AirTag vs キッズケータイ' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">比較</span>
            <span className="tag-pill bg-orange text-white">Apple・キャリア公式で確認</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">
            AirTag（エアタグ）とキッズケータイの違い｜子供の見守りに使えるか
          </h1>
          <p className="text-g600">
            AirTag（第2世代）とキッズケータイ、比較のために子供用GPSを加えた3種類を、Appleと各キャリアの公式情報で比べました（2026年12月18日確認）。
          </p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="rounded-2xl border-2 border-blue p-6 mb-10">
            <h2 className="text-xl font-extrabold text-g800 mb-3">結論：AirTagは持ち物を探す道具で、キッズケータイの代わりにはなりません</h2>
            <ul className="space-y-2 text-g700">
              <li>・AirTagには<strong>通話・防犯ブザー・エリア通知がなく</strong>、位置も近くを通る他人のApple製デバイス頼みです。</li>
              <li>・持ち主（保護者）から離れたAirTagを子どもが持ち歩くと、<strong>「迷惑な追跡」を防ぐ仕組みで音が鳴ったり、周囲のスマホに通知が出たりする</strong>可能性があります（Appleサポート）。</li>
              <li>・連絡も取りたいなら<strong>キッズケータイ</strong>、居場所の見守りを安く続けたいなら<strong>子供用GPS</strong>（月額528円〜）が向いています。AirTagは傘や自転車など持ち物の置き忘れ対策に使い分けるのが現実的です。</li>
            </ul>
          </div>

          <h2 className="section-title">AirTag・キッズケータイ・子供用GPSの比較表</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-xs md:text-sm border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-blue-light">
                  <th className="py-2 px-2 text-left font-bold text-g800">項目</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">AirTag（第2世代）</th>
                  <th className="py-2 px-2 text-left font-bold text-orange">キッズケータイ</th>
                  <th className="py-2 px-2 text-left font-bold text-blue">子供用GPS</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([item, a, k, g]) => (
                  <tr key={item} className="border-b border-g100 align-top">
                    <td className="py-2 px-2 font-semibold text-g700 whitespace-nowrap">{item}</td>
                    <td className="py-2 px-2 text-g600">{a}</td>
                    <td className="py-2 px-2 text-g600">{k}</td>
                    <td className="py-2 px-2 text-g600">{g}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g500 mb-10">
            ※24か月の単純計算は本体価格＋月額×24か月です。キッズケータイは KY-41C・mamorino6・キッズフォン4、子供用GPSは みてねみまもりGPS（MG05）・BoTトーク・あんしんウォッチャーの値です。機種ごとの内訳は<Link href="/compare/gps-vs-phone/" className="text-blue underline">子供GPSとキッズケータイの比較</Link>に掲載しています。
          </p>

          <h2 className="section-title">AirTagで子どもの居場所がわかる仕組みと限界</h2>
          <p className="text-g700 mb-3">
            AirTagは本体にGPSや携帯回線を持たず、Bluetoothで近くのApple製デバイスに検知されると、そのデバイスを通じて位置が「探す」アプリに届きます。Appleは「探す」ネットワークで10億台以上のiPhone・iPad・Macを利用できると案内しています。
          </p>
          <ul className="space-y-2 text-g700 mb-10">
            <li>・<strong>人通りやApple製デバイスが少ない場所</strong>では、位置が更新されにくくなります。</li>
            <li>・保護者が近くにいる場合は、iPhoneが距離と方向を表示する「正確な場所を見つける」機能が使えます（対応するiPhoneとAirTag〈第2世代〉の組み合わせ）。</li>
            <li>・位置の共有は最大5人までです（Apple公式）。</li>
            <li>・保護者がAndroidのスマートフォンだけの場合は、AirTagの設定・位置の確認ができません。</li>
          </ul>

          <h2 className="section-title">子どもに持たせると「迷惑な追跡」の通知や音が出る</h2>
          <p className="text-g700 mb-3">
            Appleのサポートページでは、持ち主の手元を離れたAirTagをしばらく持ち歩いていることが検出されると、持ち歩いている人のデバイスに通知が表示されるか、AirTagから音が鳴ると説明しています。AppleとGoogleは業界仕様を作成しており、Android 6.0以降のデバイスでも一緒に移動するトラッカーを通知できます。
          </p>
          <p className="text-g700 mb-10">
            保護者のiPhoneから離れて登下校する子どもが持つと、この仕組みが働く可能性があります。子ども本人の見守りが目的の場合は、キッズケータイや子供用GPSのように、子どもの見守り用として販売されている機器を選ぶほうが確実です。
          </p>

          <h2 className="section-title">キッズケータイを選ぶ場合の主な3機種</h2>
          <ul className="space-y-2 text-g700 mb-10">
            <li>・<Link href="/review/ky-41c/" className="text-blue underline">ドコモ キッズケータイ KY-41C</Link>：キッズケータイプラン 月額660円（2026年12月1日改定）、イマドコサーチ 月額330円、約109g、防犯ブザー約100dB。</li>
            <li>・<Link href="/review/mamorino6/" className="text-blue underline">au mamorino6</Link>：本体22,000円（auオンラインショップ・12月18日確認）、ジュニアケータイプランME 月額847円（au PAY カードお支払い割で660円）、約101g。</li>
            <li>・<Link href="/review/kids-phone4/" className="text-blue underline">ソフトバンク キッズフォン4</Link>：本体29,520円、基本プラン2（キッズフォン）月額748円、位置ナビ 月額220円、約117g。</li>
          </ul>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}

          <h2 className="section-title mt-10">出典</h2>
          <ul className="space-y-1 text-sm text-g600 mb-10">
            <li>・<a href="https://www.apple.com/jp/airtag/" target="_blank" rel="noopener noreferrer" className="text-blue underline">Apple「AirTag」製品ページ（仕様・「探す」ネットワーク・共有人数・電池）</a>（2026年12月18日確認）</li>
            <li>・<a href="https://www.apple.com/jp/shop/buy-airtag/airtag" target="_blank" rel="noopener noreferrer" className="text-blue underline">Apple Store「AirTagを購入」（1個5,480円・4個入り18,400円）</a>（2026年12月18日確認）</li>
            <li>・<a href="https://support.apple.com/ja-jp/119874" target="_blank" rel="noopener noreferrer" className="text-blue underline">Appleサポート「Bluetooth位置情報追跡デバイスを所持しているという通知が表示された場合の対処法」</a>（2026年12月18日確認）</li>
            <li>・<a href="https://www.au.com/mobile/product/featurephone/mamorino6/" target="_blank" rel="noopener noreferrer" className="text-blue underline">au mamorino6 製品ページ</a>（2026年12月18日確認）</li>
            <li>・キッズケータイの料金プラン・位置確認サービス：<Link href="/review/kids-phone/" className="text-blue underline">キッズケータイの比較</Link>（2026年11月18日・12月9日確認）</li>
          </ul>

          <div className="grid sm:grid-cols-2 gap-4">
            <Link href="/knowledge/apple-airtag/" className="card-hover p-5 block">
              <p className="font-bold text-g800 mb-1">AirTagと専用GPSの違い</p>
              <p className="text-sm text-g600">AirTagで子供の見守りはできるか</p>
            </Link>
            <Link href="/compare/gps-vs-phone/" className="card-hover p-5 block">
              <p className="font-bold text-g800 mb-1">子供GPSとキッズケータイ</p>
              <p className="text-sm text-g600">6機種の料金・通話・防犯ブザー</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
