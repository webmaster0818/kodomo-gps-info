import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { MiteneAffText } from '@/components/AffiliateMitene';

export const metadata: Metadata = {
  title: '防犯ブザーとキッズケータイの違い｜鳴らした後に保護者へ届くもの・費用・学校の扱いを比較【2026年12月】',
  description:
    '防犯ブザー単体とキッズケータイ、防犯ブザー付きGPSを比較しました。鳴らした後に保護者へ何が届くか、全防連の基準（85dB以上・20分以上）、24か月の費用、自治体の配布、学校への持ち込みの扱いを公式資料で整理しています。',
};

const faqData = [
  {
    q: '防犯ブザーがあればキッズケータイは不要ですか？',
    a: '防犯ブザー単体は大きな音で周囲に知らせる道具で、保護者への通知や居場所の確認はできません。音で周囲に知らせるだけでよければ防犯ブザー、鳴らしたことを保護者に知らせたい・連絡を取りたい場合はキッズケータイか防犯ブザー付きのGPSが向いています。',
  },
  {
    q: 'キッズケータイの防犯ブザーを鳴らすと保護者に何が届きますか？',
    a: '各社の製品ページでは、ドコモ KY-41C は緊急連絡先の保護者に電話を発信、au mamorino6 は保護者への自動発信と位置情報・撮影した画像の送信、ソフトバンク キッズフォン4 は位置情報と周囲を撮影した写真の自動送信と案内されています（2026年11月24日確認）。',
  },
  {
    q: '防犯ブザーは何デシベルあればよいですか？',
    a: '公益財団法人全国防犯協会連合会（全防連）の優良防犯ブザー規格は、音量85dB（A）以上（正面前方1mで測定）、連続吹鳴20分以上などを定めています。キッズケータイの音量表記は測る距離が違う場合があり（KY-41C の約100dBは本体から10cm）、数値だけでは比べられません。',
  },
  {
    q: '防犯ブザーは学校に持って行けますか？',
    a: '防犯ブザーは、自治体が新1年生などに配布している例があります（文京区・世田谷区・長野県など）。一方、文部科学省の通知（令和2年7月31日）では、小学校への携帯電話の持ち込みは原則禁止とされ、例外的に認める場合の扱いは学校ごとに異なります。キッズケータイを持たせる場合は学校の決まりをご確認ください。',
  },
  {
    q: '防犯ブザーとGPSを1台にまとめられますか？',
    a: '当サイトで公式を確認した範囲では、通話できないGPS端末のうち、みてねみまもりGPS トークPlus（MB06）が防犯ブザーを搭載しています。作動すると保護者のアプリに通知が届きます。本体7,480円・月額748円で、重さは約89gです。',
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
  ['鳴らしたときに起きること', '大きな音で周囲に知らせる（保護者への通知はない）', '音に加えて保護者へ電話の発信・位置や写真の送信（機種による）', '音に加えて保護者のアプリに通知（MB06）'],
  ['保護者との連絡', '×', '○（音声通話）', '音声メッセージ（MB06）'],
  ['居場所の確認', '×', '○（キャリアの位置確認サービス）', '○'],
  ['音量の目安', '全防連の規格は85dB（A）以上・前方1m', 'KY-41C 約100dB（本体から10cm）。au・ソフトバンクは数値の記載なし', 'MB06 1m先で約85dB（30秒で自動停止）'],
  ['電源', '乾電池など（商品ごと）', '充電式（充電切れでは通知できない）', '充電式（電源オフ時は鳴らない）'],
  ['重さ', '商品ごと', '約101g〜117g', 'MB06 約89g'],
  ['費用（24か月の単純計算）', '自治体の配布なら0円。購入する場合は本体代と電池代', '約37,840円〜52,752円（mamorino6・キッズフォン4）', 'MB06 25,432円（7,480円＋748円×24）'],
  ['学校への持ち込み', '配布している自治体あり', '文部科学省の通知で小学校は原則禁止（例外の扱いは学校ごと）', '学校ごとの判断'],
];

export default function BuzzerVsKidsPhonePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '防犯ブザーとキッズケータイの違い｜鳴らした後に保護者へ届くもの・費用・学校の扱いを比較', datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: '比較', href: '/compare/' }, { name: '防犯ブザー vs キッズケータイ' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">比較</span>
            <span className="tag-pill bg-orange text-white">公式資料で確認</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">
            防犯ブザーとキッズケータイの違い｜鳴らした後に保護者へ届くもの・費用・学校の扱い
          </h1>
          <p className="text-g600">
            防犯ブザー単体、キッズケータイ、防犯ブザー付きのGPSの3種類を、全国防犯協会連合会・文部科学省・各社公式の資料で比較しました（最終確認 2026年12月18日）。
          </p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="rounded-2xl border-2 border-blue p-6 mb-10">
            <h2 className="text-xl font-extrabold text-g800 mb-3">結論：違いは「鳴らした後に保護者へ何が届くか」です</h2>
            <ul className="space-y-2 text-g700">
              <li>・<strong>防犯ブザー</strong>は周囲に音で知らせる道具です。保護者には何も届きませんが、自治体の配布があれば費用はかからず、学校にも持って行けます。</li>
              <li>・<strong>キッズケータイ</strong>は、ブザーを鳴らすと保護者への電話の発信や位置・写真の送信まで行えます（機種による）。小学校への持ち込みは学校の決まりの確認が必要です。</li>
              <li>・<strong>中間の選択肢</strong>として、防犯ブザー付きのGPS（みてねみまもりGPS トークPlus）や、<strong>配布の防犯ブザー＋月額528円のGPS</strong>の組み合わせがあります。</li>
            </ul>
          </div>

          <h2 className="section-title">防犯ブザー・キッズケータイ・ブザー付きGPSの比較表</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-xs md:text-sm border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-blue-light">
                  <th className="py-2 px-2 text-left font-bold text-g800">項目</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">防犯ブザー（単体）</th>
                  <th className="py-2 px-2 text-left font-bold text-orange">キッズケータイ</th>
                  <th className="py-2 px-2 text-left font-bold text-blue">防犯ブザー付きGPS</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([item, b, k, g]) => (
                  <tr key={item} className="border-b border-g100 align-top">
                    <td className="py-2 px-2 font-semibold text-g700 whitespace-nowrap">{item}</td>
                    <td className="py-2 px-2 text-g600">{b}</td>
                    <td className="py-2 px-2 text-g600">{k}</td>
                    <td className="py-2 px-2 text-g600">{g}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g500 mb-10">
            ※キッズケータイの24か月の費用は、mamorino6（本体22,000円・月額847円、割引適用時660円）とキッズフォン4（本体29,520円・月額748円＋位置ナビ220円）の単純計算です。ドコモ KY-41C は本体価格を確認できなかったため除外しています。内訳は<Link href="/compare/gps-vs-phone/" className="text-blue underline">子供GPSとキッズケータイの比較</Link>をご覧ください。
          </p>

          <h2 className="section-title">キッズケータイ3機種：ブザーを鳴らすと保護者に届くもの</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="py-2 px-3 text-left font-bold text-g800">機種</th>
                  <th className="py-2 px-3 text-left font-bold text-g800">作動時に保護者へ届くもの</th>
                  <th className="py-2 px-3 text-left font-bold text-g800">公式の音量表記</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-g100 align-top"><td className="py-2 px-3"><Link href="/review/ky-41c/" className="text-g800 underline">ドコモ KY-41C</Link></td><td className="py-2 px-3 text-g600">緊急連絡先の保護者に電話を発信。居場所はイマドコサーチ（月額330円）で確認</td><td className="py-2 px-3 text-g600">約100dB（本体から10cm）</td></tr>
                <tr className="border-b border-g100 align-top"><td className="py-2 px-3"><Link href="/review/mamorino6/" className="text-g800 underline">au mamorino6</Link></td><td className="py-2 px-3 text-g600">保護者に自動で電話を発信し、位置情報と撮影したその場の画像を送信</td><td className="py-2 px-3 text-g600">数値の記載なし（「大音量」）</td></tr>
                <tr className="border-b border-g100 align-top"><td className="py-2 px-3"><Link href="/review/kids-phone4/" className="text-g800 underline">ソフトバンク キッズフォン4</Link></td><td className="py-2 px-3 text-g600">位置情報と周囲を撮影した写真を保護者に自動で送信</td><td className="py-2 px-3 text-g600">数値の記載なし</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g500 mb-10">出典：ドコモ・au・ソフトバンクの各製品ページ（2026年11月24日確認）。ほかのGPS端末を含む一覧は<Link href="/knowledge/bouhan-buzzer-gps/" className="text-blue underline">防犯ブザー付きのGPS・キッズケータイ</Link>に掲載しています。</p>

          <h2 className="section-title">防犯ブザー単体を選ぶときの基準と配布</h2>
          <p className="text-g700 mb-3">
            全防連の「優良防犯ブザー規格」は、音量85dB（A）以上（正面前方1m）、表示音量の90％以上で20分以上鳴り続けること、ボタン形アルカリ電池を使うものは対象外（破裂事故のため）などを定めています。警察庁も文部科学省・経済産業省とともに、音量85dB以上などの性能基準を策定しています（平成18年11月30日）。
          </p>
          <p className="text-g700 mb-3">
            文京区（2026年度の新1年生）・世田谷区（区内在住の小・中学生に1人1回）・長野県（令和8年4月の新1年生全員 約17,000人に寄贈）のように、自治体が配布している例があります。文部科学省の調査（平成27年度実績）では、防犯ブザーを児童に配付している小学校は78.5％でした。
          </p>
          <p className="text-xs text-g500 mb-10">出典：全防連「優良防犯ブザー規格」、警察庁「防犯ブザーの性能に関する基準」、文京区・世田谷区・長野県教育委員会の公表資料、文部科学省「学校安全の推進に関する計画に係る取組状況調査（平成27年度実績）」（2026年12月2日確認）。詳しくは<Link href="/knowledge/bouhan-buzzer-shogakusei/" className="text-blue underline">小学生の防犯ブザーの選び方</Link>をご覧ください。</p>

          <h2 className="section-title">学校への持ち込みの違い</h2>
          <p className="text-g700 mb-10">
            文部科学省の通知（令和2年7月31日「学校における携帯電話の取扱い等について」）では、小学校への携帯電話の持ち込みは原則禁止とされ、やむを得ない事情がある場合に保護者から学校長へ申請して例外的に認める枠組みになっています（平成21年の通知から続く枠組み）。キッズケータイは携帯電話にあたるため、学校の許可が必要な場合があります。通話機能のないGPS端末は直接の記述がなく、学校ごとの判断です。申請の例文は<Link href="/knowledge/school-permission/" className="text-blue underline">学校への持ち込み許可のページ</Link>に掲載しています。
          </p>

          <h2 className="section-title">組み合わせの例と24か月の費用</h2>
          <ul className="space-y-2 text-g700 mb-3">
            <li>・<strong>配布の防犯ブザー＋みてねみまもりGPS（MG05）</strong>：17,952円（本体5,280円＋月額528円×24）。ブザーは周囲へ、GPSは居場所の確認と、役割を分けます。</li>
            <li>・<strong>みてねみまもりGPS トークPlus（MB06）1台</strong>：25,432円。ブザーを鳴らすと保護者のアプリに通知が届きます。</li>
            <li>・<strong>キッズケータイ1台</strong>：約37,840円〜52,752円。通話でき、ブザー作動時に保護者へ発信・送信まで行えます。</li>
          </ul>
          <p className="text-xs text-g500 mb-8">※本体価格＋月額×24か月の単純計算です。送料・キャンペーン・購入する場合の防犯ブザー代は含みません。</p>

          <div className="mb-10"><MiteneAffText /></div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}

          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            <Link href="/knowledge/bouhan-buzzer-gps/" className="card-hover p-5 block">
              <p className="font-bold text-g800 mb-1">防犯ブザー付きのGPS・キッズケータイ</p>
              <p className="text-sm text-g600">5機種の作動時の通知を比較</p>
            </Link>
            <Link href="/compare/airtag-vs-kids-phone/" className="card-hover p-5 block">
              <p className="font-bold text-g800 mb-1">AirTagとキッズケータイの違い</p>
              <p className="text-sm text-g600">AirTagで見守りはできるか</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
