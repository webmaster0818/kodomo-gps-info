import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "デジタルタトゥーとは｜子どもの投稿を消す手順・SNS別の申請先・7日以内の通知義務・削除要請の結果（63.85％）を公的資料で確認【2026年12月】",
  description:
    "デジタルタトゥーの意味と、子どもの投稿や写真を消したいときの手順を整理しています。Google・Instagram・X・YouTube・TikTokの申請先、情報流通プラットフォーム対処法の7日以内の通知、公的窓口の相談件数と削除の実績を公的資料と公式ヘルプで確認しました。",
  keywords: ["デジタルタトゥー", "デジタルタトゥー とは", "デジタルタトゥー 消す方法", "デジタルタトゥー 子供"],
};

const CHECKED = '2026年12月16日確認';

const faqData = [
  {
    q: "デジタルタトゥーは完全に消せますか？",
    a: "難しいとされています。文部科学省の教材は、完全な削除や訂正は困難であると説明しています。元の投稿を消しても、他の人が保存した画像や転載は残ることがあります。",
  },
  {
    q: "子どもの写真を無断で載せられたら、親が削除を申請できますか？",
    a: "サービスによって異なります。Google検索やXは保護者などの代理人の申請を認めています。Instagramの申請フォームは、13歳以上の未成年は自分で申請するよう案内しています。",
  },
  {
    q: "Googleの検索結果から消えれば、画像はなくなりますか？",
    a: "なくなりません。Googleの公式ヘルプは、検索結果から削除できても、画像を載せている元のウェブサイトからは削除できないと説明しています。元のサイトへの申請も必要です。",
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

export default function DigitalTattooPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "デジタルタトゥーとは", datePublished: '2026-12-16', dateModified: '2026-12-16', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "デジタルタトゥーとは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">写真</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">デジタルタトゥーとは？子どもの投稿を消す手順と相談先</h1>
          <p className="text-g600 text-lg">一度ネットに載った投稿や写真が残り続ける「デジタルタトゥー」について、意味、消したいときの手順、法律と相談先を公的資料と各社の公式ヘルプで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">デジタルタトゥーは、ネットに載った情報が残り続けることのたとえです。完全に消すことは難しく、早めの削除申請で広がりを抑えます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>消す手順</strong>：URLと画面を保存し、自分の投稿を削除したうえで、サービスと検索エンジンに申請します。</li>
              <li>・<strong>期限</strong>：指定された大規模サービスは、申出から原則7日以内に結果などを知らせる義務があります。削除の保証ではありません。</li>
              <li>・<strong>実績</strong>：法務省の機関が令和4〜6年に削除を要請した1,610件のうち、削除されたのは1,028件（63.85％）です。</li>
            </ul>
          </div>

          <h2 className="section-title">デジタルタトゥーの意味</h2>
          <p className="text-sm text-g700 mb-3">文部科学省の情報モラル教材は、デジタルタトゥーを「インターネット上では、データやログがいったん記録されたら永続的に残り続け消すことはできないことを、入れ墨（タトゥー）にたとえた言葉」と説明しています。投稿した本人が元の投稿を消しても、他の人が保存した画像や転載された投稿までは消えないことが理由です。</p>
          <p className="text-sm text-g700 mb-3">東京都の相談窓口「こたエール」は、卒業アルバムの写真を友だちのグループチャットに無断で投稿した事例を紹介し、保存やスクリーンショットの可能性があるため、完全に削除したと言い切ることは難しいと回答しています。公開のSNSだけでなく、仲間内のチャットでも起こり得る問題です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/zyoukatsu/moral/videocontent/pdf/260302_2.pdf", "文部科学省 情報モラル教材（12頁）")}・{a("https://www.tokyohelpdesk.metro.tokyo.lg.jp/consult/jirei/sakujo.html", "東京都 こたエール 相談事例")}（{CHECKED}）</p>
          <h2 className="section-title">子どもが個人の情報を書き込んだ経験の割合</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">書き込んだことがある情報</th>
                  <th className="p-3 text-right border-b-2 border-blue">全体</th>
                  <th className="p-3 text-right border-b-2 border-blue">小学生</th>
                  <th className="p-3 text-right border-b-2 border-blue">中学生</th>
                  <th className="p-3 text-right border-b-2 border-blue">高校生</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">自分の情報</td>
                  <td className="p-3 text-right text-g700">5.9%</td>
                  <td className="p-3 text-right text-g700">1.3%</td>
                  <td className="p-3 text-right text-g700">4.8%</td>
                  <td className="p-3 text-right text-g700">11.1%</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">他人の情報</td>
                  <td className="p-3 text-right text-g700">1.9%</td>
                  <td className="p-3 text-right text-g700">0.4%</td>
                  <td className="p-3 text-right text-g700">1.3%</td>
                  <td className="p-3 text-right text-g700">4.0%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">こども家庭庁の令和7年度調査で、他人が見ることのできるSNS等に名前や写真、メールアドレス、IDなどを書き込んだことがあると答えた割合です。高校生では約9人に1人が自分の情報を、25人に1人が他人の情報を書き込んでいます。前年度の全体は自分の情報7.0％、他人の情報2.8％で、いずれも下がりました。写真だけの割合ではありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」結果の概要")}。インターネットを利用する10〜17歳3,030人・複数回答（{CHECKED}）</p>
          <h2 className="section-title">消したいときの手順</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. <strong>記録を残す</strong>：投稿のURL、画面、日時を保存します。削除の申請ではURLの入力を求められることが多いためです。</li>
            <li>2. <strong>自分の投稿は自分で削除する</strong>：早いほど広がりを抑えられます。ただしXの公式ヘルプは、他の利用者によるコピーやコメント付きのリポストは削除されないと説明しています。</li>
            <li>3. <strong>他の人の投稿は、そのサービスに申請する</strong>：下の表の窓口から、本人または保護者が申請します。</li>
            <li>4. <strong>検索結果からの削除を申請する</strong>：Googleには、18歳未満の人が写る画像を検索結果から削除する申請があります。</li>
            <li>5. <strong>解決しないときは公的な窓口に相談する</strong>：違法・有害情報相談センターや法務局が、削除依頼の方法を助言しています。</li>
          </ol>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">サービス</th>
                  <th className="p-3 text-left border-b-2 border-blue">申請できる人と注意点（公式ヘルプ）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Google 検索</td>
                  <td className="p-3 text-left text-g700">18歳未満の本人、保護者や親族などの代理人。対象は画像のURLで、ページのURLは対象外。検索結果から消えても、<strong>元のサイトの画像は残ります</strong>。報道価値などがある場合の例外あり</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Instagram</td>
                  <td className="p-3 text-left text-g700">写真・動画は、本人または13歳未満の子の親など。フォームでは、13歳以上の未成年は自分で申請するよう案内しています</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">X</td>
                  <td className="p-3 text-left text-g700">私的な画像は、写っている本人または保護者・後見人などの代理人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">YouTube</td>
                  <td className="p-3 text-left text-g700">原則として本人。保護者や法定後見人は例外として申請可。個人を特定できる内容であることが必要</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">TikTok</td>
                  <td className="p-3 text-left text-g700">投稿の「シェア」または長押しから「報告する」を選び、理由を選んで送信</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/websearch/answer/10949130?hl=ja", "Google 検索ヘルプ")}・{a("https://help.instagram.com/122717417885747/", "Instagram ヘルプ")}・{a("https://help.instagram.com/contact/1024543072377373", "同 申請フォーム")}・{a("https://help.x.com/ja/rules-and-policies/personal-information", "X 私的な情報のポリシー")}・{a("https://help.x.com/ja/using-x/delete-posts", "X ポストの削除")}・{a("https://support.google.com/youtube/answer/7671399?hl=ja", "YouTube ヘルプ")}・{a("https://support.tiktok.com/ja/safety-hc/report-a-problem/report-a-video", "TikTok サポート")}（{CHECKED}）</p>
          <h2 className="section-title">大規模なサービスには7日以内の通知義務があります</h2>
          <p className="text-sm text-g700 mb-3">2025年4月に施行された情報流通プラットフォーム対処法は、国が指定した大規模な事業者に対し、削除の申出方法を公表し、申出を受けたら調査して結果を知らせることを義務づけています。通知の期限は、法律の「十四日以内の総務省令で定める期間」を受けて、施行規則で<strong>7日</strong>と定められています。</p>
          <p className="text-sm text-g700 mb-3">7日は判断と通知の期限で、<strong>削除を約束するものではありません</strong>。発信者の意見を聴く場合などは、その旨が7日以内に通知され、結果は後日になります。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>指定された主なサービス</strong>：YouTube、LINEのオープンチャット、Yahoo!知恵袋、Instagram、Facebook、Threads、TikTok、X、ニコニコ、Amebaブログ、爆サイ.com、Pinterest、ガールズちゃんねる、pixiv、note など</li>
            <li>・<strong>申出の窓口</strong>：総務省が{a("https://www.soumu.go.jp/main_content/001103981.pdf", "各社の窓口の一覧")}を公表しています</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：e-Gov 法令検索 {a("https://laws.e-gov.go.jp/law/413AC0000000137", "情報流通プラットフォーム対処法")} 22〜26条、{a("https://laws.e-gov.go.jp/law/504M60000008039", "同法施行規則")} 16条、{a("https://www.soumu.go.jp/main_sosiki/joho_tsusin/d_syohi/ihoyugai.html", "総務省 インターネット上の違法・有害情報に対する対応")}（{CHECKED}）</p>
          <h2 className="section-title">公的な窓口の相談件数と削除の実績</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">窓口</th>
                  <th className="p-3 text-left border-b-2 border-blue">最新の件数</th>
                  <th className="p-3 text-left border-b-2 border-blue">読み取れること</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">違法・有害情報相談センター（総務省の事業）</td>
                  <td className="p-3 text-left text-g700">令和7年度 6,715件（前年度6,403件）</td>
                  <td className="p-3 text-left text-g700">写真・動画などのプライバシー情報に関する相談が2,842件（42.3％）。権利を侵害された人の年代は10〜17歳が348人（相談者3,392人の10.3％）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">法務省の人権擁護機関</td>
                  <td className="p-3 text-left text-g700">令和7年 ネット上の人権侵犯事件の新規1,569件</td>
                  <td className="p-3 text-left text-g700">うちプライバシー侵害は503件。事業者に削除を要請したのは349件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">法務省の削除要請の結果</td>
                  <td className="p-3 text-left text-g700">令和4〜6年の要請 1,610件</td>
                  <td className="p-3 text-left text-g700">削除されたのは1,028件（63.85％）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">法務局が要請しても、3件に1件以上は削除に至っていません。公的な窓口を使っても確実に消せるわけではないため、投稿前の確認が重要です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/main_content/001078095.pdf", "総務省 違法・有害情報相談センター 令和7年度報告")}・{a("https://www.moj.go.jp/content/001458953.pdf", "法務省 令和7年における人権侵犯事件の状況")}・{a("https://www.mhlw.go.jp/content/11921000/001595751.pdf", "法務省 削除要請に関する資料")}。子どもに限らない件数を含みます（{CHECKED}）</p>
          <h2 className="section-title">裁判で認められる範囲</h2>
          <p className="text-sm text-g700 mb-3">最高裁は平成29年の決定で、検索結果の削除を求められるのは、公表されない利益が優越することが「明らかな場合」としました。令和4年の判決では、Twitter（現X）の投稿について、公表されない利益が「優越する場合」に削除を求められるとして、約8年前の逮捕を伝える投稿の削除を認めています。どちらも大人の逮捕歴に関する事案で、子どもの投稿にそのまま当てはまるものではありません。</p>
          <p className="text-xs text-g400 mb-8">出典：裁判所 {a("https://www.courts.go.jp/hanrei/86482/detail2/index.html", "平成29年1月31日 第三小法廷決定")}・{a("https://www.courts.go.jp/hanrei/91265/detail2/index.html", "令和4年6月24日 第二小法廷判決")}（{CHECKED}）</p>
          <h2 className="section-title">投稿する前に家庭で確認したいこと</h2>
          <p className="text-sm text-g700 mb-3">上の資料をもとに、当サイトで確認項目を整理しました。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・名前、学校名、制服、連絡先、IDが写っていないか、書かれていないか</li>
            <li>・一緒に写っている友だちの許可を取ったか</li>
            <li>・グループチャットでも、保存や転載をされて困らない内容か</li>
            <li>・悪ふざけや悪口など、数年後に見られて困る内容ではないか</li>
          </ul>
          <p className="text-sm text-g700 mb-3">写真の位置情報や写り込みは「<Link href="/knowledge/kodomo-shashin-sns/" className="text-blue underline">子どもの写真をSNSに載せるときの注意点</Link>」、裸の画像を送ってしまった場合は「<Link href="/knowledge/jigadori-higai/" className="text-blue underline">自画撮り被害</Link>」、性的な画像を公開された場合は「<Link href="/knowledge/revenge-porn/" className="text-blue underline">リベンジポルノ</Link>」で相談先を紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.mext.go.jp/zyoukatsu/moral/videocontent/pdf/260302_2.pdf", "文部科学省")}・{a("https://support.google.com/websearch/answer/10949130?hl=ja", "Google 検索ヘルプ")}・{a("https://help.instagram.com/contact/1024543072377373", "Instagram")}・{a("https://help.x.com/ja/rules-and-policies/personal-information", "X")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-shashin-sns/" className="btn-primary">子どもの写真とSNS</Link>
              <Link href="/knowledge/kodomo-sns-trouble/" className="btn-accent">子どものSNSトラブル</Link>
              <Link href="/knowledge/net-ijime/" className="btn-primary">ネットいじめの現状</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
