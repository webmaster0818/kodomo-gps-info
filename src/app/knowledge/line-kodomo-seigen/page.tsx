import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'LINEを子ども向けに制限する設定｜友だち追加の許可・メッセージ受信拒否・利用時間の上限の手順を公式ヘルプで確認【2026年11月】',
  description:
    '子どもの LINE で知らない人とつながらないための設定（IDによる友だち追加・友だちへの追加の許可・メッセージ受信拒否）と、スクリーンタイム・ファミリーリンクでの LINE の利用時間の制限を、公式ヘルプで確認した手順で整理しています。',
  keywords: ['LINE 子供 制限', 'LINE 子供 設定', 'LINE 友だち追加 許可 オフ', 'LINE メッセージ受信拒否', 'LINE 時間制限 子供'],
};

const CHECKED = '2026年11月30日確認';

type Row = { setting: string; path: string; effect: string };

const rows: Row[] = [
  { setting: 'IDによる友だち追加を許可', path: 'ホーム ＞ 設定 ＞ プロフィール', effect: 'オフにすると、LINE ID からの友だち追加を防げます' },
  { setting: '友だちへの追加を許可', path: 'ホーム ＞ 設定 ＞ 友だち', effect: 'オフにすると、電話番号をもとにした友だち追加を防げます' },
  { setting: 'メッセージ受信拒否', path: 'ホーム ＞ 設定 ＞ プライバシー管理', effect: '「知り合いかも？」に表示されている相手からのメッセージを拒否します。友だち追加済みの相手からのメッセージは拒否できません' },
  { setting: '友だち自動追加', path: 'ホーム ＞ 設定 ＞ 友だち', effect: 'オンにすると、端末の連絡先に登録された電話番号をもとに自動で友だちに追加されます。連絡先の相手を自動で追加したくない場合はオフのままにします' },
];

const faqData = [
  {
    q: '知らない人からLINEが届かないようにできますか？',
    a: 'LINE の公式ヘルプでは、「IDによる友だち追加を許可」と「友だちへの追加を許可」をオフにすると、LINE ID や電話番号からの友だち追加を防げると案内されています。あわせて「メッセージ受信拒否」をオンにすると、「知り合いかも？」に表示されている相手からのメッセージを拒否できます。ただし、すでに友だちに追加されている相手からのメッセージは拒否できません（2026年11月30日確認）。',
  },
  {
    q: '18歳未満の子どものLINEは、最初から制限されていますか？',
    a: 'LINE は年齢確認ができない利用者と18歳未満の利用者について、LINE ID の設定、ID・電話番号による友だち検索、グループへの招待、オープンチャットの一部機能（検索など）を利用できないようにしています。判定は利用者の年齢情報で行われるため、携帯電話会社でお子さまを利用者として登録しておく必要があります。',
  },
  {
    q: 'LINEだけ使える時間を制限できますか？',
    a: 'iPhone はスクリーンタイムの「アプリ使用時間の制限」で、個々のアプリを選んで上限を設定できます。Android は Google ファミリーリンクの「アプリの制限」で、アプリごとに1日の利用時間の上限を設定できます（Android 7.0以降）。LINE アプリそのものに保護者が利用時間を設定する機能は、LINE の公式ヘルプでは確認できませんでした。',
  },
  {
    q: 'オープンチャットを使わせない方法はありますか？',
    a: '年齢確認が完了していない場合、検索結果に一部のオープンチャットが表示されないようになっています（LINE ヘルプ）。トーンモバイルでは、Android 端末で LINE のオープンチャット・LINE 内課金・LINE カメラを個別に制限する機能が案内されています。',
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

export default function LineKodomoSeigenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'LINEを子ども向けに制限する設定｜友だち追加・メッセージ受信拒否・利用時間', datePublished: '2026-11-30', dateModified: '2026-11-30', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'LINEを子ども向けに制限する設定' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">LINE</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">LINEを子ども向けに制限する設定｜友だち追加・メッセージ受信拒否・利用時間</h1>
          <p className="text-g600 text-lg">子どもに LINE を使わせるときに保護者が確認したい設定を、LINE・Apple・Google の公式ヘルプに書かれた手順で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：LINE の設定3つと、OS の利用時間制限を組み合わせます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>知らない人とつながらない</strong>：「IDによる友だち追加を許可」「友だちへの追加を許可」をオフ、「メッセージ受信拒否」をオンにします。</li>
              <li>・<strong>18歳未満の自動制限</strong>：年齢確認ができない場合、ID・電話番号での友だち検索、グループへの招待、オープンチャットの検索などは使えません。お子さまを携帯会社に利用者登録しておきます。</li>
              <li>・<strong>利用時間</strong>：LINE だけの時間制限は、iPhone のスクリーンタイム、Android のファミリーリンクで設定します。</li>
            </ul>
          </div>

          <h2 className="section-title">LINE アプリで確認する設定</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">設定</th>
                  <th className="p-3 text-left border-b-2 border-blue">場所</th>
                  <th className="p-3 text-left border-b-2 border-blue">効果</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.setting} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800">{r.setting}</td>
                    <td className="p-3 text-g700 whitespace-nowrap">{r.path}</td>
                    <td className="p-3 text-g700">{r.effect}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a('https://help.line.me/line/smartphone/sp?contentId=20027010&lang=ja', 'LINE ヘルプ「知らない人からのメッセージ・友だち追加を防ぐ」')}、{a('https://help.line.me/line/smartphone/sp?contentId=200000585&lang=ja', 'LINE ヘルプ「友だち追加の方法」')}（{CHECKED}）。メッセージ受信拒否の初期値（オン・オフ）は、公式ヘルプでは確認できませんでした。お子さまの端末で現在の状態をご確認ください。</p>

          <h2 className="section-title">18歳未満に自動でかかる制限</h2>
          <p className="text-sm text-g700 mb-2">LINE は携帯各社と連携し、18歳未満の利用者と年齢確認をしていない利用者について、次の機能を利用できないようにしています。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・LINE ID の設定、ID・電話番号による友だち検索</li>
            <li>・グループへの招待</li>
            <li>・オープンチャットの一部機能（検索など）。年齢確認が完了していない場合、検索結果に一部のオープンチャットが表示されません</li>
          </ul>
          <p className="text-sm text-g700 mb-3">年齢の判定は契約者ではなく利用者の情報で行われます。保護者名義で契約している場合は、携帯会社でお子さまを利用者として登録しておかないと、正しく判定されません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a('https://help.line.me/line/smartphone/sp?lang=ja&contentId=20000400', 'LINE ヘルプ「年齢確認」')}、{a('https://help.line.me/line/smartphone/sp?contentId=20024174&lang=ja', 'LINE ヘルプ「オープンチャットの検索」')}、{a('https://guide.line.me/ja/safety/parents', 'LINE 安心安全ガイド（保護者の方へ）')}（{CHECKED}）</p>

          <h2 className="section-title">LINE の利用時間を制限する（OS の機能）</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>iPhone（スクリーンタイム）</strong>：「アプリ使用時間の制限」から「制限を追加」をタップし、カテゴリ名をタップして LINE を選びます。休止時間中にアプリをブロックし、制限に達したときに子どもが無視できないようにすることもできます。</li>
            <li>・<strong>Android（ファミリーリンク）</strong>：保護者のアプリで［利用時間］＞［利用時間の制限］＞［アプリの制限］から、アプリごとに1日の利用時間の上限を設定します。Android 7.0以降で利用できます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a('https://support.apple.com/ja-jp/guide/iphone/iphb0c7313c9/26/ios/26', 'Apple iPhone ユーザガイド（スクリーンタイム）')}、{a('https://support.google.com/families/answer/15957417?hl=ja', 'Google ファミリー ヘルプ（アプリの制限）')}（{CHECKED}）</p>

          <h2 className="section-title">携帯会社のフィルタリングとの関係</h2>
          <p className="text-sm text-g700 mb-3">ソフトバンクのあんしんフィルターでは、LINE は Android の「小学生」「中学生」、iOS の「4+」「9+」の設定で利用不可になっています。LINE を使わせる場合は、保護者が許可を設定する必要があります。LINE の保護者向けページでも、フィルタリングサービスのカスタマイズ設定が必要になる場合があると案内されています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a('https://www.softbank.jp/mobile/service/filtering/anshin-filter/access_control/', 'ソフトバンク あんしんフィルター アクセス制限')}、{a('https://guide.line.me/ja/safety/parents', 'LINE 安心安全ガイド')}（{CHECKED}）</p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              どの機種なら LINE が使えるかは「<Link href="/knowledge/kids-smartphone-line/" className="text-blue underline">キッズスマホ・キッズケータイでLINEは使える？</Link>」、Android 全体の管理は「<Link href="/knowledge/family-link-settei/" className="text-blue underline">ファミリーリンクの設定</Link>」で整理しています。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の LINE・Apple・Google・各社公式ページ（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kids-smartphone-line/" className="btn-primary">キッズスマホでLINEは使える？</Link>
              <Link href="/knowledge/smartphone-izon-app/" className="btn-accent">スマホ依存対策の無料機能</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-primary">子どものスマホのルール</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
