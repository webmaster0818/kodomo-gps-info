import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "匿名質問アプリとは？マシュマロ・NGL・mondの年齢条件と送信者の情報の扱いを比較｜子どもが使う前の確認点を規約・公的資料で確認【2026年12月】",
  description:
    "匿名質問アプリ（質問箱）の年齢条件と、送信者の情報の扱いをマシュマロ・NGL・mondの規約とストア表示で比較しました。NGLは規約で18歳以上ですがGoogle Playは12歳以上です。匿名でも特定される仕組み、嫌な質問への対応をまとめました。",
  keywords: ["匿名質問アプリ", "質問箱 アプリ 危険", "匿名質問 子供", "NGL 年齢制限"],
};

const CHECKED = '2026年12月23日確認';

const faqData = [
  {
    q: "匿名質問アプリは何歳から使えますか？",
    a: "サービスによって異なります。NGLは規約で18歳以上としています。マシュマロは数値の年齢条件が見当たらず、未成年者は法定代理人の同意が必要です。ストアの年齢区分は、NGLとmondがApp Storeで17+です。",
  },
  {
    q: "匿名で送った質問は、送り主が分かりますか？",
    a: "受け取った人には通常分かりません。ただし、マシュマロは法的な根拠で求められた場合に送信者の情報を提出することがあり、NGLは有料会員に送信者のおおよその位置などを渡すことがあると規約に書いています。",
  },
  {
    q: "嫌な質問が続くときはどうすればよいですか？",
    a: "画面を保存し、運営会社に報告・ブロックします。別の回線から送られることがあるため、止まらない場合は利用をやめることも検討してください。脅しなどは警察に相談します。",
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

export default function TokumeiShitsumonAppPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "匿名質問アプリとは", datePublished: '2026-12-23', dateModified: '2026-12-23', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "匿名質問アプリとは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">中高生</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">匿名質問アプリとは？年齢条件と送信者の情報の扱いを比較</h1>
          <p className="text-g600 text-lg">匿名質問アプリの年齢条件・送信者の情報の扱い・嫌な質問への対応を、各社の規約と公的資料で整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">匿名質問アプリでも、法的な手続があれば送信者が特定されることがあります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・NGLの規約は18歳以上が条件ですが、Google Playの年齢区分は12歳以上で一致していません。</li>
              <li>・マシュマロは、法的な根拠で求められた場合に送信者の情報を提出することがあると定めています。</li>
              <li>・ブロックしても別の回線から送れるため、止まらないときは利用をやめることも選択肢です（北九州市教育委員会）。</li>
            </ul>
          </div>

          <h2 className="section-title">匿名質問アプリとは</h2>
          <p className="text-sm text-g700 mb-3">匿名質問アプリ（質問箱）は、自分専用のリンクをSNSのプロフィールなどに載せ、ほかの人から名前を出さずに質問やメッセージを受け取るサービスです。受け取った質問に回答し、SNSに投稿して使われることが多くあります。</p>
          <p className="text-sm text-g700 mb-3">北九州市教育委員会の資料は、「質問箱」への質問はすべて匿名で、受け取った人は誰から送られてきたか分からないと説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.city.kitakyushu.lg.jp/files/000978876.pdf", "北九州市教育委員会「ネットトラブル等防止用啓発資料」令和3年11月号（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">主なサービスの年齢条件と送信者の情報の扱い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">マシュマロ</th>
                  <th className="p-3 text-left border-b-2 border-blue">NGL</th>
                  <th className="p-3 text-left border-b-2 border-blue">mond</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">運営</td>
                  <td className="p-3 text-left text-g700">株式会社Diver Down</td>
                  <td className="p-3 text-left text-g700">NGL Labs LLC（米国）</td>
                  <td className="p-3 text-left text-g700">Howtelevision, Inc.</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">使い方</td>
                  <td className="p-3 text-left text-g700">Webサービス（iOSアプリは開発中と案内）</td>
                  <td className="p-3 text-left text-g700">アプリ</td>
                  <td className="p-3 text-left text-g700">アプリ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">規約上の年齢</td>
                  <td className="p-3 text-left text-g700">数値の条件は見当たらない。未成年者は法定代理人の同意が必要</td>
                  <td className="p-3 text-left text-g700">18歳以上（18歳未満は利用不可）</td>
                  <td className="p-3 text-left text-g700">規約は未確認</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ストアの年齢区分</td>
                  <td className="p-3 text-left text-g700">―</td>
                  <td className="p-3 text-left text-g700">App Store 17+／Google Play 12歳以上</td>
                  <td className="p-3 text-left text-g700">App Store 17+</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">送信者の情報</td>
                  <td className="p-3 text-left text-g700">法的な根拠で求められた場合に提出することがある。利用者には同一人物かどうかも答えない</td>
                  <td className="p-3 text-left text-g700">有料会員（NGL Pro）が送信者のおおよその位置・端末の種類・通信会社などを受け取ることがある</td>
                  <td className="p-3 text-left text-g700">未確認</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">有料プラン</td>
                  <td className="p-3 text-left text-g700">プレミアム 月額550円（税込）</td>
                  <td className="p-3 text-left text-g700">NGL Pro（料金はストアの表示による）</td>
                  <td className="p-3 text-left text-g700">―</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">表は各社の規約・ヘルプとストアの表示（2026年12月23日確認）をもとに当サイトが作成しました。NGLは規約で18歳未満の利用を認めていませんが、Google Playの年齢区分は「12歳以上」と表示されており、規約とストアの表示が一致していません。mondは公式サイトのrobots.txtが当サイトの取得を拒否しているため、規約を確認していません。広く使われている「Peing－質問箱」は、公式サイトにアクセスできず、運営状況や規約を確認できませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://marshmallow-qa.com/terms/service", "マシュマロ「サービス規約」")}、{a("https://marshmallow-qa.com/terms/paid_service", "マシュマロ「包括規約」")}、{a("https://marshmallow-qa.com/help/premium", "マシュマロ「プレミアム」")}、{a("https://help.marshmallow-qa.com/%E9%80%81%E4%BF%A1%E8%80%85%E3%81%8C%E5%90%8C%E4%B8%80%E4%BA%BA%E7%89%A9%E3%81%8B%E6%95%99%E3%81%88%E3%81%A6%E3%82%82%E3%82%89%E3%81%88%E3%81%BE%E3%81%99%E3%81%8B%EF%BC%9F-66c7eb103f79db001cc4986a", "同「送信者が同一人物か教えてもらえますか？」")}、{a("https://ngl.link/p/terms", "NGL Terms of Service（2026年12月10日更新・英語）")}、{a("https://ngl.link/p/privacy", "NGL Privacy Policy（英語）")}、{a("https://play.google.com/store/apps/details?id=com.nglreactnative&hl=ja&gl=JP", "Google Play「NGL - 匿名q&a」")}、{a("https://apps.apple.com/jp/app/id1596550932", "App Store「NGL - anonymous q&a」")}、{a("https://apps.apple.com/jp/app/id6505092417", "App Store「mond 質問箱・質問アプリ」")}（{CHECKED}）</p>
          <h2 className="section-title">「匿名」でも送信者が特定されることがあります</h2>
          <p className="text-sm text-g700 mb-3">マシュマロのサービス規約は、「法的な根拠によって提出を求められた場合、送信者の情報を提出することがあります」と定めています。ヘルプでは「悪意のあるメッセージを送信する等の行動をした場合、匿名性は保証されません」と説明しています。</p>
          <p className="text-sm text-g700 mb-3">NGLのプライバシーポリシーによると、有料会員に渡る送信者の位置はIPアドレスやブラウザの情報に基づくもので、市や州の程度の大まかなものです。</p>
          <p className="text-sm text-g700 mb-3">総務省のインターネットトラブル事例集は、「匿名でも投稿者の特定はできます」としています。情報流通プラットフォーム対処法に基づき、被害を受けた人はサイトの管理者などに対して、発信者の名前や住所などの開示を請求できます。</p>
          <p className="text-sm text-g700 mb-3">子どもには、匿名だからと悪口や脅しを送ると、送信者として特定され、責任を問われることがあると伝えてください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://marshmallow-qa.com/terms/service", "マシュマロ「サービス規約」")}、{a("https://help.marshmallow-qa.com/%E5%8C%BF%E5%90%8D%E3%81%A7%E5%88%A9%E7%94%A8%E3%81%A7%E3%81%8D%E3%81%BE%E3%81%99%E3%81%8B%EF%BC%9F-66c7eb0f5dc26e001ca8c2b5", "マシュマロ ヘルプ「匿名で利用できますか？」")}、{a("https://ngl.link/p/privacy", "NGL Privacy Policy（英語）")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case06.html", "総務省「インターネットトラブル事例集」事例06")}、{a("https://www.soumu.go.jp/main_sosiki/joho_tsusin/d_syohi/ihoyugai_02.html", "総務省「インターネット上の違法・有害情報に対する対応」")}（{CHECKED}）</p>
          <h2 className="section-title">嫌な質問が届いたときの対応</h2>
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
                  <td className="p-3 text-left font-bold text-g800">報告・ブロック</td>
                  <td className="p-3 text-left text-g700">マシュマロは「スパム報告」ボタンから報告できる。ブロックしても、すでに届いたメッセージは非表示にならない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">受け付ける範囲を狭める</td>
                  <td className="p-3 text-left text-g700">マシュマロは「誰からでもOK」からログインした人・認証した人だけに絞ったり、受け付けを止めたりできる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">一時停止</td>
                  <td className="p-3 text-left text-g700">NGLは「Pause my link」でリンクを一時的に止められる。特定の言葉を隠す「Hidden words」もある</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">証拠を残す</td>
                  <td className="p-3 text-left text-g700">画面を保存し、保護者や先生に相談する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">相談・開示請求</td>
                  <td className="p-3 text-left text-g700">脅しや名誉毀損にあたる場合は警察に相談する。マシュマロのヘルプも、まず警察に相談することを勧めている</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">北九州市教育委員会は、運営会社に報告すれば質問者からのメッセージをブロックできる一方、「他のインターネット回線を使えば、また質問を送ることができます」と注意しています。そのうえで、対策をしても止まない場合は「質問箱」の利用をやめさせることも大切だとしています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.marshmallow-qa.com/%E3%83%96%E3%83%AD%E3%83%83%E3%82%AF%E3%81%99%E3%82%8B%E3%81%A8%E5%8F%97%E4%BF%A1%E6%B8%88%E3%81%BF%E3%81%AE%E3%83%A1%E3%83%83%E3%82%BB%E3%83%BC%E3%82%B8%E3%81%AF%E9%9D%9E%E8%A1%A8%E7%A4%BA%E3%81%AB%E3%81%AA%E3%82%8A%E3%81%BE%E3%81%99%E3%81%8B%EF%BC%9F-66c7eb103f79db001cc49864", "同「ブロックすると受信済みのメッセージは非表示になりますか？」")}、{a("https://help.marshmallow-qa.com/%E9%80%81%E4%BF%A1%E8%80%85%E3%81%8C%E5%90%8C%E4%B8%80%E4%BA%BA%E7%89%A9%E3%81%8B%E6%95%99%E3%81%88%E3%81%A6%E3%82%82%E3%82%89%E3%81%88%E3%81%BE%E3%81%99%E3%81%8B%EF%BC%9F-66c7eb103f79db001cc4986a", "同「送信者が同一人物か教えてもらえますか？」")}、{a("https://help.marshmallow-qa.com/%E7%99%BA%E4%BF%A1%E8%80%85%E6%83%85%E5%A0%B1%E9%96%8B%E7%A4%BA%E8%AB%8B%E6%B1%82-66c7eb108243f1001d6723af", "同「発信者情報開示請求」")}、{a("https://ngl.link/safety/our-safety-tools", "NGL \"Our Safety Tools\"（英語）")}、{a("https://www.city.kitakyushu.lg.jp/files/000978876.pdf", "北九州市教育委員会「ネットトラブル等防止用啓発資料」令和3年11月号（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">子どもが使う前に家庭で確認したいこと（当サイトの整理）</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 使いたいサービスの規約の年齢条件を、子どもと一緒に読む</li>
            <li>2. リンクを載せる場所（誰が見られるSNSか）を決める</li>
            <li>3. 回答に、名前・学校・住んでいる場所が分かることを書かない</li>
            <li>4. 嫌な質問が来たら、回答せずに画面を保存して相談する</li>
            <li>5. 止まらないときは、サービスの利用をやめる</li>
          </ol>
          <p className="text-sm text-g700 mb-3">この一覧は、上の規約・ヘルプと北九州市教育委員会の資料をもとに当サイトが作成したものです。ネット上の悪口への対応は「SNSの誹謗中傷」「ネットいじめ」のページで説明しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://marshmallow-qa.com/terms/service", "マシュマロ「サービス規約」")}、{a("https://ngl.link/p/terms", "NGL Terms of Service（2026年12月10日更新・英語）")}、{a("https://www.city.kitakyushu.lg.jp/files/000978876.pdf", "北九州市教育委員会「ネットトラブル等防止用啓発資料」令和3年11月号（PDF）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/sns-hibou-chushou/" className="btn-primary">SNSの誹謗中傷</Link>
              <Link href="/knowledge/net-ijime/" className="btn-accent">ネットいじめ</Link>
              <Link href="/knowledge/uraaka-kiken/" className="btn-primary">裏垢の危険</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
