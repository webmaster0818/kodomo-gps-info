import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '引き渡し訓練とは｜学校が保護者に子どもを引き渡す基準（震度5弱など）・引き渡しカード・実施率を文部科学省の資料で確認【2026年12月】',
  description:
    '学校の引き渡し訓練について、文部科学省の手引にある引き渡しの判断基準・ルールの例、引き渡しカード、東日本大震災の教訓、学校種別の実施率（令和5年度）と、自治体の基準の例、保護者が準備することをまとめています。',
  keywords: ['引き渡し訓練', '引き渡し訓練 とは', '引き渡しカード', '学校 引き渡し 震度5弱', '災害時 子供 引き取り'],
};

const CHECKED = '2026年12月1日確認';
const TEBIKI_JISHIN = 'https://www.mext.go.jp/a_menu/kenko/anzen/__icsFiles/afieldfile/2018/12/04/1323513_01.pdf';
const TEBIKI_KIKI = 'https://www.mext.go.jp/a_menu/kenko/anzen/__icsFiles/afieldfile/2019/05/07/1401870_01.pdf';
const SURVEY = 'https://anzenkyouiku.mext.go.jp/report-gakkouanzen/data/r05/ope_dev05-3.pdf';
const SURVEY_SUM = 'https://www.mext.go.jp/content/20241220-mxt_kyousei02-000039322_5.pdf';
const KAWAGOE = 'https://www.city.kawagoe.saitama.jp/_res/projects/default_project/_page_/001/021/857/hikiwatashi.pdf';
const OTA = 'https://www.city.ota.tokyo.jp/kyouiku/tekisei/gakko_bousai.files/guideline.pdf';

const rate = [
  { k: '小学校', t: '74.8%', r: '95.3%' },
  { k: '幼稚園', t: '59.9%', r: '89.2%' },
  { k: '義務教育学校', t: '58.3%', r: '90.4%' },
  { k: '特別支援学校', t: '51.2%', r: '87.9%' },
  { k: '幼稚園型認定こども園', t: '46.2%', r: '85.0%' },
  { k: '中学校', t: '24.1%', r: '75.3%' },
  { k: '高等学校', t: '1.5%', r: '50.5%' },
  { k: '全体', t: '50.9%', r: '84.1%' },
];

const faqData = [
  {
    q: '引き渡し訓練とは何ですか？',
    a: '大きな地震などのときに、学校が子どもをすぐに下校させず、保護者（または事前に登録した人）が迎えに来るまで学校で預かり、確認したうえで引き渡す手順を、保護者と一緒に練習する訓練です。文部科学省の「学校防災マニュアル（地震・津波災害）作成の手引き」は、引き渡し方法を確立し、実際に保護者とともに訓練することを例に挙げています（2026年12月1日確認）。',
  },
  {
    q: '震度いくつで引き渡しになりますか？',
    a: '基準は自治体や学校ごとに決められています。文部科学省の手引きでは、学校を含む地域の震度が5弱以上なら保護者が引き取りに来るまで学校に待機させる、震度4以下なら原則として下校させる、というルールを「例」として示しています。例えば川越市教育委員会は、市内で震度5弱以上の地震が発生した場合は保護者への引き渡しを実施するとしています。お子さまの学校の基準は、学校からの配布物でご確認ください。',
  },
  {
    q: '親以外でも引き取れますか？',
    a: '多くの学校では、事前に引き渡しカード等に登録した人だけに引き渡します。文部科学省の手引きは、保護者が引き取りに来られない場合の代理者を登録し、それ以外には引き渡さないことを保護者と確認しておく例を示しています。大田区教育委員会のガイドラインでは、事前に保護者の了解を得ていれば、中学生による小学生の弟や妹の引き取りも可能としています。',
  },
  {
    q: '引き渡し訓練はどのくらいの学校で行われていますか？',
    a: '文部科学省の令和5年度実績の調査では、引き渡し訓練を実施している学校は全体の50.9％で、小学校は74.8％、中学校は24.1％、高等学校は1.5％でした。引き渡し方法等について保護者と手順等を決めている学校は全体の84.1％（小学校95.3％）です。',
  },
  {
    q: '迎えに行く途中が危険なときはどうすればよいですか？',
    a: '文部科学省の手引は、引き渡しの判断基準の例に「引渡す保護者にも危険が及ばないか」を挙げ、津波など限られた時間で対応が迫られる場合は、児童生徒等を引き渡さず、保護者と共に学校に留まることや避難行動を促す対応も必要としています。川越市教育委員会も、保護者自身の安全を第一にするよう呼びかけています。',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const th = 'p-3 text-left border-b-2 border-blue';
const td = 'p-3 text-g700';
const a = 'text-blue underline';

export default function HikiwatashiKunrenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '引き渡し訓練とは', datePublished: '2026-12-01', dateModified: '2026-12-01', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '引き渡し訓練とは' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">防災</span>
            <span className="tag-pill bg-orange text-white">学校</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">引き渡し訓練とは：学校が子どもを保護者に引き渡す基準と、家庭で準備すること</h1>
          <p className="text-g600 text-lg">災害時に学校が子どもを保護者へ引き渡す考え方と訓練の実施状況を、文部科学省の手引・調査と教育委員会の公開資料で確認しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：大きな地震では「迎えに来るまで学校で預かる」が基本の例です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>基準の例</strong>：文部科学省の手引きは、震度5弱以上なら保護者が来るまで学校で待機、震度4以下なら原則下校、という例を示しています（実際の基準は学校・自治体ごと）。</li>
              <li>・<strong>引き渡しカード</strong>：引き取る人を事前に登録し、カードの照合で本人確認をします。</li>
              <li>・<strong>実施率</strong>：引き渡し訓練を行っている小学校は74.8％、中学校は24.1％です（令和5年度実績）。</li>
            </ul>
          </div>

          <h2 className="section-title">文部科学省の手引にある引き渡しの考え方</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>項目</th>
                  <th className={th}>手引の記載（要約）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">ルールの例</td>
                  <td className={td}>学校を含む地域の震度5弱以上：時間がかかっても保護者が引き取りに来るまで学校で保護。震度4以下：原則下校（保護者が帰宅困難になる見込みで事前の届けがある子は学校で待機）。「あくまでも例」で、学校周辺の環境に応じて設定するとされています。</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">判断基準の例</td>
                  <td className={td}>通学路に被害が発生していないか／地域の被害が拡大するおそれがないか／下校の時間帯に危険が迫ってこないか／引渡す保護者にも危険が及ばないか</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">引き渡しカード</td>
                  <td className={td}>年度初めに緊急時引渡しカードに引渡し者を登録。保護者が持参したカードと学校保管のカードを照合して、保護者または代理人であることを確認します。</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">津波などの場合</td>
                  <td className={td}>限られた時間での対応が迫られる場合は、引き渡さずに保護者と共に学校に留まることや避難行動を促す対応も必要とされています。</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">連絡手段</td>
                  <td className={td}>通信網が途絶した場合に備え、災害用伝言ダイヤルやインターネット掲示板など、固定電話以外の連絡方法を挙げています。</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={TEBIKI_JISHIN} target="_blank" rel="noopener noreferrer" className={a}>文部科学省「学校防災マニュアル（地震・津波災害）作成の手引き」（平成24年3月）</a> p.11・17・26・27、<a href={TEBIKI_KIKI} target="_blank" rel="noopener noreferrer" className={a}>「学校の危機管理マニュアル作成の手引」（平成30年2月）</a> p.50・51（{CHECKED}）。表の右列は当サイトで要約しています。
          </p>

          <h2 className="section-title">東日本大震災の教訓</h2>
          <p className="text-sm text-g700 mb-3">
            文部科学省の手引きに再掲されている有識者会議の中間とりまとめ（平成23年9月）は、「津波による被害を受けた地域では、保護者に引渡し後、犠牲になった児童生徒等の例や教職員が引渡しに対応することで、他の児童生徒等の安全確保に当たることができなくなった例があった」と記しています。引き渡しは「迎えに来た人に渡せば終わり」ではなく、その後の移動の安全も含めて判断するものとされています。
          </p>
          <p className="text-xs text-g400 mb-8">出典：<a href={TEBIKI_JISHIN} target="_blank" rel="noopener noreferrer" className={a}>学校防災マニュアル（地震・津波災害）作成の手引き</a> 参考資料（{CHECKED}）</p>

          <h2 className="section-title">引き渡し訓練の実施率（学校種別・令和5年度実績）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>学校種</th>
                  <th className={th}>引き渡し訓練を実施</th>
                  <th className={th}>引き渡し方法等の手順を保護者と決めている</th>
                </tr>
              </thead>
              <tbody>
                {rate.map((r) => (
                  <tr key={r.k} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{r.k}</td>
                    <td className={td}>{r.t}</td>
                    <td className={td}>{r.r}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={SURVEY} target="_blank" rel="noopener noreferrer" className={a}>文部科学省「学校安全の推進に関する計画に係る取組状況調査（令和5年度実績）」</a> 表39-1・表42-1（調査対象38,171校・{CHECKED}）。引き渡し訓練の実施率（全体）は前回（令和3年度実績）の46.3％から50.9％に上がっています（<a href={SURVEY_SUM} target="_blank" rel="noopener noreferrer" className={a}>同調査 概要</a>）。学校種による差の理由は、調査では示されていません。
          </p>

          <h2 className="section-title">教育委員会の基準の例</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>川越市教育委員会</strong>：市内で震度5弱以上の地震が発生した場合は、学校からの連絡がなくても保護者への引き渡しを実施。保護者が学校に到着するまで、児童生徒は学校で預かります。市内が震度4でも市外で震度5弱以上なら学校に留め置き、下校方法を判断します。</li>
            <li>・<strong>大田区教育委員会</strong>：区内で震度5弱以上の場合、小学校は保護者による引き取り下校とし、保護者が来るまで学校に留め置きます。事前に保護者の了解があれば、中学生による小学生の弟や妹の引き取りも可能としています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={KAWAGOE} target="_blank" rel="noopener noreferrer" className={a}>川越市教育委員会「大地震が起きたら」（PDF）</a>・<a href={OTA} target="_blank" rel="noopener noreferrer" className={a}>大田区教育委員会「自然災害への初期対応に関する大田区立学校のガイドライン」（PDF）</a>（{CHECKED}）
          </p>

          <h2 className="section-title">家庭で準備すること</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>引き取る人を登録・更新する</strong>：保護者が迎えに行けない日のために代理の人を登録し、勤務先や連絡先が変わったら学校に届けます。</li>
            <li>・<strong>学校の基準を確認する</strong>：震度いくつで引き渡しになるか、学校から連絡がなくても迎えに行くのかを、配布物で確かめておきます。</li>
            <li>・<strong>連絡がつかないときの方法を決める</strong>：<Link href="/knowledge/saigai-dengon-dial-171/" className={a}>災害用伝言ダイヤル171</Link>など、電話がつながらないときの方法を家族で決めておきます。</li>
            <li>・<strong>迎えに行く道順と手段を考えておく</strong>：宮城県が掲載している大崎市立古川第五小学校の実践事例のように、地域が危険な状態であることを想定して、保護者に徒歩や自転車での迎えを求める学校もあります（<a href="https://www.pref.miyagi.jp/documents/37560/jirei10-1.pdf" target="_blank" rel="noopener noreferrer" className={a}>宮城県掲載資料（PDF）</a>）。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">上記は文部科学省の手引と各教育委員会の資料をもとに当サイトで整理したものです（{CHECKED}）。</p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              子ども用GPS端末は、登下校中に災害が起きたときに子どもの居場所を確認する手段の一つですが、災害時は通信が混み合い、位置の更新が遅れることがあります。学校に持ち込めるかどうかは「<Link href="/knowledge/school-rules/" className={a}>小学校のGPS持ち込みルール</Link>」をご覧ください。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の文部科学省・川越市教育委員会・大田区教育委員会の資料（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/saigai-dengon-dial-171/" className="btn-primary">災害用伝言ダイヤル171</Link>
              <Link href="/knowledge/school-rules/" className="btn-accent">学校のGPS持ち込みルール</Link>
              <Link href="/knowledge/commute-safety/" className="btn-primary">通学路の安全対策</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
