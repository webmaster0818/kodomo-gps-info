import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "LINEの乗っ取りを確認する方法と対処｜「削除」を押さない・ログイン許可のオフ・投票を装う手口・子どもの設定4つを公式で確認【2026年12月】",
  description:
    "LINEの乗っ取りを確認する手順と、ログインできる場合・できない場合の対処を公式ヘルプで整理しています。投票依頼を装う手口、子どものLINEで見直す4つの設定、友だちが乗っ取られたときの対応、10代の不正アクセスの検挙人数も掲載しています。",
  keywords: ["LINE 乗っ取り", "LINE 乗っ取り 確認", "LINE 乗っ取り 対処", "LINE 乗っ取り 子供"],
};

const CHECKED = '2026年12月16日確認';

const faqData = [
  {
    q: "LINEが乗っ取られているか確認するには？",
    a: "［ホーム］＞［設定］＞［アカウント］＞［ログイン中の端末］を開き、身に覚えのない端末がないかを確認します。あればログアウトし、パスワードを変更します。",
  },
  {
    q: "子どもの代わりに親がLINEに問い合わせできますか？",
    a: "LINEは、問い合わせをアカウントの本人に限り、家族や友人による代理は原則として受け付けないと案内しています。保護者がそばにつき、本人が手続きする形になります。",
  },
  {
    q: "友だちからLINEの認証番号を聞かれました。教えてもよいですか？",
    a: "教えないでください。LINEは、認証番号を聞き出す行為は全て詐欺と案内しています。友だちのアカウントがすでに乗っ取られている可能性があるため、電話や対面で本人に確認します。",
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

export default function LineNottoriPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "LINEの乗っ取りの確認方法と対処", datePublished: '2026-12-16', dateModified: '2026-12-16', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "LINEの乗っ取りの確認方法と対処" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">安全設定</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">LINEの乗っ取り｜確認する方法と対処、子どものLINEの設定</h1>
          <p className="text-g600 text-lg">子どものLINEが乗っ取られたか確認する方法と、その後の対処、予防の設定をLINEの公式ヘルプと公的資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">［ログイン中の端末］で確認し、ログアウトされた場合は「削除」を押さずに再ログインを試します</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>確認</strong>：［ホーム］＞［設定］＞［アカウント］＞［ログイン中の端末］に、身に覚えのない端末がないかを見ます。</li>
              <li>・<strong>対処</strong>：パスワードの変更、ログイン許可のオフ、不明な端末のログアウトを行います。</li>
              <li>・<strong>予防</strong>：電話番号と認証番号を人に教えない、画面に入力しないことを家庭の約束にします。</li>
            </ul>
          </div>

          <h2 className="section-title">乗っ取られているかを確認する方法</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. LINEの［ホーム］＞［設定］＞［アカウント］＞［ログイン中の端末］を開きます。</li>
            <li>2. パソコンやiPadなど、身に覚えのない端末があればログアウトします。［すべてのサービスからログアウトする］で一括のログアウトもできます。</li>
            <li>3. 送った覚えのないメッセージがトークに残っていないかを確認します。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">突然「アカウントからログアウトされました」と表示された場合は、別の端末でアカウントを使われている可能性があります。次の手順に進んでください。</p>
          <p className="text-xs text-g400 mb-8">出典：LINEヘルプ {a("https://help.line.me/line/smartphone?contentId=20008468&lang=ja", "ログイン中の端末の確認")}・{a("https://help.line.me/line/smartphone?contentId=20000437&lang=ja", "不正にログインされた場合")}（{CHECKED}）</p>
          <h2 className="section-title">乗っ取られたときの対処</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">状況</th>
                  <th className="p-3 text-left border-b-2 border-blue">LINE公式が案内している対応</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">LINEを使える</td>
                  <td className="p-3 text-left text-g700">パスワードを変更する／［ログイン許可］をオフにする／身に覚えのない端末をログアウトする／意図せず送られたメッセージの送信を取り消す</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ログアウトされて使えない</td>
                  <td className="p-3 text-left text-g700">画面の<strong>「削除」はタップせず</strong>、再ログインを試す。方法は、Apple IDまたはGoogleアカウント、電話番号とパスワード、メールアドレスとパスワード</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">再ログインできない</td>
                  <td className="p-3 text-left text-g700">LINEのお問い合わせフォームから連絡する。被害が確認されるとアカウントは削除され、有料アイテムやコインは新しいアカウントへ移行される</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">問い合わせは<strong>アカウントの本人</strong>からのみ受け付けており、家族や友人による代理の問い合わせは原則として受け付けていません。子どものアカウントの場合は、保護者がそばにつき、子ども本人の名義で手続きを進めてください。</p>
          <p className="text-sm text-g700 mb-3">「削除」を押すと、その端末のLINEのデータがすべて消えます。偽の案内で「削除」を押すように指示する例もあるため、LINEの画面外から届いた指示には従わないようにします。金銭の被害がある場合は、警察相談専用電話 <strong>#9110</strong> に相談してください。</p>
          <p className="text-xs text-g400 mb-8">出典：LINEヘルプ {a("https://help.line.me/line/smartphone?contentId=20000437&lang=ja", "不正にログインされた場合")}・{a("https://help.line.me/line/smartphone?contentId=20024126&lang=ja", "ログアウトされた場合")}・{a("https://help.line.me/line/smartphone?contentId=200001689&lang=ja", "乗っ取りの手口と対処")}・{a("https://help.line.me/line/smartphone?contentId=20000293&lang=ja", "認証番号について")}（{CHECKED}）</p>
          <h2 className="section-title">確認されている手口</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>投票の依頼を装う</strong>：「絵画コンクールの投票をお願いしたい」などのメッセージから、偽のログイン画面に誘導します。最近は、パスワードを求めず、電話番号と認証番号だけを入力させる例もあります（LINE公式 2026年12月11日更新）。</li>
            <li>・<strong>友だちのアカウントから届く</strong>：すでに乗っ取られた知人のアカウントから送られるため、送り主の名前だけでは判断できません。IPAが2026年4〜6月の相談事例で取り上げた乗っ取りも、InstagramとFacebookに届いた投票の依頼が入口でした。</li>
            <li>・<strong>乗っ取った後に金銭を求める</strong>：友だちに、プリペイドカードの購入やPayPayなどの送金を頼むメッセージを送ります。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">LINEは、認証番号を聞き出したり画面に入力させたりする行為は「全て詐欺」と案内しています。認証番号を使うのは、自分でLINEの引き継ぎやメールアドレス・電話番号の変更をするときだけです。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.line.me/line/smartphone?contentId=20000293&lang=ja", "LINEヘルプ 認証番号について")}・{a("https://help.line.me/line/smartphone?contentId=200001689&lang=ja", "同 乗っ取りの手口と対処")}・{a("https://www.ipa.go.jp/security/anshin/reports/2026q2outline.html", "IPA 安心相談窓口 2026年第2四半期の相談状況")}（{CHECKED}）</p>
          <h2 className="section-title">子どものLINEで確認しておきたい設定</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">設定</th>
                  <th className="p-3 text-left border-b-2 border-blue">場所（［ホーム］＞［設定］から）</th>
                  <th className="p-3 text-left border-b-2 border-blue">役割</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ログイン許可</td>
                  <td className="p-3 text-left text-g700">［アカウント］＞［ログイン許可］</td>
                  <td className="p-3 text-left text-g700">初期設定はオン。オフにすると、パソコンやiPadからログインできなくなる。パソコン版を使わない子どもはオフが向いています</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Webログインの2要素認証</td>
                  <td className="p-3 text-left text-g700">［アカウント］＞［Webログインの2要素認証］</td>
                  <td className="p-3 text-left text-g700">オンにすると、ブラウザからのログインで追加の確認が必要になる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">パスワード</td>
                  <td className="p-3 text-left text-g700">［アカウント］＞［パスワード］</td>
                  <td className="p-3 text-left text-g700">3種類以上の文字を含む8〜20文字。ほかのサービスと同じものは避ける</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">パスコードロック</td>
                  <td className="p-3 text-left text-g700">［プライバシー管理］＞［パスコードロック］</td>
                  <td className="p-3 text-left text-g700">アプリを開くたびに入力を求める機能。手元の端末をのぞかれることへの対策で、別の端末からのログインを止める設定ではありません</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">パスコードを忘れるとアプリの再インストールが必要になり、バックアップしていないトーク履歴は消えます。設定する場合は、番号を保護者も控えておくと安心です。</p>
          <p className="text-xs text-g400 mb-8">出典：LINEヘルプ {a("https://help.line.me/line/smartphone?contentId=20000112&lang=ja", "ログイン許可")}・{a("https://help.line.me/line/smartphone?contentId=20014794&lang=ja", "ログイン許可をオフにした場合")}・{a("https://help.line.me/line/smartphone?contentId=20000438&lang=ja", "2要素認証")}・{a("https://help.line.me/line/smartphone?contentId=20000060&lang=ja", "パスワード")}・{a("https://help.line.me/line/smartphone?contentId=20023658&lang=ja", "パスコードロック")}、{a("https://guide.line.me/ja/features-and-columns/line-security.html", "LINE公式 みんなの使い方ガイド")}。「向いています」「安心です」は当サイトの見解です（{CHECKED}）</p>
          <h2 className="section-title">友だちのアカウントが乗っ取られたとき</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・お金や電子マネーを頼まれたら、対面やビデオ通話など、メッセージ以外の手段で本人に確認します。</li>
            <li>・不審なメッセージを長押しし、［通報］から理由を選んで送信します。前後のメッセージ9件も一緒に送られ、相手には通知されません。</li>
            <li>・PayPayでは、自分の意思で送った残高は補償制度の対象外で、相手が受け取った後は取り消せません。送る前の確認が必要です。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：LINEヘルプ {a("https://help.line.me/line/smartphone?contentId=20000298&lang=ja", "通報の方法")}・{a("https://help.line.me/line/smartphone?contentId=200001689&lang=ja", "乗っ取りの手口と対処")}、{a("https://paypay.ne.jp/help/c0432/", "PayPayヘルプ")}（{CHECKED}）</p>
          <h2 className="section-title">友だちのLINEに勝手に入ると法律違反になります</h2>
          <p className="text-sm text-g700 mb-3">子どもが加害者になる場合もあります。不正アクセス禁止法は、他人のIDやパスワードを無断で入力してログインすることを禁じており、罰則は3年以下の拘禁刑または100万円以下の罰金です。文部科学省の教材も、友だちのIDとパスワードで勝手にゲームやSNSにログインする行為を例に挙げ、小学生が補導された事件があったと説明しています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">令和7年の不正アクセス</th>
                  <th className="p-3 text-left border-b-2 border-blue">件数・人数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">認知件数</td>
                  <td className="p-3 text-left text-g700">7,190件（前年より1,832件、約34.2％増）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">検挙された人</td>
                  <td className="p-3 text-left text-g700">248人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">うち14〜19歳</td>
                  <td className="p-3 text-left text-g700">81人（32.7％）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">14歳未満の補導</td>
                  <td className="p-3 text-left text-g700">7人（補導・検挙の最年少は10歳）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">検挙された人の約3人に1人が10代です。LINEだけの件数は公表されておらず、すべてのサービスを合わせた数値です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/main_content/001059979.pdf", "国家公安委員会・総務省・経済産業省「不正アクセス行為の発生状況」（令和8年3月公表）")}、e-Gov 法令検索 {a("https://laws.e-gov.go.jp/law/411AC0000000128", "不正アクセス禁止法")} 2条・3条・11条、{a("https://www.mext.go.jp/content/20240404-mxt_jogai02-100003193_01.pdf", "文部科学省委託 情報モラル教材")}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-3">友だち追加やメッセージの受信を制限する設定は「<Link href="/knowledge/line-kodomo-seigen/" className="text-blue underline">LINEを子ども向けに制限する設定</Link>」、家庭の約束は「<Link href="/knowledge/kodomo-smartphone-rule/" className="text-blue underline">子どものスマホのルール</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：LINEヘルプ {a("https://help.line.me/line/smartphone?contentId=20008468&lang=ja", "ログイン中の端末")}・{a("https://help.line.me/line/smartphone?contentId=20000437&lang=ja", "不正にログインされた場合")}・{a("https://help.line.me/line/smartphone?contentId=20000293&lang=ja", "認証番号について")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/line-kodomo-seigen/" className="btn-primary">LINEの子ども向け制限</Link>
              <Link href="/knowledge/kodomo-sns-trouble/" className="btn-accent">子どものSNSトラブル</Link>
              <Link href="/knowledge/digital-tattoo/" className="btn-primary">デジタルタトゥーとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
