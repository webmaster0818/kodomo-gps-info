import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "SNSの年齢制限は何歳から？｜LINE・Instagram・TikTokなど9サービスの規約と、日本の法律の動き【2026年12月】",
  description:
    "主なSNS9サービスが何歳から使えるかを、各社の利用規約で確認して一覧にしています。日本で検討されている法律の見直し（2026年12月18日の報告書案）と、オーストラリアなど海外の年齢制限、家庭で始める時期の決め方も整理しています。",
  keywords: ["SNS 年齢制限", "SNS 年齢制限 日本", "SNS 何歳から", "インスタ 年齢制限"],
};

const CHECKED = '2026年12月17日確認';

const faqData = [
  {
    q: "小学生がInstagramやTikTokを使うことはできますか？",
    a: "どちらも利用規約で13歳以上としているため、小学生は条件を満たしません。保護者が自分のアカウントで一緒に見る場合も、子どもに端末を渡したままにしないことをお勧めします。",
  },
  {
    q: "日本でも16歳未満は禁止になりますか？",
    a: "2026年12月18日の会合で示された報告書の案は、法律で年齢に応じて一律に利用を禁止することについて、社会的なコンセンサスが得られていないとしています。事業者の年齢確認と、国が示す目安を組み合わせる方向で検討されています。",
  },
  {
    q: "13歳未満で作ったアカウントはどうすればよいですか？",
    a: "規約の条件を満たさないため、使い続けることはお勧めできません。写真や連絡先を確認したうえで、削除の手続きを検討してください。YouTubeのように、保護者が管理する形で使えるサービスもあります。",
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

export default function SnsNenreiSeigenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "SNSの年齢制限", datePublished: '2026-12-17', dateModified: '2026-12-18', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "SNSの年齢制限" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">ルール</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">SNSの年齢制限は何歳から？9サービスの規約と日本の法律の動き</h1>
          <p className="text-g600 text-lg">子どもがSNSを何歳から使えるかを、各社の利用規約と、こども家庭庁の資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">主なSNSの多くは、規約で「13歳以上」としています。日本には、年齢でSNSの利用を一律に禁じる法律はありません</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>13歳以上</strong>：Instagram、TikTok、X、Facebook、Discord、Snapchat、BeRealです。YouTubeも13歳以上ですが、保護者が有効にすれば13歳未満も使えます。</li>
              <li>・<strong>LINE</strong>：推奨年齢が12歳以上です。12歳未満の利用を禁じるものではありません。</li>
              <li>・<strong>法律の動き</strong>：国は、事業者に年齢確認を求める方向で検討しています（2026年12月時点）。</li>
            </ul>
          </div>

          <h2 className="section-title">主なSNS9サービスの年齢の条件</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">サービス</th>
                  <th className="p-3 text-left border-b-2 border-blue">年齢の条件</th>
                  <th className="p-3 text-left border-b-2 border-blue">規約などの記載</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">LINE</td>
                  <td className="p-3 text-left text-g700">推奨12歳以上</td>
                  <td className="p-3 text-left text-g700">アプリストア上の推奨年齢。12歳未満は、保護者の許可を得て使うよう案内</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Instagram</td>
                  <td className="p-3 text-left text-g700">13歳以上</td>
                  <td className="p-3 text-left text-g700">13歳以上、または自国で利用できる法定年齢に達していること</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">TikTok</td>
                  <td className="p-3 text-left text-g700">13歳以上</td>
                  <td className="p-3 text-left text-g700">一部の機能には、さらに高い年齢の条件がある</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">X（旧Twitter）</td>
                  <td className="p-3 text-left text-g700">13歳以上</td>
                  <td className="p-3 text-left text-g700">「いかなる場合においても」13歳以上であることが必要</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">YouTube</td>
                  <td className="p-3 text-left text-g700">13歳以上</td>
                  <td className="p-3 text-left text-g700">保護者が有効にした場合は、どの年齢の子どもも利用できる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Facebook</td>
                  <td className="p-3 text-left text-g700">13歳以上</td>
                  <td className="p-3 text-left text-g700">13歳未満は利用できない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Discord</td>
                  <td className="p-3 text-left text-g700">13歳以上</td>
                  <td className="p-3 text-left text-g700">自国の法律が定める最低年齢も満たすこと</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Snapchat</td>
                  <td className="p-3 text-left text-g700">13歳以上</td>
                  <td className="p-3 text-left text-g700">地域によって異なる。一部のサービスは18歳以上</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">BeReal</td>
                  <td className="p-3 text-left text-g700">13歳以上</td>
                  <td className="p-3 text-left text-g700">地域によっては、保護者の同意が別に必要</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">どのサービスも「13歳になれば安全」という意味で決めているわけではありません。未成年の子どもが契約するときは、保護者の同意が前提になります。LINEの規約も、未成年者は親権者などの同意を得たうえで利用するよう定めています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://guide.line.me/ja/safety/parents", "LINE 保護者向けガイド")}、{a("https://terms.line.me/line_terms?lang=ja", "LINE 利用規約")}、{a("https://help.instagram.com/581066165581870", "Instagram 利用規約")}、{a("https://www.tiktok.com/legal/page/row/terms-of-service/ja", "TikTok 利用規約")}、{a("https://x.com/ja/tos", "X 利用規約")}、{a("https://www.youtube.com/t/terms?hl=ja&gl=JP", "YouTube 利用規約")}、{a("https://www.facebook.com/legal/terms", "Facebook 利用規約")}、{a("https://discord.com/terms", "Discord 利用規約")}、{a("https://www.snap.com/ja-JP/terms", "Snapchat 利用規約")}、{a("https://bereal.com/ja/terms/", "BeReal 利用規約")}。9サービスは当サイトが選んだもので、順位ではありません（{CHECKED}）</p>
          <h2 className="section-title">年齢を偽って登録するとどうなるか</h2>
          <p className="text-sm text-g700 mb-3">こども家庭庁の資料は、現在多くのサービスで年齢確認が自己申告で行われ、実効性に限界があると指摘しています。実際の年齢より上の生年月日で登録すると、次のような不都合があります。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・18歳未満向けの保護の設定（知らない人からの連絡の制限、夜間の通知の停止など）が、正しく働かないことがあります。</li>
            <li>・規約に反するため、アカウントが停止・削除されることがあります。</li>
            <li>・困ったことが起きたときに、「本当の年齢を言えない」と相談をためらう原因になります。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">すでに違う年齢で登録している場合は、子どもを責める前に、生年月日を直せるかを一緒に確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7ce4fa4b-f167-4913-970e-d2fb48108e32/8e1e92bc/20260731_councils_internet-kaigi_39.pdf", "こども家庭庁 中間整理報告書（2026年7月31日）")}。不都合の例は、各社の規約と保護機能をもとに当サイトが整理したものです（{CHECKED}）</p>
          <h2 className="section-title">日本の法律はどうなるか：2026年12月18日の報告書案</h2>
          <p className="text-sm text-g700 mb-3">こども家庭庁の検討会は、2026年12月7日に報告書の骨子を、12月18日に報告書の案を議論しました。下の表は12月18日の報告書案の内容です。まだ決定ではなく、法律の改正には国会での審議が必要です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">論点</th>
                  <th className="p-3 text-left border-b-2 border-blue">報告書案の内容（頁）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">年齢で一律に禁止するか</td>
                  <td className="p-3 text-left text-g700">影響についての科学的な根拠が確立していないことなどから、「現時点では社会的なコンセンサスが得られていない」としている（20頁）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">事業者の義務</td>
                  <td className="p-3 text-left text-g700">サービスの危険の大きさに応じた、合理的な年齢確認を求めることが必要。自己申告だけに頼らない（15頁）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">年齢確認の方法の例</td>
                  <td className="p-3 text-left text-g700">身分証の画像、マイナンバーカード、携帯電話会社の年齢情報、スマホのOSが提供する仕組み（15頁）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">事業者が決める利用年齢</td>
                  <td className="p-3 text-left text-g700">事業者が利用できる最低年齢（使用適正年齢）を決める場合は、決め方・理由・年齢確認の方法の公表を求めることが考えられる（16頁）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">家庭向けの基準</td>
                  <td className="p-3 text-left text-g700">国が指針を定め、利用を始める年齢や時間の目安を具体的に示す方向。報告書案でも「●歳であれば●時間程度まで」のように、年齢の数字は空欄のまま（20頁）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">年齢の区分</td>
                  <td className="p-3 text-left text-g700">0〜2歳、3〜5歳、6〜9歳、10〜12歳、13〜15歳、16〜18歳の、おおむね3歳ごとに分ける考え方。一律の扱いではなく目安とする（19頁）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">表の項目は、いずれも12月7日の骨子と同じ方向の内容です（当サイトが両資料を照合）。内容が変わる可能性があるため、最新の情報はこども家庭庁のページでご確認ください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/0ba284bb-ab6a-47d3-a75a-eb056a40f42d/319f6506/20261218_councils_internet-kaigi_0ba284bb_01.pdf", "こども家庭庁「青少年インターネット環境整備法の在り方等に関する報告書（案）」（2026年12月18日 資料1）")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/80d281fc-4fdb-400a-988e-127495be7774/fcfc1a87/20261207_councils_internet-kaigi_80d281fc_03.pdf", "こども家庭庁「青少年インターネット環境整備法の在り方等に関する報告書 骨子」（2026年12月7日）")}、{a("https://www.cfa.go.jp/councils/internet-kaigi/0ba284bb", "同 2026年12月18日の会合")}。表は当サイトの要約です（報告書案は2026年12月18日確認）</p>
          <h2 className="section-title">海外の年齢制限</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">国・地域</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">状況（2026年1月の資料の時点）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">オーストラリア</td>
                  <td className="p-3 text-left text-g700">16歳未満がアカウントを持てないようにする措置を、事業者に義務付け。違反には最大約50億円</td>
                  <td className="p-3 text-left text-g700">2025年12月10日に施行</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">フランス</td>
                  <td className="p-3 text-left text-g700">15歳未満へのSNSの提供を禁止する法案</td>
                  <td className="p-3 text-left text-g700">2026年9月の施行を予定して審議（報道ベース）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">デンマーク</td>
                  <td className="p-3 text-left text-g700">15歳未満の利用を禁じる法案。13歳からは保護者の選択で許可</td>
                  <td className="p-3 text-left text-g700">首相が提出を表明（報道ベース）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">EU</td>
                  <td className="p-3 text-left text-g700">13〜16歳の利用に、保護者の許可を求める決議</td>
                  <td className="p-3 text-left text-g700">2025年11月に可決。法的な拘束力はない</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">資料の公表後に、状況が変わっている国があります。海外で制限が始まっても、日本の子どもにそのまま適用されるわけではありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/259543e6-76c4-4583-8385-661ca9778c65/3932cb21/20260119_councils_internet-kaigi_259543e6_04.pdf", "こども家庭庁 検討ワーキンググループ資料（2026年1月19日）")}。フランスとデンマークの内容は、資料に「報道ベース」と記載されています（{CHECKED}）</p>
          <h2 className="section-title">家庭で始める時期を決める手順</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 使いたいサービスの年齢の条件を、上の表で確認します。</li>
            <li>2. 条件を満たさない場合は、待つ理由を説明し、家族のLINEなど別の方法を考えます。</li>
            <li>3. 条件を満たす場合は、本当の生年月日で登録し、非公開設定と保護者の管理機能を使います。</li>
            <li>4. 知らない人と連絡を取らない、写真を載せる前に相談する、という約束を決めます。</li>
            <li>5. 3か月後など、見直す時期を先に決めておきます。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">12月18日の報告書案も、年齢だけでなく、SNSを始めるときなどの節目ごとに、子どもに任せる範囲を見直す考え方を示しています。規約の年齢は、始めてよい時期を決める材料の1つとお考えください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/0ba284bb-ab6a-47d3-a75a-eb056a40f42d/319f6506/20261218_councils_internet-kaigi_0ba284bb_01.pdf", "こども家庭庁「青少年インターネット環境整備法の在り方等に関する報告書（案）」（2026年12月18日）")}。手順は当サイトの提案です（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://help.instagram.com/581066165581870", "Instagram 利用規約")}、{a("https://www.tiktok.com/legal/page/row/terms-of-service/ja", "TikTok 利用規約")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/80d281fc-4fdb-400a-988e-127495be7774/fcfc1a87/20261207_councils_internet-kaigi_80d281fc_03.pdf", "こども家庭庁「青少年インターネット環境整備法の在り方等に関する報告書 骨子」（2026年12月7日）")}、{a("https://www.youtube.com/t/terms?hl=ja&gl=JP", "YouTube 利用規約")}。お勧めは当サイトの見解です（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/line-kodomo-seigen/" className="btn-primary">LINEの子ども向けの制限</Link>
              <Link href="/knowledge/tiktok-kodomo-seigen/" className="btn-accent">TikTokの制限の設定</Link>
              <Link href="/knowledge/instagram-jikan-seigen/" className="btn-primary">Instagramの時間制限</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
