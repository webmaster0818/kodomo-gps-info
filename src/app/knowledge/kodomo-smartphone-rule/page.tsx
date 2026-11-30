import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '子どものスマホのルール｜家庭で決めている割合・ルールの内容（小・中・高校生別）と国のルール記入シートを紹介【2026年11月】',
  description:
    'こども家庭庁の令和7年度調査をもとに、家庭でスマホ・ネットのルールを決めている割合と、決めているルールの内容を小学生・中学生・高校生別に整理しています。国のリーフレットのルール記入用シートと、総務省が勧める決め方も紹介しています。',
  keywords: ['子供 スマホ ルール', 'スマホ ルール 小学生', 'スマホ ルール 中学生', '家庭 スマホ ルール 例', 'スマホ 約束 シート'],
};

const CHECKED = '2026年11月30日確認';

const SURVEY = 'https://www.cfa.go.jp/policies/youth-kankyou/internet_research/results-etc/r07';
const REPORT = 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf';

type HasRule = { level: string; child: string; parent: string };
const hasRule: HasRule[] = [
  { level: '小学生', child: '83.8%', parent: '88.4%' },
  { level: '中学生', child: '74.5%', parent: '81.9%' },
  { level: '高校生', child: '44.3%', parent: '58.3%' },
  { level: '全体', child: '67.2%', parent: '75.9%' },
];

type Kind = { rule: string; all: string; e: string; j: string; h: string };
const kinds: Kind[] = [
  { rule: '利用する時間', all: '70.9%', e: '86.6%', j: '75.6%', h: '43.3%' },
  { rule: '利用する場所', all: '34.0%', e: '46.6%', j: '34.2%', h: '18.0%' },
  { rule: 'ゲームやアプリの利用料金の上限や課金の利用方法', all: '57.8%', e: '50.9%', j: '60.7%', h: '61.9%' },
];

const faqData = [
  {
    q: '子どものスマホのルールを決めている家庭はどのくらいありますか？',
    a: 'こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」では、インターネットを使っている青少年の67.2％が「ルールを決めている」と回答しています。保護者の回答では75.9％で、保護者の方が8.7ポイント多くなっています。学校段階別の青少年の回答は、小学生83.8％、中学生74.5％、高校生44.3％です。',
  },
  {
    q: 'どんなルールを決める家庭が多いですか？',
    a: '同じ調査の保護者の回答では、「利用する時間」が70.9％で最も多く、次いで「困ったときにはすぐに保護者に相談する」63.7％、「ゲームやアプリの利用料金の上限や課金の利用方法」57.8％、「利用するサイトやアプリの内容」55.4％でした。',
  },
  {
    q: 'ルールを書き込める用紙はありますか？',
    a: 'こども家庭庁が「リーフレット（ルール記入用）」をPDFで公開しています。東京都の「ファミリeルール」でも、子どもが宣言する形式のシートを含む事例集が公開されています（2018年までの資料）。',
  },
  {
    q: 'ルールを決めると利用時間は短くなりますか？',
    a: '同じ調査では、家庭のルールが「ある」と答えた青少年の平均利用時間は299.8分、「ない」と答えた青少年は386.1分でした。ただし、これは回答を分けて集計した結果で、ルールが利用時間を短くしたという因果関係を示すものではありません。',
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

export default function KodomoSmartphoneRulePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '子どものスマホのルール｜家庭で決めている割合とルールの内容', datePublished: '2026-11-30', dateModified: '2026-11-30', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '子どものスマホのルール' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">家庭のルール</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どものスマホのルール｜家庭で決めている割合とルールの内容</h1>
          <p className="text-g600 text-lg">家庭でのスマホ・インターネットのルールについて、こども家庭庁の令和7年度調査の数値と、国が公開している資料をもとに整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：最も多いルールは「利用する時間」。学年が上がるほどルールのある家庭は減ります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>決めている割合</strong>：青少年の回答で小学生83.8％、中学生74.5％、高校生44.3％です。</li>
              <li>・<strong>多いルール</strong>：保護者の回答で「利用する時間」70.9％、「困ったときにはすぐに保護者に相談する」63.7％、「課金の上限や方法」57.8％です。</li>
              <li>・<strong>決め方</strong>：総務省は、家族で話し合って決め、目につくところに掲げ、窮屈になったら話し合って再調整する方法を勧めています。</li>
            </ul>
          </div>

          <h2 className="section-title">ルールを決めている割合（学校段階別）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">学校段階</th>
                  <th className="p-3 text-left border-b-2 border-blue">青少年の回答</th>
                  <th className="p-3 text-left border-b-2 border-blue">保護者の回答</th>
                </tr>
              </thead>
              <tbody>
                {hasRule.map((r) => (
                  <tr key={r.level} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{r.level}</td>
                    <td className="p-3 text-g700">{r.child}</td>
                    <td className="p-3 text-g700">{r.parent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a(SURVEY, 'こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」')}{a(REPORT, '報告書')}（青少年：図表2-1-2-1a-1、保護者：図表2-2-1-4a-1）（{CHECKED}）。インターネットを利用している青少年3,030人、こどもがインターネットを利用していると回答した保護者3,127人の回答です。保護者の回答は青少年の回答より8.7ポイント多く、差は高校生で最も大きくなっています。</p>

          <h2 className="section-title">決めているルールの内容（保護者の回答）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">ルール</th>
                  <th className="p-3 text-left border-b-2 border-blue">全体</th>
                  <th className="p-3 text-left border-b-2 border-blue">小学生</th>
                  <th className="p-3 text-left border-b-2 border-blue">中学生</th>
                  <th className="p-3 text-left border-b-2 border-blue">高校生</th>
                </tr>
              </thead>
              <tbody>
                {kinds.map((k) => (
                  <tr key={k.rule} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{k.rule}</td>
                    <td className="p-3 text-g700">{k.all}</td>
                    <td className="p-3 text-g700">{k.e}</td>
                    <td className="p-3 text-g700">{k.j}</td>
                    <td className="p-3 text-g700">{k.h}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">全体ではこのほか、「困ったときにはすぐに保護者に相談する」63.7％、「利用するサイトやアプリの内容」55.4％、「送信・投稿する内容」42.9％となっています。時間と場所のルールは小学生で多く、課金のルールは高校生で多いという違いがあります。</p>
          <p className="text-sm text-g700 mb-3">青少年の回答では、「利用する時間」73.5％、「困ったときにはすぐに保護者に相談する」52.4％、「ゲームやアプリの利用料金の上限や課金の利用方法」47.2％、「利用するサイトやアプリの内容」44.7％、「利用者情報が漏れないようにしている」34.1％、「利用する場所」28.2％の順でした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(REPORT, 'こども家庭庁 令和7年度調査 報告書')}（保護者：図表2-2-1-4b-1、ルールを決めている保護者2,372人／青少年：図表2-1-2-1b-1、2,036人）（{CHECKED}）</p>

          <h2 className="section-title">国の資料が勧めるルールの決め方</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>家族で話し合って決める</strong>：こども家庭庁のリーフレット（令和8年1月版）は「話し合ってルールを作ろう！」と呼びかけ、困ったことがあったら保護者に相談することを約束するよう勧めています。</li>
            <li>・<strong>見えるところに貼る</strong>：同（令和7年1月版）は、決めたルールを見えるところに貼り、守れなかったとき・生活習慣が変わったとき・進級や進学のときを見直しのタイミングとしています。</li>
            <li>・<strong>窮屈になったら再調整する</strong>：総務省「インターネットトラブル事例集」は、約束は話し合いながら一緒に作り、窮屈になったら守らないのではなく話し合って再調整すること、決めたルールを目につくところに掲げて各種設定や調整ツールを活用することを勧めています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a('https://www.cfa.go.jp/policies/youth-kankyou/leaflet', 'こども家庭庁 保護者向け普及啓発リーフレット')}、{a('https://www.soumu.go.jp/main_content/000872813.pdf', '総務省 インターネットトラブル事例集（2023年版）p.46〜48')}（{CHECKED}）</p>

          <h2 className="section-title">ルール記入用のシート</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>こども家庭庁「リーフレット（ルール記入用）」</strong>：家庭のルールを書き出せる1枚のPDFです。{a('https://www.cfa.go.jp/policies/youth-kankyou/leaflet/2025rule', '公開ページ')}</li>
            <li>・<strong>東京都「ファミリeルール」事例集</strong>：トラブル事例ごとに、子どもが宣言する形式のシートが付いています（2018年までの資料）。{a('https://www.e-rule.metro.tokyo.lg.jp/download-4/', 'ダウンロードページ')}</li>
          </ul>
          <p className="text-xs text-g400 mb-8">（{CHECKED}）</p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              時間のルールを機能で支える方法は「<Link href="/knowledge/smartphone-izon-app/" className="text-blue underline">スマホ依存対策の無料機能</Link>」、LINE の設定は「<Link href="/knowledge/line-kodomo-seigen/" className="text-blue underline">LINEを子ども向けに制限する設定</Link>」で整理しています。GPS 端末の使い方を子どもと決める場合は「<Link href="/knowledge/child-consent/" className="text-blue underline">子どもの同意</Link>」もご覧ください。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記のこども家庭庁・総務省・東京都の資料（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/smartphone-izon-app/" className="btn-primary">スマホ依存対策の無料機能</Link>
              <Link href="/knowledge/anshin-filter/" className="btn-accent">あんしんフィルターとは</Link>
              <Link href="/compare/smartphone-debut/" className="btn-primary">スマホデビューのプラン比較</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
