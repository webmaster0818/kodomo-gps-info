import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '子どものSNSトラブル｜被害児童1,566人の内訳（学年・きっかけの投稿・フィルタリング）を警察庁の令和7年統計で整理【2026年12月】',
  description:
    '警察庁「令和7年における少年非行及び子供の性被害の状況」をもとに、SNSに起因する事犯の被害児童数を罪種別・学年別に整理しています。最初に投稿したのが子ども本人だった割合、投稿内容、フィルタリングの利用状況と、総務省の資料が示す対策も紹介しています。',
  keywords: ['子供 SNS トラブル', 'SNS 被害 子供', 'SNSに起因する事犯 被害児童数', '子供 SNS 危険', '中学生 SNS トラブル'],
};

const CHECKED = '2026年12月3日確認';

const NPA_LIST = 'https://www.npa.go.jp/publications/statistics/safetylife/syonen.html';
const NPA_REPORT = 'https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenhikoujyokyo.pdf';
const NPA_PR = 'https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenkohosiryo.pdf';
const NPA_NOCP = 'https://www.npa.go.jp/policy_area/no_cp/';
const SOUMU_03 = 'https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case03.html';
const SOUMU_17 = 'https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case17.html';
const SOUMU_19 = 'https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case19.html';
const SOUMU_REF09 = 'https://www.soumu.go.jp/use_the_internet_wisely/trouble/reference/reference09.html';

type Row = { label: string; r6: string; r7: string };
const byCrime: Row[] = [
  { label: '児童ポルノ（児童買春・児童ポルノ禁止法）', r6: '414', r7: '426' },
  { label: '青少年保護育成条例違反', r6: '345', r7: '300' },
  { label: '不同意性交等', r6: '287', r7: '329' },
  { label: '不同意わいせつ', r6: '102', r7: '185' },
  { label: '児童買春', r6: '174', r7: '128' },
  { label: '略取誘拐', r6: '66', r7: '79' },
  { label: '面会要求等', r6: '49', r7: '56' },
  { label: '性的姿態撮影等処罰法違反', r6: '40', r7: '42' },
  { label: 'その他（児童福祉法違反・殺人・強盗・逮捕監禁）', r6: '9', r7: '21' },
  { label: '総数', r6: '1,486', r7: '1,566' },
];

type Grade = { label: string; r6: string; r7: string; share: string };
const byGrade: Grade[] = [
  { label: '小学生', r6: '136', r7: '167', share: '10.7%' },
  { label: '中学生', r6: '715', r7: '758', share: '48.4%' },
  { label: '高校生', r6: '582', r7: '579', share: '37.0%' },
  { label: 'その他', r6: '53', r7: '62', share: '4.0%' },
];

type Post = { label: string; n: string; share: string };
const posts: Post[] = [
  { label: 'プロフィールのみ', n: '210', share: '18.1%' },
  { label: '日常生活', n: '173', share: '14.9%' },
  { label: '援助交際募集', n: '150', share: '12.9%' },
  { label: '趣味・嗜好', n: '131', share: '11.3%' },
  { label: '友達募集', n: '129', share: '11.1%' },
  { label: '出会い目的', n: '87', share: '7.5%' },
  { label: '自画撮り', n: '69', share: '5.9%' },
  { label: '家出', n: '30', share: '2.6%' },
  { label: '悩み相談', n: '17', share: '1.5%' },
  { label: 'ゲーム配信', n: '4', share: '0.3%' },
  { label: '不明・その他', n: '162', share: '13.9%' },
];

const faqData = [
  {
    q: 'SNSがきっかけで被害にあう子どもはどのくらいいますか？',
    a: '警察庁の統計では、SNSに起因する事犯の被害児童は令和7年に1,566人で、前年の1,486人から80人（5.4％）増えました。ここでいう「SNSに起因する事犯」は、SNSを通じて面識のない被疑者と知り合い、交際や知人関係に発展する前に被害にあったもので、オンラインゲームを含みます。',
  },
  {
    q: '小学生も被害にあっていますか？',
    a: '令和7年の被害児童1,566人のうち、小学生は167人（10.7％）で、前年の136人から31人増えました。最も多いのは中学生の758人（48.4％）、次いで高校生の579人（37.0％）です。',
  },
  {
    q: '被害のきっかけになった投稿はどのようなものですか？',
    a: '令和7年の統計では、最初に投稿したのが被害児童だった事例が1,162人（74.2％）でした。その投稿内容は「プロフィールのみ」18.1％、「日常生活」14.9％、「趣味・嗜好」11.3％、「友達募集」11.1％などで、出会いや交際を目的としない投稿も多く含まれています。',
  },
  {
    q: 'フィルタリングを使っていれば被害を防げますか？',
    a: '警察庁の統計では、フィルタリングの利用の有無が分かった被害児童771人のうち、利用していたのは83人で、688人（約89％）は利用していませんでした。フィルタリングを使っていても被害にあった子どもはいるため、フィルタリングだけで防げるとはいえませんが、設定の見直しは対策の一つになります。',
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

const th = 'p-3 text-left border-b-2 border-blue';

export default function KodomoSnsTroublePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '子どものSNSトラブル｜被害児童数と内訳（警察庁 令和7年統計）', datePublished: '2026-12-03', dateModified: '2026-12-03', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '子どものSNSトラブル' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">SNSの被害</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どものSNSトラブル｜被害児童数と内訳（警察庁 令和7年統計）</h1>
          <p className="text-g600 text-lg">SNSをきっかけに子どもが犯罪の被害にあった件数と、その学年・きっかけになった投稿・フィルタリングの利用状況を、警察庁の統計（令和7年・確定値）で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：令和7年の被害児童は1,566人。4人に3人は子ども本人の投稿がきっかけです</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>人数</strong>：SNSに起因する事犯の被害児童は1,566人（前年比＋80人）。中学生が48.4％で最も多く、小学生も167人います。</li>
              <li>・<strong>きっかけ</strong>：最初に投稿したのが被害児童だった事例が74.2％。投稿内容は「プロフィールのみ」「日常生活」「趣味・嗜好」など、普段の投稿が多くを占めます。</li>
              <li>・<strong>フィルタリング</strong>：利用の有無が分かった被害児童771人のうち、688人は利用していませんでした。</li>
            </ul>
          </div>

          <h2 className="section-title">罪種別の被害児童数（令和6年・令和7年）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>罪種</th>
                  <th className={th}>令和6年</th>
                  <th className={th}>令和7年</th>
                </tr>
              </thead>
              <tbody>
                {byCrime.map((r) => (
                  <tr key={r.label} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{r.label}</td>
                    <td className="p-3 text-g700">{r.r6}人</td>
                    <td className="p-3 text-g700">{r.r7}人</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">不同意性交等・不同意わいせつ・略取誘拐などの「重要犯罪等」は、令和7年に598人で前年の458人から140人（30.6％）増えました。一方、児童買春と青少年保護育成条例違反は減っています。なお、不同意性交等と不同意わいせつは令和5年7月12日以前は強制性交等・強制わいせつだったため、警察庁は令和5年以前と単純に比べられないとしています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(NPA_REPORT, '警察庁「令和7年における少年非行及び子供の性被害の状況」')}第5「SNSに起因する事犯」1 被害児童数（{a(NPA_LIST, '掲載ページ')}・{CHECKED}）。「その他」は児童福祉法違反（令和6年6人・令和7年16人）、殺人（1人・4人）、強盗（1人・1人）、逮捕監禁（1人・0人）を当サイトで合算した値です。SNSにはオンラインゲームを含み、届出のある出会い系サイトを除きます。</p>

          <h2 className="section-title">学年別の被害児童数</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>学職</th>
                  <th className={th}>令和6年</th>
                  <th className={th}>令和7年</th>
                  <th className={th}>令和7年の構成比</th>
                </tr>
              </thead>
              <tbody>
                {byGrade.map((r) => (
                  <tr key={r.label} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{r.label}</td>
                    <td className="p-3 text-g700">{r.r6}人</td>
                    <td className="p-3 text-g700">{r.r7}人</td>
                    <td className="p-3 text-g700">{r.share}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">小学生の被害は平成28年の43人から令和7年の167人まで増えています。警察庁の広報資料は、令和7年の小学生の被害について、年齢別では11歳、罪種別では不同意わいせつが最も多く、男児の被害も7人あったとしています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(NPA_REPORT, '警察庁 同資料')}第5の4「被害児童の学職別」、{a(NPA_PR, '広報資料')}（{CHECKED}）</p>

          <h2 className="section-title">被害のきっかけになった投稿</h2>
          <p className="text-sm text-g700 mb-3">令和7年の被害児童1,566人のうち、最初に投稿したのは被害児童が1,162人（74.2％）、被疑者が239人（15.3％）、該当なしが107人（6.8％）、不明が58人（3.7％）でした。被害児童が最初に投稿した1,162人の投稿内容は次のとおりです。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>投稿内容</th>
                  <th className={th}>人数</th>
                  <th className={th}>構成比</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((r) => (
                  <tr key={r.label} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{r.label}</td>
                    <td className="p-3 text-g700">{r.n}人</td>
                    <td className="p-3 text-g700">{r.share}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">「プロフィールのみ」「日常生活」「趣味・嗜好」「友達募集」を合わせると643人・55.3％（当サイトで合算）になり、出会いを目的としない普段の投稿から相手とつながった事例が半数を超えています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(NPA_REPORT, '警察庁 同資料')}第5の5「最初に投稿した者と投稿内容の内訳（令和７年）」（{CHECKED}）</p>

          <h2 className="section-title">フィルタリングの利用状況</h2>
          <p className="text-sm text-g700 mb-3">令和7年の被害児童のうち、フィルタリングの利用の有無が分かった771人では、「利用あり」が83人、「利用なし」が688人でした（利用なしの割合は当サイトで計算すると約89％）。被害児童が使っていた手段は、1,566人のうち1,529人がスマートフォンです。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(NPA_REPORT, '警察庁 同資料')}第5の2「被害児童のアクセス手段」・3「被害児童のフィルタリング利用状況」（{CHECKED}）。携帯会社のフィルタリングの内容は「<Link href="/knowledge/anshin-filter/" className="text-blue underline">あんしんフィルターとは</Link>」で比較しています。</p>

          <h2 className="section-title">国の資料が示す対策</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>ネットだけで知り合った人とは会わない</strong>：総務省「インターネットトラブル事例集」は、優しい人でも実際に会わないこと、DMなど個人的なやり取りをしないことを挙げ、悩みはまず直接知っている人や専門の相談窓口に相談するよう勧めています（{a(SOUMU_03, '事例3')}）。</li>
            <li>・<strong>個人が特定できる情報を出さない</strong>：写真に写り込んだものや訪れた店・地域から生活範囲が推測されることがあるため、投稿前に確認し、鍵アカウントなどで閲覧範囲を限る方法を示しています（{a(SOUMU_17, '事例17')}）。</li>
            <li>・<strong>「パパ活」「お小遣い稼ぎ」の誘いに乗らない</strong>：言い方が変わっても援助交際と危険性は同じで、児童買春・誘拐・ストーカー・恐喝などの被害につながるとしています（{a(SOUMU_19, '事例19')}）。</li>
            <li>・<strong>顔写真の加工被害にも注意する</strong>：生成AIで顔写真を性的な画像に加工される被害があるため、SNSに安易に自分や友人の顔写真を載せないこと、加工された画像で脅されてもお金を払わず大人に相談することを挙げています（{a(SOUMU_REF09, '特集「あなたの卒アル写真が狙われる?!」')}）。警察庁によると、生成AI等で児童の性的画像を作った事案は令和7年に114件把握され、行為者は同級生・同じ学校の者が65件でした（{a(NPA_PR, '広報資料')} トピックス④）。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">（{CHECKED}）。写真の投稿で気をつける点は「<Link href="/knowledge/kodomo-shashin-sns/" className="text-blue underline">子どもの写真をSNSに載せるときの注意点</Link>」で整理しています。</p>

          <h2 className="section-title">困ったときの相談先</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>警察庁「なくそう、子供の性被害。」</strong>：子どもの性被害の現状、政府の取組、関係統計を掲載しています。{a(NPA_NOCP, '公式ページ')}</li>
            <li>・<strong>違法・有害情報相談センター</strong>：自分の写真が許可なく掲載された場合の削除の方法など、ネット上のトラブルへの対応を助言する総務省の委託事業です。{a('https://www.ihaho.jp/', '公式ページ')}</li>
            <li>・<strong>子供のSOSの相談窓口（文部科学省）</strong>：子ども向けの相談窓口をまとめた文部科学省のページです。{a('https://www.mext.go.jp/a_menu/shotou/seitoshidou/06112210.htm', '公式ページ')}</li>
          </ul>
          <p className="text-xs text-g400 mb-8">（{CHECKED}）。差し迫った危険があるときは110番に通報してください。</p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              家庭でのルールづくりは「<Link href="/knowledge/kodomo-smartphone-rule/" className="text-blue underline">子どものスマホのルール</Link>」、LINE の友だち追加やメッセージの制限は「<Link href="/knowledge/line-kodomo-seigen/" className="text-blue underline">LINEを子ども向けに制限する設定</Link>」で整理しています。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の警察庁・総務省の資料（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-shashin-sns/" className="btn-primary">子どもの写真とSNS</Link>
              <Link href="/knowledge/anshin-filter/" className="btn-accent">あんしんフィルターとは</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-primary">子どものスマホのルール</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
