import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "LINEのチェーンメール（チェーンメッセージ）｜子どもに届いたときの対処・迷惑メール相談センターの転送先と、通報・ブロックの手順【2026年12月】",
  description:
    "LINEで回るチェーンメール（チェーンメッセージ）の型と、子どもに届いたときの対処を整理しました。迷惑メール相談センターの転送先の使い方、LINEの通報・ブロック・送信取消、デマの拡散の責任を、公的機関とLINEの公式ヘルプで確認しています。",
  keywords: ["チェーンメール LINE", "LINE チェーンメッセージ", "チェーンメール 子供", "チェーンメール 対処"],
};

const CHECKED = '2026年12月26日確認';

const faqData = [
  {
    q: "LINEのチェーンメールを転送しないとどうなりますか？",
    a: "何も起こりません。文部科学省のマニュアルは、誰に転送したか、しなかったかを第三者が知ることは通常の方法ではできないと説明しています。",
  },
  {
    q: "不安で消せないときはどうすればいいですか？",
    a: "迷惑メール相談センターは、チェーンメールの転送先アドレスを用意しています。LINEで受け取った場合は、内容をコピーしてメールで送るよう案内しています。",
  },
  {
    q: "通報すると相手に分かりますか？",
    a: "LINEのヘルプでは、通報しても相手に通知されることはないとしています。通報すると、選んだメッセージと前後9件が送られます。",
  },
  {
    q: "間違って転送してしまいました。",
    a: "送信取消を使うと、自分と相手の両方の画面から消えます。期限は標準で送信から1時間以内です。期限を過ぎた場合は、送った相手に間違いだったと伝えてください。",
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

export default function ChainMailLinePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "LINEのチェーンメール", datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "LINEのチェーンメール" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">LINE</span>
            <span className="tag-pill bg-orange text-white">トラブル</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">LINEのチェーンメール：子どもに届いたときの対処</h1>
          <p className="text-g600 text-lg">チェーンメールの型、届いたときの対処、LINEでできる操作、デマの拡散の責任を、迷惑メール相談センター・警察・文部科学省・LINEの公式資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">転送せず、不安なら迷惑メール相談センターの転送先に送ります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・チェーンメールは主に小中学生の間で回ると、迷惑メール相談センターは説明しています。</li>
              <li>・LINEで受け取った場合は、内容をコピーして同センターの転送先にメールで送れます。</li>
              <li>・送ってきた友だちを責めず、不安なときは大人に相談するよう伝えてください。</li>
            </ul>
          </div>

          <h2 className="section-title">LINEのチェーンメールとは</h2>
          <p className="text-sm text-g700 mb-3">チェーンメールは、受け取った人に「誰かに転送させること」を目的にした迷惑メールです。迷惑メール相談センター（日本データ通信協会）は、「誰かに送らなければ不幸になる」「危害を加える」などと脅す内容が多く、主に小中学生などの子どもの間でやり取りされていると説明しています。</p>
          <p className="text-sm text-g700 mb-3">LINEでも同じ内容のメッセージが回ります。同センターの2026年度版の冊子は、LINEに特有の例として「1分以内に転送！」「スルーしたら友だちやめる」といった型を挙げ、対処法はこれまでのチェーンメールと同じとしています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">よくある型</th>
                  <th className="p-3 text-left border-b-2 border-blue">例（公的機関の資料から）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">不安をあおる型</td>
                  <td className="p-3 text-left text-g700">「○日以内に○人に転送しないとあなたに不幸なことが起こる」（神奈川県警察）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">脅し型</td>
                  <td className="p-3 text-left text-g700">「殺しにいく」「呪われる」などの言葉で怖がらせる（迷惑メール相談センター）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">友だち関係を使う型</td>
                  <td className="p-3 text-left text-g700">「スルーしたら友だちやめる」（迷惑メール相談センター）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">善意を装う型</td>
                  <td className="p-3 text-left text-g700">困った人を助けるため、などの理由で転送を促す（大阪府警察の説明）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">バトン型</td>
                  <td className="p-3 text-left text-g700">質問に答えて次の人に回す。学校名などを答え、ネットで知り合った人に待ち伏せされた事例がある（総務省 平成28年度版 事例6-1）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.dekyo.or.jp/soudan/contents/taisaku/1-3.html", "迷惑メール相談センター「撃退！チェーンメール」")}、{a("https://www.dekyo.or.jp/soudan/data/chain/chainbook.pdf", "迷惑メール相談センター 冊子「撃退！チェーンメール＆メッセージ」2026年度版（PDF）")}、{a("https://www.police.pref.kanagawa.jp/kurashi/cyber_hanzai/mesd7015.html", "神奈川県警察（チェーンメール）")}、{a("https://www.soumu.go.jp/main_content/000505918.pdf", "総務省「インターネットトラブル事例集」平成28年度版（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">子どもに届いたときの対処</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. <strong>転送しない</strong>：神奈川県警察は「勇気を持って止めてください」としています。東京都教育委員会の事例集も、どんな内容でも転送しないこと、回すと自分も迷惑メールの加害者になることを伝えるよう示しています。</li>
            <li>2. <strong>送ってきた友だちを責めない・抗議しない</strong>：文部科学省のマニュアルは、送ってきた人に抗議のメールを送らないよう指導するとしています。誰に転送したか、しなかったかを第三者が知ることは通常できない、とも説明しています。</li>
            <li>3. <strong>不安なら、迷惑メール相談センターの転送先に送る</strong>：同センターは、不安な子どものためにチェーンメールの「捨て場所」となる転送先アドレスを用意しています。LINEで受け取った場合は、内容をコピーしてメールで送るよう案内しています。</li>
            <li>4. <strong>大人に相談する</strong>：東京都の事例集は、不安なら親など大人に相談するよう指導するとしています。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">転送先アドレスは同センターのページに一覧があります。転送されたメールは転送元のアドレスを消して保存し、転送した人のアドレスは使わないとしています。受信数に上限があり、一時的に受け付けられないことがあります。電話での相談は 03-5974-0068（10〜12時・13〜17時、土日祝・年末年始を除く）です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.police.pref.kanagawa.jp/kurashi/cyber_hanzai/mesd7015.html", "神奈川県警察（チェーンメール）")}、{a("https://infoedu.metro.tokyo.lg.jp/doc/h27_net_use.pdf", "東京都教育委員会「インターネット等の適正な利用に関する指導事例集」（PDF・13頁）")}、{a("https://www.mext.go.jp/component/a_menu/education/detail/__icsFiles/afieldfile/2018/09/21/1405706_001.pdf", "文部科学省「『ネット上のいじめ』に関する対応マニュアル・事例集」（PDF・12〜13頁）")}、{a("https://www.dekyo.or.jp/soudan/chain/tensou.html", "迷惑メール相談センター「チェーンメールの転送先」")}（{CHECKED}）</p>
          <h2 className="section-title">LINEでできる操作</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">操作</th>
                  <th className="p-3 text-left border-b-2 border-blue">手順と結果（LINEヘルプ）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">通報</td>
                  <td className="p-3 text-left text-g700">通報したいメッセージを長押し→「通報」→理由を選んで「同意して送信」。選んだメッセージと前後9件が送られる。通報しても相手に通知されない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">ブロック</td>
                  <td className="p-3 text-left text-g700">ブロックした相手からのメッセージ・通話は受け取らない。ブロック・非表示・削除のどれも相手に通知されない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">削除</td>
                  <td className="p-3 text-left text-g700">自分のトークルームからだけ消え、相手の画面には残る</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">送信取消</td>
                  <td className="p-3 text-left text-g700">自分と相手の両方から消える。期限は標準で送信から1時間以内（LYPプレミアム会員は7日以内）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">友だちから届いたチェーンメッセージを、友だちごとブロックする必要はありません。間違って転送してしまった場合は、期限内なら送信取消ができます。LINEの公式ヘルプには、チェーンメッセージだけを扱った説明は見当たりませんでした（2026年12月26日確認）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.line.me/line/smartphone/?contentId=20000298&lang=ja", "LINEヘルプ（通報）")}、{a("https://help.line.me/line/smartphone/?contentId=20000390&lang=ja", "LINEヘルプ（ブロック）")}、{a("https://help.line.me/line/smartphone/?contentId=20007159&lang=ja", "LINEヘルプ（送信取消と削除）")}（{CHECKED}）</p>
          <h2 className="section-title">デマのチェーンは罪に問われることもあります</h2>
          <p className="text-sm text-g700 mb-3">災害や事件のときには、うその情報が「拡散希望」として回ることがあります。総務省の資料は、熊本地震の際に「ライオンが逃げた」とTwitterに投稿し、動物園の業務を妨害したとして逮捕された例（不起訴）を、偽計業務妨害罪（刑法233条）の適用事例として挙げています。総務省の事例集は、真偽の不確かな情報は安易に拡散せず、公的機関の情報を確認するよう呼びかけています。</p>
          <p className="text-sm text-g700 mb-3">デマの見分け方や拡散したときの責任は「デマの拡散」で詳しく整理しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/main_content/000945918.pdf", "総務省 検討会ワーキンググループ資料（2024年5月10日・PDF）")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case21.html", "総務省「インターネットトラブル事例集」事例21")}（{CHECKED}）</p>
          <h2 className="section-title">チェーンメールの件数</h2>
          <p className="text-sm text-g700 mb-3">迷惑メール相談センターに転送されたチェーンメールは、2005年7月からの累計で、2014年11月30日時点で490,879件でした。同センターは、件数が減ってきた理由として、LINEの上でチェーンメールとほとんど同じ内容のメッセージが流行していることを挙げています。2015年以降の件数や、LINEのチェーンメッセージの件数を示した公的な統計は確認できませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.dekyo.or.jp/soudan/chain/report/index.html", "迷惑メール相談センター「チェーンメール転送件数」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.mext.go.jp/component/a_menu/education/detail/__icsFiles/afieldfile/2018/09/21/1405706_001.pdf", "文部科学省「『ネット上のいじめ』に関する対応マニュアル・事例集」（PDF・12〜13頁）")}、{a("https://www.dekyo.or.jp/soudan/chain/tensou.html", "迷惑メール相談センター「チェーンメールの転送先」")}、{a("https://help.line.me/line/smartphone/?contentId=20000298&lang=ja", "LINEヘルプ（通報）")}、{a("https://help.line.me/line/smartphone/?contentId=20007159&lang=ja", "LINEヘルプ（送信取消と削除）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/dema-kakusan/" className="btn-primary">デマの拡散</Link>
              <Link href="/knowledge/line-kodomo-seigen/" className="btn-accent">LINEを子ども向けに制限する設定</Link>
              <Link href="/knowledge/net-ijime/" className="btn-primary">ネットいじめ</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
