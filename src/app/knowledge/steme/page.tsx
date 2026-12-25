import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "ステメとは｜LINEのステータスメッセージは誰に見えるか・設定の手順と、子どもが書かないほうがよいこと【2026年12月】",
  description:
    "ステメはLINEのステータスメッセージの略です。誰に見えるか（友だち・友だちでないグループのメンバー・連携アプリ）、設定の手順、子どもが書かないほうがよいこと、保護者が確認したい友だち追加の設定を、LINE公式のヘルプで整理しました。",
  keywords: ["ステメ", "ステメ とは", "LINE ステータスメッセージ", "ステメ 子供"],
};

const CHECKED = '2026年12月26日確認';

const faqData = [
  {
    q: "ステメとは何の略ですか？",
    a: "LINEの「ステータスメッセージ」の略です。プロフィールに表示される短い一言です。",
  },
  {
    q: "ステメを変えると友だちに通知されますか？",
    a: "当サイトが確認したLINEの公式ヘルプには、変更が通知されるという記載は見当たりませんでした。ただし友だちリストには「プロフィール更新順」の並び替えがあり、変えた人が上に表示されます。",
  },
  {
    q: "ステメを友だち以外に見られますか？",
    a: "LINEのヘルプでは、友だちではないグループのメンバーにはメインプロフィールが表示されるとしています。グループに入っている場合は、友だち以外にも見られる前提で書いてください。",
  },
  {
    q: "子どもが悪口のようなステメを書いていました。どうすればよいですか？",
    a: "頭ごなしに叱らず、誰に向けたものか、何があったのかを聞いてください。書いた言葉は相手が読む可能性があることを伝え、消すか一緒に考えましょう。いじめが関わる場合は学校に相談してください。",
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

export default function StemePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ステメとは", datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "ステメとは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">LINE</span>
            <span className="tag-pill bg-orange text-white">ネットの安全</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ステメとは：LINEのステータスメッセージの見え方と、子どもに伝えたい注意</h1>
          <p className="text-g600 text-lg">ステメ（ステータスメッセージ）の見え方と設定、書かないほうがよいこと、保護者が確認したい設定を、LINEの公式ヘルプと文部科学省の調査で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">ステメはLINEのプロフィールに表示される一言で、友だちやグループのメンバーに見られます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・設定は「ホーム」→「設定」→「プロフィール」→「ステータスメッセージ」です。</li>
              <li>・ステメだけを特定の人に見せない設定は、LINEの公式ヘルプには見当たりませんでした。</li>
              <li>・学校名・地域・誕生日・特定の人への当てつけは書かないよう、子どもと決めておきましょう。</li>
            </ul>
          </div>

          <h2 className="section-title">ステメとは</h2>
          <p className="text-sm text-g700 mb-3">ステメは「ステータスメッセージ」の略で、LINEのプロフィールの名前の下などに表示される短い一言のことです。LINEのヘルプでは、ステータスメッセージで「LINEを利用する他のユーザーに自分の状況を知らせることができます」と説明しています。友だちリストからも、友だちのステータスメッセージを確認できます。</p>
          <p className="text-sm text-g700 mb-3">子どもの間では、今の気分・好きなもの・部活・誕生日の告知などを書くほか、特定の相手に向けた言葉を書くこともあります。名指ししない書き込みでも、読んだ側が自分のことだと受け取ると、トラブルになることがあります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.line.me/line/smartphone?lang=ja&contentId=20000134", "LINE ヘルプ「プロフィールを設定したい」")}、{a("https://guide.line.me/ja/customization/set-status.html", "LINE みんなの使い方ガイド「ステータスメッセージ」")}。2段落目は当サイトの補足です（{CHECKED}）</p>
          <h2 className="section-title">ステメの設定・変更の手順</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. LINEの「ホーム」→「設定」（歯車のアイコン）→「プロフィール」を開く。</li>
            <li>2. 「ステータスメッセージ」を押す。</li>
            <li>3. 文字を入力して「保存」を押す（入力画面の右下で字体を変えられます）。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">ホームタブの自分のアイコンや名前を押して設定する方法もあります。iPadでは「設定」から開きます。消し方の手順は、当サイトが確認した公式ヘルプには個別の記載がありませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.line.me/line/smartphone?lang=ja&contentId=20000134", "LINE ヘルプ「プロフィールを設定したい」")}、{a("https://guide.line.me/ja/customization/set-status.html", "LINE みんなの使い方ガイド「ステータスメッセージ」")}（{CHECKED}）</p>
          <h2 className="section-title">ステメは誰に見えるか</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">相手</th>
                  <th className="p-3 text-left border-b-2 border-blue">見え方（LINE公式の説明）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">友だち</td>
                  <td className="p-3 text-left text-g700">友だちリストやプロフィールで見られる。友だちリストには「プロフィール更新順」の並び替えがあり、プロフィールを変えた人が上に表示される</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">友だちではないグループのメンバー</td>
                  <td className="p-3 text-left text-g700">メインプロフィールが表示される（サブプロフィールを作っている場合も、友だちでない人にはメインが出る）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">自分を友だち追加した人</td>
                  <td className="p-3 text-left text-g700">名前やプロフィール画像などを確認できる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">LINEと連携した外部のアプリ</td>
                  <td className="p-3 text-left text-g700">「プロフィール情報」（名前・プロフィール画像・ステータスメッセージなど）を受け取ることがある。「設定」→「プライバシー管理」→「アプリからの情報アクセス」で、常に許可／お互いに友だちの場合は許可／拒否を選べる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">ステータスメッセージだけを特定の人に見せない設定は、当サイトが確認したLINEの公式ヘルプには見当たりませんでした。ステメは、友だちとグループのメンバーなど多くの人に見られる前提で書くのが安全です。なお、以前あったステメの更新をストーリーに投稿する機能は、LINE VOOMの終了（2026年9月30日）に伴いストーリー機能ごと使えなくなっています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.line.me/line/smartphone?lang=ja&contentId=20000369", "LINE ヘルプ「友だちリストの並び替え」")}、{a("https://help.line.me/line/smartphone?lang=ja&contentId=200000371", "LINE ヘルプ「サブプロフィール」")}、{a("https://guide.line.me/ja/safety/family", "LINE みんなの使い方ガイド（家族で使うときの安全）")}、{a("https://help.line.me/line/smartphone?lang=ja&contentId=20008469", "LINE ヘルプ「アプリからの情報アクセス」")}、{a("https://help.line.me/line/smartphone?lang=ja&contentId=200000301", "LINE ヘルプ「LINE VOOM のサービス終了」（2026年11月2日更新）")}。最後の段落の「書くのが安全です」は当サイトの注意です（{CHECKED}）</p>
          <h2 className="section-title">書かないほうがよいこと</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">理由</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">学校名・学年・クラス・部活</td>
                  <td className="p-3 text-left text-g700">グループで友だちでない人にも見えることがあり、写真などと合わせると本人が特定されやすい</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">住んでいる地域・最寄り駅・塾の曜日</td>
                  <td className="p-3 text-left text-g700">行動の予定や居場所の手がかりになる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">誕生日（年齢）</td>
                  <td className="p-3 text-left text-g700">年齢が分かると、年齢を狙った声かけの手がかりになる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">特定の人への悪口・当てつけ</td>
                  <td className="p-3 text-left text-g700">名指ししなくても、読んだ人が自分のことだと受け取るとトラブルになる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">文部科学省の令和7年度の調査では、いじめのうち「パソコンや携帯電話等で、ひぼう・中傷や嫌なことをされる」は30,471件で、令和5年度24,678件、令和6年度27,365件から増え続けています。ステメに限った件数ではありませんが、文字で残る書き込みは相手を傷つけやすいことを子どもと話しておきましょう。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/content/20261226-mxt-jidou02-100012536_g.pdf", "文部科学省「令和7年度 児童生徒の問題行動・不登校等生徒指導上の諸課題に関する調査結果の概要」（PDF）")}。表の「理由」は当サイトの整理です（{CHECKED}）</p>
          <h2 className="section-title">保護者が一緒に確認したい設定</h2>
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
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">友だちへの追加を許可</td>
                  <td className="p-3 text-left text-g700">「ホーム」→「設定」→「友だち」</td>
                  <td className="p-3 text-left text-g700">オフにすると、電話番号を知っている人から自動で友だち追加されない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">IDによる友だち追加を許可</td>
                  <td className="p-3 text-left text-g700">「設定」→「プロフィール」</td>
                  <td className="p-3 text-left text-g700">オフにすると、IDで検索されても追加されない。18歳未満は年齢確認によりID検索が使えない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">アプリからの情報アクセス</td>
                  <td className="p-3 text-left text-g700">「設定」→「プライバシー管理」</td>
                  <td className="p-3 text-left text-g700">ステメを含むプロフィール情報を外部のアプリに渡すかを選ぶ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">マイQRコードの更新</td>
                  <td className="p-3 text-left text-g700">「マイQRコード」→「更新」</td>
                  <td className="p-3 text-left text-g700">以前に共有したQRコードやURLから追加されないようにする</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">18歳未満のID検索の制限は、携帯電話会社の年齢判定を使います。契約時に子どもを利用者として登録していないと制限がかからないため、保護者向けのLINEの案内も、利用者登録を確認するよう求めています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.line.me/line/smartphone?lang=ja&contentId=20000383", "LINE ヘルプ「友だち追加を拒否したい」")}、{a("https://help.line.me/line/smartphone?lang=ja&contentId=20000372", "LINE ヘルプ「友だち自動追加ができない」")}、{a("https://guide.line.me/ja/safety/parents", "LINE「保護者の皆様へ」")}、{a("https://help.line.me/line/smartphone?lang=ja&contentId=20008469", "LINE ヘルプ「アプリからの情報アクセス」")}（{CHECKED}）</p>
          <h2 className="section-title">嫌なステメを見たとき・書かれたとき</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・ブロック・非表示をしても相手に通知されません。ブロックした相手の友だちリストには、自分は表示されたままです。</li>
            <li>・プレミアムブロックを使うと、相手の友だちリストなどから自分のプロフィールが消えます。ただしグループ内ではお互いの名前とアイコンが表示されます。</li>
            <li>・トークで嫌なことを書かれた場合は、メッセージを長押しして「通報」できます。選んだメッセージと前後9件が送られ、相手には通知されません。</li>
            <li>・いじめにあたる書き込みは、画面を保存して学校に相談します。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.line.me/line/smartphone?lang=ja&contentId=20000390", "LINE ヘルプ「ブロック・非表示」")}、{a("https://help.line.me/line/smartphone?lang=ja&contentId=200002066", "LINE ヘルプ「プレミアムブロック」")}、{a("https://help.line.me/line/smartphone?lang=ja&contentId=20000298", "LINE ヘルプ「通報」")}。最後の項目は当サイトの案内です（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://help.line.me/line/smartphone?lang=ja&contentId=20000134", "LINE ヘルプ「プロフィールを設定したい」")}、{a("https://help.line.me/line/smartphone?lang=ja&contentId=200000371", "LINE ヘルプ「サブプロフィール」")}、{a("https://help.line.me/line/smartphone?lang=ja&contentId=20000369", "LINE ヘルプ「友だちリストの並び替え」")}。最後の質問の回答は当サイトの案内です（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/line-kodomo-seigen/" className="btn-primary">LINEの子どもの制限</Link>
              <Link href="/knowledge/group-line-taikai/" className="btn-accent">グループLINEの退会</Link>
              <Link href="/knowledge/sns-tsukare/" className="btn-primary">SNS疲れ</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
