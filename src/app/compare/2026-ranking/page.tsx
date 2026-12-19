import type { Metadata } from 'next';
import Link from 'next/link';
import { MiteneAffText } from '@/components/AffiliateMitene';
import Breadcrumb from '@/components/Breadcrumb';
import { MyfirstAffText } from '@/components/AffiliateMyfirst';
import { HamicAffText } from '@/components/AffiliateHamic';
import { MimoriAffText } from '@/components/AffiliateMimori';

export const metadata: Metadata = {
  title: '子供用GPSおすすめランキング10選｜3年総額・電池・通話で全機種比較【2026年12月】',
  description:
    '子供用GPS・キッズケータイ10機種を、本体価格＋月額×36か月の3年総額、電池、通知、トーク・通話の有無で比較したランキングです。料金・仕様は各社の公式サイトで確認した値で、確認日を併記しています。',
  keywords: ['子供GPS', 'おすすめ', 'ランキング', '2026', '比較', '全機種', '最新'],
  openGraph: {
    images: ['/og.png'],
    title: '子供用GPSおすすめランキング10選｜3年総額・電池・通話で全機種比較【2026年12月】',
    description: '子供用GPS・キッズケータイ10機種を、3年総額・電池・通知・トーク・通話の有無で比較したランキングです。',
  },
};

const faqData = [
  { q: '2026年で最もおすすめの子供用GPSはどれですか？', a: '当サイトの総合1位は、みてねみまもりGPS（お知らせボタン搭載モデル MG05）です。月額528円で3年総額は24,288円と、比較した機種の中で安い水準です（最も安いのは、月額が最大12カ月無料のあんしんウォッチャーの23,936円）。電池は最大2カ月（省エネモード時）です。2026年のオリコン顧客満足度では総合3位で、項目別の「位置情報の精度」は6社中5位のため、位置の正確さを最優先する場合は他の機種もあわせてご検討ください。' },
  { q: '月額料金が最も安いGPSはどれですか？', a: 'みてねみまもりGPS（月額528円）、まもサーチ（月額528円）が最安クラスです。いずれも位置確認・エリア通知・SOS通知の基本機能を備えており、費用を抑えたい場合にも十分な性能です。' },
  { q: 'トーク（音声メッセージ）機能付きのGPSはありますか？', a: 'BoTトーク（月額748円）が代表的です。端末中央のボタンを長押しして録音するだけで、保護者のスマートフォンに音声メッセージを送ることができます（BoT公式・2026年11月17日確認）。また、myFirst Fone R2（アプリ経由の通話）やキッズフォン4（電話番号での通話）は通話にも対応しています。' },
  { q: 'バッテリーが最も長持ちするGPSはどれですか？', a: 'みてねみまもりGPS第3世代が最長クラスで、お知らせボタンモデル（MG05）の省エネモード（測位間隔3分）で最大約2カ月持続します。BoTトークやあんしんウォッチャーも1カ月以上の持続が可能です。腕時計型は毎日〜2日ごとの充電が必要です。' },
  { q: '腕時計型のGPSにはどのようなメリットがありますか？', a: '腕に装着するため紛失しにくいこと、通話やメッセージ機能があること、カメラ付きの機種もあることなどがメリットです。一方で、バッテリーが1〜2日と短いこと、月額料金が高めであること、学校で禁止される場合があることがデメリットです。' },
  { q: '小学校にGPS端末を持っていけますか？', a: '文部科学省の通知（令和2年7月31日）で小学校への持ち込みが原則禁止とされているのは「携帯電話」で、通話機能のないGPS専用端末について直接定めた記述はなく、扱いは学校ごとの判断です。腕時計型や通話機能付きの端末は携帯電話と同じ扱いになる場合もあるため、購入前に学校へご確認ください。' },
  { q: 'GPS端末はいつから持たせるべきですか？', a: '一人で通学を始める小学校入学時が、検討するきっかけの一つです。幼稚園・保育園の年長から持たせる場合や、習い事などで一人で行動する機会が増える時期に導入する場合もあります。入学前に購入して通学路で試しておくと、エリア通知の設定や電池の減り方を確認できます。' },
  { q: '2台目以降の割引はありますか？', a: '機種によって異なります。あんしんウォッチャーは、au IDごとに2台目の月額が0円です（au公式・2026年10月20日確認）。そのほかの多くの機種は端末ごとに月額料金がかかります。保護者側のアプリで複数台をまとめて管理できる機種が多く、見守る保護者を追加しても料金がかからない機種もあります（人数の上限は機種ごとに異なります）。' },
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

const rankingData = [
  {
    rank: 1, name: 'みてねみまもりGPS（MG05）', initial: 5280, monthly: 528,
    battery: '最大2カ月', waterproof: 'IP55', weight: '約61g', carrier: 'LTE Cat.M1（ドコモ・KDDI・ソフトバンク。圏外時に自動で切り替え）',
    notifications: 'エリア通知/SOS/バッテリー低下/速度異常/定時',
    merit: 'バッテリー持ちが長く、月額料金も低く抑えられています。オリコン顧客満足度（2026年）では総合3位で、初期設定・端末の使いやすさの評価が高くなっています。',
    demerit: '防水性能はIP55で標準的です。MG05にはトーク機能がありません（トーク対応機種は月額748円）。オリコン顧客満足度の「位置情報の精度」は6社中5位でした。',
    recommend: '初めてGPS端末を持たせる方、費用を抑えたい方、バッテリー持ちを重視する方',
    review: '/review/mitene/',
  },
  {
    rank: 2, name: 'BoTトーク', initial: 5280, monthly: 748,
    battery: '最長1ヶ月以上（GPSプラン）', waterproof: '生活防水・防塵', weight: '約58g', carrier: 'LTE-M（ドコモLTEエリア）',
    notifications: 'エリア通知/SOS/バッテリー低下/速度異常/定時/長時間停止',
    merit: '音声メッセージの送受信が可能です（GPS＆トークプラン）。見守りAIがよく行く場所や行動範囲を学習し、普段行かない場所への移動を通知します（学習には1ヶ月以上の利用が必要）。第6世代は交通系ICカードの見守りにも対応しています。',
    demerit: '月額料金は528円クラスの機種より高めです。トーク機能を利用するとバッテリー消費が増えます。',
    recommend: 'お子さまと音声でやり取りしたい方、通知機能を重視する方',
    review: '/review/bot-talk/',
  },
  {
    rank: 3, name: 'あんしんウォッチャー', initial: 11000, monthly: 539, freeMonths: 12,
    battery: '最大2カ月', waterproof: 'IP55', weight: '約53g', carrier: 'KDDI LTE-M',
    notifications: 'エリア通知/SOS/バッテリー低下/定時',
    merit: 'au IDごとに2台目の月額が0円で、契約者を含め最大10人で見守れます（au公式・2026年10月20日確認）。きょうだいで使う場合に費用を抑えられます。',
    demerit: '初期費用が11,000円とやや高めです。速度異常通知には対応していません。',
    recommend: 'au回線のエリアで使いたい方、山間部・郊外にお住まいの方',
    review: '/review/anshin-watcher/',
  },
  {
    rank: 4, name: 'まもサーチ3', initial: 5280, monthly: 528,
    battery: '最大2か月', waterproof: 'IP65', weight: '約39g', carrier: 'LTE-M（Cat.M1）・SoftBank LTE',
    notifications: 'エリア通知/SOS/バッテリー低下/定時/長時間停止',
    merit: '約39gで、当サイトが比較した販売中の機種では最も軽量です。長時間停止通知に対応しています。ストラップホールがあり、取り付けが容易です。',
    demerit: '速度異常通知には対応していません。',
    recommend: '軽さを重視する方、ランドセルに入れられる小型の端末を希望する方',
    review: '/review/mamosearch/',
  },
  {
    rank: 5, name: 'myFirst Fone R2', initial: 18800, monthly: 980,
    battery: '605mAh（連続通話 約6時間）', waterproof: '生活防水 IPX8（水深3m・最大5分）', weight: '約48g', carrier: 'eSIM内蔵（myFirst SIM専用・通信方式 GSM／WCDMA。回線事業者名の記載なし）',
    notifications: 'エリア通知/SOS/バッテリー低下/定時',
    merit: '腕時計型で、専用アプリ（Circle）を通した音声通話・ビデオ通話に対応しています。電話番号でのダイヤル通話には対応していません（公式FAQ・2026年11月14日確認）。本体価格（通常価格18,800円・税込）・電池・防水は、2026年11月26日に日本の公式ストアの製品ページで確認しました。',
    demerit: '月額980円（myFirst SIM・他社SIM不可）は比較した機種の中で高めです。電池の持ちは位置情報の取得頻度・通話・画面の明るさで変わり、公式が示す目安は連続通話 約6時間です。学校で使用できない場合があります。',
    recommend: '通話機能が必要な方、多機能な腕時計型を希望する方',
    review: '/review/myfirst-fone/',
  },
  {
    rank: 6, name: 'キッズフォン4（ソフトバンク）', initial: 29520, monthly: 748, extraMonthly: 220,
    battery: '連続待受 約260時間（4G LTE・静止時）', waterproof: 'IPX5/IPX8・IP6X', weight: '約117g', carrier: 'ソフトバンク',
    notifications: '位置ナビ（保護者側・月額220円）/ただいま通知/タッチでメール/防犯ブザー作動時の写真・位置送信',
    merit: '保護者が登録した相手と電話・メールができます。防犯ブザーを引っ張ると、位置情報と周囲を撮影した写真が保護者に自動で送信されます。2周波GPSに対応しています（ソフトバンク公式・2026年11月29日確認）。',
    demerit: '本体29,520円（36回払い）で、月額は基本プラン2（キッズフォン）748円に保護者側の位置ナビ220円がかかります。位置ナビを使うには保護者がソフトバンクかワイモバイルである必要があります。約117gと重めです。',
    recommend: '電話番号での通話が必要で、保護者がソフトバンクかワイモバイルを利用している方',
    review: '/review/kids-phone4/',
  },
  {
    rank: 7, name: 'Hamic POCKET L（ハミックポケット）', initial: 18700, monthly: 1100,
    battery: '約1.5日が目安', waterproof: 'IP64', weight: '約151.8g（ケース・電池込み）', carrier: 'ドコモ LTE',
    notifications: 'エリア通知/SOS/バッテリー低下',
    merit: 'メッセージ・通話に対応しています。スマートフォンを持つ前の段階として使うことができ、子供向けの画面設計です。',
    demerit: '本体18,700円・月額1,100円と費用が高めです。2026年10月26日時点で公式ストアは全色売り切れです。バッテリー持ちは約1.5日が目安で、重さもあります。',
    recommend: 'スマートフォンを持つ前の段階として持たせたい方',
    review: '/review/hamic/',
  },
  {
    rank: 8, name: 'みもりGPSトーク', initial: 4480, monthly: 748,
    battery: '最大2ヶ月（エコモード）', waterproof: 'IPX5', weight: '約62g', carrier: 'ドコモ LTE-M',
    notifications: 'エリア通知/活動範囲外/危険な場所/不審者情報/通知ボタン',
    merit: '親子で音声メッセージを送り合えるトーク機能（回数制限なし）と、日本不審者情報センターと連携した不審者情報の通知を備えています。',
    demerit: '月額748円で、月額528円の機種より高くなります。本体は期間限定4,480円（税込・定価5,280円・2027年1月8日まで・在庫限り／2026年12月11日 公式確認）です。',
    recommend: '親子の音声のやりとりと、不審者情報の通知を重視する方',
    review: '/review/mimori/',
  },
  {
    rank: 9, name: 'はろここトーク（コクヨ）', initial: 5940, monthly: 748, freeMonths: 1,
    battery: '最大3.5週間（バッテリー持ち優先モード）', waterproof: 'IP53', weight: '約72g', carrier: 'LTE-M（ドコモ・ソフトバンク）',
    notifications: '出発・到着通知/みまもりフェンス/居場所通知ボタン/バッテリー低下',
    merit: '親子で音声メッセージを送り合えます。ボタンと機能が1対1で、子どもが操作を覚えやすい設計です。音声が不要なら月額572円の「音声なし」も選べます。',
    demerit: '電池は最大3.5週間で、最大2カ月の機種より充電の回数が多くなります。リアルタイムの通話はできません。',
    recommend: '音声メッセージを使いたく、操作の分かりやすさを重視する方',
    review: '/review/halococo/',
  },
  {
    rank: 10, name: 'あんしんウォッチャー LE', initial: 5680, monthly: 539, freeMonths: 1,
    battery: '最大2カ月', waterproof: 'IP55', weight: '約53g', carrier: 'KDDI LTE-M',
    notifications: 'エリア通知/SOS/バッテリー低下/定時',
    merit: '公式サイトでは、あんしんウォッチャーと仕様・機能に違いはないと案内されています。かるがも貯金プログラムの会員特典で本体代金が無料になる申込み方法があります（2026年10月26日 公式確認）。',
    demerit: '本体無料の特典を受けるには、かるがも貯金プログラムへの会員登録と対象プランの申込みが必要です。',
    recommend: 'あんしんウォッチャーを費用を抑えて試したい方',
    review: '/review/anshin-watcher/',
  },
];

const total36 = (d: { initial: number; monthly: number; extraMonthly?: number; freeMonths?: number }) => d.initial + d.monthly * (36 - (d.freeMonths ?? 0)) + (d.extraMonthly ?? 0) * 36;

const fullComparisonData = rankingData.map((d) => ({
  name: d.name,
  initial: d.initial,
  monthly: d.monthly,
  extraMonthly: (d as { extraMonthly?: number }).extraMonthly,
  total: total36(d as { initial: number; monthly: number; extraMonthly?: number }),
  battery: d.battery,
  waterproof: d.waterproof,
  weight: d.weight,
  carrier: d.carrier,
}));

const purposeRecommendations = [
  {
    purpose: '費用重視',
    icon: '',
    picks: [
      { name: 'みてねみまもりGPS', reason: '月額528円・3年総額24,288円で、バッテリー持ちも最大2カ月です。' },
      { name: 'まもサーチ', reason: '月額528円で軽量・コンパクトです。長時間停止通知にも対応しています。' },
    ],
  },
  {
    purpose: '機能重視',
    icon: '',
    picks: [
      { name: 'BoTトーク', reason: '音声メッセージ、見守りAIの通知、交通系ICカードの見守り（第6世代）に対応しています。' },
      { name: 'myFirst Fone R2', reason: '通話・ビデオ通話・カメラ・音楽再生の機能をすべて備えています。' },
    ],
  },
  {
    purpose: 'バッテリー重視',
    icon: '',
    picks: [
      { name: 'みてねみまもりGPS', reason: 'バッテリー持ちは最大2カ月（MG05・省エネモード時）です。' },
      { name: 'あんしんウォッチャー', reason: 'バッテリー持ちは最大2カ月です。2台目の月額が0円です。' },
    ],
  },
  {
    purpose: '通話機能付き',
    icon: '',
    picks: [
      { name: 'myFirst Fone R2', reason: '腕時計型で、通話・ビデオ通話が可能です。' },
      { name: 'キッズフォン4', reason: '電話・メールに対応し、防犯ブザーの作動時に写真と位置を保護者に送ります。' },
      { name: 'Hamic POCKET', reason: 'スマートフォンを持つ前の段階として使える機種です。メッセージと通話に対応しています。' },
    ],
  },
];

export default function Ranking2026Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "子供用GPSおすすめランキング10選｜3年総額・電池・通話で全機種比較【2026年12月】", "datePublished": "2026-03-15", "dateModified": "2026-12-19", "author": {"@type": "Organization", "name": "子供見守りGPS最新情報 編集部", "url": "https://gps-kodomo.com/"}, "publisher": {"@type": "Organization", "name": "子供見守りGPS最新情報"}}) }} />
      <Breadcrumb items={[{ name: '比較', href: '/compare/' }, { name: '2026年おすすめランキング' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-orange text-white">2026年最新</span>
            <span className="tag-pill bg-blue text-white">ランキング</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">
            子供用GPSおすすめランキング10選｜3年総額で比較【2026年12月】
          </h1>
          <p className="text-g600 text-lg">各社の公式情報をもとに全機種を比較し、お子さまに合った1台を選ぶための情報をまとめています。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">

          <h2 className="section-title">比較の観点</h2>
          <p className="text-g600 mb-4">
            当サイトでは、各社の公式サイトに記載された料金・仕様をもとに、次の観点で機種を比べています。
            点数による採点は行っていません。順位は当サイトの編集上の並びのため、ご家庭で重視する点に合わせて、下の比較表もあわせてご確認ください。
          </p>
          <div className="grid sm:grid-cols-5 gap-3 mb-8">
            {[
              { axis: '料金', desc: '本体価格と月額料金、3年間の総額（本体＋36か月分の月額。料金プランで定められた月額の無料期間は差し引いています）です。' },
              { axis: '電池持ち', desc: '公式の仕様に記載された、1回の充電で使える期間です。' },
              { axis: '通知', desc: 'エリア通知・SOS・バッテリー低下など、公式に記載のある通知の種類です。' },
              { axis: 'トーク・通話', desc: '音声メッセージや通話ができるかどうかです。' },
              { axis: 'サイズ・防水', desc: '重さと防水等級です。ランドセルへの付けやすさの目安になります。' },
            ].map((a) => (
              <div key={a.axis} className="card-hover p-4 text-center">
                <h3 className="font-bold text-g800 text-sm mb-1">{a.axis}</h3>
                <p className="text-xs text-g500">{a.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="section-title">総合ランキング 1〜10位</h2>
          <div className="space-y-6 mb-10">
            {rankingData.map((d) => (
              <div key={d.rank} className={`card-hover p-6 ${d.rank <= 3 ? 'border-l-4 border-orange' : ''}`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-white text-lg ${
                    d.rank === 1 ? 'bg-orange' : d.rank === 2 ? 'bg-blue' : d.rank === 3 ? 'bg-green-600' : 'bg-g400'
                  }`}>
                    {d.rank}
                  </span>
                  <div>
                    <h3 className="font-extrabold text-g800 text-lg">{d.name}</h3>
                  </div>
                </div>
                <div className="grid sm:grid-cols-3 gap-2 mb-3 text-sm">
                  <p className="text-g600"><strong>初期費用:</strong> {typeof d.initial === 'number' ? `${d.initial.toLocaleString()}円` : d.initial}</p>
                  <p className="text-g600"><strong>月額:</strong> {d.monthly.toLocaleString()}円{(d as { extraMonthly?: number }).extraMonthly ? `＋位置ナビ${(d as { extraMonthly?: number }).extraMonthly}円` : ''}</p>
                  <p className="text-g600"><strong>3年総額:</strong> {total36(d as { initial: number; monthly: number; extraMonthly?: number }).toLocaleString()}円</p>
                  <p className="text-g600"><strong>バッテリー:</strong> {d.battery}</p>
                  <p className="text-g600"><strong>防水:</strong> {d.waterproof}</p>
                  <p className="text-g600"><strong>重さ:</strong> {d.weight}</p>
                  <p className="text-g600"><strong>回線:</strong> {d.carrier}</p>
                </div>
                <p className="text-xs text-g500 mb-2"><strong>対応通知:</strong> {d.notifications}</p>
                <div className="grid sm:grid-cols-2 gap-3 mb-3">
                  <div className="bg-blue-light rounded-lg p-3">
                    <p className="text-xs font-bold text-blue mb-1">メリット</p>
                    <p className="text-sm text-g600">{d.merit}</p>
                  </div>
                  <div className="bg-orange-light rounded-lg p-3">
                    <p className="text-xs font-bold text-orange mb-1">デメリット</p>
                    <p className="text-sm text-g600">{d.demerit}</p>
                  </div>
                </div>
                <p className="text-sm text-g700 mb-2"><strong>おすすめの方:</strong> {d.recommend}</p>
                <Link href={d.review} className="text-sm text-blue hover:underline font-semibold">
                  詳細レビューを見る →
                </Link>
                {d.name === 'みもりGPSトーク' && <div className="mt-3"><MimoriAffText /></div>}
                {d.name.startsWith('みてねみまもりGPS') && <div className="mt-3"><MiteneAffText /></div>}
                {d.name === 'myFirst Fone R2' && <div className="mt-3"><MyfirstAffText /></div>}
                {d.name.startsWith('Hamic POCKET') && <div className="mt-3"><HamicAffText /></div>}
              </div>
            ))}
          </div>

          <h2 className="section-title">全機種比較表</h2>
          <p className="text-sm text-g500 mb-3">※ 価格は（税込）です。3年総額は「本体価格＋36か月分の月額」で計算し、料金プランで定められた月額の無料期間（あんしんウォッチャー 最大12カ月、あんしんウォッチャー LE・はろここトーク 初月）は差し引いています（2026年12月19日 公式確認）。送料・期間限定のキャンペーン・端末の買い替えは含みません（キッズフォン4は保護者側の位置ナビ220円を含めています）。はろここトーク・Hamic POCKET L・あんしんウォッチャー LE は2026年10月26日、そのほかの機種は各レビューに記載した確認日の公式情報です。横にスクロールすると、すべての項目をご確認いただけます。</p>
          <div className="overflow-x-auto mb-8">
            <table className="w-full text-xs border-collapse whitespace-nowrap">
              <thead>
                <tr className="bg-blue-light">
                  <th className="py-2 px-2 text-left font-bold text-g800">機種名</th>
                  <th className="py-2 px-2 text-right font-bold text-g800">初期費用</th>
                  <th className="py-2 px-2 text-right font-bold text-g800">月額</th>
                  <th className="py-2 px-2 text-right font-bold text-g800">3年総額</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">バッテリー</th>
                  <th className="py-2 px-2 text-center font-bold text-g800">防水</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">重さ</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">通信回線</th>
                </tr>
              </thead>
              <tbody>
                {fullComparisonData.map((d) => (
                  <tr key={d.name} className="border-b border-g100">
                    <td className="py-2 px-2 font-semibold text-g700">{d.name}</td>
                    <td className="py-2 px-2 text-right text-g600">{typeof d.initial === 'number' ? `${d.initial.toLocaleString()}円` : d.initial}</td>
                    <td className="py-2 px-2 text-right text-g600">{d.monthly.toLocaleString()}円{d.extraMonthly ? `＋${d.extraMonthly}円` : ''}</td>
                    <td className="py-2 px-2 text-right text-g800 font-semibold">{d.total.toLocaleString()}円</td>
                    <td className="py-2 px-2 text-g600">{d.battery}</td>
                    <td className="py-2 px-2 text-center text-g600">{d.waterproof}</td>
                    <td className="py-2 px-2 text-g600">{d.weight}</td>
                    <td className="py-2 px-2 text-g600">{d.carrier}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="section-title">目的別おすすめ3選</h2>
          <div className="grid sm:grid-cols-2 gap-6 mb-8">
            {purposeRecommendations.map((p) => (
              <div key={p.purpose} className="card-hover p-6">
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="font-bold text-g800 text-lg">{p.purpose}</h3>
                </div>
                <div className="space-y-3">
                  {p.picks.map((pick, i) => (
                    <div key={pick.name} className="flex gap-3 items-start">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue text-white flex items-center justify-center font-bold text-xs">
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-semibold text-g800 text-sm">{pick.name}</p>
                        <p className="text-xs text-g600">{pick.reason}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <h2 className="section-title">選び方フローチャート</h2>
          <div className="card-hover p-6 mb-8">
            <p className="text-g600 mb-4">以下の質問に順にお答えいただくと、お子さまに合ったGPS端末の候補を確認できます。</p>
            <div className="space-y-4">
              {[
                { q: '通話機能は必要ですか？', yes: 'myFirst Fone R2 / キッズフォン4 / Hamic POCKET をおすすめします', no: '次の質問へ' },
                { q: '音声メッセージ（トーク）機能は必要ですか？', yes: 'BoTトーク をおすすめします', no: '次の質問へ' },
                { q: 'きょうだい2人で使いますか？', yes: 'あんしんウォッチャー（2台目の月額0円）をおすすめします', no: '次の質問へ' },
                                { q: '費用を最も重視しますか？', yes: 'みてねみまもりGPS をおすすめします（3年総額24,288円）', no: 'まもサーチ（最軽量）をおすすめします' },
              ].map((item, i) => (
                <div key={i} className="bg-blue-light rounded-lg p-4">
                  <p className="font-bold text-g800 text-sm mb-2">Q{i + 1}. {item.q}</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white rounded p-2">
                      <p className="text-xs font-bold text-blue mb-1">YES</p>
                      <p className="text-xs text-g600">{item.yes}</p>
                    </div>
                    <div className="bg-white rounded p-2">
                      <p className="text-xs font-bold text-g400 mb-1">NO</p>
                      <p className="text-xs text-g600">{item.no}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <h2 className="section-title">編集部のおすすめ</h2>
          <div className="card-hover p-6 mb-8 border-l-4 border-orange">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl"></span>
              <div>
                <h3 className="font-extrabold text-g800 text-xl">みてねみまもりGPS（お知らせボタン搭載モデル MG05）</h3>
                <p className="text-sm text-orange font-bold">編集部のおすすめ</p>
              </div>
            </div>
            <p className="text-g600 mb-3">
              月額528円・3年総額24,288円と比較した機種の中で安い水準で、電池は最大2カ月（省エネモード時）です。
              2026年のオリコン顧客満足度では総合3位で、初期設定・端末の使いやすさの評価が高くなっています。
              一方で「位置情報の精度」は6社中5位のため、位置の正確さを最優先する場合は<Link href="/compare/accuracy/" className="text-blue underline">精度比較</Link>もご覧ください。
            </p>
            <p className="text-g600 mb-4">
              初めてGPS端末を持たせる方や、費用を抑えて見守りを始めたい方に向いています。後から声のやりとりも使いたくなった場合は、トーク対応の機種（月額748円）もあります。
            </p>
            <Link href="/review/mitene/" className="btn-primary inline-block">
              みてねみまもりGPS の詳細レビュー
            </Link>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}

          <div className="mt-10 flex flex-wrap gap-3 text-sm">
            <Link href="/compare/price/" className="text-blue hover:underline">月額料金比較</Link>
            <Link href="/compare/accuracy/" className="text-blue hover:underline">精度比較</Link>
            <Link href="/compare/apps/" className="text-blue hover:underline">アプリ比較</Link>
            <Link href="/compare/carrier/" className="text-blue hover:underline">キャリア別比較</Link>
            <Link href="/knowledge/how-to-choose/" className="text-blue hover:underline">GPS選び方ガイド</Link>
            <Link href="/knowledge/cost-annual/" className="text-blue hover:underline">年間コスト比較</Link>
            <Link href="/knowledge/battery/" className="text-blue hover:underline">バッテリー比較</Link>
            <Link href="/knowledge/waterproof-test/" className="text-blue hover:underline">防水性能比較</Link>
            <Link href="/knowledge/notification-types/" className="text-blue hover:underline">通知機能一覧</Link>
            <Link href="/knowledge/gps-range/" className="text-blue hover:underline">通信範囲解説</Link>
          </div>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">お子さまに合ったGPS端末の選び方</h2>
            <p className="text-g600 mb-6 text-sm">ランキングだけでなく、お子さまの生活スタイルに合った機種を選ぶことが大切です。</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/compare/price/" className="btn-primary">月額料金で比較</Link>
              <Link href="/knowledge/how-to-choose/" className="btn-accent">GPS選び方ガイド</Link>
            </div>
          </div>

          <p className="text-xs text-g400 mt-8 text-center">最終更新: 2026年12月19日（3年総額の列を追加し、通信回線の表記と、根拠を確認できなかった記述を各社公式・当サイトのレビューに合わせて修正しました。6位はキッズフォン3から後継のキッズフォン4に入れ替えました）</p>
        </div>
      </section>
    </>
  );
}
