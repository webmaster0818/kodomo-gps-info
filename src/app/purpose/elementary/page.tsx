import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { MiteneAffText } from '@/components/AffiliateMitene';

export const metadata: Metadata = {
  title: '小学生のGPS比較｜低学年・高学年別のおすすめ8機種と3年総額【2026年12月】',
  description:
    '小学生向けの子供用GPS 8機種を、連絡機能（なし・音声メッセージ・通話）、電池、重さ、本体価格、月額、3年間の総額で比較しました。交通安全白書の学年別データ（歩行中の割合は小1で77.6％、小6で33.3％）をもとに、低学年と高学年で選ぶ基準を分けて解説します。価格は各社の公式サイトで確認した値です。',
};

const faqData = [
  {
    q: '小学生のGPSで一番安いのはどれですか？',
    a: '本体価格と36か月分の月額を合わせた3年総額で比べると、最も安いのはあんしんウォッチャーの23,936円です（本体11,000円・月額539円が最大12か月無料）。次いで、月額528円のみてねみまもりGPS（お知らせボタン搭載モデル MG05）、まもサーチ3、BoTトーク（GPSプラン）がいずれも24,288円でした（BoTトークは送料が別）。',
  },
  {
    q: '低学年と高学年で選び方は変わりますか？',
    a: '内閣府「令和7年版交通安全白書」の学年別データ（令和2年〜6年の死者・重傷者）では、歩行中の割合が小学1年生で77.6％、小学6年生で33.3％と学年が上がるほど下がり、自転車乗用中が増えます。低学年は徒歩の登下校の見守りと電池持ち、高学年は自転車や習い事で行動範囲が広がるため、連絡手段（音声メッセージ・通話）を重視すると選びやすくなります。',
  },
  {
    q: '小学校にGPSを持って行ってもよいですか？',
    a: '文部科学省の通知（令和2年7月31日）で小学校への持ち込みが原則禁止とされているのは「携帯電話」で、通話機能のないGPS専用端末について直接定めた記述はなく、扱いは各学校の判断です。購入前に学校の決まりを確認してください。申請書の例文は学校への持ち込み許可のページに掲載しています。',
  },
  {
    q: '通話できるGPSはありますか？',
    a: 'SayuU 2（月額1,210円）は保護者のアプリとの双方向通話に対応しています。myFirst Fone R2（専用SIM 月額980円）は専用アプリを通した音声通話・ビデオ通話に対応していますが、電話番号でのダイヤル通話には対応していません。電話番号で通話したい場合はキッズケータイが候補になります。',
  },
  {
    q: 'GPSを買う補助金はありますか？',
    a: '自治体によっては購入費の補助や端末の貸与があります。たとえば東京都立川市は小1〜小3を対象に購入費を上限10,000円/台補助（月額料は対象外）、千葉県松戸市は小1〜小6を対象に上限10,000円/台補助（同）としていました（当サイト2026年6月調査）。お住まいの自治体の公式サイトでご確認ください。',
  },
  {
    q: 'いつ買えばよいですか？',
    a: '入学前に通学路で使ってみて、エリア通知の設定や電池の減り方を確認しておくと安心です。購入の時期と入学前の準備は新1年生向けのページで詳しく解説しています。',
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

type Row = {
  name: string;
  href: string;
  contact: string;
  battery: string;
  weight: string;
  body: string;
  monthly: string;
  total36: string;
  checked: string;
  fit: '低学年' | '低〜高学年' | '高学年';
};

const rows: Row[] = [
  { name: 'みてねみまもりGPS（MG05）', href: '/review/mitene/', contact: 'なし（お知らせボタン）', battery: '最大2か月', weight: '61g', body: '5,280円', monthly: '528円', total36: '24,288円', checked: '2026年12月18日', fit: '低学年' },
  { name: 'まもサーチ3', href: '/review/mamosearch/', contact: 'なし（ボタン長押しで現在地を発信）', battery: '最大2か月', weight: '39g', body: '5,280円', monthly: '528円', total36: '24,288円', checked: '2026年11月22日', fit: '低学年' },
  { name: 'あんしんウォッチャー', href: '/review/anshin-watcher/', contact: 'なし', battery: '最大2か月', weight: '約53g', body: '11,000円', monthly: '539円（最大12か月無料）', total36: '23,936円', checked: '2026年12月19日', fit: '低学年' },
  { name: 'BoTトーク', href: '/review/bot-talk/', contact: '音声メッセージ（GPS&トークプラン）', battery: 'GPSプラン 最長1か月以上／トークプラン 最長2週以上（電池優先モード）', weight: '約58g', body: '5,280円＋送料', monthly: '528円／748円（トーク）', total36: '24,288円／32,208円（トーク）', checked: '2026年12月13日', fit: '低〜高学年' },
  { name: 'みもりGPSトーク', href: '/review/mimori/', contact: '音声メッセージ', battery: '最大2か月（エコモード）', weight: '62g', body: '4,480円（期間限定・定価5,280円）', monthly: '748円', total36: '31,408円（定価なら32,208円）', checked: '2026年12月11日', fit: '低〜高学年' },
  { name: 'はろここトーク（コクヨ）', href: '/review/halococo/', contact: '音声メッセージ', battery: '最大3.5週間（バッテリー持ち優先モード）', weight: '約72g', body: '5,940円', monthly: '748円（音声なしは572円・初月無料）', total36: '32,120円', checked: '2026年12月19日', fit: '低〜高学年' },
  { name: 'SayuU 2（トヨタ）', href: '/review/sayuu/', contact: '双方向通話・テキストチャット', battery: '2日に1回の充電が目安（公式FAQ）', weight: '公式ページでご確認ください', body: '19,800円', monthly: '1,210円', total36: '63,360円', checked: '2026年12月12日', fit: '高学年' },
  { name: 'myFirst Fone R2（腕時計型）', href: '/review/myfirst-fone/', contact: 'アプリ経由の音声通話・ビデオ通話（電話番号での通話は不可）', battery: '605mAh（連続通話 約6時間）', weight: '約48g', body: '18,800円', monthly: '980円（専用SIM）', total36: '54,080円', checked: '2026年11月26日', fit: '高学年' },
];

const grades = [
  { g: '小学1年生', total: 575, rate: '77.6%' },
  { g: '小学2年生', total: 641, rate: '70.7%' },
  { g: '小学3年生', total: 608, rate: '59.0%' },
  { g: '小学4年生', total: 555, rate: '46.1%' },
  { g: '小学5年生', total: 501, rate: '39.5%' },
  { g: '小学6年生', total: 490, rate: '33.3%' },
];

export default function ElementaryPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '小学生のGPS比較｜低学年・高学年別のおすすめ8機種と3年総額', datePublished: '2026-03-15', dateModified: '2026-12-18', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: '目的別', href: '/purpose/' }, { name: '小学生のGPS比較' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">小学生</span>
            <span className="tag-pill bg-orange text-white">8機種・3年総額</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">
            小学生のGPS比較｜低学年・高学年別のおすすめ8機種と3年総額
          </h1>
          <p className="text-g600">
            小学生向けの子供用GPS 8機種を、各社の公式サイトで確認した価格・電池・重さで比較しました。学年ごとの選び方は、交通安全白書の学年別データをもとに整理しています（最終確認 2026年12月18日）。
          </p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="rounded-2xl border-2 border-blue p-6 mb-10">
            <h2 className="text-xl font-extrabold text-g800 mb-3">結論：学年と「連絡の方法」で選びます</h2>
            <ul className="space-y-2 text-g700">
              <li>・<strong>低学年（小1〜小3）で居場所がわかればよい</strong>：月額528円の<strong>みてねみまもりGPS（MG05）・まもサーチ3</strong>。3年総額は24,288円で、電池は最大2か月です。</li>
              <li>・<strong>声でやりとりしたい</strong>：音声メッセージに対応した<strong>BoTトーク・みもりGPSトーク・はろここトーク</strong>（月額748円・3年総額 約3.1万〜3.3万円）。</li>
              <li>・<strong>高学年で通話したい</strong>：<strong>SayuU 2</strong>（双方向通話）や腕時計型の<strong>myFirst Fone R2</strong>。電話番号で話したい場合は<Link href="/compare/gps-vs-phone/" className="text-blue underline">キッズケータイとの比較</Link>もご覧ください。</li>
            </ul>
          </div>

          <h2 className="section-title">小学生向け8機種の比較表（税込）</h2>
          <p className="text-sm text-g600 mb-3">3年総額は「本体価格＋36か月分の月額」で計算し、料金プランで定められた月額の無料期間（あんしんウォッチャー 最大12か月・はろここトーク 初月）は差し引いています。送料・期間限定のキャンペーン・端末の買い替えは含みません。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-xs md:text-sm border-collapse min-w-[900px]">
              <thead>
                <tr className="bg-blue-light">
                  <th className="py-2 px-2 text-left font-bold text-g800">機種</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">向く学年</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">連絡機能</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">電池（公式）</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">重さ</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">本体価格</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">月額</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">3年総額</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">確認日</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.name} className="border-b border-g100 align-top">
                    <td className="py-2 px-2 font-semibold"><Link href={r.href} className="text-g800 underline">{r.name}</Link></td>
                    <td className="py-2 px-2 text-g600 whitespace-nowrap">{r.fit}</td>
                    <td className="py-2 px-2 text-g600">{r.contact}</td>
                    <td className="py-2 px-2 text-g600">{r.battery}</td>
                    <td className="py-2 px-2 text-g600">{r.weight}</td>
                    <td className="py-2 px-2 text-g600">{r.body}</td>
                    <td className="py-2 px-2 text-g600">{r.monthly}</td>
                    <td className="py-2 px-2 text-g800 font-semibold">{r.total36}</td>
                    <td className="py-2 px-2 text-g500">{r.checked}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g500 mb-10">※「向く学年」は、連絡機能と電池持ちをもとにした当サイトの目安です。各機種の公式URLと詳しい仕様は、機種名のリンク先（レビュー）に掲載しています。</p>

          <h2 className="section-title">学年で選び方が変わる理由（交通安全白書のデータ）</h2>
          <p className="text-g700 mb-3">
            内閣府「令和7年版交通安全白書」によると、令和2年〜6年の小学生の交通事故の死者・重傷者のうち、<strong>歩行中の割合は小学1年生で77.6％、小学6年生で33.3％</strong>でした。学年が上がるほど自転車乗用中の割合が増えます。歩行中の通行目的別では<strong>「下校中」が484人（25.8％）で最も多く</strong>なっています。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="py-2 px-3 text-left font-bold text-g800">学年</th>
                  <th className="py-2 px-3 text-right font-bold text-g800">死者・重傷者（令和2〜6年の合計）</th>
                  <th className="py-2 px-3 text-right font-bold text-g800">うち歩行中の割合</th>
                </tr>
              </thead>
              <tbody>
                {grades.map((g) => (
                  <tr key={g.g} className="border-b border-g100">
                    <td className="py-2 px-3 text-g700">{g.g}</td>
                    <td className="py-2 px-3 text-right text-g600">{g.total}人</td>
                    <td className="py-2 px-3 text-right text-g800 font-semibold">{g.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g500 mb-4">出典：内閣府「令和7年版交通安全白書」特集（警察庁資料）。詳しい内訳は<Link href="/knowledge/shogakusei-kotsujiko-tokei/" className="text-blue underline">小学生の交通事故の統計</Link>（2026年11月25日確認）に掲載しています。</p>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <div className="card-hover p-6">
              <h3 className="font-bold text-blue mb-3">低学年（小1〜小3）で重視する点</h3>
              <ul className="space-y-2 text-sm text-g700">
                <li>・徒歩の登下校を見守れること（学校や自宅への到着・出発の通知）</li>
                <li>・充電の手間が少ないこと（最大2か月の機種があります）</li>
                <li>・ランドセルに入れておける軽さ（39g〜62g）</li>
                <li>・子どもが操作しなくても使えること</li>
              </ul>
            </div>
            <div className="card-hover p-6">
              <h3 className="font-bold text-orange mb-3">高学年（小4〜小6）で重視する点</h3>
              <ul className="space-y-2 text-sm text-g700">
                <li>・自転車や習い事で行動範囲が広がるため、連絡が取れること</li>
                <li>・音声メッセージで足りるか、通話が必要か</li>
                <li>・中学進学後のスマートフォンへの移行時期</li>
                <li>・腕時計型など、本人が嫌がらずに持てる形</li>
              </ul>
            </div>
          </div>

          <h2 className="section-title">学校への持ち込み</h2>
          <p className="text-g700 mb-3">
            文部科学省の通知（令和2年7月31日「学校における携帯電話の取扱い等について」）で小学校への持ち込みが原則禁止とされているのは「携帯電話」です。通話機能のないGPS専用端末について直接定めた記述はなく、扱いは学校ごとの判断になります。
          </p>
          <p className="text-g700 mb-10">
            通話できる機種（SayuU 2・myFirst Fone など）は携帯電話と同じ扱いになる可能性もあるため、購入前に学校へ確認してください。申請書の例文と、購入費を補助している自治体の例は<Link href="/knowledge/school-permission/" className="text-blue underline">学校への持ち込み許可のページ</Link>にまとめています。
          </p>

          <div className="mb-10"><MiteneAffText /></div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}

          <div className="mt-10 grid sm:grid-cols-3 gap-4">
            <Link href="/compare/first-grader/" className="card-hover p-5 block">
              <p className="font-bold text-g800 mb-1">新1年生の準備</p>
              <p className="text-sm text-g600">いつ買うか・入学前の設定</p>
            </Link>
            <Link href="/compare/2026-ranking/" className="card-hover p-5 block">
              <p className="font-bold text-g800 mb-1">全機種のランキング</p>
              <p className="text-sm text-g600">年齢を問わず全機種を比較</p>
            </Link>
            <Link href="/purpose/kindergarten/" className="card-hover p-5 block">
              <p className="font-bold text-g800 mb-1">幼児・園児のGPS</p>
              <p className="text-sm text-g600">入学前から使う場合</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
