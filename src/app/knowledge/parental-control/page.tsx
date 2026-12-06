import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'ペアレンタルコントロールとは｜iPhone・Android・Switch・PS5・Xbox・YouTubeで使える公式機能と保護者の利用状況を比較【2026年12月】',
  description:
    'ペアレンタルコントロール（保護者による使用制限）とは何かと、スマホ・ゲーム機・YouTube で使える公式機能を各社の公式ページで比較しています。利用時間・年齢制限・購入の承認の可否、法律で決まっている携帯会社のフィルタリング、保護者の利用状況（こども家庭庁の調査）をまとめています。',
  keywords: ['ペアレンタルコントロール', 'ペアレンタルコントロール とは', 'ペアレンタルコントロール 設定', 'ペアレンタルコントロール ゲーム機', 'ペアレンタルコントロール スマホ'],
};

const CHECKED = '2026年12月7日確認';

const tools: [string, string, string, string, string][] = [
  ['iPhone・iPad', 'スクリーンタイム（ファミリー共有）', 'カテゴリ別の時間・時間帯のスケジュール', '年齢レートでの制限・18歳未満は成人向けサイトの制限が初期設定でオン', '13歳未満は「承認と購入のリクエスト」が初期設定でオン'],
  ['Android', 'Google ファミリーリンク', '1日の上限・おやすみ時間・アプリごとの上限', 'Google Play の成人向けコンテンツの制限・Chrome のフィルタ', 'アプリのダウンロード・購入の承認（Google Play の課金のみ）'],
  ['Nintendo Switch', 'Nintendo みまもり Switch（無料アプリ）', '約束の時間に自動でゲームを止められる', 'CERO の年齢制限にあわせて設定', '購入の制限はニンテンドーアカウントの設定から'],
  ['PlayStation 5', 'ファミリー管理・ペアレンタルコントロール', 'あそぶ時間の設定', 'ゲームの年齢制限・ウェブの閲覧', '利用限度額（月額）。初期設定は0円'],
  ['Xbox', 'Xbox ファミリー設定（無料サービス）', '曜日ごとのスケジュール', '年齢に応じたコンテンツフィルター', '「保護者に確認する」で購入を承認'],
  ['YouTube', '管理対象のお子様のアカウント・YouTube Kids', 'YouTube Kids のタイマー・ショート フィードの上限', '年齢に応じた3段階のコンテンツ設定', '—'],
];

const faqData = [
  {
    q: 'ペアレンタルコントロールとは何ですか？',
    a: '保護者が子どものスマホ・タブレット・ゲーム機などの使い方を管理する機能の総称です。各社の公式ページでは、利用時間の制限、年齢に合わないアプリ・ゲーム・サイトの制限、購入の承認、位置情報の確認などができると案内されています。iPhone はスクリーンタイム、Android はファミリーリンク、Nintendo Switch は「Nintendo みまもり Switch」のように、機器ごとに名称と設定方法が異なります（2026年12月7日確認）。',
  },
  {
    q: 'ペアレンタルコントロールは無料で使えますか？',
    a: 'Nintendo は「Nintendo みまもり Switch」を、Xbox はファミリー設定を、それぞれ公式ページで無料と案内しています。iPhone のスクリーンタイム、Android のファミリーリンク、PlayStation のファミリー管理は端末やアカウントの標準機能として提供されていますが、確認した公式ページに「無料」という記載はありませんでした。',
  },
  {
    q: 'スマホのフィルタリングは法律で決まっているのですか？',
    a: '青少年インターネット環境整備法では、携帯電話会社に対し、契約者または使用者が18歳未満の場合はフィルタリングサービスの利用を条件として提供することを義務づけています（第15条）。ただし、保護者が利用しない旨を申し出た場合は除かれます。契約時の年齢確認（第13条）、説明（第14条）、端末販売時の有効化措置（第16条）も定められています。',
  },
  {
    q: '保護者はどのくらいペアレンタルコントロールを使っていますか？',
    a: 'こども家庭庁の令和7年度調査では、子どもがスマートフォンを使う青少年の保護者の85.8%が何らかの方法で子どものネット利用を管理しており、上位はフィルタリング（49.2%）、対象年齢にあったサービスやアプリを使わせている（42.1%）、利用してもよい時間や場所を決めて使わせている（38.4%）でした。',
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

export default function ParentalControlPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'ペアレンタルコントロールとは', datePublished: '2026-12-07', dateModified: '2026-12-07', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'ペアレンタルコントロールとは' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">ゲーム機</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ペアレンタルコントロールとは｜機器別の公式機能の比較</h1>
          <p className="text-g600 text-lg">スマホ・ゲーム機・YouTube で使える保護者向けの管理機能を、各社の公式ページで比較しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：子どもが使う機器ごとに、メーカーの公式機能を設定します</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>意味</strong>：保護者が子どもの機器の利用時間・見られる内容・購入を管理する機能の総称です。</li>
              <li>・<strong>機器ごとに別</strong>：iPhone はスクリーンタイム、Android はファミリーリンク、Switch は Nintendo みまもり Switch、PS5 はファミリー管理、Xbox はファミリー設定です。1つ設定しても他の機器には効きません。</li>
              <li>・<strong>スマホの契約</strong>：18歳未満が使うスマホは、法律により携帯会社のフィルタリングを付けて提供されます（保護者が申し出れば外せます）。</li>
            </ul>
          </div>

          <h2 className="section-title">機器別の公式機能の比較（当サイト整理）</h2>
          <p className="text-sm text-g700 mb-3">各社の公式ページの記載を、「時間」「内容（年齢制限）」「購入」の3つの観点で当サイトが1つの表にまとめました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">機器</th>
                  <th className="p-3 text-left border-b-2 border-blue">公式機能</th>
                  <th className="p-3 text-left border-b-2 border-blue">時間</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容（年齢制限）</th>
                  <th className="p-3 text-left border-b-2 border-blue">購入</th>
                </tr>
              </thead>
              <tbody>
                {tools.map(([d, f, t, c, p]) => (
                  <tr key={d} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{d}</td>
                    <td className="p-3 text-g700">{f}</td>
                    <td className="p-3 text-g700">{t}</td>
                    <td className="p-3 text-g700">{c}</td>
                    <td className="p-3 text-g700">{p}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：Apple {a('https://support.apple.com/ja-jp/108806', 'スクリーンタイムでお子様を守る')}・{a('https://support.apple.com/ja-jp/105121', 'ペアレンタルコントロール')}、Google {a('https://support.google.com/families/answer/7101025?hl=ja', 'ファミリー リンクを使ってみる')}、任天堂 {a('https://www.nintendo.com/jp/hardware/switch/parentalcontrols/index.html', 'Nintendo みまもり Switch')}、PlayStation {a('https://www.playstation.com/ja-jp/support/account/ps5-parental-controls-spending-limits/', 'PS5のペアレンタルコントロールと利用限度額')}、Xbox {a('https://www.xbox.com/ja-JP/family-hub', 'ファミリー')}・{a('https://www.xbox.com/ja-JP/apps/family-settings-app', 'Xbox ファミリー設定アプリ')}、YouTube {a('https://support.google.com/youtube/answer/10315823?hl=ja', 'コンテンツ設定')}・{a('https://support.google.com/youtubekids/answer/6130558?hl=ja', 'YouTube Kids の利用時間を制限する')}（{CHECKED}）</p>

          <h2 className="section-title">スマホ（iPhone・Android）</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>iPhone</strong>：ファミリー共有を設定し、家族がそれぞれ Apple Account を持っている必要があります。子どもが使えるアプリやコンテンツ、連絡相手、利用時間を管理でき、時間はアプリのカテゴリ別に制限できます。</li>
            <li>・<strong>Android</strong>：保護者のスマホにファミリーリンク アプリを入れ、子どもの Android（6.0 以降）を管理します。13歳未満の子ども用 Google アカウントを保護者が作成でき、位置情報の確認もできます。子どもの iPhone・iPad は管理できません。</li>
          </ul>
          <p className="text-xs text-g400 mb-3">出典：{a('https://support.apple.com/ja-jp/108806', 'Apple サポート')}・{a('https://support.google.com/families/answer/7101025?hl=ja', 'Google For Families ヘルプ')}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">設定の手順は「<Link href="/knowledge/family-link-settei/" className="text-blue underline">ファミリーリンクの設定方法</Link>」、iPhone を含む使いすぎ対策は「<Link href="/knowledge/smartphone-izon-app/" className="text-blue underline">スマホ依存対策に使える無料の公式機能</Link>」で紹介しています。</p>

          <h2 className="section-title">ゲーム機（Switch・PS5・Xbox）</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>Nintendo Switch</strong>：「Nintendo みまもり Switch」は、最大2名の保護者のスマートフォンからみまもれる無料アプリです。保護者（18歳以上）のニンテンドーアカウントが必要です。「16歳未満」または「みまもり対象」の子どもが「ゲームチャット」を使うには、保護者がアプリで許可する必要があります。</li>
            <li>・<strong>PlayStation 5</strong>：事前にファミリーを作成し、子どものアカウントをファミリーメンバーとして追加します。年齢に応じた制限レベルがあらかじめ設定されており、利用限度額（月額）の初期設定は0円です。PS VR・PS VR2 の対象年齢は12歳以上です。</li>
            <li>・<strong>Xbox</strong>：ファミリー設定は無料サービスで、プライバシー・支出・コンテンツフィルター・スクリーンタイムを年齢に応じて制限できます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a('https://www.nintendo.com/jp/hardware/switch/parentalcontrols/index.html', '任天堂')}・{a('https://www.playstation.com/ja-jp/support/account/ps5-parental-controls-spending-limits/', 'PlayStation サポート')}・{a('https://www.xbox.com/ja-JP/family-hub', 'Xbox')}（{CHECKED}）</p>

          <h2 className="section-title">法律で決まっている携帯会社のフィルタリング</h2>
          <p className="text-sm text-g700 mb-3">青少年インターネット環境整備法（「青少年」は18歳未満）では、携帯電話会社と販売店に次のことを義務づけています。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・第13条：契約時に使用者が青少年かどうかを確認する</li>
            <li>・第14条：青少年有害情報を閲覧する可能性やフィルタリングの必要性・内容を説明する</li>
            <li>・第15条：青少年が契約者・使用者の場合はフィルタリングの利用を条件として提供する（保護者が利用しない旨を申し出た場合を除く）</li>
            <li>・第16条：端末の販売時にフィルタリングの有効化措置を行う</li>
          </ul>
          <p className="text-xs text-g400 mb-3">出典：{a('https://laws.e-gov.go.jp/law/420AC1000000079', 'e-Gov 法令検索「青少年が安全に安心してインターネットを利用できる環境の整備等に関する法律」')}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">各社のフィルタリングの料金・年齢設定・解除方法は「<Link href="/knowledge/anshin-filter/" className="text-blue underline">あんしんフィルターとは</Link>」で比較しています。</p>

          <h2 className="section-title">データ：保護者の85.8%が何らかの方法で管理</h2>
          <p className="text-sm text-g700 mb-3">こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」（調査期間 令和7年11月1日〜12月18日・令和8年3月公表）の結果です。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・子どもがスマートフォンを使う青少年の保護者の85.8%が、何らかの方法で子どものネット利用を管理</li>
            <li>・取組の上位：フィルタリング 49.2%、対象年齢にあったサービスやアプリを使わせている 42.1%、利用してもよい時間や場所を決めて使わせている 38.4%</li>
            <li>・契約時または契約変更時にフィルタリングに加入した：青少年の保護者 54.3%、低年齢層（0〜9歳）の子どもの保護者 28.0%</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a('https://www.cfa.go.jp/policies/youth-kankyou/internet_research/results-etc/', 'こども家庭庁「青少年のインターネット利用環境実態調査」調査結果（概要）')} 概要15・17（{CHECKED}）</p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              アプリ・サービス別の設定は「<Link href="/knowledge/youtube-jikan-seigen/" className="text-blue underline">YouTubeの時間制限</Link>」「<Link href="/knowledge/instagram-jikan-seigen/" className="text-blue underline">インスタの時間制限</Link>」「<Link href="/knowledge/safesearch-settei/" className="text-blue underline">セーフサーチの設定方法</Link>」、解除の条件は「<Link href="/knowledge/family-link-kaijo/" className="text-blue underline">ファミリーリンクの解除方法</Link>」で紹介しています。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の各社公式ページ・e-Gov・こども家庭庁（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/anshin-filter/" className="btn-primary">あんしんフィルターとは</Link>
              <Link href="/knowledge/family-link-settei/" className="btn-accent">ファミリーリンクの設定方法</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-primary">子どものスマホのルール</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
