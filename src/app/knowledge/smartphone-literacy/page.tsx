import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'スマホリテラシーとは｜小学生・中学生・高校1年生のテスト正答率と苦手分野、家庭で教えたい7つのリスクを総務省の2025年度調査で確認【2026年12月】',
  description:
    '子どものスマホリテラシーを、総務省の2025年度ILAS調査（77校・11,889名）で整理しています。小学生・中学生・高校1年生の分野別正答率、家庭のルールの有無による差、7つのリスクごとに家庭で教えたいこと、無料の教材をまとめています。',
  keywords: ['スマホリテラシー', 'スマホリテラシー とは', 'スマホ リテラシー 子供', 'ネットリテラシー 小学生', 'ILAS'],
};

const CHECKED = '2026年12月15日確認';
const NEWS = 'https://www.soumu.go.jp/menu_news/s-news/01ryutsu20_02000001_00032.html';
const REPORT = 'https://www.soumu.go.jp/main_content/001070857.pdf';
const ILAS = 'https://www.soumu.go.jp/use_the_internet_wisely/special/ilas/';
const YPS = 'https://www.soumu.go.jp/use_the_internet_wisely/special/Ictliteracy_for_yps/';
const FRAME = 'https://www.soumu.go.jp/use_the_internet_wisely/special/Ictliteracy_for_yps/data/Ictliteracy_framework.pdf';
const CHECKER = 'https://ict-leveltest.soumu.go.jp/';
const JIREI = 'https://www.soumu.go.jp/use_the_internet_wisely/trouble/';

const scores: string[][] = [
  ['総合', '71.4%', '71.7%', '76.8%', '72.4%'],
  ['違法情報（著作権・肖像権など）', '57.6%（最低）', '83.1%', '93.3%', '74.3%'],
  ['有害情報（不適切投稿・炎上など）', '70.0%', '63.0%', '43.7%（最低）', '72.4%'],
  ['不適切接触（迷惑メール・SNSいじめなど）', '83.1%', '81.2%', '91.3%', '77.6%'],
  ['不適正取引（フィッシング・ネット売買など）', '59.5%', '66.4%', '72.4%', '62.9%（最低）'],
  ['不適切利用（使いすぎ・依存・歩きスマホなど）', '88.2%', '73.6%', '86.2%', '79.5%'],
  ['プライバシー（個人情報の流出など）', '78.9%', '53.8%（最低）', '74.6%', '69.4%'],
  ['セキュリティ（ID・パスワード・ウイルスなど）', '62.2%', '80.6%', '76.2%', '71.0%'],
];

const rules: string[][] = [
  ['小学生（1〜3年生）', '84.9%', '73.9%', '54.8%', '19.1ポイント'],
  ['小学生（4〜6年生）', '79.9%', '73.3%', '65.1%', '8.2ポイント'],
  ['中学生', '78.4%', '77.5%', '73.3%', '4.2ポイント'],
];

const teach: string[][] = [
  ['違法情報', '他の人の絵・写真・動画を勝手に載せない。友だちの顔写真は本人に聞いてから'],
  ['有害情報', '投稿する前に「知らない人が見ても大丈夫か」を考える。悪ふざけの動画は撮らない・広めない'],
  ['不適切接触', 'ネットだけの知り合いに会わない。会おうと言われたら保護者に話す'],
  ['不適正取引', 'メールやメッセージのリンクからIDやカード番号を入力しない。買い物は保護者と一緒にする'],
  ['不適切利用', '使う時間帯と終わりの時刻を決める。歩きながら使わない'],
  ['プライバシー', '名前・学校名・住所・制服の写った写真を書き込まない、載せない'],
  ['セキュリティ', 'パスワードは友だちにも教えない。アプリを入れるときは保護者に聞く'],
];

const faqData = [
  {
    q: 'スマホリテラシーとは何ですか？',
    a: '法令で決まった定義は見当たりません。近い考え方として、総務省はICTリテラシーを「取得管理」「安全確保」「他者・社会とのコラボ」「作成編集」「活用」の5つの領域で説明しています。当サイトでは、子どもがスマホの危険に気づいて避け、必要なことに役立てる力という意味で使っています。',
  },
  {
    q: '子どものスマホリテラシーはどのくらいですか？',
    a: '総務省の2025年度の調査では、テストの正答率は小学生（1〜3年生）71.4%、小学生（4〜6年生）71.7%、中学生76.8%、高校1年生72.4%でした。学齢ごとにテストの内容が異なるため、学齢どうしの点数の高低は比べられません。',
  },
  {
    q: '家庭のルールを決めると効果はありますか？',
    a: '同じ調査では、家庭でルールがある子どもの正答率は、ない子どもより小学生（1〜3年生）で19.1ポイント、小学生（4〜6年生）で8.2ポイント、中学生で4.2ポイント高い結果でした。ただし、ルールが正答率を上げたという因果関係を示すものではありません。',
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

export default function SmartphoneLiteracyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'スマホリテラシーとは', datePublished: '2026-12-15', dateModified: '2026-12-15', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'スマホリテラシーとは' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">スマホ</span>
            <span className="tag-pill bg-orange text-white">家庭での教え方</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">スマホリテラシーとは？小学生・中学生の苦手分野と家庭で教えたいこと</h1>
          <p className="text-g600 text-lg">子どもがスマホを安全に使うための力について、総務省が2026年4月に公表した2025年度の調査結果で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：苦手な分野は学年で違います。小学校高学年は「個人情報」、中学生は「投稿・炎上」から教えるのが目安です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>スマホリテラシーの意味</strong>：スマホの危険に気づいて避け、情報を見分け、必要なことに役立てる力を指します（法令上の定義ではなく、当サイトでの使い方です）。</li>
              <li>・<strong>苦手な分野</strong>：正答率が最も低いのは、小学生（1〜3年生）が著作権・肖像権、小学生（4〜6年生）がプライバシー、中学生が不適切投稿・炎上、高校1年生がフィッシング・ネット売買でした。</li>
              <li>・<strong>家庭のルール</strong>：ルールがある子どもの方が正答率が高く、差は学年が低いほど大きくなっています。</li>
            </ul>
          </div>

          <h2 className="section-title">スマホリテラシーの意味</h2>
          <p className="text-sm text-g700 mb-3">「スマホリテラシー」に法令上の定義は見当たりません。総務省は近い考え方として、デジタル社会で身につけたいICTリテラシーを5つの領域に分けています。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>取得管理</strong>：データや情報を検索・管理する力</li>
            <li>・<strong>安全確保</strong>：自分の身を自分で守る力</li>
            <li>・<strong>他者・社会とのコラボ</strong>：他者や社会と関わる力</li>
            <li>・<strong>作成編集</strong>：デジタルコンテンツを作る力</li>
            <li>・<strong>活用</strong>：デジタル技術で困りごとを解決する力</li>
          </ul>
          <p className="text-sm text-g700 mb-3">はじめてスマホを持つ子どもには、まず「安全確保」から教えると、家庭での話し合いを始めやすくなります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(FRAME, '総務省「リテラシー全体像の解説書」')} 4頁（{CHECKED}）</p>
          <h2 className="section-title">学齢別・分野別の正答率（総務省 2025年度）</h2>
          <p className="text-sm text-g700 mb-3">総務省は、ネットの危険に対応する力を測るテスト「ILAS（アイラス）」を2012年度から高校1年生に行っています。2025年度は小学生・中学生も対象に加え、77校・11,889名が参加しました。</p>
          <Table head={['リスクの分野', '小1〜3', '小4〜6', '中学生', '高校1年']} rows={scores} />
          <p className="text-sm text-g700 mb-3">小学生（4〜6年生）では、個人情報などのプライバシーの正答率が53.8%で最も低くなりました。中学生では、不適切投稿や炎上などの有害情報が43.7%にとどまり、93.3%だった違法情報との差は49.6ポイントです（当サイト計算）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(NEWS, '総務省 報道資料（令和8年4月30日）')}、{a(REPORT, '調査結果')} 3頁・11〜15頁（{CHECKED}）。学齢ごとにテストの内容と問題数が異なるため、横の列どうしの高低は比べられません。</p>
          <h2 className="section-title">家庭のルールがある子どもとない子どもの差</h2>
          <Table head={['学齢', 'ルールがある割合', '正答率（ある）', '正答率（ない）', '差']} rows={rules} />
          <p className="text-sm text-g700 mb-3">高校1年生でルールがある割合は41.3%で、正答率の差は1.4ポイントでした。家庭のルールで多かったのは、小学生では「1日何時間使っていいかを決める」（1〜3年生 42.8%・4〜6年生 44.8%）、中学生では「使用時刻の制限」（40.9%）です。</p>
          <p className="text-sm text-g700 mb-3">この差は、ルールを決めたことで正答率が上がったと証明するものではありません。家庭での会話の多さなど、別の理由が関係している可能性もあります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(NEWS, '総務省 報道資料')}、{a(REPORT, '調査結果')} 29頁・38頁・46頁（{CHECKED}）</p>
          <h2 className="section-title">家庭で教えたいこと（7つのリスク別）</h2>
          <p className="text-sm text-g700 mb-3">リスクの分類は総務省のILASによるものです。教える内容の例は、分類の具体例をもとに当サイトで作成しました。</p>
          <Table head={['リスク', '家庭で伝える内容の例']} rows={teach} />
          <p className="text-xs text-g400 mb-8">出典：分類は{a(ILAS, '総務省 ILAS 特集ページ')}（{CHECKED}）。伝える内容の例は当サイト作成</p>
          <h2 className="section-title">家庭で使える無料の教材</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>{a(YPS, '5つの分野のICTリテラシーを学ぼう')}</strong>：総務省の教材です。青少年向け・保護者向け・シニア向けがあり、確認テストも公開されています。</li>
            <li>・<strong>{a(CHECKER, 'ICTリテラシーチェッカー')}</strong>：自分のICTリテラシーのレベルを測る総務省のツールです。</li>
            <li>・<strong>{a(ILAS, 'ILASの公表用例題')}</strong>：小・中学生向けの例題が公開されています。</li>
            <li>・<strong>{a(JIREI, 'インターネットトラブル事例集')}</strong>：実際に起きやすいトラブルの例と対策を紹介しています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a(NEWS, '総務省 報道資料')} 参考1〜4、{a(ILAS, 'ILAS 特集ページ')}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">使う時間や場所の決め方は「<Link href="/knowledge/kodomo-smartphone-rule/" className="text-blue underline">子どものスマホのルール</Link>」、設定で制限する方法は「<Link href="/knowledge/parental-control/" className="text-blue underline">ペアレンタルコントロールとは</Link>」、有害サイトを防ぐ機能は「<Link href="/knowledge/anshin-filter/" className="text-blue underline">あんしんフィルター</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a(NEWS, '総務省 報道資料')}・{a(REPORT, '調査結果')}・{a(FRAME, 'リテラシー全体像の解説書')}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-primary">スマホのルール</Link>
              <Link href="/knowledge/kodomo-sns-trouble/" className="btn-accent">子どものSNSトラブル</Link>
              <Link href="/knowledge/net-ijime/" className="btn-primary">ネットいじめ</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
