import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '子どもの性被害に気づくサインと最初の対応｜聞き方の注意・相談先（#8891・#8103・189）と学校段階別の件数を国の資料で確認【2026年12月】',
  description:
    '子どもの性被害に保護者が気づくためのサインと、打ち明けられたときの聞き方、体を洗う前に知っておきたいこと、相談先をこども家庭庁・内閣府の資料で整理しています。警察庁の令和7年統計から学校段階別の件数と被害の場所もまとめています。',
  keywords: ['子供 性被害', '子ども 性被害', 'こどもの性被害', '性被害 サイン 子供', '子供 性被害 相談'],
};

const CHECKED = '2026年12月15日確認';
const PAMPH = 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/72e390fa-db00-44e9-af2e-084e71c76b93/01949a12/20231121_policies_child-safety_efforts_kinkyutaisaku_08.pdf';
const CFA = 'https://www.cfa.go.jp/policies/child-safety/efforts/kinkyutaisaku';
const PAM2 = 'https://www.gender.go.jp/policy/no_violence/seibouryoku/pdf/pamphlet_2023_01.pdf';
const GENDER = 'https://www.gender.go.jp/policy/no_violence/seibouryoku/consult.html';
const GUIDE = 'https://www.mext.go.jp/content/20260326-mxt_kyousei02-000014005-001.pdf';
const NPA = 'https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenhikoujyokyo.pdf';
const NPA8103 = 'https://www.npa.go.jp/higaisya/seihanzai/seihanzai.html';

const signs: string[][] = [
  ['からだ', '頻尿・夜尿、頭痛・腹痛・吐き気などの体調不良、ひとりで眠れない・怖い夢を見る、性器の痛みやかゆみ、食欲不振・過食'],
  ['こころ', 'ふさぎこむ・元気がない、過剰に甘えようとする、集中力の欠如、情緒不安定、周りの人が信じられない'],
  ['行動', '落ち着きのなさ、物を壊す、学力不振、家出などの非行、自傷行為、性的なことを避ける、性的な言動や遊びをする'],
];

const listen: string[][] = [
  ['「話してくれてありがとう」「あなたは悪くないよ」', '「それ本当？」と疑う、否定する'],
  ['話したくないことは無理に聞き出さない', '同じ話を何度も聞く（記憶に影響することがあります）'],
  ['「どういうことがあって、そこに行くことになったの？」', '「なぜ」「どうして」と理由を問いつめる'],
  ['途中で気分が悪くなったら、休んでもいいと伝える', '怒りや動揺をそのまま子どもにぶつける'],
];

const counts: string[][] = [
  ['未就学', '33件', '17件', '89件', '53件'],
  ['小学生', '213件', '186件', '771件', '752件'],
  ['中学生', '925件', '964件', '790件', '855件'],
  ['高校生', '464件', '534件', '984件', '1,056件'],
];

const places: string[][] = [
  ['住宅', '703件', '826件', '1,529件', '40.0%'],
  ['ホテル・旅館（ラブホテル等を含む）', '448件', '43件', '491件', '12.8%'],
  ['自動車内', '84件', '101件', '185件', '4.8%'],
  ['カラオケボックス', '34件', '19件', '53件', '1.4%'],
  ['その他', '319件', '1,250件', '1,569件', '41.0%'],
];

const faqData = [
  {
    q: '子どもが性被害を打ち明けたら、まず何と言えばよいですか？',
    a: 'こども家庭庁・内閣府のパンフレットは「話してくれてありがとう」「あなたは悪くないよ」と伝え、子どもの話を信じて聞くよう案内しています。話したくないことは無理に聞き出さず、なるべく早く専門の相談先に連絡します。',
  },
  {
    q: 'お風呂に入れてもよいですか？',
    a: '被害の直後は、証拠を採取できる場合があります。内閣府のパンフレットは、警察や病院に行く前はなるべくシャワーやお風呂で体を洗わないこと、着ていた衣服や下着は洗わずそのまま持っていくことを勧めています。すでに洗ってしまった場合や、72時間以上たった場合でも相談できます。',
  },
  {
    q: '警察に届けるか決まっていなくても相談できますか？',
    a: '相談できます。性犯罪・性暴力被害者のためのワンストップ支援センター（#8891）では、相談のほか、医療的支援、心理的支援、病院や警察への同行支援、法的支援などを受けられます（支援の内容はセンターによって異なります）。',
  },
  {
    q: '男の子も被害にあいますか？',
    a: 'あいます。こども家庭庁・内閣府のパンフレットは、男の子の被害は「遊び」や「いたずら」と軽く見られることがあるものの、心身の傷は深く、性別を問わず被害にあう可能性があるとしています。',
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

const Table = ({ head, rows }: { head: string[]; rows: string[][] }) => (
  <div className="overflow-x-auto mb-3">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-blue-light">{head.map((h) => (<th key={h} className={th}>{h}</th>))}</tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]} className="border-b border-gray-100 align-top">
            {r.map((c, i) => (<td key={i} className={i === 0 ? 'p-3 font-bold text-g800 min-w-[6rem]' : 'p-3 text-g700'}>{c}</td>))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default function KodomoSeihigaiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '子どもの性被害に気づくサインと最初の対応', datePublished: '2026-12-15', dateModified: '2026-12-15', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '子どもの性被害に気づくサインと最初の対応' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">相談先</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どもの性被害に気づくサインと、打ち明けられたときの最初の対応</h1>
          <p className="text-g600 text-lg">子どもの様子がいつもと違うとき、被害を打ち明けられたときに、保護者が何をすればよいかを国の資料で整理しています（{CHECKED}）。いま危険がある場合は110番に電話してください。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：「話してくれてありがとう」「あなたは悪くないよ」と伝え、聞きすぎずに #8891 か #8103 へ相談します</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>最初の対応</strong>：子どもの話を信じて聞き、くわしい聞き取りは専門の相談先に任せます。繰り返し聞くと、子どもの記憶に影響することがあります。</li>
              <li>・<strong>被害の直後</strong>：なるべく体を洗わず、着ていた服や下着も洗わずに、すぐ相談先へ連絡します。</li>
              <li>・<strong>相談先</strong>：ワンストップ支援センター #8891、警察の性犯罪被害相談電話 #8103、児童相談所 189 があります。</li>
            </ul>
          </div>

          <h2 className="section-title">子どもが見せるサイン</h2>
          <p className="text-sm text-g700 mb-3">子どもは、恥ずかしい、何をされたのか分からない、口止めされているなどの理由で、なかなか被害を打ち明けられません。言葉の代わりに、次のような変化として表れることがあります。</p>
          <Table head={['変化', '例']} rows={signs} />
          <p className="text-sm text-g700 mb-3">これらは別の病気や悩みでも起こる変化です。当てはまるからといって、性被害があったと決めつけることはできません。気になる変化が続くときは、次に紹介する相談先や小児科に相談してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(PAMPH, 'こども家庭庁・内閣府「こどもたちのためにできること」')} 2〜3頁（{CHECKED}）。例は一部を抜粋。決めつけないことと小児科への相談は当サイトの補足です</p>
          <h2 className="section-title">打ち明けられたときの聞き方</h2>
          <Table head={['心がけたいこと', '避けたいこと']} rows={listen} />
          <p className="text-sm text-g700 mb-3">文部科学省の教職員向けの手引きは、最初の段階では「誰に何をされたか」を聞き取り、くわしい内容は無理に聞きすぎないよう求めています。だれに話してよいかも、子ども本人に確かめます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(PAMPH, '「こどもたちのためにできること」')} 3頁、{a(PAM2, '内閣府「あなたは悪くない」')}、{a(GUIDE, '文部科学省「生命（いのち）の安全教育」指導の手引き')} 4頁（{CHECKED}）</p>
          <h2 className="section-title">被害の直後にすること</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>安全を確保する</strong>：子どもを安全な場所に移し、同意を得てから、体に傷などがないか確認します。</li>
            <li>・<strong>体や服を洗わない</strong>：警察や病院に行く前は、なるべくシャワーやお風呂を避けます。着ていた衣服・下着も洗わずに残します。</li>
            <li>・<strong>すぐに相談先へ連絡する</strong>：緊急避妊薬の処方、感染症の検査、証拠の採取などで、医療機関の受診が必要になる場合があります。緊急避妊薬は、被害から72時間以内の服用が目安です。</li>
            <li>・<strong>飲食物も残す</strong>：薬が入っていたおそれがあるときは、飲み残しや食べ残し、食器を洗わずに残し、早めに検査を受けます。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">時間がたっていても、洗ってしまった後でも、相談をあきらめる必要はありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(PAMPH, '「こどもたちのためにできること」')} 3頁、{a(PAM2, '内閣府「あなたは悪くない」')}（{CHECKED}）</p>
          <h2 className="section-title">相談先</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>ワンストップ支援センター #8891</strong>：最寄りのセンターにつながります。相談、医療的・心理的・法的な支援、病院や警察への同行などを行っています。</li>
            <li>・<strong>性犯罪被害相談電話 #8103</strong>：発信した地域を管轄する都道府県警察の窓口につながります。</li>
            <li>・<strong>児童相談所 189</strong>：家庭内の被害が心配なときも相談できます。</li>
            <li>・<strong>Cure time（キュアタイム）</strong>：チャットで匿名の相談ができます。年齢や性別は問いません。毎日17時〜21時です。</li>
            <li>・<strong>緊急のとき</strong>：110番に電話してください。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a(GENDER, '内閣府 #8891')}、{a(NPA8103, '警察庁 #8103')}、{a(GUIDE, '文部科学省 指導の手引き')} 6頁、{a(CFA, 'こども家庭庁 こども性暴力防止に向けた総合的な対策')}（{CHECKED}）</p>
          <h2 className="section-title">学校段階別の被害件数（警察庁）</h2>
          <Table head={['区分', '不同意性交等 令和6年', '同 令和7年', '不同意わいせつ 令和6年', '同 令和7年']} rows={counts} />
          <p className="text-sm text-g700 mb-3">未就学と小学生は2つの罪種とも前年より減り、中学生と高校生は増えました。これは警察が把握した件数のため、届け出のない被害は含まれていません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(NPA, '警察庁「令和7年における少年非行及び子供の性被害の状況」')} 24頁 参考資料1（{CHECKED}）。被害認知件数。20歳未満の大学生・有職少年などは省いています</p>
          <h2 className="section-title">被害の場所（警察庁 令和7年の検挙分）</h2>
          <Table head={['場所', '不同意性交等', '不同意わいせつ', '合計', '割合']} rows={places} />
          <p className="text-sm text-g700 mb-3">児童（18歳未満）が主な被害者になった不同意性交等・不同意わいせつでは、3,827件のうち1,529件が住宅で起きています。外出先の見守りだけでなく、家や知り合いの家での出来事も話しやすい関係づくりが大切です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(NPA, '警察庁 同資料')} 17頁（{CHECKED}）。割合とホテル・旅館の合算は当サイト計算。四捨五入のため合計は100%にならない場合があります</p>
          <h2 className="section-title">ふだんから伝えておきたいこと</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・水着で隠れる部分は、見せない・触らせない。相手の大切な所も、見ない・触らない。</li>
            <li>・イヤな触られ方をされそうなときは「イヤだ」「やめて」と言ってもいい。</li>
            <li>・イヤなことをされたら、すぐに大人に相談する。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">加害者は知らない人とは限りません。先生やコーチ、親せき、友だち、ネットで知り合った相手からの被害もあります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(PAMPH, '「こどもたちのためにできること」')} 2〜3頁（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">年齢別の教え方は「<Link href="/knowledge/private-zone/" className="text-blue underline">プライベートゾーンとは</Link>」、SNSで近づく手口は「<Link href="/knowledge/online-grooming/" className="text-blue underline">オンライングルーミングとは</Link>」、写真を送ってしまったときは「<Link href="/knowledge/jigadori-higai/" className="text-blue underline">自画撮り被害とは</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a(PAMPH, 'こども家庭庁・内閣府')}・{a(PAM2, '内閣府男女共同参画局')}・{a(GENDER, '#8891')}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/private-zone/" className="btn-primary">プライベートゾーンとは</Link>
              <Link href="/knowledge/online-grooming/" className="btn-accent">オンライングルーミングとは</Link>
              <Link href="/knowledge/nihonban-dbs/" className="btn-primary">日本版DBSとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
