import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '子どものスマホ依存対策アプリ｜iPhoneスクリーンタイム・Android Digital Wellbeing・ファミリーリンクの機能を公式で比較【2026年11月】',
  description:
    '子どものスマホの使いすぎ対策に使える OS 標準の機能を、Apple・Google の公式サポートで比較しています。利用時間の上限・時間帯の制限・常に許可するアプリ・パスコードの違いと、こども家庭庁の令和7年度調査による小中高生のスマホ利用時間をまとめています。',
  keywords: ['スマホ依存 アプリ', 'スマホ依存 対策 アプリ', '子供 スマホ 時間制限 アプリ', 'スクリーンタイム 子ども', 'Digital Wellbeing'],
};

const CHECKED = '2026年11月29日確認';
const CFA = 'https://www.cfa.go.jp/policies/youth-kankyou/internet_research/results-etc/';
const CFA_FULL = 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf';
const CFA_SUM = 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf';

type Row = { item: string; apple: string; android: string; familylink: string };

const rows: Row[] = [
  { item: '対象の端末', apple: 'iPhone・iPad・Mac（ファミリー共有で子ども用アカウントを管理）', android: 'Android スマートフォン（本人が自分の端末で設定）', familylink: '子どもの Android 端末・Chromebook（保護者のスマホから管理）' },
  { item: '1日の利用時間の上限', apple: '「許容時間」でカテゴリ別に制限', android: 'アプリタイマー（上限でアプリが終了・午前0時にリセット）', familylink: '曜日ごとに設定（端末ごとに適用）・アプリごとの上限も可' },
  { item: '時間帯の制限', apple: '「スクリーンタイムのスケジュール」（登校前・学校・放課後など、平日と週末で別設定）', android: 'おやすみ時間モード・フォーカスモード', familylink: '休息時間・スクールタイム（Android 7 以降）' },
  { item: '制限中も使えるもの', apple: '「常に許可」で保護者への連絡や重要なアプリを指定', android: '公式ページでは確認できず', familylink: '常に許可するアプリを指定。休息時間中も通話は可能' },
  { item: '子どもが変更できないようにする方法', apple: 'スクリーンタイム・パスコード（4桁・端末のパスコードとは別）', android: 'アプリの制限時間の PIN（4桁）', familylink: '保護者のアカウントで管理（Android 15 以降の管理対象の子は、アプリの制限とおやすみ時間を［保護者による使用制限］からのみ設定）' },
];

const usage: [string, string, string][] = [
  ['小学生（10歳以上）', '233.6分（約3時間54分）', '109.1分'],
  ['中学生', '324.3分（約5時間24分）', '180.3分'],
  ['高校生', '404.0分（約6時間44分）', '242.8分'],
  ['総数', '326.6分（約5時間27分）', '194.2分'],
];

const faqData = [
  {
    q: 'スマホ依存対策のアプリは有料のものを入れる必要がありますか？',
    a: 'iPhone にはスクリーンタイム、Android には Digital Wellbeing とファミリーリンクが用意されており、アプリ別・時間帯別の制限は OS 標準の機能で設定できます。Apple は、スクリーンタイムのペアレンタルコントロールが iPhone・iPad・Mac に直接組み込まれていると案内しています（2026年11月29日確認）。',
  },
  {
    q: '子どものスマホの利用時間はどのくらいですか？',
    a: 'こども家庭庁の令和7年度「青少年のインターネット利用環境実態調査」では、スマートフォンでインターネットを利用する青少年の平日の平均利用時間は、小学生109.1分、中学生180.3分、高校生242.8分でした。スマートフォン以外の機器を含めた合計では、中学生324.3分、高校生404.0分です。',
  },
  {
    q: '家庭でルールを決めると利用時間は変わりますか？',
    a: '同じ調査では、インターネット利用について家庭のルールが「ある」と答えた青少年の平均利用時間は299.8分、「ない」と答えた青少年は386.1分でした。これは回答者の比較であり、ルールを決めたことで利用時間が減ったことを示す調査ではない点にご注意ください。',
  },
  {
    q: 'iPhone の「休止時間」が見当たりません。',
    a: 'Apple の現在のサポートページでは、時間帯ごとの制限は「スクリーンタイムのスケジュール」、カテゴリ別の時間制限は「許容時間」という名称で案内されています。以前の iOS の利用ガイドでは「休止時間」「App使用時間の制限」という名称でした。お使いの iOS のバージョンによって表示される名称が異なります。',
  },
  {
    q: '子どもが iPhone の場合、ファミリーリンクで時間制限できますか？',
    a: 'できません。Google の公式ヘルプでは、子どもが iPhone・iPad の場合は利用時間の制限や端末の位置情報などが使えないとされています。iPhone の場合は Apple のスクリーンタイムとファミリー共有で設定します。',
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

export default function SmartphoneIzonAppPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '子どものスマホ依存対策アプリ｜OS標準機能の比較', datePublished: '2026-11-29', dateModified: '2026-11-29', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '子どものスマホ依存対策アプリ' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">利用時間</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どものスマホ依存対策アプリ｜OS標準の3つの機能を比較</h1>
          <p className="text-g600 text-lg">子どものスマホの使いすぎ対策に使える iPhone・Android の標準機能を Apple・Google の公式サポートで比較し、こども家庭庁の調査で小中高生の利用時間を確認しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：まず OS 標準の機能で、時間の上限と使える時間帯を決めます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>子どもが iPhone</strong>：スクリーンタイム（ファミリー共有）の「スクリーンタイムのスケジュール」と「許容時間」を使い、スクリーンタイム・パスコードで変更を防ぎます。</li>
              <li>・<strong>子どもが Android</strong>：保護者が管理するならファミリーリンク、本人が自分で管理するなら Digital Wellbeing のアプリタイマーとおやすみ時間モードを使います。</li>
              <li>・<strong>利用時間の目安</strong>：こども家庭庁の令和7年度調査では、スマートフォンでの平日の平均利用時間は中学生180.3分、高校生242.8分でした。</li>
            </ul>
          </div>

          <h2 className="section-title">小中高生のスマホ利用時間（こども家庭庁 令和7年度調査）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">学校種</th>
                  <th className="p-3 text-left border-b-2 border-blue">平日の平均利用時間（利用機器の合計）</th>
                  <th className="p-3 text-left border-b-2 border-blue">うちスマートフォンでの平均利用時間</th>
                </tr>
              </thead>
              <tbody>
                {usage.map(([k, total, sp]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800">{k}</td>
                    <td className="p-3 text-g700">{total}</td>
                    <td className="p-3 text-g700">{sp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-3">
            出典：{a(CFA, 'こども家庭庁「青少年のインターネット利用環境実態調査」')}（令和7年度・満10〜17歳5,000人を対象に3,060人が回答・調査期間 令和7年11月1日〜12月18日）{a(CFA_SUM, '概要（PDF）')}、{a(CFA_FULL, '報告書（PDF）')} 図表2-1-1-5-3・2-1-1-5-6（{CHECKED}）。スマートフォンの値はスマートフォンでインターネットを利用する青少年（2,401人）の平均です。
          </p>
          <p className="text-sm text-g700 mb-8">同じ調査で、家庭のルールが「ある」と答えた青少年の平均利用時間（利用機器の合計）は299.8分、「ない」と答えた青少年は386.1分でした（報告書 図表2-1-1-5-5）。回答者どうしの比較であり、ルールの効果を示す数値ではありませんが、ルールを決める際の参考になります。</p>

          <h2 className="section-title">OS標準の3つの機能の比較</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">iPhone スクリーンタイム</th>
                  <th className="p-3 text-left border-b-2 border-blue">Android Digital Wellbeing</th>
                  <th className="p-3 text-left border-b-2 border-blue">Google ファミリーリンク</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.item} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800">{r.item}</td>
                    <td className="p-3 text-g700">{r.apple}</td>
                    <td className="p-3 text-g700">{r.android}</td>
                    <td className="p-3 text-g700">{r.familylink}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：Apple {a('https://support.apple.com/ja-jp/108806', 'スクリーンタイムでお子様を守る')}・{a('https://support.apple.com/ja-jp/105121', 'ペアレンタルコントロール')}・{a('https://support.apple.com/ja-jp/126533', 'スクリーンタイムのパスコード')}、Google {a('https://support.google.com/android/answer/9346420?hl=ja', 'Digital Wellbeing')}・{a('https://support.google.com/families/answer/15701527?hl=ja', 'Digital Wellbeing と保護者による使用制限')}・{a('https://support.google.com/families/answer/7103340?hl=ja', '利用時間の上限')}・{a('https://support.google.com/families/answer/15938652?hl=ja', '休息時間とスクールタイム')}・{a('https://support.google.com/families/answer/15957417?hl=ja', 'アプリの上限')}（{CHECKED}）
          </p>

          <h2 className="section-title">設定するときのポイント</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>連絡手段は残す</strong>：iPhone は「常に許可」、ファミリーリンクは常に許可するアプリを指定できます。ファミリーリンクでは休息時間中も通話はいつでもでき、利用時間の上限に達してロックされても電話の応答と緊急通報はできます。</li>
            <li>・<strong>端末ごとにかかる</strong>：ファミリーリンクの1日の上限は端末ごとに適用されます。2時間に設定すると、Android 端末と Chromebook をそれぞれ2時間ずつ使えます。</li>
            <li>・<strong>パスコードを分ける</strong>：スクリーンタイム・パスコードは端末のロック解除用パスコードとは別のものです。ファミリー共有で管理する場合は、保護者が自分の端末で設定します。</li>
            <li>・<strong>アプリタイマーは毎日リセット</strong>：Digital Wellbeing のアプリタイマーは上限に達するとアプリが終了しアイコンがグレーになり、午前0時にリセットされます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：上記の Apple・Google 公式サポート（{CHECKED}）</p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              携帯会社のフィルタリングは「<Link href="/knowledge/anshin-filter/" className="text-blue underline">あんしんフィルターとは</Link>」、Android の詳しい設定は「<Link href="/knowledge/family-link-settei/" className="text-blue underline">ファミリーリンクの設定方法</Link>」で整理しています。スマホを持たせる時期で迷う場合は「<Link href="/knowledge/when-to-start/" className="text-blue underline">子供GPSは何歳から？何歳まで？</Link>」もご覧ください。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の Apple・Google 公式サポート、こども家庭庁の調査（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/family-link-settei/" className="btn-primary">ファミリーリンクの設定</Link>
              <Link href="/knowledge/anshin-filter/" className="btn-accent">あんしんフィルターとは</Link>
              <Link href="/knowledge/smartphone-vs-gps/" className="btn-primary">スマホとGPSの比較</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
