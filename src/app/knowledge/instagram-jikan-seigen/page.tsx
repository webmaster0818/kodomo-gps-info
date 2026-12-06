import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'インスタの時間制限のかけ方｜ティーンアカウントの初期設定・保護者の1日の上限・スリープモードを Instagram 公式で確認【2026年12月】',
  description:
    '子どもの Instagram（インスタ）に時間制限をかける方法を公式情報で整理しています。13〜17歳のティーンアカウントの初期設定（60分の通知・22時〜7時のスリープモード）、保護者が設定できる1日の上限とブロック、本人の設定、スマホ側の制限をまとめています。',
  keywords: ['インスタ 時間制限', 'Instagram 時間制限', 'インスタ 時間制限 子供', 'インスタ ティーンアカウント', 'インスタ ペアレンタルコントロール'],
};

const CHECKED = '2026年12月7日確認';
const IG = (id: string) => `https://help.instagram.com/${id}/?locale=ja_JP`;

const rows: [string, string, string][] = [
  ['1日の利用時間', '1日60分で、アプリを閉じるよう通知（ヘルプでは1日の時間制限の初期値1時間）', '1日の上限を設定し、「リマインダーを表示」か「利用を完全にブロック」を選べます'],
  ['夜間', '毎日22時〜7時はスリープモード（通知をミュート・DM に自動返信）', 'スリープモードにする曜日と時間を設定できます'],
  ['時間の延長', '—', '子どもが延長をリクエストでき、保護者が応答しないと子どもの時間帯で午前0時に期限切れ'],
  ['利用時間の確認', '本人は過去7日間の平均を確認できます', '過去7日間にすべての端末で使った時間を確認できます'],
  ['設定の変更', '13〜15歳は保護者の許可なしに保護を弱められません', '—'],
];

const faqData = [
  {
    q: 'インスタは何歳から使えますか？',
    a: 'Instagram の利用規約では、13歳以上（または自国で Instagram を利用できる法定年齢以上）であることが条件です。13〜17歳の利用者は「ティーンアカウント」として、非公開アカウントやメッセージの制限などの保護が初期設定で適用されます（2026年12月7日確認）。',
  },
  {
    q: 'ティーンアカウントは日本でも使われていますか？',
    a: 'Meta は2025年1月21日（日本時間）に、ティーンアカウントを日本でも導入し、13〜17歳の国内利用者を順次自動的に移行すると発表しました。2026年11月には、AI による年齢推定で10代と推定された利用者にも保護を適用する取り組みを日本を含む国と地域に広げると発表しています。',
  },
  {
    q: '保護者は子どものインスタを完全に止められますか？',
    a: 'ペアレンタルコントロールを設定すると、保護者は1日の上限時間を決め、上限に達したときにリマインダーを出すか Instagram の利用を完全にブロックするかを選べます。保護者と子どもの両方でペアレンタルコントロールを設定している必要があります。',
  },
  {
    q: '休憩を促す通知はありますか？',
    a: 'Meta は2021年12月に、一定時間以上の利用で休憩を促す機能を発表しています。ただし、2026年12月7日時点で現在の設定手順を案内する公式ヘルプは確認できませんでした。当サイトでは、確認できた「1日の上限」とスリープモードを中心に紹介しています。',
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

export default function InstagramJikanSeigenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'インスタの時間制限のかけ方', datePublished: '2026-12-07', dateModified: '2026-12-07', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'インスタの時間制限のかけ方' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">SNS</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どものインスタに時間制限をかける方法</h1>
          <p className="text-g600 text-lg">Instagram のティーンアカウントの初期設定と、保護者が使える時間の管理機能を、Instagram・Meta の公式情報で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：止めたいなら保護者のペアレンタルコントロールで「ブロック」を選びます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>初期設定</strong>：13〜17歳のティーンアカウントは、1日60分でアプリを閉じるよう通知が出て、22時〜7時はスリープモードになります。通知だけでは利用は止まりません。</li>
              <li>・<strong>保護者の設定</strong>：ペアレンタルコントロールを設定すると、1日の上限時間を決め、上限で利用を完全にブロックすることもできます。スリープモードの曜日と時間も設定できます。</li>
              <li>・<strong>スマホ側</strong>：Android はファミリーリンクのアプリの上限、iPhone はスクリーンタイムの許容時間（ソーシャルメディアのカテゴリ）でも制限できます。</li>
            </ul>
          </div>

          <h2 className="section-title">ティーンアカウントの初期設定と保護者の設定（当サイト整理）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">ティーンアカウントの初期設定</th>
                  <th className="p-3 text-left border-b-2 border-blue">保護者のペアレンタルコントロール</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([k, d, p]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{k}</td>
                    <td className="p-3 text-g700">{d}</td>
                    <td className="p-3 text-g700">{p}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a('https://about.instagram.com/ja-jp/community/teen-accounts', 'Instagram「ティーンアカウント」')}・{a('https://about.fb.com/ja/news/2025/01/instagram-teen-accounts-in-japan/', 'Meta ニュースルーム（2025年1月）')}・Instagram ヘルプセンター {a(IG('414934160431303'), 'ペアレンタルコントロールの時間管理')}・{a(IG('2049425491975359'), '1日の上限')}・{a(IG('195902884574087'), '利用時間の確認')}（{CHECKED}）</p>

          <h2 className="section-title">保護者が1日の上限を設定する手順</h2>
          <ol className="space-y-2 text-sm text-g700 mb-3 list-decimal pl-5">
            <li>保護者と子どもの両方で、Instagram のペアレンタルコントロールを設定します。</li>
            <li>保護者の Instagram でメニューから［ティーンアカウントのペアレンタルコントロール］をタップし、子どものアカウントを選びます。</li>
            <li>［時間管理］→［1日の上限］で時間を決め、上限に達したときに「アプリを閉じるリマインダーを表示」するか「Instagram の利用を完全にブロック」するかを選びます。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">複数の端末で Instagram を使っている場合、時間制限は Instagram に費やした合計時間に対して適用されると案内されています。子どもは時間の延長をリクエストでき、保護者が応答しない場合は子どもの時間帯で午前0時を過ぎると期限切れになります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(IG('414934160431303'), 'Instagram ヘルプセンター「ペアレンタルコントロールの時間管理」')}（{CHECKED}）。Meta のファミリーセンター（familycenter.meta.com）のページは、この日の確認時に表示できませんでした。</p>

          <h2 className="section-title">本人が自分で1日の上限を設定する手順</h2>
          <ol className="space-y-2 text-sm text-g700 mb-3 list-decimal pl-5">
            <li>プロフィールからメニューを開きます。</li>
            <li>［Instagramの利用方法］の下の［利用時間］→［1日の上限］をタップします。</li>
            <li>時間数を選んで戻ります。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">ヘルプセンターでは、ティーンアカウントの1日の時間制限は初期値1時間で、保護者が上限に達したら使えないよう設定している場合もあると説明されています。過去7日間の平均利用時間は、メニューの［アクティビティ］→［時間管理］で確認できます（ヘルプのページによってメニューの名称が異なります）。</p>
          <p className="text-xs text-g400 mb-8">出典：Instagram ヘルプセンター {a(IG('2049425491975359'), '1日の上限')}・{a(IG('195902884574087'), '利用時間の確認')}（{CHECKED}）</p>

          <h2 className="section-title">スマホ側で Instagram を制限する</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>Android（ファミリーリンク）</strong>：［利用時間］→［アプリの制限］で Instagram を選び、［利用時間の上限を設定］で時間と分を選びます。Android 7.0 以降で使えます。</li>
            <li>・<strong>iPhone（スクリーンタイム）</strong>：新しいペアレンタルコントロールでは、「許容時間」で「ソーシャルメディア」などのカテゴリごとに使える時間を管理します。ファミリーの中にアップデートできない端末がある場合は、以前のバージョンのスクリーンタイムを使えます。</li>
          </ul>
          <p className="text-xs text-g400 mb-3">出典：{a('https://support.google.com/families/answer/15957417?hl=ja', 'Google For Families ヘルプ「アプリの制限時間を設定する」')}・{a('https://support.apple.com/ja-jp/108806', 'Apple サポート「スクリーンタイムでお子様を守る」')}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">Instagram の設定は Instagram のアカウントにかかり、スマホ側の制限は端末にかかります。両方を組み合わせると、別のアカウントや別の端末で使われる場合にも備えやすくなります。SNS で起きている被害の統計は「<Link href="/knowledge/kodomo-sns-trouble/" className="text-blue underline">子どものSNSトラブル</Link>」、写真投稿の注意点は「<Link href="/knowledge/kodomo-shashin-sns/" className="text-blue underline">子どもの写真をSNSに載せるときの注意点</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a(IG('581066165581870'), 'Instagram 利用規約')}・{a('https://about.fb.com/ja/news/2025/01/instagram-teen-accounts-in-japan/', 'Meta（2025年1月）')}・{a('https://about.fb.com/ja/news/2026/11/expanding-teen-account-protections-to-teens-around-the-world/', 'Meta（2026年11月）')}・{a('https://about.fb.com/ja/news/2021/12/take_a_break/', 'Meta（2021年12月）')}ほか上記（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-sns-trouble/" className="btn-primary">子どものSNSトラブル</Link>
              <Link href="/knowledge/smartphone-izon-app/" className="btn-accent">スマホ依存対策の無料機能</Link>
              <Link href="/knowledge/youtube-jikan-seigen/" className="btn-primary">YouTubeの時間制限</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
