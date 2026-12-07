import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'Geminiの年齢制限は何歳から？｜13歳未満はファミリーリンクで保護者が許可・18歳以上限定の機能・学校アカウントの扱いを Google 公式で確認【2026年12月】',
  description:
    'Google Gemini の年齢制限を公式ヘルプで整理しています。個人・学校用アカウントは13歳以上、13歳未満はファミリーリンクで保護者がオンにした場合だけ利用でき、Deep Research などは18歳以上です。保護者の設定手順と学校アカウントの扱いもまとめています。',
  keywords: ['Gemini 年齢制限', 'Gemini 何歳から', 'Gemini 子供', 'Gemini ファミリーリンク', 'Gemini 13歳未満'],
};

const CHECKED = '2026年12月7日確認';
const GH = (id: string) => `https://support.google.com/gemini/answer/${id}?hl=ja`;
const FAM = 'https://support.google.com/families/answer/16109150?hl=ja';
const ONE = 'https://support.google.com/googleone/answer/16105039?hl=ja';
const ACC = 'https://support.google.com/accounts/answer/1350409?hl=ja';
const EDU = 'https://support.google.com/a/answer/14571493?hl=ja';
const EDU2 = 'https://support.google.com/a/answer/10651918?hl=ja';

const rows: [string, string, string][] = [
  ['13歳未満（ファミリーリンクで管理）', '保護者がファミリーリンクで「Gemini アプリ」をオンにした場合だけ', 'Gemini ウェブアプリは「現時点でアクセスできない」と案内。［アクティビティの保存］は使えない'],
  ['13歳以上（個人アカウント）', '利用できる', 'Deep Research・Gemini in Chrome などは18歳以上（下の表）'],
  ['学校用アカウント（Workspace for Education）', '管理者が許可した場合', '初期設定では18歳以上のライセンス保有者のみ。18歳未満は一部の機能が制限される場合あり'],
  ['仕事用アカウント', '18歳以上', '—'],
];

const adultOnly: [string, string][] = [
  ['Gemini（アプリ本体）', '13歳（または国ごとの該当年齢）以上'],
  ['Deep Research', '18歳以上'],
  ['Gemini in Chrome・Gemini in Gmail／ドキュメントなど', '18歳以上'],
  ['Google AI Studio・Google Flow', '18歳以上'],
];

const faqData = [
  {
    q: 'Gemini は何歳から使えますか？',
    a: 'Google の Gemini アプリ ヘルプでは、個人または学校用の Google アカウントで Gemini を使うには13歳（またはお住まいの国の該当する年齢）以上、仕事用アカウントでは18歳以上が必要と案内されています。日本は Google アカウントの年齢要件の国別一覧に載っていないため、13歳が自分でアカウントを管理できる最低年齢です（2026年12月7日確認）。',
  },
  {
    q: '小学生（13歳未満）は Gemini を使えますか？',
    a: '保護者がファミリーリンクで管理しているアカウントなら、保護者が「Gemini アプリ」をオンにした場合に使えます。子どもが初めて Gemini アプリを有効にすると、保護者のメールアドレスに通知が届きます。ただし提供は段階的で、オンにしてもまだ使えない場合があると案内されています。',
  },
  {
    q: '子どもの Gemini を使えないようにするには？',
    a: 'ファミリーリンクのアプリか familylink.google.com で子どもを選び、［設定］→［Gemini］→［Gemini アプリ］でオフにします。旧バージョンのファミリーリンクでは［設定］→［コンテンツの制限］→［Gemini］→［Gemini アプリ］です。',
  },
  {
    q: '10代向けの安全対策はありますか？',
    a: 'Google は、ログインしている未成年者向けにコンテンツフィルタを追加し、Gemini が人間であると主張したり、人間のような感情を表現したり、有害なキャラクターとして振る舞ったりすることを防ぐと説明しています。一方で、こうした対策で不適切な回答を完全に防げるわけではないとも案内しています。',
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

export default function GeminiNenreiSeigenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'Geminiの年齢制限は何歳から？', datePublished: '2026-12-07', dateModified: '2026-12-07', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'Geminiの年齢制限' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">生成AI</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">Geminiの年齢制限は何歳から？子どもが使うときの条件と保護者の設定</h1>
          <p className="text-g600 text-lg">Google の生成AI「Gemini」の利用年齢と、13歳未満の子どもが使う場合の保護者の設定を、Google 公式ヘルプで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：原則13歳以上。13歳未満は保護者がファミリーリンクでオンにした場合だけです</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>個人・学校用アカウント</strong>：13歳（または国ごとの該当年齢）以上。仕事用アカウントは18歳以上です。</li>
              <li>・<strong>13歳未満</strong>：ファミリーリンクで管理しているアカウントで、保護者が「Gemini アプリ」をオンにすると使えます。いつでもオフに戻せます。</li>
              <li>・<strong>13〜17歳</strong>：Gemini 本体は使えますが、Deep Research や Gemini in Chrome などは18歳以上の機能です。</li>
            </ul>
          </div>

          <h2 className="section-title">年齢・アカウント別に使えるか（当サイト整理）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">アカウント</th>
                  <th className="p-3 text-left border-b-2 border-blue">Gemini を使える条件</th>
                  <th className="p-3 text-left border-b-2 border-blue">注意点</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([k, c, n]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800">{k}</td>
                    <td className="p-3 text-g700">{c}</td>
                    <td className="p-3 text-g700">{n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a(GH('13278668'), 'Gemini アプリ ヘルプ「Gemini ウェブアプリにアクセスできない」')}・{a(GH('13275745'), 'Gemini アプリ ヘルプ（必要なもの）')}・{a(FAM, 'Google For Families ヘルプ「お子様による Gemini アプリの利用」')}・{a(EDU, 'Google Workspace 管理者ヘルプ（Gemini アプリ）')}・{a(EDU2, 'Google Workspace 管理者ヘルプ（18歳未満のユーザー）')}（{CHECKED}）</p>

          <h2 className="section-title">13歳未満の子どもの Gemini をオン・オフする手順</h2>
          <ol className="space-y-2 text-sm text-g700 mb-3 list-decimal pl-5">
            <li>保護者の端末でファミリーリンク アプリ、または familylink.google.com を開きます。</li>
            <li>子どもを選びます。</li>
            <li>［設定］→［Gemini］→［Gemini アプリ］をタップし、オンまたはオフにします（旧バージョンのファミリーリンクは［設定］→［コンテンツの制限］→［Gemini］→［Gemini アプリ］）。</li>
          </ol>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・オンにしてから反映されるまで、数時間かかることがあります。</li>
            <li>・子どもが初めて Gemini アプリを有効にすると、保護者のメールアドレスに通知が届きます。</li>
            <li>・13歳未満は［アクティビティの保存］の設定を利用できません。「OK Google」と Voice Match は13歳以上が対象です。</li>
            <li>・EEA（欧州経済領域）・スイス・英国では、管理対象のアカウントで Gemini アプリを使えません。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a(FAM, 'Google For Families ヘルプ「お子様による Gemini アプリの利用」')}（{CHECKED}）。同じヘルプは Gemini アプリ ヘルプにも掲載されています。ファミリーリンク全体の設定は「<Link href="/knowledge/family-link-settei/" className="text-blue underline">ファミリーリンクの設定方法</Link>」で紹介しています。</p>

          <h2 className="section-title">18歳以上に限られる機能</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">機能</th>
                  <th className="p-3 text-left border-b-2 border-blue">利用できる年齢</th>
                </tr>
              </thead>
              <tbody>
                {adultOnly.map(([k, v]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800">{k}</td>
                    <td className="p-3 text-g700">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a(ONE, 'Google One ヘルプ「Google AI プランの各機能の利用条件」')}（{CHECKED}）。機能の一部を抜粋しています。</p>

          <h2 className="section-title">学校で配られたアカウントの場合</h2>
          <p className="text-sm text-g700 mb-3">Google Workspace for Education では、初期設定で Gemini アプリを使えるのは18歳以上のライセンス保有者です。管理者（学校・自治体）が設定を変えると18歳未満も使えるようになりますが、初中等教育機関で18歳以上と特定されていないユーザーは18歳未満として扱われ、一部の機能が制限される場合があります。学校のアカウントで使えるかどうかは、学校からの案内で確認するのが確実です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(EDU, 'Google Workspace 管理者ヘルプ「Gemini アプリへのアクセスを管理する」')}・{a(EDU2, '同「18歳未満のユーザー」')}・{a(ACC, 'Google アカウント ヘルプ「年齢要件」')}（{CHECKED}）</p>

          <p className="text-sm text-g700 mb-8">ChatGPT の年齢条件と保護者の設定は「<Link href="/knowledge/chatgpt-nenrei-seigen/" className="text-blue underline">ChatGPTの年齢制限</Link>」、スマホ・ゲーム機全体の保護者向け機能は「<Link href="/knowledge/parental-control/" className="text-blue underline">ペアレンタルコントロールとは</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a(GH('13278668'), 'Gemini アプリ ヘルプ')}・{a(FAM, 'Google For Families ヘルプ')}・{a(ACC, 'Google アカウント ヘルプ「年齢要件」')}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/chatgpt-nenrei-seigen/" className="btn-primary">ChatGPTの年齢制限</Link>
              <Link href="/knowledge/family-link-settei/" className="btn-accent">ファミリーリンクの設定方法</Link>
              <Link href="/knowledge/parental-control/" className="btn-primary">ペアレンタルコントロールとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
