import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'ファミリーリンクの解除方法｜13歳未満・13歳以上で違う停止の条件と手順、アカウント削除の注意点を Google 公式ヘルプで確認【2026年12月】',
  description:
    'ファミリーリンクの管理機能を解除（停止）する方法を Google 公式ヘルプで整理しています。13歳未満は停止できず削除か移行になること、13歳以上の停止手順、子どもの端末からの停止、保護者のアクセスコード、アカウント削除時の注意点をまとめています。',
  keywords: ['ファミリーリンク 解除', 'ファミリーリンク 解除方法', 'ファミリーリンク 停止', 'ファミリーリンク 管理機能 停止', 'ファミリーリンク アカウント削除'],
};

const CHECKED = '2026年12月7日確認';
const H = (id: string) => `https://support.google.com/families/answer/${id}?hl=ja`;

const matrix: [string, string, string][] = [
  ['管理機能を停止する（保護者が操作）', 'できません。13歳未満の子どもの Google アカウントは保護者の管理が必要です', 'できます。保護者はいつでも停止できます'],
  ['管理機能を停止する（子どもが操作）', 'できません', '18歳未満は保護者の承認（保護者のログインまたは保護者のアクセスコード）が必要です'],
  ['ファミリーグループから外す', '子どものアカウントを削除するか、別の保護者に管理を移行する必要があります', '先に管理機能を停止する必要があります（管理は後で再開できます）'],
  ['子どものアカウントを削除する', '保護者がファミリーリンクから削除できます', '保護者は削除できません。子どもが自分で削除します'],
  ['特定の端末だけ管理から外す', '端末からアカウントを削除します（年齢に関係なく子どもの端末で操作可能）', '同左'],
];

const faqData = [
  {
    q: '13歳未満の子どものファミリーリンクは解除できますか？',
    a: 'Google の公式ヘルプでは、13歳（日本の場合）未満の子どもの Google アカウントは保護者による管理が必要とされており、管理機能だけを停止することはできません。ファミリーグループから外すには、子どものアカウントを削除するか、別の保護者に管理を移行する必要があります（2026年12月7日確認）。',
  },
  {
    q: '13歳になったら自動で解除されますか？',
    a: '自動では解除されません。13歳以上になると、保護者・子どものどちらからでも管理機能を停止できるようになります。ただし18歳未満の子どもが自分で停止するには保護者の承認が必要です。停止すると子どもと保護者の両方に通知が届きます。',
  },
  {
    q: '子どもが勝手にファミリーリンクを解除することはできますか？',
    a: '公式ヘルプでは、Google アカウントを自分で管理できる最低年齢（日本は13歳）に達するまで子どもは管理機能を停止できず、13歳以上18歳未満でも保護者の承認が必要とされています。一方で、端末からアカウントを削除する操作は年齢に関係なく子どもの端末から行えると記載されています。この場合、管理の設定はアカウントに残りますが、その端末では無効になります。',
  },
  {
    q: '子どもの端末がネットにつながっていないときはどうすればよいですか？',
    a: '保護者のアクセスコードを使います。ファミリーリンク アプリで子どものプロフィールから［保護者のアクセスコード］を開くと表示されます。公式ヘルプでは、このコードがメールや SMS で届くことはないと案内されています。',
  },
  {
    q: '子どものアカウントを削除するとどうなりますか？',
    a: 'メール・ファイル・カレンダー・写真などアカウントのすべてのデータが失われ、Google Play で購入したものも使えなくなります。一定期間内なら復元できますが、日数は公式ヘルプに書かれていません。子どものアカウントとファミリーグループの両方を削除した場合は復元できません。',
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

export default function FamilyLinkKaijoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'ファミリーリンクの解除方法', datePublished: '2026-12-07', dateModified: '2026-12-07', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'ファミリーリンクの解除方法' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">Android</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ファミリーリンクの解除方法と年齢による違い</h1>
          <p className="text-g600 text-lg">Google ファミリーリンクの管理機能を解除（停止）する条件と手順を、Google の公式ヘルプの記載で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：解除できるのは子どもが13歳以上のときです</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>13歳以上</strong>：保護者はファミリーリンク アプリの［管理］→［アカウント設定］→［管理機能について］→［管理機能を停止］でいつでも解除できます。18歳未満の子どもが自分で解除するには保護者の承認が必要です。</li>
              <li>・<strong>13歳未満</strong>：管理機能だけを停止することはできません。ファミリーグループから外すには、アカウントの削除か、別の保護者への管理の移行が必要です。</li>
              <li>・<strong>注意点</strong>：アカウントを削除するとデータは失われます。端末からアカウントを外す前にアカウントを削除すると、端末がロックされ初期化が必要になる場合があります。</li>
            </ul>
          </div>

          <h2 className="section-title">年齢別：できること・できないこと（当サイト整理）</h2>
          <p className="text-sm text-g700 mb-3">公式ヘルプの複数のページに分かれている条件を、子どもの年齢（日本で Google アカウントを自分で管理できる年齢は13歳）ごとに当サイトで1つの表にまとめました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">やりたいこと</th>
                  <th className="p-3 text-left border-b-2 border-blue">13歳未満</th>
                  <th className="p-3 text-left border-b-2 border-blue">13歳以上18歳未満</th>
                </tr>
              </thead>
              <tbody>
                {matrix.map(([k, u, o]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800">{k}</td>
                    <td className="p-3 text-g700">{u}</td>
                    <td className="p-3 text-g700">{o}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：Google For Families ヘルプ {a(H('9055704'), 'お子様のアカウントを管理する')}・{a(H('6286986'), 'ファミリー グループからメンバーを削除する')}・{a(H('9182020'), 'お子様のアカウントを削除する')}・{a('https://support.google.com/accounts/answer/1350409?hl=ja', 'Google アカウントの年齢要件')}（{CHECKED}）</p>

          <h2 className="section-title">保護者のスマホから解除する手順（13歳以上）</h2>
          <ol className="space-y-2 text-sm text-g700 mb-3 list-decimal pl-5">
            <li>保護者のスマホでファミリーリンク アプリを開き、子どものアカウントを選びます。</li>
            <li>［管理］→［アカウント設定］→［管理機能について］をタップします。</li>
            <li>画面の指示に沿って操作し、［管理機能を停止］をタップします。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">停止すると、子どもと保護者の両方に通知が届きます。エラーが表示される場合は、子どもの Google アカウントの更新が必要な可能性があると案内されています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(H('9055704'), 'Google For Families ヘルプ「お子様のアカウントを管理する」')}・{a(H('7106787'), 'お子様が 13 歳になったとき')}（{CHECKED}）</p>

          <h2 className="section-title">子どもの端末から解除する手順（13歳以上・保護者の承認が必要）</h2>
          <ol className="space-y-2 text-sm text-g700 mb-3 list-decimal pl-5">
            <li>子どもの Android 端末（Android 7.0 以降）で設定アプリを開きます。</li>
            <li>Android 8.1 以降は［Digital Wellbeing と保護者による使用制限］、それ以外は［Google］→［すべてのサービス］→［子供とファミリー］の［保護者による使用制限］をタップします。</li>
            <li>右上のその他アイコンから［管理機能を停止］をタップします。</li>
            <li>保護者が自分のアカウントでログインするか、保護者のアクセスコードを入力して承認します。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">ウェブや Android 以外の端末では、［管理機能のオプトアウト］のページ下部にある［管理機能を停止］から進めます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(H('9055704'), 'Google For Families ヘルプ「お子様のアカウントを管理する」')}（{CHECKED}）</p>

          <h2 className="section-title">保護者のアクセスコード</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・子どもの端末のロック解除や、管理機能の停止の承認に使う番号です。</li>
            <li>・ファミリーリンク アプリの左上［お子様のプロフィール］→［保護者のアクセスコード］で表示されます。メールや SMS で届くことはありません。</li>
            <li>・子どもの端末がインターネットに接続されていれば、保護者の Google アカウントのパスワードでも代わりに操作できます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a(H('7307262'), 'Google For Families ヘルプ「保護者のアクセスコード」')}・{a(H('7158477'), 'お子様のデバイスからアカウントを削除する')}（{CHECKED}）</p>

          <h2 className="section-title">13歳未満でファミリーリンクをやめたいとき</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>別の保護者に管理を移す</strong>：管理を移行できます。移行先の保護者は通知が届いてから7日以内に承認する必要があります。</li>
            <li>・<strong>アカウントを削除する</strong>：ファミリーリンク アプリで子どもを選び、［管理］→［アカウント設定］→［アカウントを削除］。すべてのデータが失われ、Google Play の購入品も使えなくなります。一定期間内は復元できますが、期間の日数は公式ヘルプに記載がありません。</li>
            <li>・<strong>削除の順番</strong>：子どものアカウントを端末から外す前にアカウントを削除すると、端末がロックされて初期化が必要になる場合があります。先に端末からアカウントを外すのが公式ヘルプの手順です。</li>
            <li>・<strong>ファミリーグループの削除</strong>：アカウントとファミリーグループの両方を削除すると、子どものアカウントは復元できません。また、ファミリーグループを削除した管理者は、その後12か月の間に別のファミリーグループを作成または参加できるのは1回だけです。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：Google For Families ヘルプ {a(H('13130310'), '管理を別の保護者に移行する')}・{a(H('9182020'), 'お子様のアカウントを削除する')}・{a(H('6286986'), 'ファミリー グループからメンバーを削除する')}（{CHECKED}）</p>

          <h2 className="section-title">解除したあとに残る年齢による制限</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・Google 検索のセーフサーチは、ユーザーが18歳未満である可能性が Google のシステムで検出された場合、「フィルタ」が初期設定になります。</li>
            <li>・YouTube の年齢制限付き動画は、18歳未満のユーザーは視聴できません。13歳以上で管理を受けずに YouTube を使う場合、Google は制限付きモードをオンにすることを勧めています。</li>
          </ul>
          <p className="text-xs text-g400 mb-3">出典：{a('https://support.google.com/websearch/answer/510?hl=ja', 'Google 検索ヘルプ「セーフサーチ」')}・{a('https://support.google.com/accounts/answer/1350409?hl=ja', 'Google アカウント ヘルプ「年齢要件」')}・{a(H('10495678'), 'For Families ヘルプ「13 歳以上の YouTube」')}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">解除の前に、利用時間やアプリの制限をどう引き継ぐかを家庭で話し合っておくと、急に制限がなくなることを避けられます。家庭のルールの例は「<Link href="/knowledge/kodomo-smartphone-rule/" className="text-blue underline">子どものスマホのルール</Link>」で紹介しています。</p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              ファミリーリンクの設定方法と管理できる機能は「<Link href="/knowledge/family-link-settei/" className="text-blue underline">ファミリーリンクの設定方法</Link>」、携帯会社のフィルタリングは「<Link href="/knowledge/anshin-filter/" className="text-blue underline">あんしんフィルターとは</Link>」で整理しています。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の Google 公式ヘルプ（{CHECKED}）。ヘルプのページには機械翻訳の文章が含まれる場合があります。</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/family-link-settei/" className="btn-primary">ファミリーリンクの設定方法</Link>
              <Link href="/knowledge/smartphone-izon-app/" className="btn-accent">スマホ依存対策の無料機能</Link>
              <Link href="/knowledge/anshin-filter/" className="btn-primary">あんしんフィルターとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
