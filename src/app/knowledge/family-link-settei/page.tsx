import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'ファミリーリンクの設定方法｜利用時間・アプリ承認・位置情報・13歳以降の扱いを Google 公式ヘルプで確認【2026年11月】',
  description:
    'Google ファミリーリンクの設定方法を Google 公式ヘルプで整理しています。対応端末、子どもの Android での設定手順、1日の利用時間・休息時間・アプリ承認・位置情報と到着通知の条件、iPhone の子どもでできないこと、13歳になったときの扱いをまとめています。',
  keywords: ['ファミリーリンク 設定', 'ファミリーリンク 設定方法', 'ファミリーリンク 位置情報', 'ファミリーリンク 13歳', 'ファミリーリンク iPhone'],
};

const CHECKED = '2026年11月29日確認';
const H = (id: string) => `https://support.google.com/families/answer/${id}?hl=ja`;

const features: [string, string, string][] = [
  ['1日の利用時間の上限', '曜日ごとに設定できます。上限は端末ごとにかかり、2時間に設定すると各端末でそれぞれ2時間使えます。ロック中も電話の応答と緊急通報はできます。', '7103340'],
  ['休息時間・スクールタイム', 'Android 7 以降で使えます。週単位のスケジュールを設定でき、常に許可するアプリを指定できます。休息時間中も通話はいつでもできます。', '15938652'],
  ['アプリごとの上限', 'Android 7.0 以降または ChromeOS 83 以降で設定できます。システムアプリは対象外です。', '15957417'],
  ['アプリの承認', 'Google Play で承認が必要な範囲（すべて／有料のみ／アプリ内購入のみ／なし）を選べます。Google Play の課金システムを通じた購入にだけ適用されます。', '7039872'],
  ['アプリのブロック', '設定から約5分後、または端末がインターネットに接続されたときに有効になります。使用中のアプリはブロック前に1分間の警告が出ます。', '7103028'],
  ['Chrome のフィルタ', '「すべて許可」「露骨な表現を含むサイトを可能な限りブロック」「承認済みのサイトのみ」から選べます。日本ではアルプス システム インテグレーション株式会社によって拡張されたフィルタリングが提供されます。フィルタは完全ではないと明記されています。', '7087030'],
  ['端末の位置情報', 'ファミリーリンク アプリで子どもの Android 端末の位置を確認できます。ファミリーの場所ごとに到着・出発の通知を設定できます。', '7103413'],
];

const faqData = [
  {
    q: 'ファミリーリンクは何歳から何歳まで使えますか？',
    a: 'Google の公式ヘルプでは、保護者はファミリーリンク アプリで13歳（またはお住まいの国の該当する年齢）未満の子ども用 Google アカウントを作成でき、子どもの既存のアカウントに管理機能を設定することもできると案内されています。子どもが13歳以上の場合、保護者による使用制限は任意です（2026年11月29日確認）。',
  },
  {
    q: '子どもが iPhone でも使えますか？',
    a: '保護者側のアプリは iPhone でも使えますが、子どもが iPhone・iPad の場合は、利用時間の制限、端末の位置情報、アプリのアクティビティ、アプリのブロック、Chrome のウェブサイト制限が使えないと公式ヘルプに記載されています。子どもが iPhone の場合は Apple のスクリーンタイムとファミリー共有を使う方法があります。',
  },
  {
    q: '位置情報が表示されないのはなぜですか？',
    a: '公式ヘルプでは、子どもの端末の電源が入っていない、インターネットに接続されていない、最近使用されていない場合は位置情報を確認できないとしています。また、位置情報を適切に確認できるのは端末がモバイルデータ プランに加入している場合とされています。Wi-Fi だけで使う端末では、外出中の位置が更新されない場合があります。',
  },
  {
    q: '13歳になると管理は終わりますか？',
    a: '自動では終わりません。公式ヘルプでは、子どもが13歳（またはお住まいの国の該当する年齢）になると管理機能を停止できるようになると案内されています。13歳以上18歳未満の子どもが自分で停止するには保護者の承認が必要で、保護者はいつでも停止できます。停止すると保護者と子どもの両方に通知が届きます。',
  },
  {
    q: 'ファミリーリンクで保護者ができないことはありますか？',
    a: '公式ヘルプでは、画面のリモート閲覧、検索・Chrome・YouTube の履歴の確認、メールやメッセージの閲覧、通話内容を聞くことなどはできないと案内されています。',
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

export default function FamilyLinkSetteiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'ファミリーリンクの設定方法', datePublished: '2026-11-29', dateModified: '2026-11-29', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'ファミリーリンクの設定方法' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">Android</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ファミリーリンクの設定方法と管理できること</h1>
          <p className="text-g600 text-lg">Google ファミリーリンクの設定手順と、利用時間・アプリ・位置情報の管理機能を、Google の公式ヘルプの記載で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：子どもが Android なら、利用時間・アプリ・位置情報を保護者のスマホから管理できます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>設定</strong>：保護者のスマホにファミリーリンク アプリを入れ、子どもの Android 端末の「設定」→「Google」→「すべてのサービス」→「子供とファミリー」→「保護者による使用制限」から進めます。子どもの同意が必要です。</li>
              <li>・<strong>管理できること</strong>：1日の利用時間の上限、休息時間・スクールタイム、アプリの承認とブロック、Chrome のフィルタ、端末の位置情報と到着・出発の通知。</li>
              <li>・<strong>注意点</strong>：子どもが iPhone の場合、利用時間・位置情報・アプリのブロックは使えません。位置情報は電源・ネット接続が必要です。</li>
            </ul>
          </div>

          <h2 className="section-title">対応端末と前提条件</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>保護者側のアプリ</strong>：Android 6.0 以降、iPhone・iPad、Chromebook で使えます。iPhone の対応バージョンはヘルプのページによって記載が異なります（iOS 16 以降／iOS 13 以降など）。</li>
            <li>・<strong>管理できる子どもの端末</strong>：Android 端末、Chromebook（ChromeOS 71 以降）、Fitbit Ace LTE。Android の対応バージョンもページにより 5.0 以降／6.0 以降と記載が異なります。</li>
            <li>・<strong>アカウント</strong>：13歳未満の子ども用 Google アカウントを保護者が作成するか、子どもの既存のアカウントに管理機能を設定します。既存のアカウントを管理する場合は、子どもの同意と、保護者と同じ国に住んでいることが必要です。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：Google For Families ヘルプ {a(H('7101025'), 'ファミリー リンクを使ってみる')}・{a(H('9055704'), 'お子様のアカウントを管理する')}・{a(H('9116646'), '管理対象のデバイス')}（{CHECKED}）。ヘルプのページには機械翻訳の文章が含まれる場合があると記載されています。</p>

          <h2 className="section-title">設定の手順（子どもが Android の場合）</h2>
          <ol className="space-y-2 text-sm text-g700 mb-3 list-decimal pl-5">
            <li>保護者のスマートフォンにファミリーリンク アプリをインストールし、保護者の Google アカウントでログインします。</li>
            <li>子どもの Android 端末で「設定」→「Google」→「すべてのサービス」→「子供とファミリー」→「保護者による使用制限」を開きます。</li>
            <li>画面の案内に従って子どものアカウントと保護者のアカウントを結び付けます。子どもの同意が必要です。</li>
            <li>保護者のアプリから、利用時間の上限・休息時間・アプリの承認・位置情報などを設定します。</li>
          </ol>
          <p className="text-xs text-g400 mb-8">出典：{a(H('9055704'), 'Google For Families ヘルプ「お子様のアカウントを管理する」')}（{CHECKED}）</p>

          <h2 className="section-title">ファミリーリンクで管理できること</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">機能</th>
                  <th className="p-3 text-left border-b-2 border-blue">公式ヘルプの記載</th>
                </tr>
              </thead>
              <tbody>
                {features.map(([k, v, id]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{a(H(id), k)}</td>
                    <td className="p-3 text-g700">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：表の各機能名のリンク先（Google For Families ヘルプ・{CHECKED}）</p>

          <h2 className="section-title">位置情報を確認するときの条件</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・子どもの端末の電源が入っていない、インターネットに接続されていない、最近使用されていない場合は確認できません。</li>
            <li>・位置情報を適切に確認できるのは、子どもの端末がモバイルデータ プランに加入している場合です。</li>
            <li>・確認できるのは一度に1台です。子どもが複数の端末でログインしている場合は、最も使用されている端末の位置が表示されます。</li>
            <li>・到着・出発の通知を使うには、ファミリーの場所を設定し、子どもの端末で［位置情報の精度］（または［高精度］）をオンにします。オフの場合は通知もオフになります。</li>
          </ul>
          <p className="text-xs text-g400 mb-3">出典：{a(H('7103413'), 'Google For Families ヘルプ「お子様の位置情報を確認、管理する」')}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">スマートフォンを持たせる前の年齢や、電池・通信の条件に左右されずに居場所を確認したい場合は、専用の子ども用GPS端末も選択肢です。「<Link href="/knowledge/smartphone-vs-gps/" className="text-blue underline">子供にスマホとGPS、どっちがいい？</Link>」で違いを整理しています。</p>

          <h2 className="section-title">子どもが13歳になったとき</h2>
          <p className="text-sm text-g700 mb-3">子どもが13歳（またはお住まいの国の該当する年齢）になると、管理機能を停止できるようになります。13歳以上18歳未満の子どもが自分で停止するには保護者の承認が必要で、保護者はいつでも停止できます。停止すると保護者と子どもの両方に通知が届きます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(H('9055704'), 'Google For Families ヘルプ「お子様のアカウントを管理する」')}・{a('https://families.google/intl/ja/familylink/faq/', 'ファミリー リンク よくある質問')}（{CHECKED}）</p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              携帯各社のフィルタリング「<Link href="/knowledge/anshin-filter/" className="text-blue underline">あんしんフィルター</Link>」との違いや、iPhone のスクリーンタイムなど使いすぎ対策の機能は「<Link href="/knowledge/smartphone-izon-app/" className="text-blue underline">スマホ依存対策に使える無料の公式機能</Link>」で整理しています。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の Google 公式ヘルプ（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/anshin-filter/" className="btn-primary">あんしんフィルターとは</Link>
              <Link href="/knowledge/smartphone-izon-app/" className="btn-accent">スマホ依存対策の無料機能</Link>
              <Link href="/knowledge/smartphone-vs-gps/" className="btn-primary">スマホとGPSの比較</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
