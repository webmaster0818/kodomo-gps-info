import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "グループLINEを退会すると通知される？｜退会の手順と、通知オフ・非表示との違い、子どもが抜けにくいときの伝え方【2026年12月】",
  description:
    "グループLINEを退会すると、全員のトーク画面に退会の表示が出ます。公式ヘルプで退会の手順と消えるデータを確認し、通知オフ・非表示との違いを表で比較しています。子どもがグループを抜けにくいときの伝え方も掲載しています。",
  keywords: ["グループLINE 退会", "グループLINE 退会 通知", "グループLINE 抜け方", "グループLINE 子供"],
};

const CHECKED = '2026年12月17日確認';

const faqData = [
  {
    q: "グループLINEを、ほかの人に知られずに退会できますか？",
    a: "LINEの公式ヘルプは、退会すると「（名前）がグループを退会しました」とグループの全員に表示されると案内しています。知られずに距離を置きたい場合は、通知オフやトークルームの非表示を使います。",
  },
  {
    q: "退会すると、自分が送った写真やメッセージは消えますか？",
    a: "消えません。自分の過去の投稿・アルバム・ノートは、残っているメンバーに表示されます。消しておきたいものは、退会の前に削除してください。",
  },
  {
    q: "グループをなくすことはできますか？",
    a: "自分以外のメンバー全員を退会させてから自分が退会すると、グループを削除できます。投稿されたデータはすべて消え、復元できません。",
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

export default function GroupLineTaikaiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "グループLINEの退会", datePublished: '2026-12-17', dateModified: '2026-12-17', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "グループLINEの退会" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">LINE</span>
            <span className="tag-pill bg-orange text-white">友だち関係</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">グループLINEの退会｜通知の有無と、子どもが抜けにくいときの対応</h1>
          <p className="text-g600 text-lg">グループLINEを退会したときの表示と消えるデータ、退会以外の方法を、LINEの公式ヘルプで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">退会すると「（名前）がグループを退会しました」とグループの全員に表示されます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>知られずに退会する方法</strong>：LINEの公式ヘルプに案内はありません。</li>
              <li>・<strong>知られずに距離を置く方法</strong>：通知オフやトークルームの非表示は、相手に知らされません。</li>
              <li>・<strong>退会の前に</strong>：過去の投稿・アルバム・ノートが見られなくなるため、必要な写真を先に保存します。</li>
            </ul>
          </div>

          <h2 className="section-title">退会・通知オフ・非表示の違い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">方法</th>
                  <th className="p-3 text-left border-b-2 border-blue">ほかのメンバーへの表示</th>
                  <th className="p-3 text-left border-b-2 border-blue">新しいメッセージ</th>
                  <th className="p-3 text-left border-b-2 border-blue">過去のトーク</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">退会</td>
                  <td className="p-3 text-left text-g700">「（名前）がグループを退会しました」と全員に表示される</td>
                  <td className="p-3 text-left text-g700">届かなくなる</td>
                  <td className="p-3 text-left text-g700">すべて見られなくなる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">通知オフ</td>
                  <td className="p-3 text-left text-g700">なし（相手には分からない）</td>
                  <td className="p-3 text-left text-g700">届く（通知だけが止まる）</td>
                  <td className="p-3 text-left text-g700">残る</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">トークルームの非表示</td>
                  <td className="p-3 text-left text-g700">なし</td>
                  <td className="p-3 text-left text-g700">届く。届いた時点で一覧に再び表示される</td>
                  <td className="p-3 text-left text-g700">残る</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">トークルームの削除</td>
                  <td className="p-3 text-left text-g700">なし</td>
                  <td className="p-3 text-left text-g700">届く。届いた時点で一覧に再び表示される</td>
                  <td className="p-3 text-left text-g700">自分の端末から消え、元に戻せない</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">LINEには、グループそのものをブロックする機能はありません。メンバーを個別にブロックしても、その人がグループに送ったメッセージは表示されます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.line.me/line/smartphone?contentId=20000420&lang=ja", "LINEヘルプ「グループの退会／ブロック／削除」")}・{a("https://help.line.me/line/smartphone?contentId=10009577&lang=ja", "同「トークルームの非表示・削除」")}、{a("https://guide.line.me/ja/features-and-columns/linetips-notification.html", "LINEみんなの使い方ガイド「LINEの通知編」")}（{CHECKED}）</p>
          <h2 className="section-title">グループを退会する手順</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 残しておきたい写真やファイルを端末に保存します。</li>
            <li>2. 消しておきたい自分の投稿があれば、退会の前に削除します。退会しても自分の投稿・アルバム・ノートは残り、メンバーには表示され続けます。</li>
            <li>3. グループのトーク画面の上部にあるメニューを開き、［退会］をタップします。</li>
            <li>4. 確認の画面で［退会］または［はい］をタップします。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">LINEの案内には、退会後に自分で元に戻す操作はありません。迷っている場合は、次の通知オフを先に試す方法があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.line.me/line/smartphone?contentId=20000420&lang=ja", "LINEヘルプ「グループの退会／ブロック／削除」")}。通知オフを先に試す提案は当サイトの見解です（{CHECKED}）</p>
          <h2 className="section-title">通知だけを止める手順</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">端末</th>
                  <th className="p-3 text-left border-b-2 border-blue">トーク一覧からの操作</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone</td>
                  <td className="p-3 text-left text-g700">グループを右にスワイプし、通知のアイコンをタップする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Android</td>
                  <td className="p-3 text-left text-g700">グループを長押しし、［通知オフ］をタップする</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">トーク画面の右上のメニューからも、［通知オン／オフ］を切り替えられます。クラスや部活動の連絡に使われているグループでは、通知を止めても1日1回は確認するなど、見落としを防ぐ約束を決めておくと安心です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://guide.line.me/ja/account-and-settings/notification-chatroom.html", "LINEみんなの使い方ガイド「トークルームごとに通知を設定する」")}。公式ガイドの操作は2021年10月の更新のため、画面が異なる場合があります。確認の頻度は当サイトの提案です（{CHECKED}）</p>
          <h2 className="section-title">勝手に追加されたとき・知らない人から招待されたとき</h2>
          <p className="text-sm text-g700 mb-3">グループの「友だちをグループに自動で追加」がオンの場合、招待された友だちは自動的に参加します。オフの場合は招待のメッセージが届き、［参加］か［拒否］を選べます。<strong>参加を拒否しても、グループの作成者には通知されません</strong>（招待中の友だちとして表示されます）。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・友だちではない人からの招待は、トークタブの上部の「未確認のトークリクエスト」に入ります。</li>
            <li>・自動で追加されたグループは［退会］、招待の段階のグループは［拒否］を選びます。不審なグループは、通報してから退会できます。</li>
            <li>・QRコードやリンクによるグループへの招待と参加は、年齢確認で18歳以上と判定された人だけが使えます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.line.me/line/smartphone?contentId=20008159&lang=ja", "同「グループを作成／招待／参加」")}、{a("https://guide.line.me/ja/friends-and-groups/non-friend-message-requests.html", "同「友だちに追加していない人からのメッセージ・招待を管理する」")}・{a("https://guide.line.me/ja/friends-and-groups/group-invitation.html", "同「友だちをグループに招待する/参加する」")}（{CHECKED}）</p>
          <h2 className="section-title">子どもが「抜けたいけれど抜けにくい」と言ったとき</h2>
          <p className="text-sm text-g700 mb-3">退会の表示が全員に出るため、子どもは「抜けたら何か言われるのではないか」と心配します。状況によって、次のように対応を分けます。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">状況</th>
                  <th className="p-3 text-left border-b-2 border-blue">対応の例</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">通知が多くて疲れている</td>
                  <td className="p-3 text-left text-g700">退会はせず、通知をオフにする。夜はスマートフォンを居間に置く</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">話題が合わない・使っていない</td>
                  <td className="p-3 text-left text-g700">ひとこと伝えてから退会する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">悪口や無視がある</td>
                  <td className="p-3 text-left text-g700">退会を急がず、画面を保存して保護者と先生に相談する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">知らない人がいる・投資やお金の話が出る</td>
                  <td className="p-3 text-left text-g700">発言せずに通報し、退会する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">伝える文の例：「通知が多くなってきたので、グループを整理しています。用事があるときは個別に送ってください。」家庭の決まりを理由にして、「家のルールでグループを減らすことになりました」と伝える方法もあります。</p>
          <p className="text-sm text-g700 mb-3">総務省の事例集は、グループトークでのいじめの形として、発言を無視する、グループから外す、新しいグループを作って会話を移す、といった行為を挙げています。メンバー以外は内容を読めないため発見が遅れがちで、気になる画面をスクリーンショットで残し、保護者や先生に相談するよう勧めています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case01.html", "総務省 インターネットトラブル事例集（2026年版）事例1")}、{a("https://help.line.me/line/smartphone?contentId=20027010&lang=ja", "LINEヘルプ「知らない人からのトークやグループ招待を防ぎたい」")}。表と伝える文の例は当サイトが作成したものです（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-3">SNSの負担を減らす方法は「<Link href="/knowledge/sns-tsukare/" className="text-blue underline">SNS疲れとは</Link>」、いじめの相談の進め方は「<Link href="/knowledge/net-ijime/" className="text-blue underline">ネットいじめ</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://help.line.me/line/smartphone?contentId=20000420&lang=ja", "LINEヘルプ「グループの退会／ブロック／削除」")}・{a("https://help.line.me/line/smartphone?contentId=10009577&lang=ja", "同「トークルームの非表示・削除」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/line-kodomo-seigen/" className="btn-primary">LINEの子ども向け制限</Link>
              <Link href="/knowledge/sns-tsukare/" className="btn-accent">SNS疲れとは</Link>
              <Link href="/knowledge/line-nottori/" className="btn-primary">LINEの乗っ取りの対処</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
