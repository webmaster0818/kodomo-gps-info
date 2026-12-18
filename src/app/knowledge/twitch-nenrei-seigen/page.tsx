import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "Twitchの年齢制限は何歳から？｜13歳以上・18歳未満は保護者の監督が条件、成人向けラベルの初期設定と保護者の管理機能をTwitch公式で確認【2026年12月】",
  description:
    "Twitchの年齢制限を利用規約で確認し、13歳未満の扱い、18歳未満で初期設定では見えない4種類の成人向けラベル、2026年7月に始まった保護者の管理機能、アプリストアの年齢区分と配信・収益化の条件をまとめました。",
  keywords: ["Twitch 年齢制限", "Twitch 何歳から", "Twitch 子供", "Twitch 保護者"],
};

const CHECKED = '2026年12月18日確認';

const faqData = [
  {
    q: "Twitchは何歳から使えますか？",
    a: "利用規約では13歳以上です。13〜17歳は、規約に同意した親または法定後見人の監督の下でのみ利用できます。アプリストアの年齢区分は App Store が12+、Google Play が12歳以上です。",
  },
  {
    q: "小学生がTwitchのアカウントを作ってもいいですか？",
    a: "13歳未満は規約上利用できません。13歳未満だと書き込むと、冗談でもアカウントは永久に停止されます。",
  },
  {
    q: "保護者がTwitchの利用を管理できますか？",
    a: "2026年7月から、保護者のアカウントと13〜17歳のアカウントを連携する管理機能があります。配信やウィスパーの禁止、見られる配信の制限、1日5分〜24時間の利用時間の上限を設定でき、毎週利用状況のメールが届きます。",
  },
  {
    q: "Twitchで中学生が配信してもいいですか？",
    a: "規約上は13歳以上なら可能ですが、18歳未満は保護者の監督が条件です。保護者は管理機能で配信を禁止できます。配信する場合は、チャットの管理の方法と、顔や学校などの個人情報を出さないルールを先に決めてください。",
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

export default function TwitchNenreiSeigenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Twitchの年齢制限", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "Twitchの年齢制限" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">配信サービス</span>
            <span className="tag-pill bg-orange text-white">年齢制限</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">Twitchの年齢制限は何歳から？規約・初期設定・保護者の管理機能</h1>
          <p className="text-g600 text-lg">Twitch を何歳から使えるかと、子どもに使わせるときの設定を、Twitch の利用規約と公式のヘルプで確認しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：Twitchは13歳以上。18歳未満は親または法定後見人の監督の下での利用が条件です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>年齢</strong>：13歳未満は利用不可。13〜17歳は保護者の監督が条件（利用規約）。</li>
              <li>・<strong>初期設定</strong>：18歳未満は、性的なテーマ・薬物・暴力・ギャンブルのラベル付き配信が非表示。</li>
              <li>・<strong>管理機能</strong>：2026年7月から、配信・ウィスパーの禁止や1日の時間上限を保護者が設定可能。</li>
              <li>・<strong>アプリ</strong>：App Store 12+、Google Play 12歳以上。</li>
            </ul>
          </div>

          <h2 className="section-title">利用規約の年齢：13歳から、18歳未満は保護者の監督が条件</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年齢</th>
                  <th className="p-3 text-left border-b-2 border-blue">利用規約上の扱い（日本に住む場合）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">13歳未満</td>
                  <td className="p-3 text-left text-g700">利用できない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">13〜17歳</td>
                  <td className="p-3 text-left text-g700">利用規約に同意した親または法定後見人の監督の下でのみ利用できる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">18歳以上</td>
                  <td className="p-3 text-left text-g700">単独で利用できる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">Twitch の利用規約は、13歳未満（オーストラリアは16歳未満）の利用を認めていません。最低年齢以上でも、住んでいる地域の法律で成年に達していない人は、親または法定後見人の監督の下でのみ利用できるとしています。日本の成年年齢は、民法の改正で2022年4月1日から18歳です。上の表の13〜17歳の行は、規約と日本の成年年齢を当サイトが組み合わせたものです。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://legal.twitch.com/legal/terms-of-service/", "Twitch 利用規約 第2条")}、{a("https://www.moj.go.jp/MINJI/minji07_00218.html", "法務省「民法（成年年齢関係）改正」")}（{CHECKED}）</p>
          <h2 className="section-title">13歳未満とわかった場合</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・Twitch 上で13歳未満だと書くと、冗談であってもアカウントは永久に停止されます（コミュニティガイドライン）。</li>
            <li>・保護者は privacy@twitch.tv に連絡して、子どものアカウントの閉鎖や個人情報の削除を求めることができます。</li>
            <li>・13〜16歳の子どものアカウントも、保護者が閉鎖を求めることができるとヘルプに書かれています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://safety.twitch.tv/s/article/Community-Guidelines", "Twitch コミュニティガイドライン Youth Safety")}、{a("https://safety.twitch.tv/s/article/Guide-Parents-Educators", "Twitch 保護者・教育者向けガイド")}、{a("https://help.twitch.tv/s/article/date-of-birth-changes", "Twitch ヘルプ 生年月日の変更")}（{CHECKED}）</p>
          <h2 className="section-title">成人向けの配信：7種類のラベルと、18歳未満の初期設定</h2>
          <p className="text-sm text-g700 mb-3">Twitch は、配信の内容に「コンテンツ分類ラベル」を付ける仕組みを使っています。18歳未満の利用者には、そのうち4種類のラベルが付いた配信が<strong>初期設定で表示されません</strong>。ただし、本人が設定で変えられます。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">ラベル</th>
                  <th className="p-3 text-left border-b-2 border-blue">18歳未満の初期設定</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">性的なテーマ</td>
                  <td className="p-3 text-left text-g700">非表示</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">薬物・酩酊・過度のたばこ使用</td>
                  <td className="p-3 text-left text-g700">非表示</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">暴力的・残酷な描写</td>
                  <td className="p-3 text-left text-g700">非表示</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ギャンブル</td>
                  <td className="p-3 text-left text-g700">非表示</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">成人向けレーティングのゲーム</td>
                  <td className="p-3 text-left text-g700">表示（画面に小さな表示が出る）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">著しく下品な言葉</td>
                  <td className="p-3 text-left text-g700">表示（画面に小さな表示が出る）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">政治・社会的に繊細な話題</td>
                  <td className="p-3 text-left text-g700">表示（画面に小さな表示が出る）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">フォローしている配信者の配信は、この非表示の設定の対象外です。米国の ESRB で「Adults Only」指定のゲームは、配信そのものが禁止されています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.twitch.tv/s/article/content-classification-labels", "Twitch ヘルプ「コンテンツ分類ラベル」")}、{a("https://safety.twitch.tv/s/article/Viewer-Controls", "Twitch Safety「Viewer Controls」")}。日本語のラベル名は当サイトの訳です（{CHECKED}）</p>
          <h2 className="section-title">保護者向けの管理機能（2026年7月開始）</h2>
          <p className="text-sm text-g700 mb-3">Twitch は2026年7月22日に、13〜17歳のアカウント向けのペアレンタルコントロールを発表しました。保護者も自分の Twitch アカウントを作り、子どものアカウントと連携します。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">できること</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">配信の禁止</td>
                  <td className="p-3 text-left text-g700">子どもが配信できないようにする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ウィスパー（DM）の禁止</td>
                  <td className="p-3 text-left text-g700">ウィスパーの送受信をできないようにする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">視聴の制限</td>
                  <td className="p-3 text-left text-g700">コンテンツ分類ラベルに基づいて見られる配信を制限する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1日の利用時間の上限</td>
                  <td className="p-3 text-left text-g700">5分〜24時間で設定</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">毎週のメール</td>
                  <td className="p-3 text-left text-g700">ウィスパーを送った相手・ブロックした相手・見たチャンネル・使った金額・配信と視聴の時間</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・保護者1人で、子ども10人まで連携できます。</li>
            <li>・子どもが連携を解除すると保護者にメールが届き、18歳になると自動で解除されます。</li>
            <li>・利用は任意です。13〜17歳に必須ではないとヘルプに書かれています（2026年12月18日時点）。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://safety.twitch.tv/s/article/Introducing-Parental-Controls-for-Teen-Accounts", "Twitch Safety「Introducing Parental Controls for Teen Accounts」（2026年7月22日）")}、{a("https://help.twitch.tv/s/article/family-center", "Twitch ヘルプ「Family Center」")}（{CHECKED}）</p>
          <h2 className="section-title">親子で確認したい安全設定</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>知らない人からのウィスパーを断る</strong>：設定の「プライバシー」にある「Block Whispers from Strangers」をオンにします。初期値は公式の説明が食い違っているため、実際の画面で確認してください。</li>
            <li>・<strong>ブロック</strong>：ブロックした相手は、ウィスパー・フォロー・配信の視聴ができなくなり、相手には通知されません。</li>
            <li>・<strong>通報</strong>：配信・チャット・ウィスパー・クリップごとに通報できます。未成年への性的な要求は「Child Endangerment」で通報します。</li>
            <li>・<strong>チャットのフィルター</strong>：差別・性的な言葉・敵意・下品な言葉の4区分で、すべてのチャンネルに適用されます。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">Twitch の保護者向けガイドは、チャットで体を見せるようあおられること、偽の投げ銭、個人情報の聞き出し、知らない人のリンクなどを注意点に挙げています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.twitch.tv/s/article/how-to-use-whispers", "Twitch ヘルプ「ウィスパー」")}、{a("https://help.twitch.tv/s/article/about-bans-blocking-and-suspensions", "同「BAN・ブロック・停止」")}、{a("https://safety.twitch.tv/s/article/Viewer-Controls", "Twitch Safety「Viewer Controls」")}、{a("https://safety.twitch.tv/s/article/Guide-Parents-Educators", "同 保護者・教育者向けガイド")}（{CHECKED}）</p>
          <h2 className="section-title">アプリの年齢区分と、配信・収益化の年齢</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">App Store（日本）</td>
                  <td className="p-3 text-left text-g700">12+</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Google Play（日本）</td>
                  <td className="p-3 text-left text-g700">12歳以上・保護者の指導を推奨</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">配信</td>
                  <td className="p-3 text-left text-g700">13歳以上なら規約上は可能（18歳未満は保護者の監督が条件）。保護者は管理機能で配信を禁止できる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">収益化（アフィリエイト）</td>
                  <td className="p-3 text-left text-g700">13歳以上で申し込める。18歳未満は親または保護者が収益化配信者契約に同意する必要がある</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">アプリストアの年齢区分は、Twitch の利用規約の最低年齢（13歳）とは別の基準です。オーストラリアでは2025年12月10日から16歳未満がアカウントを作れなくなり、英国では一部のラベル付き配信の視聴に顔による年齢確認が求められています。日本が年齢確認の対象地域だという記載は見当たりませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://apps.apple.com/jp/app/id460177396", "App Store Twitch")}、{a("https://play.google.com/store/apps/details?id=tv.twitch.android.app&hl=ja&gl=JP", "Google Play Twitch")}、{a("https://help.twitch.tv/s/article/joining-the-affiliate-program", "Twitch ヘルプ「アフィリエイトプログラム」")}、{a("https://safety.twitch.tv/s/article/Age-Assurance-on-Twitch", "Twitch Safety「Age Assurance on Twitch」")}、{a("https://help.twitch.tv/s/article/age-verification", "Twitch ヘルプ「年齢確認」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://legal.twitch.com/legal/terms-of-service/", "Twitch 利用規約")}、{a("https://safety.twitch.tv/s/article/Community-Guidelines", "Twitch コミュニティガイドライン")}、{a("https://help.twitch.tv/s/article/family-center", "Twitch ヘルプ「Family Center」")}、{a("https://apps.apple.com/jp/app/id460177396", "App Store Twitch")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/sns-nenrei-seigen/" className="btn-primary">SNSの年齢制限</Link>
              <Link href="/knowledge/discord-kiken/" className="btn-accent">Discordの危険性</Link>
              <Link href="/knowledge/online-grooming/" className="btn-primary">オンライングルーミング</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
