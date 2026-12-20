import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "RMTとは？ゲームのアカウント売買の意味と禁止の理由、子どものトラブル事例を警察・規約で確認【2026年12月】",
  description:
    "RMT（リアルマネートレード）は、ゲームのアカウントやアイテムを現実のお金で売買することです。主なゲーム会社5社の規約、警察が公表するトラブル事例、不正アクセス禁止法の罰則、家庭で決めておきたいことを公的資料で確認しました。",
  keywords: "RMT とは,リアルマネートレード,ゲーム アカウント 売買,RMT 違法,RMT 子供",
};

const CHECKED = '2026年12月20日確認';

const faqData = [
  {
    q: "RMTとは何ですか？",
    a: "リアルマネートレードの略で、オンラインゲームのアイテムやアカウント、ゲーム内通貨を、現実のお金や電子マネーで取引することです（埼玉県警察の説明）。",
  },
  {
    q: "RMTは違法ですか？",
    a: "RMTそのものを違法と明示した国の資料は確認できませんでした。ただし主なゲーム会社は利用規約で禁止しており、他人のIDやパスワードを使うと不正アクセス禁止法違反になります。",
  },
  {
    q: "子どもがアカウントを売るとどうなりますか？",
    a: "規約違反としてアカウントが利用停止になることがあります。売った後にアカウントを取り戻されたり、代金を受け取れなかったりするトラブルも警察などが公表しています。",
  },
  {
    q: "RMTでだまされたらどこに相談すればよいですか？",
    a: "消費者庁のマニュアルは、RMT詐欺の被害が疑われる場合は警察に連絡するよう示しています。消費生活の相談は消費者ホットライン（188）でも受け付けています。",
  },
  {
    q: "ゲームのアイテムを友達とお金でやり取りするのもRMTですか？",
    a: "現実のお金や電子マネーと引き換えにアイテムやアカウントをやり取りすれば、相手が友達でもRMTにあたり、多くのゲームの規約で禁止されています。",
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

export default function RmtTohaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "RMTとは", datePublished: '2026-12-20', dateModified: '2026-12-20', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "RMTとは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">ゲーム</span>
            <span className="tag-pill bg-orange text-white">トラブル</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">RMTとは？ゲームのアカウント売買と子どものトラブル</h1>
          <p className="text-g600 text-lg">RMT（リアルマネートレード）の意味、主なゲーム会社の利用規約、警察や国民生活センターが公表しているトラブル事例、法律との関係を、公的資料と各社の公式ページで確認しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：RMTはゲームのデータを現実のお金で売買すること。主なゲーム会社は規約で禁止している</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・RMTはオンラインゲームのアイテムやアカウント、ゲーム内通貨を現実のお金や電子マネーで取引すること</li>
              <li>・任天堂・ソニー・スクウェア・エニックス・MIXI・Supercellの規約は売買や譲渡を禁止し、違反は利用停止の対象</li>
              <li>・代金をだまし取られる、身分証明書を送ってしまうなどの事例を警察が公表。他人のIDの不正使用は犯罪になる</li>
            </ul>
          </div>

          <h2 className="section-title">RMTの意味：ゲームのアカウントやアイテムを現実のお金で売買すること</h2>
          <p className="text-sm text-g700 mb-3">RMTは「リアルマネートレード」の略です。埼玉県警察は「オンラインゲーム内のアイテムやアカウント、ゲーム内通貨を、現実の金銭やウェブマネー等で取引すること」と説明しています。ゲーム業界団体のCESA（コンピュータエンターテインメント協会）は、2017年制定の「リアルマネートレード対策ガイドライン」で、アカウント・キャラクター・アイテム・カード・ゲーム内マネーなどをユーザー同士で現金や電子マネーを介して売買する行為と、それを仲介する行為をRMTと定義し、加盟会社が利用規約でRMTを禁止することを定めています。</p>
          <p className="text-sm text-g700 mb-3">埼玉県警察は、RMTは「多くの場合は、運営の利用規約等で禁止」されており、違反するとアカウントの停止措置を受けることがあるとしたうえで、取引の際に詐欺やアカウントの乗っ取りなどの犯罪被害も発生していると注意を呼びかけています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.police.pref.saitama.lg.jp/c0070/kurashi/cyber-netgame.html", "埼玉県警察「オンラインゲームのトラブル」")}、{a("https://www.cesa.or.jp/uploads/guideline/guideline20170511.pdf", "CESA「リアルマネートレード対策ガイドライン」")}（{CHECKED}）</p>
          <h2 className="section-title">主なゲーム会社の利用規約：アカウントやアイテムの売買は禁止</h2>
          <p className="text-sm text-g700 mb-3">当サイトで主なゲーム会社の利用規約を確認したところ、アカウントやゲーム内のデータを現実のお金で売買・譲渡することを禁止し、違反した場合は利用停止などの措置をとると定めていました（2026年12月20日確認）。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">会社・サービス</th>
                  <th className="p-3 text-left border-b-2 border-blue">禁止している行為（規約の文言の要旨）</th>
                  <th className="p-3 text-left border-b-2 border-blue">違反したときの措置</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">任天堂（ニンテンドーアカウント）</td>
                  <td className="p-3 text-left text-g700">アカウントを第三者に利用させ、貸与・譲渡・売買等しない（2.4）。ショップ残高やゲーム内通貨等を現実の法定通貨で売買する行為を含む、利益を得ることを目的とする行為（8(15)）</td>
                  <td className="p-3 text-left text-g700">通知なく利用停止等の措置（9.2）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ソニー（PlayStation オンラインサービス）</td>
                  <td className="p-3 text-left text-g700">サインインID・パスワード・オンラインIDを第三者と共有しない（2.7）。許諾なくプロパティーを売買・営利目的で利用しない（7.2）</td>
                  <td className="p-3 text-left text-g700">アカウントの使用の制限、一時または無期限の停止（削除を含む）（11.1）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">スクウェア・エニックス（ドラゴンクエストX）</td>
                  <td className="p-3 text-left text-g700">サービスデータを対価と引き換えに譲渡・譲受・貸与などする一切の行為（いわゆるRMTを含む）（第8条）</td>
                  <td className="p-3 text-left text-g700">ゲーム内通貨・アイテムの削除、アカウントの解除・一時停止、法的措置など（第9条）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">MIXI（モンスターストライク）</td>
                  <td className="p-3 text-left text-g700">コンテンツ・アプリ内通貨などを現実の通貨で売買することを目的とする一切の行為（第11条）</td>
                  <td className="p-3 text-left text-g700">アカウントの利用停止など（2026年10月19日のお知らせ）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Supercell（ブロスタなど）</td>
                  <td className="p-3 text-left text-g700">アカウントの購入・販売・賃貸・譲渡、仮想アイテムの販売・購入・交換</td>
                  <td className="p-3 text-left text-g700">アクセスの制限・停止・解除、仮想アイテムの喪失</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">ドラゴンクエストXの運営は2026年6月16日、2026年4月下旬〜5月下旬の対応として、販売側104アカウントを永久利用停止にし、約11億4163万ゴールドを凍結したと公表しました。あわせて「RMTを利用した人が受け取っているゴールドやアイテムの多くは、不正アクセスによって奪われたもの」と説明しています。モンスターストライクの運営は、他人にアカウントを渡した後に返してもらえない、返してもらった後に利用停止になったといったトラブルの報告を紹介し、本人が行っていなくても不正行為の事実によりアカウントは利用停止の対象になるとしています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://accounts.nintendo.com/term/eula/JP", "ニンテンドーアカウント利用規約")}、{a("https://support.nintendo.com/jp/information/2023/0724.html", "任天堂サポート お知らせ 2023年7月24日")}、{a("https://www.playstation.com/ja-jp/legal/psn-terms-of-service/", "PlayStation オンラインサービス利用規約")}、{a("https://support.jp.square-enix.com/rule.php?id=2620&la=0&tag=users", "ドラゴンクエストX 利用規約")}、{a("https://hiroba.dqx.jp/sc/topics/detail/2b8f621e9244cea5007bac8f5d50e476/", "ドラゴンクエストX 2026年6月16日のお知らせ")}、{a("https://www.monster-strike.com/legal/", "モンスターストライク 利用規約")}、{a("https://www.monster-strike.com/news/20261019_2.html", "モンスターストライク 2026年10月19日のお知らせ")}、{a("https://www.monster-strike.com/news/20240827_1.html", "同 2024年8月27日のお知らせ")}、{a("https://supercell.com/en/terms-of-service/jp/", "Supercell 利用規約（日本語版）")}（{CHECKED}）</p>
          <h2 className="section-title">子どもが巻き込まれやすいトラブル</h2>
          <p className="text-sm text-g700 mb-3">警察や国民生活センターが公表している事例から、子どもが巻き込まれやすいトラブルをまとめました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">トラブル</th>
                  <th className="p-3 text-left border-b-2 border-blue">公表されている事例</th>
                  <th className="p-3 text-left border-b-2 border-blue">出典</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">お金を払ったのに届かない</td>
                  <td className="p-3 text-left text-g700">RMTの取引で先にプリペイドカードの番号を教えるよう言われ、伝えると相手からブロックされて連絡が取れなくなった</td>
                  <td className="p-3 text-left text-g700">鹿児島県警察</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">電子マネーのカード番号をだまし取られる</td>
                  <td className="p-3 text-left text-g700">Apple Store（旧iTunes）カードを購入して裏面の番号を教えたが、アカウントをもらえず連絡も取れなくなった</td>
                  <td className="p-3 text-left text-g700">熊本県警察</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">身分証明書を送ってしまう</td>
                  <td className="p-3 text-left text-g700">取引の前に身分証明書を求められ、学生証や運転免許証などの写真付きの証明書を送ってしまった</td>
                  <td className="p-3 text-left text-g700">鹿児島県警察</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">売った後に取り戻される・止められる</td>
                  <td className="p-3 text-left text-g700">他人にアカウントを渡した後に返してもらえない。返してもらった後にアカウントが利用停止になった</td>
                  <td className="p-3 text-left text-g700">モンスターストライク運営</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">個人間取引で届かない</td>
                  <td className="p-3 text-left text-g700">個人間取引で「お金を支払ったのに、商品等が届かない」相談の中に、オンラインゲームのアカウントなどもみられる</td>
                  <td className="p-3 text-left text-g700">国民生活センター（2020年4月9日）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">千葉県警察は、高額のRMT取引では詐欺行為が相当数発生していると注意を呼びかけています。消費者庁の相談対応マニュアルは、リアルマネートレード詐欺の被害が疑われる場合は警察に連絡するよう示しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pref.kagoshima.jp/ja13/cyber_teguchi15.html", "鹿児島県警察「オンラインゲームのトラブル」")}、{a("https://www.pref.kumamoto.jp/uploaded/life/141176_294597_misc.pdf", "熊本県警察 チラシ（PDF）")}、{a("https://www.monster-strike.com/news/20240827_1.html", "モンスターストライク 2024年8月27日のお知らせ")}、{a("https://www.kokusen.go.jp/pdf/n-20200409_1.pdf", "国民生活センター 2020年4月9日（PDF）")}、{a("https://www.police.pref.chiba.jp/cyberka/safe-life_cybercrime-04.html", "千葉県警察")}、{a("https://www.caa.go.jp/notice/assets/future_caa_cms201_220629_17.pdf", "消費者庁「オンラインゲームに関する消費生活相談対応マニュアル」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">法律との関係：他人のIDやパスワードを使うと犯罪になる</h2>
          <p className="text-sm text-g700 mb-3">RMTそのものが違法かどうかを明確に示した国の資料は、今回確認した範囲では見当たりませんでした。CESAは、RMT行為は利用規約違反であり、違法な手段が使われていた場合は犯罪行為になるとしています。特に注意したいのが不正アクセス禁止法です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">条文</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">罰則</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">第3条</td>
                  <td className="p-3 text-left text-g700">他人のIDやパスワード（識別符号）を入力して不正にログインする「不正アクセス行為」の禁止</td>
                  <td className="p-3 text-left text-g700">3年以下の拘禁刑または100万円以下の罰金（第11条）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">第4条</td>
                  <td className="p-3 text-left text-g700">不正アクセスに使う目的で他人のIDやパスワードを取得することの禁止</td>
                  <td className="p-3 text-left text-g700">1年以下の拘禁刑または50万円以下の罰金（第12条）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">第5条</td>
                  <td className="p-3 text-left text-g700">他人のIDやパスワードを、正当な理由なく本人や管理者以外に提供することの禁止</td>
                  <td className="p-3 text-left text-g700">相手の目的を知って提供した場合は1年以下の拘禁刑または50万円以下の罰金（第12条）、それ以外は30万円以下の罰金（第13条）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">警察庁の公表資料（2025年3月13日）では、正規のゲームアカウント売買サイトを偽装したフィッシングサイトを作り、複数の利用者からオンラインゲームのIDとパスワードをだまし取って不正アクセスした20歳の男が、不正アクセス禁止法違反などで検挙された事例が紹介されています。警察庁などの2026年3月12日の公表では、2025年に不正アクセス禁止法違反で検挙された人のうち「14～19歳」が81人（32.7％）でした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://laws.e-gov.go.jp/law/411AC0000000128", "不正アクセス禁止法（e-Gov法令検索）")}、{a("https://www.npa.go.jp/news/release/2025/R070313_access.pdf", "警察庁 2025年3月13日公表（PDF）")}、{a("https://www.npa.go.jp/bureau/cyber/pdf/R080312_access.pdf", "警察庁・総務省・経済産業省 2026年3月12日公表（PDF）")}、{a("https://www.cesa.or.jp/stoprmt/", "CESA「STOP RMT」")}（{CHECKED}）</p>
          <h2 className="section-title">相談件数と、未成年の取引の扱い</h2>
          <p className="text-sm text-g700 mb-3">国民生活センターに寄せられたオンラインゲームに関する相談は、2023年度8,473件、2024年度7,191件、2025年度6,234件です（2026年5月31日現在・消費生活センター等からの経由相談を含まない）。RMTだけの件数は公表されていません。2022年度は、契約当事者が小中高生の相談が4,024件で、オンラインゲームの相談全体（7,218件）の半数以上を占めました。</p>
          <p className="text-sm text-g700 mb-3">民法では、18歳未満の未成年者が保護者の同意なく行った契約は取り消すことができます（第5条）。ただし国民生活センターは、子どもが保護者のアカウントでログインした端末で課金した場合は、保護者が決済したとみなされる場合もあると説明しています。また、個人同士のRMT取引に未成年者取消しが使えるかを示した公的な資料は、今回確認した範囲では見当たりませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.kokusen.go.jp/soudan_topics/data/game.html", "国民生活センター「オンラインゲーム」")}、{a("https://www.kokusen.go.jp/pdf/n-20240313_1.pdf", "国民生活センター 2024年3月13日（PDF）")}、{a("https://laws.e-gov.go.jp/law/129AC0000000089", "民法（e-Gov法令検索）")}第4条・第5条（{CHECKED}）</p>
          <h2 className="section-title">家庭で決めておきたいこと</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. アカウントやアイテムを売らない・買わない。ゲーム会社の規約違反で、アカウントが止められることがある</li>
            <li>2. IDやパスワード、プリペイドカードの番号を人に教えない。「先に番号を送って」と言われたら取引をやめる</li>
            <li>3. 身分証明書の写真を送らない</li>
            <li>4. SNSやフリマで「アカウント売ります」「代行します」を見ても連絡しない</li>
            <li>5. 困ったら保護者に話す。保護者は消費者ホットライン（188）や警察に相談する</li>
          </ol>
          <p className="text-sm text-g700 mb-3">パスワードを守る方法は「パスワードの使い回し」と「二段階認証」、だまされないための見分け方は「フィッシングの見分け方」のページでも説明しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.police.pref.saitama.lg.jp/c0070/kurashi/cyber-netgame.html", "埼玉県警察「オンラインゲームのトラブル」")}、{a("https://laws.e-gov.go.jp/law/411AC0000000128", "不正アクセス禁止法（e-Gov法令検索）")}、{a("https://www.caa.go.jp/notice/assets/future_caa_cms201_220629_17.pdf", "消費者庁 相談対応マニュアル（PDF）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/password-tsukaimawashi/" className="btn-primary">パスワードの使い回し</Link>
              <Link href="/knowledge/phishing-miwakekata/" className="btn-accent">フィッシングの見分け方</Link>
              <Link href="/knowledge/online-game-kiken/" className="btn-primary">オンラインゲームの危険性</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
