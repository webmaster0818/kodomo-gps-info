import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "小学生のスマホ所有率｜5年生51％・6年生54％、1年生は9％。学年別の表と国の調査との違い、持ち始める平均年齢【2026年12月】",
  description:
    "小学生のスマホ所有率は、1年生9％、4年生37％、5年生51％、6年生54％です（2025年11月調査）。キッズケータイの割合、こども家庭庁の年齢別の利用率、持ち始める平均年齢10.2歳の読み方と、2つの調査で数字が違う理由を整理しました。",
  keywords: ["小学生 スマホ 所有率", "小学生 スマホ 何年生から", "スマホ 所有率 学年別", "小学6年生 スマホ"],
};

const CHECKED = '2026年12月25日確認';

const faqData = [
  {
    q: "小学生にスマホは早いですか？",
    a: "早いかどうかを決める公的な基準は確認できませんでした。割合で見ると、専用のスマホを持つ子どもは4年生までは半数に届かず、5年生で半数を超えます。必要な場面と、ルールを守れるかで判断してください。",
  },
  {
    q: "女子の方が早く持つのですか？",
    a: "2025年の調査では、持ち始めた年齢の平均は女子が9.9歳、男子が10.4歳で、女子の方が0.5歳早い結果でした。女子の平均が10歳を下回ったのは、この調査で初めてです。",
  },
  {
    q: "キッズケータイを持つ小学生はどのくらいいますか？",
    a: "学年別では4年生の13％が最も高く、5年生は11％、6年生は7％です。スマホと両方持っている場合はスマホに数えられているため、実際に持っている割合はこれより高い可能性があります。",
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

export default function ShogakuseiSmartphoneShoyuritsuPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "小学生のスマホ所有率", datePublished: '2026-12-25', dateModified: '2026-12-25', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "小学生のスマホ所有率" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">スマホ</span>
            <span className="tag-pill bg-orange text-white">調査データ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">小学生のスマホ所有率：学年別の割合と持ち始める年齢</h1>
          <p className="text-g600 text-lg">小学生のスマホ所有率を学年別に示し、国の調査との違いと読み方を、公開されている調査データで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">小学5年生で51％、6年生で54％です。中学1年生で85％に上がります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・低学年は少なく、1年生は9％、2年生は19％、3年生は25％です。</li>
              <li>・6年生でも39％は、スマホもキッズケータイも持っていません。</li>
              <li>・持ち始めた年齢の平均は10.2歳ですが、最も多いのは12歳です。</li>
            </ul>
          </div>

          <h2 className="section-title">学年別のスマホ所有率：小学5年生で半数を超える</h2>
          <p className="text-sm text-g700 mb-3">モバイル社会研究所が2025年11月に全国の小中学生と親1,200組に行った調査です。子ども専用としてスマホを持たせている割合を示しています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">学年</th>
                  <th className="p-3 text-left border-b-2 border-blue">スマホ</th>
                  <th className="p-3 text-left border-b-2 border-blue">キッズケータイ</th>
                  <th className="p-3 text-left border-b-2 border-blue">どちらも持っていない</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学1年生</td>
                  <td className="p-3 text-left text-g700">9％</td>
                  <td className="p-3 text-left text-g700">4％</td>
                  <td className="p-3 text-left text-g700">88％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学2年生</td>
                  <td className="p-3 text-left text-g700">19％</td>
                  <td className="p-3 text-left text-g700">7％</td>
                  <td className="p-3 text-left text-g700">74％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学3年生</td>
                  <td className="p-3 text-left text-g700">25％</td>
                  <td className="p-3 text-left text-g700">7％</td>
                  <td className="p-3 text-left text-g700">68％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学4年生</td>
                  <td className="p-3 text-left text-g700">37％</td>
                  <td className="p-3 text-left text-g700">13％</td>
                  <td className="p-3 text-left text-g700">50％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学5年生</td>
                  <td className="p-3 text-left text-g700">51％</td>
                  <td className="p-3 text-left text-g700">11％</td>
                  <td className="p-3 text-left text-g700">38％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学6年生</td>
                  <td className="p-3 text-left text-g700">54％</td>
                  <td className="p-3 text-left text-g700">7％</td>
                  <td className="p-3 text-left text-g700">39％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中学1年生</td>
                  <td className="p-3 text-left text-g700">85％</td>
                  <td className="p-3 text-left text-g700">0％</td>
                  <td className="p-3 text-left text-g700">15％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中学2年生</td>
                  <td className="p-3 text-left text-g700">86％</td>
                  <td className="p-3 text-left text-g700">3％</td>
                  <td className="p-3 text-left text-g700">11％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中学3年生</td>
                  <td className="p-3 text-left text-g700">89％</td>
                  <td className="p-3 text-left text-g700">2％</td>
                  <td className="p-3 text-left text-g700">9％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">最も大きく増えるのは、小学6年生から中学1年生にかけての31ポイントです。小学生の間では、4年生から5年生の14ポイントが最大です。一方、6年生でも39％は、スマホもキッズケータイも持っていません。「みんな持っている」とまではいえない状況です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.moba-ken.jp/project/children/kodomo20260126.html", "NTTドコモ モバイル社会研究所「2025年親と子の調査」（2026年1月26日公開）")}。スマホとキッズケータイの両方を持つ場合はスマホに含みます。各学年の回答は120〜158人。ポイント差は当サイトの計算です（{CHECKED}）</p>
          <h2 className="section-title">国の調査：11歳で50.8％がスマホを利用</h2>
          <p className="text-sm text-g700 mb-3">こども家庭庁の調査は、「持っているか」ではなく「その機器でインターネットを利用しているか」を聞いています。家族と共用のスマホも含まれるため、所有率とは分けて見る必要があります。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年齢</th>
                  <th className="p-3 text-left border-b-2 border-blue">スマホの利用率</th>
                  <th className="p-3 text-left border-b-2 border-blue">利用者のうち子ども専用</th>
                  <th className="p-3 text-left border-b-2 border-blue">全体に占める子ども専用（計算値）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">7歳</td>
                  <td className="p-3 text-left text-g700">22.8％</td>
                  <td className="p-3 text-left text-g700">22.6％</td>
                  <td className="p-3 text-left text-g700">約5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">8歳</td>
                  <td className="p-3 text-left text-g700">28.1％</td>
                  <td className="p-3 text-left text-g700">26.8％</td>
                  <td className="p-3 text-left text-g700">約8％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">9歳</td>
                  <td className="p-3 text-left text-g700">33.3％</td>
                  <td className="p-3 text-left text-g700">49.0％</td>
                  <td className="p-3 text-left text-g700">約16％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">10歳</td>
                  <td className="p-3 text-left text-g700">39.9％</td>
                  <td className="p-3 text-left text-g700">66.4％</td>
                  <td className="p-3 text-left text-g700">約27％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">11歳</td>
                  <td className="p-3 text-left text-g700">50.8％</td>
                  <td className="p-3 text-left text-g700">74.2％</td>
                  <td className="p-3 text-left text-g700">約38％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">12歳</td>
                  <td className="p-3 text-left text-g700">66.3％</td>
                  <td className="p-3 text-left text-g700">89.2％</td>
                  <td className="p-3 text-left text-g700">約59％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">9歳を境に、親と共用のスマホより、子ども専用のスマホの方が多くなります。右端の列は、利用率と専用の割合を当サイトで掛け合わせた値です。12歳には中学1年生も含まれます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査 調査結果（概要）」（PDF）")}。令和7年度調査。9歳以下は保護者、10歳以上は本人の回答。契約していないスマホは含みません（{CHECKED}）</p>
          <h2 className="section-title">2つの調査で数字が違う理由</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">モバイル社会研究所</th>
                  <th className="p-3 text-left border-b-2 border-blue">こども家庭庁</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">聞いていること</td>
                  <td className="p-3 text-left text-g700">子ども専用として持たせているか</td>
                  <td className="p-3 text-left text-g700">その機器でインターネットを使っているか</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">区分</td>
                  <td className="p-3 text-left text-g700">学年別</td>
                  <td className="p-3 text-left text-g700">年齢別</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">共用のスマホ</td>
                  <td className="p-3 text-left text-g700">含まない</td>
                  <td className="p-3 text-left text-g700">含む</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">回答数</td>
                  <td className="p-3 text-left text-g700">小中学生と親 1,200組</td>
                  <td className="p-3 text-left text-g700">10〜17歳 3,060人、9歳以下の保護者は別に集計</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">ニュースなどで「小学生のスマホ所有率」を見るときは、専用か共用か、何年生の数字かを確かめてください。同じ「小学生」でも、国の調査の多くの項目は10歳以上だけを対象にしています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.moba-ken.jp/project/children/kodomo20260126.html", "NTTドコモ モバイル社会研究所「2025年親と子の調査」（2026年1月26日公開）")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査 調査結果（概要）」（PDF）")}。比較は当サイトの整理です（{CHECKED}）</p>
          <h2 className="section-title">小学生のスマホ利用はこの4年で13ポイント増</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年度</th>
                  <th className="p-3 text-left border-b-2 border-blue">スマホでネットを利用する小学生（10歳以上）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和3年度</td>
                  <td className="p-3 text-left text-g700">53.4％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和4年度</td>
                  <td className="p-3 text-left text-g700">59.5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和5年度</td>
                  <td className="p-3 text-left text-g700">62.5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和6年度</td>
                  <td className="p-3 text-left text-g700">66.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和7年度</td>
                  <td className="p-3 text-left text-g700">66.5％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">増え続けてきましたが、令和7年度は前の年度とほぼ同じでした。こちらは契約していないスマホ（家のWi-Fiだけで使うものなど）も含む割合です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査 調査結果（概要）」（PDF）")}。契約していないスマホの例は当サイトの補足です（{CHECKED}）</p>
          <h2 className="section-title">持ち始める年齢は平均10.2歳、最も多いのは12歳</h2>
          <p className="text-sm text-g700 mb-3">スマホを持っている小中学生が持ち始めた年齢は、平均で男子10.4歳、女子9.9歳、全体で10.2歳でした。2020年の平均は11.0歳で、5年間で0.8歳早くなっています。</p>
          <p className="text-sm text-g700 mb-3">ただし、最も多いのは今も12歳で、全体の23％です。平均が10歳台でも、小学4年生で持つのが普通という意味ではありません。また、まだ持っていない子どもは計算に入っていないため、平均は実際より早く見える面があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.moba-ken.jp/project/children/kodomo20260126.html", "NTTドコモ モバイル社会研究所「2025年親と子の調査」（2026年1月26日公開）")}。平均の読み方は当サイトの説明です（{CHECKED}）</p>
          <h2 className="section-title">所有率ではなく、使う場面で決める</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>放課後や習い事の居場所を知りたい</strong>：GPS端末やキッズケータイでも対応できます。</li>
            <li>・<strong>親と通話やメッセージをしたい</strong>：キッズケータイで足りるかを先に確かめます。</li>
            <li>・<strong>友だちとの連絡に使いたい</strong>：学年の多くが使っているかを、保護者どうしで確かめます。</li>
            <li>・<strong>中学校の部活動や電車通学で使う</strong>：入学前の春休みに持たせ、使い方を一緒に練習する方法があります。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">6年生でも4割以上はスマホを持っていません。周りの割合だけで急いで決める必要はありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.moba-ken.jp/project/children/kodomo20260126.html", "NTTドコモ モバイル社会研究所「2025年親と子の調査」（2026年1月26日公開）")}。選び方は当サイトの見解です（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.moba-ken.jp/project/children/kodomo20260126.html", "NTTドコモ モバイル社会研究所「2025年親と子の調査」（2026年1月26日公開）")}。1つ目の回答の後半は当サイトの見解です（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/when-to-start/" className="btn-primary">子ども用GPSは何歳から何歳まで</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-accent">子どものスマホのルール</Link>
              <Link href="/knowledge/kids-keitai-kishuhenko/" className="btn-primary">キッズケータイからの機種変更</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
