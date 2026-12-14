import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'JKビジネスとは｜全国79店舗（令和7年末・警察庁調査）・東京都条例で18歳未満の就労禁止・リフレや散歩などの形態と危険・相談先を公的資料で確認【2026年12月】',
  description:
    'JKビジネスを、警察庁の営業実態調査（令和7年12月末）と東京都の特定異性接客営業等規制条例、警視庁の資料で整理しています。店舗数と地域、リフレ・見学・散歩などの形態、18歳未満の就労禁止と罰則、被害の例と相談先をまとめています。',
  keywords: ['JKビジネス', 'JKビジネス とは', 'JKビジネス 条例', 'JKビジネス 危険', 'JKリフレ'],
};

const CHECKED = '2026年12月15日確認';
const NPA_SURVEY = 'https://www.npa.go.jp/bureau/safetylife/syonen/R7all-JK-chosa.pdf';
const NPA_PAGE = 'https://www.npa.go.jp/bureau/safetylife/syonen/jk-business/jk_business.html';
const NPA_TAISAKU = 'https://www.npa.go.jp/bureau/safetylife/syonen/jk-business/jk-taisaku.pdf';
const MPD_REG = 'https://www.keishicho.metro.tokyo.lg.jp/about_mpd/keiyaku_horei_kohyo/horei_jorei/jkbusiness_reg.html';
const MPD_KIKEN = 'https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/kodomo/jkb_kiken.html';
const REIKI = 'https://www.reiki.metro.tokyo.lg.jp/reiki/reiki_honbun/g101RG00004829.html';
const OSAKA = 'https://www.pref.osaka.lg.jp/o090110/koseishonen/jorei/yugaiekimueigyou.html';
const KANAGAWA = 'https://www.pref.kanagawa.jp/docs/t7e/cnt/f4151/yugaiekimukisei.html';
const GEKKAN = 'https://www.gender.go.jp/policy/no_violence/jakunengekkan/index.html';
const MPD_SOGO = 'https://www.keishicho.metro.tokyo.lg.jp/sodan/madoguchi/sogo.html';
const MPD_YOUNG = 'https://www.keishicho.metro.tokyo.lg.jp/sodan/shonen/young.html';

const forms: [string, string, string][] = [
  ['接触型', 'いわゆる「リフレ」。制服やパジャマ姿でマッサージや添い寝をする', '55店舗'],
  ['飲食遊興型', 'いわゆる「喫茶」', '10店舗'],
  ['ガールズバー', '—', '9店舗'],
  ['鑑賞型', 'いわゆる「見学」「撮影」', '5店舗'],
  ['同伴型', 'いわゆる「散歩」', '0店舗'],
  ['接待型', 'いわゆる「コミュ（コミュニケーション）」。会話が中心', '0店舗'],
];

const rules: [string, string][] = [
  ['18歳未満の就労・入店の禁止（8条）', '青少年（18歳未満）を客に接する業務に従事させること、客として立ち入らせることを禁止。無店舗型は青少年を客とすることも禁止'],
  ['勧誘の禁止（10条）', '何人も、青少年を客や従業者として勧誘したり、青少年に広告文書を配ったりしてはならない'],
  ['届出制（6条）', '営業開始の10日前までに東京都公安委員会へ届け出る。入口に青少年の立入禁止を表示する'],
  ['営業区域（7条）', '学校（大学を除く）・児童福祉施設・図書館などの周囲200メートルや住居系の地域では営業所を置けない'],
  ['罰則（20条）', '8条違反などは6月以下の拘禁刑または50万円以下の罰金、命令違反は1年以下の拘禁刑または100万円以下の罰金、無届出・勧誘は30万円以下の罰金。年齢を知らなかったことを理由に処罰を免れることはできない（過失がない場合を除く・21条）'],
];

const faqData = [
  {
    q: 'JKビジネスとは何ですか？',
    a: '女子高校生などに、マッサージや会話・ゲームの相手、散歩の同伴などをさせる営業の通称です。警視庁は、一部の店舗で「裏オプション」と呼ばれる性的サービスが行われていることが確認されたとしています。東京都は平成29年7月1日施行の条例で、18歳未満の者を働かせることなどを禁止しています（2026年12月15日確認）。',
  },
  {
    q: 'JKビジネスの店は今も全国にありますか？',
    a: '警察庁の調査では、令和7年12月末時点で都道府県警察が把握した店は79店舗で、前年の91店舗から12店舗減りました。東京都が54店舗、大阪府が18店舗です。東京都の54店舗には、都条例上のJKビジネス店に当たらない性風俗特殊営業26店舗も含まれています。',
  },
  {
    q: '子どもが働いていたら処罰されますか？',
    a: '条例の罰則の対象は営業者や勧誘した者で、働かされた子どもではありません。神奈川県は保護者向けに「働かされた青少年は被害者です」と案内しています。気づいたら、警察相談専用電話 #9110 や少年相談の窓口に相談してください。',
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

export default function JkBusinessPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'JKビジネスとは', datePublished: '2026-12-15', dateModified: '2026-12-15', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'JKビジネスとは' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">中高生</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">JKビジネスとは？店舗数・規制する条例・危険と相談先</h1>
          <p className="text-g600 text-lg">中高生の子どもを持つ保護者向けに、「JKビジネス」の実態と規制を、警察庁の調査、東京都の条例、警視庁の資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：18歳未満はJKビジネスで働けません。「高収入」「カフェ」のアルバイトでも内容を確かめ、迷ったら警察に相談します</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>実態</strong>：警察庁の調査で、令和7年12月末の店舗数は全国79店舗（前年91店舗）。東京都と大阪府で9割を占めます。</li>
              <li>・<strong>規制</strong>：東京都の条例（平成29年7月施行）は、18歳未満の者を働かせることや客にすること、勧誘することを禁止しています。大阪府・神奈川県も条例で規制しています。</li>
              <li>・<strong>危険</strong>：警察庁は、カフェやコミュなど一見問題のないアルバイトに見えても、児童買春やストーカーの被害にあうケースがあるとしています。</li>
            </ul>
          </div>

          <h2 className="section-title">JKビジネスの形態と店舗数（令和7年12月末）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">形態（警察庁の区分）</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                  <th className="p-3 text-right border-b-2 border-blue">店舗数</th>
                </tr>
              </thead>
              <tbody>
                {forms.map(([k, d, n]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{k}</td>
                    <td className="p-3 text-g700">{d}</td>
                    <td className="p-3 text-right text-g700">{n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">合計79店舗のうち店舗型が49、無店舗型（派遣型）が30です。地域別では東京都54（約7割）、大阪府18（約2割）、福岡県3、神奈川県・青森県・佐賀県・鹿児島県が各1でした。東京都内の店舗型は秋葉原・池袋・新宿の3地区に約7割が集まっています。同伴型（散歩）と接待型（コミュ）は令和7年末の把握数が0ですが、警察庁の検挙事例には「コミュ」で性交などのサービスをさせていた事例も載っています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(NPA_SURVEY, '警察庁「JKビジネス」の営業実態等の調査結果（令和7年12月末）')}・{a(NPA_TAISAKU, '警察庁「JKビジネス」対策')}（{CHECKED}）。東京都の54には、都条例上のJKビジネス店に当たらない性風俗特殊営業26を含みます。</p>

          <h2 className="section-title">東京都の条例で禁止されていること</h2>
          <p className="text-sm text-g700 mb-3">東京都の「特定異性接客営業等の規制に関する条例」（平成29年7月1日施行）は、制服・体操着や「JK」「女子高生」などの表示で18歳未満を連想させ、青少年に関する性的好奇心をそそるおそれのある営業（リフレ・見学・散歩・コミュなど）を「特定異性接客営業」として規制しています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容（要約）</th>
                </tr>
              </thead>
              <tbody>
                {rules.map(([k, v]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800">{k}</td>
                    <td className="p-3 text-g700">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">大阪府は青少年健全育成条例（平成30年7月1日施行の改正）で、神奈川県は青少年保護育成条例の「有害役務提供営業」として、同じように青少年を働かせることや勧誘を禁止しています。罰則や対象の範囲は都道府県ごとに異なります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(REIKI, '東京都例規集「特定異性接客営業等の規制に関する条例」')}・{a(MPD_REG, '警視庁 条例の紹介')}・{a(OSAKA, '大阪府')}・{a(KANAGAWA, '神奈川県')}（{CHECKED}）。罰則は令和7年6月1日施行の改正後の「拘禁刑」の表記です。警視庁掲載の条例PDFには改正前の「懲役」の表記が残っています。</p>

          <h2 className="section-title">どんな被害が起きているか</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・「バイトの面接」とだまされ、わいせつな行為をされた</li>
            <li>・客に好意を持たれ、待ち伏せされるなどのストーカー被害にあった</li>
            <li>・客と散歩中に立ち寄ったカラオケボックスでわいせつな行為をされた</li>
          </ul>
          <p className="text-sm text-g700 mb-3">上は警視庁がチラシで紹介している被害の例です。警視庁は、一部の店舗で「裏オプション」と呼ばれる性的サービスが行われていることが確認されたとしています。政府は毎年4月を「若年層の性暴力被害予防月間」とし、警察庁は進学・就職などで若年層の生活環境が大きく変わる4月にJKビジネスで児童買春などの被害にあうリスクが高まると注意を呼びかけています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(MPD_KIKEN, '警視庁「JKビジネスの危険性」')}・{a(MPD_REG, '警視庁')}・{a(NPA_PAGE, '警察庁「JKビジネス」')}・{a(GEKKAN, '内閣府男女共同参画局「若年層の性暴力被害予防月間」')}（{CHECKED}）</p>

          <h2 className="section-title">家庭でできることと相談先</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>アルバイトの内容を一緒に確かめる</strong>：「カフェ」「撮影」「散歩」「高収入」など、仕事の中身が分からない求人には注意します。SNS での勧誘も条例で禁止されています。</li>
            <li>・<strong>警察相談専用電話 #9110</strong>：都道府県警察の相談窓口につながります（通話料がかかります）。緊急時は110番です。</li>
            <li>・<strong>ヤング・テレホン・コーナー 03-3580-4970</strong>（警視庁）：平日8:30〜20:00、土日9:00〜17:00（祝日・年末年始は休み）。子ども本人のほか、家族や学校関係者も相談できます。</li>
            <li>・<strong>性犯罪被害相談電話 #8103</strong>：24時間受付・通話料無料の全国共通番号です。</li>
          </ul>
          <p className="text-xs text-g400 mb-3">出典：{a(MPD_SOGO, '警視庁 総合相談センター')}・{a(MPD_YOUNG, '警視庁 ヤング・テレホン・コーナー')}・{a(NPA_PAGE, '警察庁')}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">SNS で知り合った相手との間で起きる被害は「<Link href="/knowledge/kodomo-sns-trouble/" className="text-blue underline">子どものSNSトラブル</Link>」、撮影や画像の拡散に関する法律は「<Link href="/knowledge/satsueizai/" className="text-blue underline">撮影罪とは</Link>」「<Link href="/knowledge/revenge-porn/" className="text-blue underline">リベンジポルノとは</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a(MPD_REG, '警視庁')}・{a(NPA_SURVEY, '警察庁')}・{a(KANAGAWA, '神奈川県')}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-sns-trouble/" className="btn-primary">子どものSNSトラブル</Link>
              <Link href="/knowledge/online-grooming/" className="btn-accent">オンライングルーミングとは</Link>
              <Link href="/knowledge/satsueizai/" className="btn-primary">撮影罪とは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
