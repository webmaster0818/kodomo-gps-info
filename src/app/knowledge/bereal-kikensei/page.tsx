import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "BeRealの危険性｜位置情報・写り込み・公開範囲の仕組みと、子どもに使わせる前の設定（13歳以上）【2026年12月】",
  description:
    "BeRealの危険性を、運営会社の利用規約・ヘルプ・プライバシーポリシーで整理しました。利用は13歳以上。位置情報は初期設定でオフ、18歳未満はおおよその位置です。写り込み・公開範囲・コメントの見え方と、位置情報のオフ・ブロック・削除の手順をまとめています。",
  keywords: ["BeReal 危険性", "BeReal 危ない", "BeReal 位置情報", "BeReal 何歳から"],
};

const CHECKED = '2026年12月26日確認';

const faqData = [
  {
    q: "BeRealは何歳から使えますか？",
    a: "利用規約では13歳以上です。13歳未満の生年月日では登録を完了できません。App Storeは13+、Google Playは12歳以上の区分です。",
  },
  {
    q: "BeRealで自宅の場所が分かりますか？",
    a: "位置情報の共有は初期設定でオフです。オンにした場合、18歳未満はおおよその位置（市区町村程度）が表示されるとBeRealは説明しています。ただし写真の背景から場所が分かることがあります。",
  },
  {
    q: "知らない人に投稿を見られますか？",
    a: "アカウントは初期設定で非公開で、投稿は承認した友達が見られます。「友達とその友達」を選ぶと範囲が広がります。また友達の投稿へのコメントは、その友達の友達にも見えます。",
  },
  {
    q: "ブロックしたら相手に分かりますか？",
    a: "BeRealのヘルプでは、ブロックしても相手には通知されないとしています。",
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

export default function BerealKikenseiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "BeRealの危険性", datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "BeRealの危険性" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">ネットの安全</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">BeRealの危険性：位置情報・写り込み・公開範囲と、保護者が確認したい設定</h1>
          <p className="text-g600 text-lg">BeRealの仕組みと危険になりやすい点、位置情報・公開範囲・ブロックの設定を、BeReal公式の資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">位置情報・写り込み・公開範囲の3つを最初に確認してください</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・利用できるのは13歳以上です（App Store 13+、Google Play 12歳以上）。</li>
              <li>・位置情報の共有は初期設定でオフですが、一度オンにすると次の投稿以降も表示されます。</li>
              <li>・外側と内側のカメラで同時に撮るため、自宅や制服などが写りやすい点に注意が必要です。</li>
            </ul>
          </div>

          <h2 className="section-title">BeRealとは</h2>
          <p className="text-sm text-g700 mb-3">BeReal（ビーリアル）は、1日1回、同じタイムゾーンの全員に同時に届く通知を合図に、スマホの外側と内側のカメラで同時に撮影して友達と共有する写真SNSです。通知から2分以内の撮影が基本で、自分が投稿しないと友達の投稿を見られない仕組みです。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容（2026年12月26日確認）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">運営会社</td>
                  <td className="p-3 text-left text-g700">BeReal SAS（フランス・パリ）。2024年6月11日にフランスのゲーム会社Voodooが5億ユーロで買収</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">利用できる年齢</td>
                  <td className="p-3 text-left text-g700">13歳以上（国によっては、同意年齢に達していない場合は保護者の同意も必要）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">App Store の年齢区分</td>
                  <td className="p-3 text-left text-g700">13+</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Google Play の年齢区分</td>
                  <td className="p-3 text-left text-g700">12歳以上（保護者の指導を推奨）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">料金</td>
                  <td className="p-3 text-left text-g700">無料（アプリ内課金なし）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">ストアによって年齢区分が異なりますが、利用規約は13歳以上としています。13歳未満の生年月日を入れると登録を完了できず、13歳未満のアカウントは見つかった時点で削除されるとしています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.bereal.com/hc/ja/articles/7350386715165", "BeReal ヘルプ「BeRealになる時」")}、{a("https://bereal.com/terms", "BeReal 利用規約（2026年9月11日更新）")}、{a("https://bereal.com/child-safety", "BeReal「Child Safety」")}、{a("https://apps.apple.com/jp/app/id1459645446", "App Store「BeReal」")}、{a("https://play.google.com/store/apps/details?id=com.bereal.ft&hl=ja&gl=JP", "Google Play「BeReal」")}、{a("https://bereal.com/news/voodoo-acquires-bereal", "BeReal ニュース「Voodoo acquires BeReal」（2024年6月11日）")}（{CHECKED}）</p>
          <h2 className="section-title">保護者が気にしたい5つの点</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">点</th>
                  <th className="p-3 text-left border-b-2 border-blue">仕組み</th>
                  <th className="p-3 text-left border-b-2 border-blue">確認したいこと</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">① 位置情報</td>
                  <td className="p-3 text-left text-g700">位置情報の共有は初期設定でオフ。一度オンにすると、オフに戻すまで次の投稿以降も表示される。18歳未満は、共有した場合も市区町村程度のおおよその位置</td>
                  <td className="p-3 text-left text-g700">撮影後の画面で位置のアイコンがオフになっているか</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">② 写り込み</td>
                  <td className="p-3 text-left text-g700">外側と内側のカメラで同時に撮るため、自宅の外観・制服・通学路・窓の外の景色などが写りやすい</td>
                  <td className="p-3 text-left text-g700">投稿前に背景を確認する習慣</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">③ 公開範囲</td>
                  <td className="p-3 text-left text-g700">アカウントは初期設定で非公開。投稿ごとに「友達のみ」か「友達とその友達」（一部の地域のみ）を選び、次回も引き継がれる</td>
                  <td className="p-3 text-left text-g700">「友達のみ」になっているか</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">④ コメント</td>
                  <td className="p-3 text-left text-g700">友達の投稿に付けたコメントは、その友達の友達にも見える</td>
                  <td className="p-3 text-left text-g700">知らない人にも見える前提で書く</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">⑤ 2分の制限</td>
                  <td className="p-3 text-left text-g700">通知の後いつでも投稿できるが、遅れて投稿したことは友達に分かる</td>
                  <td className="p-3 text-left text-g700">授業中・運転中・道路を歩いているときは撮らない約束</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">18歳未満は公開プロフィールそのものが使えないとBeRealは説明しています。一方で、プライバシーポリシーには投稿を公開のフィードに出すかを投稿ごとに選べる旨の記載もあり、公式資料の説明が一部そろっていません。子どもの投稿の公開範囲は、アプリの画面で実際に確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.bereal.com/hc/ja/articles/7531343765405", "BeReal ヘルプ「現在地を共有」")}、{a("https://bereal.com/privacy", "BeReal プライバシーポリシー（2026年12月8日更新）")}、{a("https://bereal.com/child-safety", "BeReal「Child Safety」")}、{a("https://help.bereal.com/hc/ja/articles/10444893090205", "BeReal ヘルプ「オーディエンス」")}、{a("https://help.bereal.com/hc/ja/articles/11773264475933", "BeReal ヘルプ「友達の友達」")}、{a("https://help.bereal.com/hc/ja/articles/7536338534429", "BeReal ヘルプ「キャプション&コメント」")}、{a("https://help.bereal.com/hc/ja/articles/7350386715165", "BeReal ヘルプ「BeRealになる時」")}。「確認したいこと」の列は当サイトの提案です（{CHECKED}）</p>
          <h2 className="section-title">位置情報をオフにする手順</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. BeRealで撮影する。</li>
            <li>2. 送信ボタンの上にある位置情報のアイコンを押す。</li>
            <li>3. オフ（Androidでは「正確な位置」か「オフ」を選ぶ画面）にして送信する。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">この設定は次の投稿以降も引き継がれます。スマホ本体の設定で、BeRealに位置情報の利用を許可しない方法もあります（iPhoneは「設定」→「プライバシーとセキュリティ」→「位置情報サービス」）。BeRealは、正確なGPSの位置を広告主と共有しないとしています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.bereal.com/hc/ja/articles/7531343765405", "BeReal ヘルプ「現在地を共有」")}、{a("https://bereal.com/privacy", "BeReal プライバシーポリシー（2026年12月8日更新）")}（{CHECKED}）</p>
          <h2 className="section-title">ブロック・報告・削除</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">操作</th>
                  <th className="p-3 text-left border-b-2 border-blue">手順</th>
                  <th className="p-3 text-left border-b-2 border-blue">補足</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">ブロック</td>
                  <td className="p-3 text-left text-g700">相手のプロフィールの「…」から</td>
                  <td className="p-3 text-left text-g700">相手には通知されない。友達だった場合は友達から外れる。解除は設定の「プライバシー」→「Blocked Users」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">報告</td>
                  <td className="p-3 text-left text-g700">投稿・コメント・RealMoji・プロフィール・グループチャットの「…」から</td>
                  <td className="p-3 text-left text-g700">匿名。18歳未満からの報告は優先して審査され、審査は24時間体制</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">アカウント削除</td>
                  <td className="p-3 text-left text-g700">設定 →「Other」→「Delete Account」</td>
                  <td className="p-3 text-left text-g700">15日後に完全に削除。その間にログインすると取り消される</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">子どもの安全に関する連絡は、アカウントが無くても contact@bere.al で受け付けています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.bereal.com/hc/en-us/articles/9775866279453", "BeReal ヘルプ（ブロック）")}、{a("https://help.bereal.com/hc/ja/articles/10100086147229", "BeReal ヘルプ「不適切なコンテンツや行為の報告」")}、{a("https://help.bereal.com/hc/ja/articles/7531255012381", "BeReal ヘルプ「アカウントの削除について」")}、{a("https://bereal.com/child-safety", "BeReal「Child Safety」")}（{CHECKED}）</p>
          <h2 className="section-title">スクリーンショットは相手に通知されるか</h2>
          <p className="text-sm text-g700 mb-3">当サイトが確認したBeRealのヘルプ・利用規約には、スクリーンショットを撮ったことが相手に通知されるという記載は見当たりませんでした。プライバシーポリシーには、アプリ内でスクリーンショットを撮った事実を利用状況のデータとして集めるとあります。友達だけに見せた写真でも、保存・転送される可能性がある前提で投稿してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://bereal.com/privacy", "BeReal プライバシーポリシー（2026年12月8日更新）")}。最後の文は当サイトの注意です（{CHECKED}）</p>
          <h2 className="section-title">使わせる前に親子で決めたいこと</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・位置情報はオフのままにする。</li>
            <li>・顔・制服・家の外観・最寄り駅が分かる写真は投稿しない。</li>
            <li>・公開範囲は「友達のみ」にし、実際に知っている人だけを友達にする。</li>
            <li>・通知が来ても、授業中・移動中は撮らない。遅れて投稿してもよい。</li>
            <li>・知らない人からの友達申請や、嫌なコメントはブロックして保護者に伝える。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">上の約束は当サイトの提案です。SNSごとの年齢制限の比較は「SNSの年齢制限」で説明しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://bereal.com/terms", "BeReal 利用規約（2026年9月11日更新）")}、{a("https://help.bereal.com/hc/ja/articles/7531343765405", "BeReal ヘルプ「現在地を共有」")}、{a("https://bereal.com/privacy", "BeReal プライバシーポリシー（2026年12月8日更新）")}、{a("https://help.bereal.com/hc/en-us/articles/9775866279453", "BeReal ヘルプ（ブロック）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/sns-nenrei-seigen/" className="btn-primary">SNSの年齢制限</Link>
              <Link href="/knowledge/kodomo-shashin-sns/" className="btn-accent">写真の投稿の注意点</Link>
              <Link href="/knowledge/mosaic-approach/" className="btn-primary">モザイクアプローチ</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
