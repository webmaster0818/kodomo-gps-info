import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "ライブ配信の投げ銭｜7サービスの年齢条件と未成年の課金上限を比較・子どもの高額課金を防ぐ設定と取消しの条件【2026年12月】",
  description:
    "ライブ配信の投げ銭について、YouTube・TikTok・Pococha・17LIVE・SHOWROOM・IRIAMなど7サービスの年齢条件と未成年の課金上限を公式情報で比較しました。高額課金の事例、防ぐ設定、取消しの条件も掲載しています。",
  keywords: "ライブ配信 投げ銭,投げ銭 子供,投げ銭 未成年,スーパーチャット 子供,TikTok ギフト 年齢",
};

const CHECKED = '2026年12月21日確認';

const faqData = [
  {
    q: "子どもでもライブ配信で投げ銭はできますか？",
    a: "サービスによって異なります。TikTok・17LIVE・Pocochaは18歳未満は投げ銭（課金）ができません。SHOWROOMは17歳以下で月10,000円、IRIAMは16〜17歳で月1万円の上限があります（2026年12月21日確認）。",
  },
  {
    q: "子どもが勝手に投げ銭をした場合、返金できますか？",
    a: "国民生活センターによると、未成年者が保護者の同意なく契約した場合は民法上取り消すことができます。ただし、保護者のアカウントで課金した場合は保護者の決済とみなされることがあります。消費者ホットライン188に相談してください。",
  },
  {
    q: "YouTubeのスーパーチャットは子どもでも送れますか？",
    a: "YouTubeの公式ヘルプでは、送る側の年齢条件の記載は確認できませんでした。受け取る側（配信者）は18歳以上が条件です。Super Chatは払い戻しができないとされているため、購入の承認の設定をおすすめします。",
  },
  {
    q: "子どもの投げ銭を防ぐ設定はありますか？",
    a: "iPhoneは「承認と購入のリクエスト」、Androidはファミリーリンクの「購入の承認」で、保護者が承認しない限り購入できないように設定できます。",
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

export default function LiveHaishinNagesenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ライブ配信の投げ銭", datePublished: '2026-12-21', dateModified: '2026-12-21', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "ライブ配信の投げ銭" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">お役立ち</span>
            <span className="tag-pill bg-orange text-white">スマホ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ライブ配信の投げ銭｜年齢条件・課金上限と子どもの課金対策</h1>
          <p className="text-g600 text-lg">ライブ配信の投げ銭で、子どもが高額な課金をしてしまうトラブルが報告されています。主なサービスの年齢条件と未成年の課金上限を比較し、防ぐための設定と、困ったときの対応を整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：TikTok・17LIVE・Pocochaは18歳未満は課金不可、SHOWROOM・IRIAMは未成年に月1万円の上限。端末の購入承認で防ぐのが確実です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・小学生が親のタブレットで投げ銭を繰り返し、30万円以上の請求があった事例を国民生活センターが紹介しています</li>
              <li>・YouTubeのSuper Chatは送る側の年齢条件と未成年の上限が公式ヘルプで確認できず、払い戻しもできません</li>
              <li>・iPhoneの「承認と購入のリクエスト」、Androidの「購入の承認」で無断課金を防げます</li>
              <li>・保護者の同意のない未成年の契約は取り消せますが、保護者のアカウントでの課金は例外になることがあります</li>
            </ul>
          </div>

          <h2 className="section-title">投げ銭とは：ライブ配信で起きている子どものトラブル</h2>
          <p className="text-sm text-g700 mb-3">投げ銭は、ライブ配信の視聴者が配信者にお金やアイテム（ギフト）を贈る仕組みです。サービスによって「Super Chat」「ギフト」「Bits」など呼び方が異なります。国民生活センターは、小学生が親のタブレット端末で動画投稿アプリのライブ配信を見て投げ銭を繰り返し、クレジットカードに30万円以上の請求があった事例を紹介しています（2023年7月19日）。端末にクレジットカード情報が登録されており、子どもも操作方法を見ていたため、使えてしまったとされています。</p>
          <p className="text-sm text-g700 mb-3">消費者庁の令和4年版消費者白書では、「配信者への有料のアイテム提供」を「よくしている」「することがある」と答えた人の割合が、15〜19歳で13.7％と、20〜40代（約6〜7％）より高かったと紹介されています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.kokusen.go.jp/mimamori/kmj_mailmag/kmj-support198.html", "国民生活センター「ライブ配信サービスで投げ銭！ 高額課金に気を付けて」")}、{a("https://www.caa.go.jp/policies/policy/consumer_research/white_paper/2022/white_paper_column_03.html", "消費者庁 令和4年版消費者白書 コラム")}（{CHECKED}）</p>
          <h2 className="section-title">主なライブ配信サービスの年齢条件と課金上限の比較</h2>
          <p className="text-sm text-g700 mb-3">当サイトでは、主なライブ配信サービスの公式ヘルプ・利用規約を確認し、未成年に関する条件を表にまとめました（2026年12月21日確認）。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">サービス</th>
                  <th className="p-3 text-left border-b-2 border-blue">投げ銭を送る側</th>
                  <th className="p-3 text-left border-b-2 border-blue">配信・受け取る側</th>
                  <th className="p-3 text-left border-b-2 border-blue">未成年の課金上限</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">YouTube（Super Chat 等）</td>
                  <td className="p-3 text-left text-g700">年齢の記載は見当たらず</td>
                  <td className="p-3 text-left text-g700">18歳以上（視聴者ファンディング機能の条件）</td>
                  <td className="p-3 text-left text-g700">年齢別の上限の記載なし（全員共通で1日2,000米ドル・1週間8,000米ドル相当まで）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">TikTok（LIVE ギフト）</td>
                  <td className="p-3 text-left text-g700">18歳以上でコインの購入・使用が可能</td>
                  <td className="p-3 text-left text-g700">LIVE配信・ギフトの送受信とも18歳以上</td>
                  <td className="p-3 text-left text-g700">18歳未満はコインを購入できない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Twitch</td>
                  <td className="p-3 text-left text-g700">成年未満は保護者の許可がある場合のみ購入可</td>
                  <td className="p-3 text-left text-g700">公式の日本向けの記載を確認できず</td>
                  <td className="p-3 text-left text-g700">記載なし</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Pococha</td>
                  <td className="p-3 text-left text-g700">17歳以下は利用不可</td>
                  <td className="p-3 text-left text-g700">18歳以上（18歳は22時〜5時の配信不可）</td>
                  <td className="p-3 text-left text-g700">18〜19歳は月額1万円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">17LIVE</td>
                  <td className="p-3 text-left text-g700">満18歳以上のみ利用可</td>
                  <td className="p-3 text-left text-g700">満18歳以上のみ利用可</td>
                  <td className="p-3 text-left text-g700">—（未成年は利用不可）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">SHOWROOM</td>
                  <td className="p-3 text-left text-g700">未成年は法定代理人の同意が必要。13歳未満は法定代理人が管理する場合のみ</td>
                  <td className="p-3 text-left text-g700">同左</td>
                  <td className="p-3 text-left text-g700">17歳以下は月10,000円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">IRIAM</td>
                  <td className="p-3 text-left text-g700">16歳未満は入会不可。15歳以下は購入不可</td>
                  <td className="p-3 text-left text-g700">—</td>
                  <td className="p-3 text-left text-g700">16〜17歳は月1万円（アプリ内とおトクチャージの合計）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">TikTok・17LIVE・Pococha は18歳未満の利用や課金ができない一方で、SHOWROOM・IRIAM は未成年でも上限付きで課金できます。YouTube の Super Chat は、送る側の年齢条件が公式ヘルプに見当たらず、未成年向けの上限も確認できませんでした。また、YouTube の Super Chat と Super Sticker は払い戻しができないとされています。年齢を偽って登録した場合は、これらの制限が働かない点に注意が必要です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtube/answer/13195878?hl=ja", "YouTube ヘルプ「YouTube の課金型製品に関する収益化ポリシー」")}、{a("https://support.google.com/youtube/answer/9178363?hl=ja", "YouTube ヘルプ「Super Chat または Super Sticker を購入する」")}、{a("https://support.google.com/youtube/answer/9178268?hl=ja", "YouTube ヘルプ「Super Chat と Super Sticker 購入の詳細」")}、{a("https://support.tiktok.com/en/live-gifts-wallet/gifts/send-a-gift-during-a-live-on-tiktok", "TikTok サポート「Send a Gift」")}、{a("https://support.tiktok.com/en/live-gifts-wallet/tiktok-live/what-is-tiktok-live", "TikTok サポート「What is TikTok LIVE」")}、{a("https://legal.twitch.com/en/legal/terms-of-sale/", "Twitch Terms of Sale")}、{a("https://pococha-jp.pococha.com/hc/ja/articles/31952704686489", "Pococha ヘルプ「青少年の保護」")}、{a("https://jp.17.live/copy-of-service/", "17LIVE サービス条項")}、{a("https://www.showroom-live.com/s/showgold_notice?lang=ja", "SHOWROOM Show Gold の注意事項")}、{a("https://www.showroom-live.com/static/pc/terms.html", "SHOWROOM 利用規約")}、{a("https://support.iriam.com/hc/ja/articles/360037782471", "IRIAM ヘルプ「ポイント購入の年齢制限について」")}、{a("https://support.iriam.com/hc/ja/articles/13520459319833", "IRIAM 会員規約")}（{CHECKED}）</p>
          <h2 className="section-title">子どもが勝手に投げ銭をしないための設定</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">方法</th>
                  <th className="p-3 text-left border-b-2 border-blue">設定の内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone「承認と購入のリクエスト」</td>
                  <td className="p-3 text-left text-g700">ファミリー共有で設定すると、App内課金を含め、保護者が承認しない限り購入されません。地域によっては18歳未満でデフォルトで有効になっています</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Android「購入の承認」（ファミリー リンク）</td>
                  <td className="p-3 text-left text-g700">承認の対象を「すべてのコンテンツ」「有料コンテンツのみ」「アプリ内購入のみ」「なし」から選べます。Google Play の課金システムを通した購入にのみ適用されます</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">保護者のアカウント・端末を使わせない</td>
                  <td className="p-3 text-left text-g700">国民生活センターは、保護者のアカウントを子どもに使わせないこと、クレジットカードやキャリア決済の設定と暗証番号を管理することを勧めています</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/105055", "Apple サポート 105055")}、{a("https://support.google.com/families/answer/7039872?hl=ja", "Google For Families ヘルプ 7039872")}、{a("https://www.kokusen.go.jp/mimamori/kmj_mailmag/kmj-support198.html", "国民生活センター")}（{CHECKED}）</p>
          <h2 className="section-title">高額な投げ銭をしてしまったとき</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>未成年者取消し</strong>：国民生活センターによると、未成年者が保護者の同意なく契約した場合、民法上はその契約を取り消すことができます。ただし、子どもが保護者のアカウントでログインした端末で課金した場合は、アカウントの所有者である保護者の決済とみなされることがあります。</li>
            <li>・<strong>相談先</strong>：困ったときは、お住まいの自治体の消費生活センター等（消費者ホットライン188）に相談できます。</li>
            <li>・<strong>参考となる数字</strong>：国民生活センターによると、小中高生のオンラインゲームに関する相談は2022年度に4,024件、契約購入金額の平均は約33万円でした（投げ銭だけの件数は公表資料で確認できませんでした）。</li>
            <li>・返金の申請手順は、当サイトの関連ページで詳しく紹介しています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.kokusen.go.jp/news/data/n-20240313_1.html", "国民生活センター「オンラインゲームの課金トラブル」（2024年3月13日）")}、{a("https://www.kokusen.go.jp/mimamori/kmj_mailmag/kmj-support198.html", "国民生活センター")}（{CHECKED}）</p>
          <h2 className="section-title">家族で決めておきたいルール</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 投げ銭やギフトの仕組みと、使ったお金は払い戻されないことがあることを、子どもと一緒に確認する。</li>
            <li>2. 配信アプリを使う前に、利用規約の年齢条件を確認し、年齢を正しく登録する。</li>
            <li>3. 課金は保護者の承認制にし、毎月の上限額を家族で決めておく。</li>
            <li>4. 配信者から投げ銭を求められたり、個人的な連絡を求められたりしたら、保護者に相談する。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">本ページは公的機関の資料と各サービスの公式情報をもとにした一般的な情報です。各サービスの条件は変わることがあるため、利用前に公式の最新情報をご確認ください。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://pococha-jp.pococha.com/hc/ja/articles/31952704686489", "Pococha")}、{a("https://www.showroom-live.com/s/showgold_notice?lang=ja", "SHOWROOM")}、{a("https://support.iriam.com/hc/ja/articles/360037782471", "IRIAM")}、{a("https://www.kokusen.go.jp/news/data/n-20240313_1.html", "国民生活センター")}、{a("https://support.google.com/youtube/answer/9178268?hl=ja", "YouTube ヘルプ")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-kakin-henkin/" className="btn-primary">子どもの課金は返金できる？</Link>
              <Link href="/knowledge/game-haishin-chosakuken/" className="btn-accent">ゲーム配信と著作権</Link>
              <Link href="/knowledge/online-game-kiken/" className="btn-primary">オンラインゲームの危険性</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
