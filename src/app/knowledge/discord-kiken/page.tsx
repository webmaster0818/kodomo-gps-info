import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'Discordは子どもに危険？｜13歳以上の年齢条件・未成年の自動保護・ファミリーセンターで保護者が見られることを公式ヘルプで確認【2026年12月】',
  description:
    'Discord（ディスコード）を子どもが使うときの注意点を、Discord 公式の利用規約・ヘルプと警察庁の統計で整理しています。利用できる年齢、13〜17歳に自動で適用される保護、ファミリーセンターで保護者が見られること・見られないこと、通報とブロックの方法をまとめています。',
  keywords: ['Discord 危険', 'Discord 子供', 'Discord ファミリーセンター', 'Discord 何歳から', 'ディスコード 危険'],
};

const CHECKED = '2026年12月8日確認';
const DH = (id: string) => `https://support.discord.com/hc/ja/articles/${id}`;

const protections: [string, string][] = [
  ['センシティブな画像・動画', 'フレンドからの DM とサーバーのチャンネルではぼかし、知らない人からの DM ではブロック'],
  ['年齢制限（18歳以上）のサーバー・チャンネル', 'アクセスできない'],
  ['メッセージ・リクエスト', 'オン（フレンド以外からの DM は別の受信ボックスへ）。未成年はオフにできない'],
  ['DM のスパムフィルター', '「全てをフィルターする」（本人が変更できる）'],
  ['フレンド申請のアラート', '共通のフレンドや200人未満の共通サーバーがない相手からの申請に、承認前の警告'],
  ['アクティビティの共有', 'フレンドと、参加している小規模サーバー（200人以下）のメンバーにだけ表示'],
];

const faqData = [
  {
    q: 'Discord は何歳から使えますか？',
    a: 'Discord の利用規約では、13歳以上であり、かつ居住する国の法律で定められた最低年齢を満たしていることが条件です。ヘルプでは、国によっては16歳以上が必要な場合があり、最低年齢に満たないと判明したアカウントは停止されると案内されています。日本向けの最低年齢を個別に示したページは、確認日時点で見つかりませんでした（2026年12月8日確認）。',
  },
  {
    q: '保護者は子どもの Discord のメッセージを読めますか？',
    a: '読めません。ファミリーセンターのヘルプには「お子様が送信したメッセージは表示されません」と明記されています。保護者が見られるのは、過去7日間の新しいフレンド、メッセージや通話をした相手、参加したサーバー、購入の合計額などの活動の概要です。',
  },
  {
    q: '知らない人から DM が届くことはありますか？',
    a: '未成年の年齢層のアカウントでは、フレンド以外からの DM はメッセージ・リクエストの受信ボックスに分けられ、知らない人からの DM に含まれるセンシティブな画像・動画はブロックされます。設定でサーバーメンバーからの DM を受け取らないようにし、フレンド申請を送れる相手を絞ることもできます。',
  },
  {
    q: '困った相手がいたときはどうすればよいですか？',
    a: '相手をブロックし（相手には通知されません）、メッセージを長押し（PC は右クリック）して［メッセージを報告］から Discord に通報します。保護者が子どものアカウントに入れない場合は、Discord のフォームからメッセージのリンクを付けて報告できます。身の危険がある場合は、Discord のヘルプでも警察への連絡が案内されています。',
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

export default function DiscordKikenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'Discordは子どもに危険？', datePublished: '2026-12-08', dateModified: '2026-12-08', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'Discordは子どもに危険？' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">SNS・ゲーム</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">Discord を子どもが使うときに保護者が知っておきたいこと</h1>
          <p className="text-g600 text-lg">Discord の年齢条件、未成年に自動で適用される保護、保護者向けのファミリーセンターを、Discord 公式の利用規約とヘルプで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：知らない人とつながれる仕組みがあるため、年齢条件と保護者の確認方法を先に押さえます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>年齢</strong>：利用規約では13歳以上（国の法律の最低年齢も満たすこと）が条件です。</li>
              <li>・<strong>自動の保護</strong>：13〜17歳の年齢層と判定されたアカウントには、知らない人からの DM の分離やセンシティブな画像のぼかし・ブロックが自動で適用されます。</li>
              <li>・<strong>保護者の確認</strong>：ファミリーセンターでつながると、過去7日間の交流相手や参加サーバーの概要が分かります。メッセージの中身は見られません。</li>
            </ul>
          </div>

          <h2 className="section-title">Discord で注意が必要な理由</h2>
          <p className="text-sm text-g700 mb-3">Discord は、フレンドとのメッセージや通話のほか、ゲームなどの話題ごとのサーバー（コミュニティ）に参加して、面識のない人とも文字・音声で交流できるサービスです。Discord 自身も、知らない相手からの DM やフレンド申請に警告を出す機能を設けています。</p>
          <p className="text-sm text-g700 mb-3">警察庁の統計では、令和7年に SNS に起因する事犯で被害にあった児童は1,566人でした（この統計の「SNS」には通信ゲームを含みます）。アプリ別の内訳は公表されていないため Discord での件数は分かりませんが、同じ資料にはオンラインゲームで知り合った小学生が被害にあった事例が掲載されています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a('https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenhikoujyokyo.pdf', '警察庁「令和7年における少年非行及び子供の性被害の状況」')}（{CHECKED}）。被害の内訳は「<Link href="/knowledge/kodomo-sns-trouble/" className="text-blue underline">子どものSNSトラブル</Link>」、手口は「<Link href="/knowledge/online-grooming/" className="text-blue underline">オンライングルーミングとは</Link>」で紹介しています。</p>

          <h2 className="section-title">13〜17歳のアカウントに自動で適用される保護</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">未成年の年齢層の設定</th>
                </tr>
              </thead>
              <tbody>
                {protections.map(([k, v]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800">{k}</td>
                    <td className="p-3 text-g700">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">Discord は年齢推定モデルで利用者を年齢層に自動で分類しており、年齢層がまだ特定されていない利用者にも、プロフィール・アクティビティの公開範囲を除いて同じ保護を適用すると説明しています。地域の規制により内容が若干異なる場合があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(DH('42178056096663'), 'Discord ヘルプ「未成年の年齢層は、どのような保護を受けられますか？」')}（2026年9月24日更新・{CHECKED}）</p>

          <h2 className="section-title">ファミリーセンターで保護者が見られること・見られないこと</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>見られること</strong>：過去7日間の新しいフレンド、メッセージや通話をした相手、参加したサーバー、Nitro を含む購入の合計額などの活動の概要。週1回のメールの要約もあります。</li>
            <li>・<strong>見られないこと</strong>：子どもが送ったメッセージの内容。つながる前の活動も表示されません。</li>
            <li>・<strong>保護者が変えられる設定</strong>：センシティブな画像のフィルター、フレンド申請を送れる相手、サーバーメンバーからの DM など。メッセージ・リクエストの設定を変えるには、保護者自身が成人の年齢層であることが必要です。</li>
          </ul>
          <ol className="space-y-2 text-sm text-g700 mb-3 list-decimal pl-5">
            <li>子どもが Discord のファミリーセンターで QR コードを表示するか、「保護者と接続」の招待リンクを保護者に共有します。</li>
            <li>保護者が QR コードをスキャンするか招待リンクを開き、接続リクエストを送ります（ウェブ版・アプリ版のどちらでも行えます）。</li>
            <li>子どもがリクエストを承認すると接続されます。子どもはいつでも接続を解除できます。</li>
          </ol>
          <p className="text-xs text-g400 mb-8">出典：{a(DH('14155043715735'), 'Discord ヘルプ「保護者向けのファミリーセンター FAQ」')}（2026年9月24日更新）・{a('https://discord.com/safety-family-center', 'Discord「Family Center」')}（{CHECKED}）</p>

          <h2 className="section-title">ブロックと通報の方法</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>ブロック</strong>：メンバーリスト・フレンドリスト・DM の［…］から［ブロック］を選びます。相手には通知されません。</li>
            <li>・<strong>DM を受け取る範囲</strong>：［コンテンツ＆ソーシャル］でサーバーメンバーからの DM をオフにでき、フレンド申請を送れる相手も絞れます。</li>
            <li>・<strong>通報</strong>：メッセージを長押し（PC は右クリック）して［メッセージを報告］を選び、違反の種類を選びます。保護者は、Discord のフォームからメッセージのリンクを付けて報告することもできます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a(DH('217916488'), 'Discord ヘルプ「ブロックとプライバシー設定」')}・{a(DH('360000291932'), '保護者からの報告')}・{a('https://discord.com/safety/360044103651-reporting-abusive-behavior-to-discord', 'Discord「不正行為の報告」')}（{CHECKED}）</p>

          <p className="text-sm text-g700 mb-8">家庭では、使ってよい年齢と時間、知らない人とのやり取りやサーバーへの参加のルールを先に決めておくと安心です。スマホ側の制限は「<Link href="/knowledge/parental-control/" className="text-blue underline">ペアレンタルコントロールとは</Link>」、家庭のルールの例は「<Link href="/knowledge/kodomo-smartphone-rule/" className="text-blue underline">子どものスマホのルール</Link>」をご覧ください。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a('https://discord.com/terms', 'Discord 利用規約')}・{a(DH('360040724612'), 'Discord ヘルプ（年齢の条件）')}ほか上記（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/online-grooming/" className="btn-primary">オンライングルーミングとは</Link>
              <Link href="/knowledge/kodomo-sns-trouble/" className="btn-accent">子どものSNSトラブル</Link>
              <Link href="/knowledge/parental-control/" className="btn-primary">ペアレンタルコントロールとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
