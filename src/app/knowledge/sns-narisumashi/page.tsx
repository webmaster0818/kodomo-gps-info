import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "SNSのなりすましを見つけたときの対処｜子どもの偽アカウントを保護者が報告する方法（Instagram・X・TikTok）と相談先【2026年12月】",
  description:
    "子どもになりすました偽アカウントを見つけたときの対処を、Instagram・X・TikTokの公式ヘルプで整理しています。保護者が代わりに報告できるか、身分証明書の要否、問われる法律、10代の相談件数の推移も掲載しています。",
  keywords: ["なりすまし SNS", "SNS なりすまし 対処", "SNS なりすまし 通報", "なりすまし 子供"],
};

const CHECKED = '2026年12月17日確認';

const faqData = [
  {
    q: "子どもの偽アカウントを、保護者が代わりに報告できますか？",
    a: "Instagramは、なりすましの被害にあった本人か、保護者などの代理人からの報告に回答すると案内しています。Xも、本人か正式な代理人による報告を受け付けています。",
  },
  {
    q: "報告すると、偽アカウントを作った相手に知られますか？",
    a: "Instagramは、知的財産権の侵害の報告を除き、報告は匿名で扱われ、相手のアカウントからは誰が報告したかを把握できないと案内しています。",
  },
  {
    q: "SNSのアカウントを持っていなくても報告できますか？",
    a: "できます。Instagramにはアカウントを持っていない人向けのフォームがあり、Xもなりすましの報告にアカウントは必要ないと案内しています。",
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

export default function SnsNarisumashiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "SNSのなりすましの対処", datePublished: '2026-12-17', dateModified: '2026-12-17', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "SNSのなりすましの対処" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">安全対策</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">SNSのなりすまし｜子どもの偽アカウントを見つけたときの対処</h1>
          <p className="text-g600 text-lg">子どもになりすました偽のアカウントを見つけたときの報告の方法と相談先を、各SNSの公式ヘルプと公的資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">画面とURLを記録してから、SNSの報告機能で「なりすまし」として報告します</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>保護者による報告</strong>：Instagramは、保護者などの代理人からの報告を受け付けています。</li>
              <li>・<strong>連絡しない</strong>：偽アカウントの相手に直接抗議すると、証拠を消されるおそれがあります。</li>
              <li>・<strong>相談先</strong>：削除の進め方は違法・有害情報相談センター、脅しやお金の要求がある場合は警察に相談します。</li>
            </ul>
          </div>

          <h2 className="section-title">なりすましと乗っ取りの違い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">区分</th>
                  <th className="p-3 text-left border-b-2 border-blue">状態</th>
                  <th className="p-3 text-left border-b-2 border-blue">最初の対応</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">なりすまし</td>
                  <td className="p-3 text-left text-g700">別の人が、子どもの名前や写真を使って新しいアカウントを作っている</td>
                  <td className="p-3 text-left text-g700">SNSに「なりすまし」として報告する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">乗っ取り</td>
                  <td className="p-3 text-left text-g700">子ども本人のアカウントに、別の人がログインしている</td>
                  <td className="p-3 text-left text-g700">パスワードを変え、ログイン中の端末を確認する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">子どものアカウントから覚えのない投稿が出ている場合は、乗っ取りの可能性があります。LINEの場合は「<Link href="/knowledge/line-nottori/" className="text-blue underline">LINEの乗っ取りの確認方法と対処</Link>」をご覧ください。</p>
          <p className="text-xs text-g400 mb-8">区分は当サイトの整理です。</p>
          <h2 className="section-title">見つけたときの手順</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 偽アカウントのプロフィール、投稿、URL、確認した日時を、スクリーンショットで保存します。</li>
            <li>2. 偽アカウントには返信せず、届いたリンクも開きません。</li>
            <li>3. 次の表の方法で、SNSに報告します。</li>
            <li>4. 友だちに「偽のアカウントがある」と本人のアカウントや対面で伝え、フォローや返信をしないよう頼みます。</li>
            <li>5. 学校の友だちが関わっている可能性がある場合は、担任の先生に相談します。犯人を決めつけて問い詰めることは避けます。</li>
          </ol>
          <p className="text-xs text-g400 mb-8">手順は、各SNSの案内をもとに当サイトがまとめたものです。</p>
          <h2 className="section-title">SNS別の報告の方法</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">SNS</th>
                  <th className="p-3 text-left border-b-2 border-blue">報告の操作</th>
                  <th className="p-3 text-left border-b-2 border-blue">保護者・第三者の報告</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Instagram</td>
                  <td className="p-3 text-left text-g700">プロフィールの［オプション］＞［報告］＞［プロフィールを報告］＞［なりすましアカウントである］</td>
                  <td className="p-3 text-left text-g700">本人か、保護者などの代理人からの報告に回答する。アカウントがない人向けのフォームもある</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">X</td>
                  <td className="p-3 text-left text-g700">ヘルプセンターのフォーム、またはプロフィールから報告する</td>
                  <td className="p-3 text-left text-g700">本人か正式な代理人はフォームから、第三者はプロフィールから報告できる。Xのアカウントは不要</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">TikTok</td>
                  <td className="p-3 text-left text-g700">プロフィールのシェアボタン＞［報告］＞［アカウントを報告］＞［別人になりすましている］</td>
                  <td className="p-3 text-left text-g700">自分や他者のなりすましを、ウェブのフォームからも報告できる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">Instagramは、報告の際に写真入りの公的身分証明書の写しなど、必要な情報を提出するよう案内しています。子どもの身分証明書を送る場合は、ヘルプセンターから開いた公式のフォームであることを確かめてください。報告は匿名で扱われ、知的財産権の侵害の報告を除き、相手に報告者は知らされません。</p>
          <p className="text-sm text-g700 mb-3">報告しても、必ず削除されるとは限りません。Xは、ルール違反と判断した場合に、アカウントの凍結か修正の依頼を行うと説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.instagram.com/1291391774792379", "Instagramヘルプセンター「なりすましのプロフィールを報告する方法」")}・{a("https://help.instagram.com/370054663112398", "同「自分になりすましているアカウントを報告する」")}、{a("https://help.x.com/ja/safety-and-security/report-x-impersonation", "Xヘルプセンター「なりすましアカウントの報告」")}、{a("https://support.tiktok.com/ja/safety-hc/report-a-problem/report-an-impersonation-account", "TikTokサポート「なりすましアカウントを報告する」")}（{CHECKED}）</p>
          <h2 className="section-title">10代の相談は増えています</h2>
          <p className="text-sm text-g700 mb-3">総務省の委託で運営されている違法・有害情報相談センターの相談のうち、権利を侵害された人の年代別の件数です。なりすましだけの件数は報告書の概要版に記載がなく、誹謗中傷や写真の無断掲載などを含む数値です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年度</th>
                  <th className="p-3 text-left border-b-2 border-blue">10〜17歳</th>
                  <th className="p-3 text-left border-b-2 border-blue">全体に占める割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和5年度</td>
                  <td className="p-3 text-left text-g700">278件</td>
                  <td className="p-3 text-left text-g700">8.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和6年度</td>
                  <td className="p-3 text-left text-g700">288件</td>
                  <td className="p-3 text-left text-g700">8.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和7年度</td>
                  <td className="p-3 text-left text-g700">348件</td>
                  <td className="p-3 text-left text-g700">10.3％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">令和7年度は、前年度より60件（約21％）増えました。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/main_content/001078095.pdf", "総務省「令和7年度 インターネット上の違法・有害情報対応相談業務等の請負 報告書（概要版）」")} 図表16。増加の件数と割合は当サイトの計算です（{CHECKED}）</p>
          <h2 className="section-title">なりすましで問われる責任</h2>
          <p className="text-sm text-g700 mb-3">なりすましは、投稿した内容や方法によって、次のような法律に触れる場合があります。子どもが軽いいたずらのつもりで友だちの偽アカウントを作った場合も、同じように責任を問われる可能性があります。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">行為の例</th>
                  <th className="p-3 text-left border-b-2 border-blue">関係する法律</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">本人のふりをして、評判を落とす投稿をする</td>
                  <td className="p-3 text-left text-g700">名誉毀損罪（刑法230条）・侮辱罪（刑法231条）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">本人のIDとパスワードを無断で使ってログインする</td>
                  <td className="p-3 text-left text-g700">不正アクセス禁止法3条</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">顔写真や名前を無断で使う</td>
                  <td className="p-3 text-left text-g700">肖像権やプライバシーの侵害として、民事上の責任を問われる場合がある</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">文部科学省の事例集には、高校3年生が作ったように見せかけたプロフィールのサイトが無断で作られ、中傷を書き込まれた事例があります。部活動の顧問に相談したことで学校が把握し、サイトの管理者への削除の要請から2日後に書き込みが消え、後輩の生徒が申し出ました。2008年の資料ですが、早く大人に相談し、学校と一緒に削除を進めた例として参考になります。</p>
          <p className="text-xs text-g400 mb-8">出典：e-Gov法令検索 {a("https://laws.e-gov.go.jp/law/140AC0000000045", "刑法")}・{a("https://laws.e-gov.go.jp/law/411AC0000000128", "不正アクセス禁止法")}、{a("https://www.mext.go.jp/b_menu/houdou/20/11/08111701/001.pdf", "文部科学省「『ネット上のいじめ』に関する対応マニュアル・事例集（学校・教員向け）」")}（58頁）。個別の判断は弁護士などにご確認ください（{CHECKED}）</p>
          <h2 className="section-title">相談先</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">相談したい内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">窓口</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">削除の依頼の方法が分からない</td>
                  <td className="p-3 text-left text-g700">{a("https://ihaho.jp/", "違法・有害情報相談センター")}（総務省委託事業）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">いじめや友だち関係が関わっている</td>
                  <td className="p-3 text-left text-g700">学校、{a("https://www.mext.go.jp/a_menu/shotou/seitoshidou/06112216.html", "24時間子供SOSダイヤル")} 0120-0-78310</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">脅されている・お金を要求されている</td>
                  <td className="p-3 text-left text-g700">警察相談専用電話 #9110。危険が迫っているときは110番</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h2 className="section-title">偽アカウントを作られにくくする設定</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・アカウントを非公開にし、フォロワーを実際に知っている人に限ります。</li>
            <li>・プロフィールに、本名・学校名・顔写真を載せないようにします。</li>
            <li>・ときどき、子どもの名前やユーザー名をSNS内で検索し、似たアカウントがないかを確認します。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">これらの設定をしても、なりすましを完全に防ぐことはできません。写真の載せ方は「<Link href="/knowledge/kodomo-shashin-sns/" className="text-blue underline">子どもの写真とSNS</Link>」で紹介しています。</p>
          <p className="text-xs text-g400 mb-8">この節は当サイトの提案です。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://help.instagram.com/1291391774792379", "Instagramヘルプセンター「なりすましのプロフィールを報告する方法」")}・{a("https://help.instagram.com/370054663112398", "同「自分になりすましているアカウントを報告する」")}、{a("https://help.x.com/ja/safety-and-security/report-x-impersonation", "Xヘルプセンター「なりすましアカウントの報告」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/sns-hibou-chushou/" className="btn-primary">SNSの誹謗中傷</Link>
              <Link href="/knowledge/line-nottori/" className="btn-accent">LINEの乗っ取りの対処</Link>
              <Link href="/knowledge/digital-tattoo/" className="btn-primary">デジタルタトゥーとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
