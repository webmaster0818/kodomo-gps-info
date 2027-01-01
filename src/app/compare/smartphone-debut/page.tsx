import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'スマホデビューのプラン比較｜ドコモ・au・ソフトバンク・ワイモバイル・UQ mobile・楽天モバイルの子ども向け料金と対象年齢【2026年11月】',
  description:
    '子どもの初めてのスマホ向けに携帯6社が用意しているプランと割引を、各社公式ページで比較しています。対象年齢、データ量、割引前の月額、割引の期間と条件を一覧にし、割引後の最安額に必要な条件も記載しています。',
  keywords: ['スマホデビュー 比較', 'スマホデビュープラン 比較', '子供 スマホ プラン 比較', 'U15 はじめてスマホ', 'U12バリュープラン'],
};

const CHECKED = '2027年1月1日確認';

type Row = { carrier: string; plan: string; age: string; data: string; price: string; discount: string; href: string };

const rows: Row[] = [
  { carrier: 'ドコモ', plan: 'ドコモ スマホデビュープラン U15', age: '申込時の利用者が5〜15歳（16歳以降も継続可）', data: '5GB／20GB', price: '5GBまで2,508円・20GBまで3,278円', discount: 'ドコモ 親子割：5GBまで1,100円・20GBまで1,870円を最大12か月割引', href: 'https://www.docomo.ne.jp/charge/docomo_sumahodebutplan_u15/' },
  { carrier: 'au', plan: 'U12バリュープラン', age: '申込時に5〜12歳（13歳以降も継続可）', data: '通信速度は最大300kbps', price: '1,870円', discount: 'U12家族割1,100円＋au PAY カードお支払い割220円で550円', href: 'https://www.au.com/mobile/charge/smartphone/plan/u12value/' },
  { carrier: 'au', plan: 'U18バリュープラン', age: '申込時に5〜18歳', data: '20GBまで（22歳まで2段階）', price: '割引前 3GBまで2,398円・20GBまで4,048円', discount: '各種割引の適用後 3GBまで1,078円・20GBまで2,728円', href: 'https://www.au.com/mobile/charge/smartphone/plan/u18value/' },
  { carrier: 'ソフトバンク', plan: 'スマホデビュープラン2', age: '新規は5〜18歳。ケータイからの機種変更・のりかえは5〜18歳または60歳以上', data: '3GB／30GB', price: '3GBまで1,958円・30GBまで4,246円', discount: '家族3人加入＋PayPayカード ゴールド払いで3GBまで858円・30GBまで3,146円', href: 'https://www.softbank.jp/mobile/price_plan/data/sumaho-debut-plan2/' },
  { carrier: 'ワイモバイル', plan: 'ワイモバ親子割（シンプル3 M／L）', age: '申込時の使用者が5〜18歳', data: 'シンプル3 M 30GB／L 35GB（S は対象外）', price: '基本使用料 シンプル3 M 4,378円・L 5,478円', discount: '基本使用料を13か月目まで毎月1,100円割引（家族も対象）', href: 'https://www.ymobile.jp/sp/oyako/' },
  { carrier: 'UQ mobile', plan: 'UQ親子応援割（コミコミプランバリュー／トクトクプラン2）', age: '契約者または利用者が5〜18歳', data: 'コミコミプランバリュー 35GB・トクトクプラン2 30GB', price: '割引前 コミコミプランバリュー 3,828円・トクトクプラン2 4,048円', discount: '条件を満たした翌月から1年間、毎月1,100円割引（受付は2026年11月19日から・受付終了時期は公式で「別途ご案内」）', href: 'https://www.uqwimax.jp/mobile/ouenwari/' },
  { carrier: '楽天モバイル', plan: '最強こども割（Rakuten最強プラン）', age: '13歳の誕生月前月まで・子ども名義', data: '使った分だけ（3GB／20GB／無制限）', price: '3GBまで1,078円・20GBまで2,178円・無制限3,278円', discount: '3GBまでの月は440円、3GB超の月は110円割引', href: 'https://network.mobile.rakuten.co.jp/fee/kids/' },
];

const faqData = [
  {
    q: '子どもの初めてのスマホに向けたプランは、どの会社にありますか？',
    a: 'ドコモ（スマホデビュープラン U15）、au（U12バリュープラン・U18バリュープラン）、ソフトバンク（スマホデビュープラン2）は専用の料金プランを、ワイモバイル（ワイモバ親子割）・UQ mobile（UQ親子応援割）・楽天モバイル（最強こども割）は既存プランへの割引を用意しています（2027年1月1日確認）。',
  },
  {
    q: 'UQ mobile・ワイモバイルで子どものスマホデビューをすると月額はいくらですか？',
    a: '公式の割引例では、UQ mobile のトクトクプラン2（割引前4,048円）は、UQ親子応援割・自宅セット割・au PAY カードお支払い割の適用で1年間1,628円、自宅セット割の代わりに家族セット割の場合は2,178円です。ワイモバイルのシンプル3 M（基本使用料4,378円）は、ワイモバ親子割・おうち割 光セット(A)・PayPayカード ゴールド支払いの割引で858円（14か月目以降1,958円）です。いずれも自宅のインターネットや指定カードなどの条件があるため、条件を満たさない場合は高くなります（2027年1月1日確認）。',
  },
  {
    q: '割引後の最安額はそのまま信用してよいですか？',
    a: '各社の広告に大きく表示される最安額は、家族の回線、指定のクレジットカードでの支払い、自宅のインターネットとのセット割などの条件を満たした場合の金額です。例えばソフトバンクの3GBまで858円は「家族3人加入」かつ「PayPayカード ゴールド（年会費11,000円）で支払い」の場合です。ご家庭の条件で計算し直すことをおすすめします。',
  },
  {
    q: '割引はいつまで続きますか？',
    a: 'ドコモ 親子割は最大12か月、ワイモバ親子割は13か月目まで、UQ親子応援割は1年間です。楽天モバイルの最強こども割は13歳の誕生月前月まで続きます。au U12バリュープランとソフトバンク スマホデビュープラン2は料金プランそのもので、期間限定の割引ではありません（家族割などの条件は別途あり）。',
  },
  {
    q: 'フィルタリングの料金はかかりますか？',
    a: 'ドコモ・au・ソフトバンク・ワイモバイルのあんしんフィルターは無料です。楽天モバイルは、18歳未満の利用に有償のフィルタリング「あんしんコントロール」（月額550円）の申し込みを原則必須としています。',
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

export default function SmartphoneDebutComparePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'スマホデビューのプラン比較｜携帯6社の子ども向け料金と対象年齢', datePublished: '2026-11-30', dateModified: '2027-01-01', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: '比較', href: '/compare/' }, { name: 'スマホデビューのプラン比較' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">料金比較</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">スマホデビューのプラン比較｜携帯6社の子ども向け料金と対象年齢</h1>
          <p className="text-g600 text-lg">子どもの初めてのスマートフォン向けに携帯各社が用意しているプラン・割引を、各社の公式ページで比較しています（{CHECKED}・料金は税込）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：対象年齢と割引の条件で選ぶ会社が変わります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>小学生まで</strong>：au U12バリュープラン（5〜12歳）、楽天モバイル 最強こども割（12歳まで）が対象です。</li>
              <li>・<strong>中学生まで</strong>：ドコモ スマホデビュープラン U15（5〜15歳）が対象です。</li>
              <li>・<strong>高校生まで</strong>：au U18バリュープラン、ソフトバンク スマホデビュープラン2、ワイモバ親子割、UQ親子応援割が5〜18歳を対象にしています。</li>
              <li>・<strong>注意</strong>：広告の最安額の多くは、家族の回線・指定カード払い・自宅のネットとのセットが条件です。</li>
            </ul>
          </div>

          <h2 className="section-title">携帯6社の比較</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">会社・プラン</th>
                  <th className="p-3 text-left border-b-2 border-blue">対象年齢</th>
                  <th className="p-3 text-left border-b-2 border-blue">データ量</th>
                  <th className="p-3 text-left border-b-2 border-blue">月額（割引前）</th>
                  <th className="p-3 text-left border-b-2 border-blue">割引・条件</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.plan} className="border-b border-gray-100 align-top">
                    <td className="p-3 text-g800"><strong>{r.carrier}</strong><br />{a(r.href, r.plan)}</td>
                    <td className="p-3 text-g700">{r.age}</td>
                    <td className="p-3 text-g700">{r.data}</td>
                    <td className="p-3 text-g700">{r.price}</td>
                    <td className="p-3 text-g700">{r.discount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：表内の各社公式ページ（{CHECKED}）。au U18バリュープランの「各種割引の適用後」の料金は公式ページの表示で、割引の条件は公式ページをご確認ください。ワイモバイル・UQ mobile は既存プランへの割引のため、表の月額は割引の対象になるプラン本体の料金です。通話料・端末代金・各種手数料は含みません。</p>

          <h2 className="section-title">UQ mobile・ワイモバイルの子ども回線の月額（公式の割引例）</h2>
          <p className="text-sm text-g700 mb-3">UQ mobile とワイモバイルは子ども専用のプランではなく、既存のプランに親子向けの割引を重ねる形です。公式ページに載っている割引の内訳を、そのまま表にしています（{CHECKED}・税込）。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">会社・プラン</th>
                  <th className="p-3 text-left border-b-2 border-blue">割引前</th>
                  <th className="p-3 text-left border-b-2 border-blue">公式の割引例の内訳</th>
                  <th className="p-3 text-left border-b-2 border-blue">割引後（期間）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 align-top">
                  <td className="p-3 text-g800"><strong>UQ mobile</strong><br />トクトクプラン2（30GB）</td>
                  <td className="p-3 text-g700">4,048円</td>
                  <td className="p-3 text-g700">UQ親子応援割 −1,100円／自宅セット割 −1,100円／au PAY カードお支払い割 −220円</td>
                  <td className="p-3 text-g700">1,628円（1年間）。自宅セット割の代わりに家族セット割（−550円）の場合は2,178円</td>
                </tr>
                <tr className="border-b border-gray-100 align-top">
                  <td className="p-3 text-g800"><strong>UQ mobile</strong><br />コミコミプランバリュー（親子応援プラン）</td>
                  <td className="p-3 text-g700">3,828円</td>
                  <td className="p-3 text-g700">UQ親子応援割 −1,100円（1年間）／UQコミコミおトク割 −660円（加入から最大13か月。au PAY ゴールドカードの条件を満たすと14か月目以降も継続）</td>
                  <td className="p-3 text-g700">2,068円（1年間）。公式の表示では14か月目以降3,168円、au PAY ゴールドカードの条件なしの場合3,828円</td>
                </tr>
                <tr className="border-b border-gray-100 align-top">
                  <td className="p-3 text-g800"><strong>ワイモバイル</strong><br />シンプル3 M（30GB）</td>
                  <td className="p-3 text-g700">4,378円</td>
                  <td className="p-3 text-g700">ワイモバ親子割 −1,100円／おうち割 光セット(A) −1,650円／PayPayカード割（ゴールド）−550円／同 増額特典 −220円</td>
                  <td className="p-3 text-g700">858円（翌月から12か月間）。14か月目以降1,958円</td>
                </tr>
                <tr className="border-b border-gray-100 align-top">
                  <td className="p-3 text-g800"><strong>ワイモバイル</strong><br />シンプル3 L（35GB）</td>
                  <td className="p-3 text-g700">5,478円</td>
                  <td className="p-3 text-g700">シンプル3 M と同じ4つの割引</td>
                  <td className="p-3 text-g700">1,958円（翌月から12か月間）。14か月目以降3,058円</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-1.5 text-xs text-g500 mb-8">
            <li>・UQ mobile の自宅セット割・ワイモバイルのおうち割 光セット(A)は、自宅のインターネット（SoftBank Air など）や電気の契約が条件です。au PAY ゴールドカード・PayPayカード ゴールドは年会費11,000円がかかります。</li>
            <li>・UQ mobile のコミコミプランバリュー（親子応援プラン）は、このほかに300GBのデータ容量が提供されます（My UQ mobile での受け取りが必要・受け取りから3年間有効）。</li>
            <li>・UQ親子応援割・ワイモバ親子割は、子ども（5〜18歳）と同じ家族割引のグループに入った家族の回線も対象です。</li>
            <li>・出典：{a('https://www.uqwimax.jp/mobile/ouenwari/', 'UQ mobile「UQ親子応援割」')}、{a('https://www.ymobile.jp/sp/oyako/', 'ワイモバイル「ワイモバ親子割」')}（{CHECKED}）</li>
          </ul>

          <h2 className="section-title">各社の注意点</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>ドコモ</strong>：親子割を適用すると、5GBまで・20GBまでのいずれも当サイトの計算で月1,408円になります（最大12か月）。16歳になった後も同じプランを続けられます。</li>
            <li>・<strong>au U12</strong>：通信速度は最大300kbpsです。動画の視聴などには向かない速度のため、用途を確認して選んでください。</li>
            <li>・<strong>au U18</strong>：23歳になる月の翌月からは、利用量が3GB以下でも3GB超〜20GBの料金になります。</li>
            <li>・<strong>ソフトバンク</strong>：30GBを超えると月末まで最大300kbpsに制限されます。</li>
            <li>・<strong>ワイモバイル</strong>：シンプル3 S は割引の対象外です。</li>
            <li>・<strong>楽天モバイル</strong>：子ども名義の契約と Rakuten Link アプリが必要です。詳しくは「<Link href="/knowledge/rakuten-saikyo-kodomo-wari/" className="text-blue underline">最強こども割とは</Link>」をご覧ください。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：各社公式ページ（上表のリンク・{CHECKED}）</p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              まだスマートフォンは早いと感じる場合は、通話と位置確認に絞ったキッズケータイや子ども用GPS端末も選択肢です。「<Link href="/compare/carrier/" className="text-blue underline">キャリア別比較</Link>」「<Link href="/knowledge/smartphone-vs-gps/" className="text-blue underline">子供にスマホとGPS、どっちがいい？</Link>」もご覧ください。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の各社公式ページ（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/rakuten-saikyo-kodomo-wari/" className="btn-primary">楽天モバイル 最強こども割</Link>
              <Link href="/knowledge/anshin-filter/" className="btn-accent">あんしんフィルターとは</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-primary">子どものスマホのルール</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
