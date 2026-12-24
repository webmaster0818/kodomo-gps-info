import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "オーストラリアのSNS禁止は16歳未満のアカウントが対象｜対象の10サービス・罰則・1年後の状況と日本への影響を法律と公式発表で確認【2026年12月】",
  description:
    "オーストラリアのSNS禁止は、16歳未満がアカウントを持つことを防ぐ義務を事業者に課す法律です。子どもや保護者への罰はありません。対象の10サービス、2026年9月の罰則の引き上げ、開始から1年の状況、日本の子どもへの影響を整理しました。",
  keywords: ["SNS 禁止 オーストラリア", "オーストラリア SNS 16歳未満", "オーストラリア SNS 禁止 対象", "SNS 禁止 日本"],
};

const CHECKED = '2026年12月24日確認';

const faqData = [
  {
    q: "YouTubeも見られなくなるのですか？",
    a: "条文が事業者に義務付けているのは、16歳未満にアカウントを持たせないことです。YouTubeは対象の10サービスに入っています。YouTube Kidsは、UNICEF Australiaの説明では現時点で対象とされていません。",
  },
  {
    q: "違反した子どもや親は罰金を払うのですか？",
    a: "払いません。UNICEF Australiaは、16歳未満がアカウントを使っても、本人や保護者に罰金や罰則はないと説明しています。責任を負うのはSNSの事業者です。",
  },
  {
    q: "日本でも同じ禁止が始まりますか？",
    a: "2026年12月24日の時点で、年齢でSNSを一律に禁じる日本の法律はありません。こども家庭庁の会議で制度の見直しが議論されています。12月18日の資料は報告書の案で、今後変わる可能性があります。",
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

export default function SnsKinshiAustraliaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "オーストラリアのSNS禁止", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "オーストラリアのSNS禁止" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">海外の制度</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">オーストラリアのSNS禁止：対象のサービスと1年後の状況</h1>
          <p className="text-g600 text-lg">16歳未満のSNS利用を制限するオーストラリアの法律を、条文・政府・UNICEF Australia・こども家庭庁の資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">16歳未満は、対象の10サービスのアカウントを持てません。罰を受けるのは事業者です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・2025年12月10日に始まりました。保護者が同意しても、16歳未満は対象のSNSのアカウントを持てません。</li>
              <li>・対象はInstagram・TikTok・YouTube・Xなど10サービスです。WhatsAppやDiscordは現時点で対象とされていません。</li>
              <li>・日本での利用には適用されません。日本には、年齢でSNSを一律に禁じる法律はありません。</li>
            </ul>
          </div>

          <h2 className="section-title">禁止されているのは「アカウントを持つこと」</h2>
          <p className="text-sm text-g700 mb-3">オーストラリアの法律は、対象のSNSの事業者に、16歳未満の子どもがアカウントを持つことを防ぐ「合理的な措置」を取るよう義務付けています。2025年12月10日に始まりました。</p>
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
                  <td className="p-3 text-left font-bold text-g800">義務を負う人</td>
                  <td className="p-3 text-left text-g700">SNSの事業者</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">子ども・保護者への罰</td>
                  <td className="p-3 text-left text-g700">なし</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">保護者の同意</td>
                  <td className="p-3 text-left text-g700">同意があっても、16歳未満は対象のSNSのアカウントを持てない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">以前からあるアカウント</td>
                  <td className="p-3 text-left text-g700">対象になる（施行日より前に作ったものも含む）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">身分証による確認</td>
                  <td className="p-3 text-left text-g700">身分証だけを求めることはできず、別の確認方法の用意が必要</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">条文が定めているのは、アカウントを持たせないための事業者の義務です。「SNSを見た子どもが罰せられる法律」ではありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.legislation.gov.au/C2021A00076/latest/text", "オーストラリア政府 法令サイト「Online Safety Act 2021」")}、{a("https://www.unicef.org.au/unicef-youth/staying-safe-online/social-media-ban-explainer", "UNICEF Australia「Social media ban in Australia」")}。条文は第63D条・第63DB条・第63E条。日本語は当サイトの要約です（{CHECKED}）</p>
          <h2 className="section-title">対象のSNSと、対象外のサービス</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">区分</th>
                  <th className="p-3 text-left border-b-2 border-blue">サービス</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">対象（10サービス）</td>
                  <td className="p-3 text-left text-g700">Facebook、Instagram、Kick、Reddit、Snapchat、Threads、TikTok、Twitch、X、YouTube</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">現時点で対象とされていない例</td>
                  <td className="p-3 text-left text-g700">Discord、Messenger、WhatsApp、Pinterest、Roblox、Steam、GitHub、Google Classroom、YouTube Kids、LEGO Play</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">対象になるのは、利用者どうしの交流が主な目的の1つで、投稿やほかの利用者とのやり取りができるサービスです。対象は今後変わる可能性があります。対象外であることは、安全だと認められたという意味ではありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/259543e6-76c4-4583-8385-661ca9778c65/3932cb21/20260119_councils_internet-kaigi_259543e6_04.pdf", "こども家庭庁 検討ワーキンググループ資料（2026年1月19日・PDF）")}、{a("https://www.unicef.org.au/unicef-youth/staying-safe-online/social-media-ban-explainer", "UNICEF Australia「Social media ban in Australia」")}、{a("https://www.legislation.gov.au/C2021A00076/latest/text", "オーストラリア政府 法令サイト「Online Safety Act 2021」")}。対象の10サービスは、こども家庭庁の資料とUNICEF Australiaの説明が一致しています（{CHECKED}）</p>
          <h2 className="section-title">罰則は2026年9月の改正で2倍に</h2>
          <p className="text-sm text-g700 mb-3">オーストラリア政府は、組織的な違反への罰金の上限を4,950万豪ドルから9,900万豪ドルに引き上げると発表しました。改正法の日付は2026年9月11日です。監督機関が事業者に情報の提出を求める権限も強化されました。</p>
          <p className="text-sm text-g700 mb-3">UNICEF Australiaは、上限を約1億920万豪ドルと説明しています。条文の罰則は金額ではなく「ペナルティ・ユニット」という単位で定められているため、資料によって金額が異なる場合があります。日本の資料にある「最大約50億円」は、改正前の説明です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pm.gov.au/media/stronger-powers-and-double-penalties-world-leading-social-media-law", "オーストラリア首相府の発表")}、{a("https://www.legislation.gov.au/C2026A00083/latest/text", "同「Online Safety Amendment (Strengthening Enforcement for the Social Media Minimum Age) Act 2026」")}、{a("https://www.unicef.org.au/unicef-youth/staying-safe-online/social-media-ban-explainer", "UNICEF Australia「Social media ban in Australia」")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/259543e6-76c4-4583-8385-661ca9778c65/3932cb21/20260119_councils_internet-kaigi_259543e6_04.pdf", "こども家庭庁 検討ワーキンググループ資料（2026年1月19日・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">禁止から1年：アカウントは減ったが、利用は残っている</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">発表した機関</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">UNICEF Australia</td>
                  <td className="p-3 text-left text-g700">2025年12月前半に、各社が470万件を超えるアカウントを削除・制限した</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">オーストラリア政府</td>
                  <td className="p-3 text-left text-g700">開始以降に削除・無効化・制限されたアカウントは500万件を超えた（罰則の引き上げを発表した時点）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Meta</td>
                  <td className="p-3 text-left text-g700">2026年11月30日までに、FacebookとInstagramで153万件を超えるアカウントを使えなくした</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">UNICEF Australia（監督機関の調査の紹介）</td>
                  <td className="p-3 text-left text-g700">開始後数か月の調査で、70％の子どもがSNSを使い続けていた</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">Metaは、件数はアカウントの数で、人数ではないと説明しています。1人が複数のアカウントを持つ場合があります。オーストラリア政府は、Facebook・Instagram・Snapchat・TikTok・YouTubeの5つについて、違反の可能性を調査中だと発表しています。</p>
          <p className="text-sm text-g700 mb-3">UNICEF Australiaは、全体の影響を判断するにはまだ早いとしています。使うのをやめて良かったという声と、友人とつながる手段を失ったという声の両方があったと紹介しています。法律は、義務が始まった日から2年以内に独立した検証を行うことも定めています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.unicef.org.au/unicef-youth/staying-safe-online/social-media-ban-explainer", "UNICEF Australia「Social media ban in Australia」")}、{a("https://www.pm.gov.au/media/stronger-powers-and-double-penalties-world-leading-social-media-law", "オーストラリア首相府の発表")}、{a("https://about.fb.com/news/2026/12/one-year-update-on-metas-compliance-with-australias-social-media-ban/", "Meta「One-year update」（2026年12月）")}、{a("https://www.legislation.gov.au/C2021A00076/latest/text", "オーストラリア政府 法令サイト「Online Safety Act 2021」")}。70％の調査の原典である監督機関（eSafety）の資料は、当サイトでは直接確認できていません（{CHECKED}）</p>
          <h2 className="section-title">日本の子どもへの影響</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>日本に住む子ども</strong>：オーストラリアの法律は、日本での利用には適用されません。各SNSの規約の年齢（多くは13歳以上）が基準になります。</li>
            <li>・<strong>オーストラリアに住む・留学する子ども</strong>：法律の「Australian child」は、オーストラリアに通常居住する子どもと定義されています。国籍ではなく住んでいる場所で決まるため、対象になる場合があります。年齢の確認を求められたり、アカウントを使えなくなったりする可能性があります。出発前に、LINEなど家族との連絡手段を決めておくと安心です。</li>
            <li>・<strong>旅行など短期の滞在</strong>：定義は「通常居住する子ども」ですが、短期の滞在者の扱いを具体的に説明した公式の資料は、当サイトでは確認できませんでした。利用中のSNSのヘルプで確認してください。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">日本では、こども家庭庁の会議で青少年のインターネット環境の見直しが議論されています。2026年12月18日の報告書案は、年齢で一律に扱うことを求めるのではなく、年齢の区分を目安とする考え方を示しています。日本の議論と各SNSの年齢の条件は「SNSの年齢制限は何歳から？」で整理しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.legislation.gov.au/C2021A00076/latest/text", "オーストラリア政府 法令サイト「Online Safety Act 2021」")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/0ba284bb-ab6a-47d3-a75a-eb056a40f42d/319f6506/20261218_councils_internet-kaigi_0ba284bb_01.pdf", "こども家庭庁 報告書（案）（2026年12月18日・PDF）")}。出発前の準備は当サイトの提案です（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.legislation.gov.au/C2021A00076/latest/text", "オーストラリア政府 法令サイト「Online Safety Act 2021」")}、{a("https://www.unicef.org.au/unicef-youth/staying-safe-online/social-media-ban-explainer", "UNICEF Australia「Social media ban in Australia」")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/0ba284bb-ab6a-47d3-a75a-eb056a40f42d/319f6506/20261218_councils_internet-kaigi_0ba284bb_01.pdf", "こども家庭庁 報告書（案）（2026年12月18日・PDF）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/sns-nenrei-seigen/" className="btn-primary">SNSの年齢制限</Link>
              <Link href="/knowledge/instagram-jikan-seigen/" className="btn-accent">Instagramの時間制限</Link>
              <Link href="/knowledge/kodomo-sns-trouble/" className="btn-primary">子どものSNSトラブル</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
