import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '防犯ブザーの使い方｜付ける位置・鳴らした後の行動・月1回の点検と電池交換を警察と全防連の資料で確認【2026年12月】',
  description:
    '子どもの防犯ブザーの使い方を、警察（埼玉県警察・大阪府警察）と全国防犯協会連合会の資料で整理しています。付ける位置、鳴らし方の練習、鳴らした後の行動、月1回の点検と電池交換、音を聞いた大人の対応をまとめています。',
  keywords: ['防犯ブザー 使い方', '防犯ブザー 付ける位置', '防犯ブザー 点検', '防犯ブザー 電池交換', '防犯ブザー 鳴らしたら'],
};

const CHECKED = '2026年12月2日確認';
const ZENBOREN = 'https://www.bohan.or.jp/suishou/index.html';
const USE = 'https://www.bohan.or.jp/suishou/pdf/buzzer_use.pdf';
const SAITAMA_KEI = 'https://www.police.pref.saitama.lg.jp/documents/21675/bouhannsokuhou-2.pdf';
const OSAKA = 'https://www.police.pref.osaka.lg.jp/ochikakunokeisatsusho/keisatsushobetsujoho/63/1/15059.html';
const TOSHIBA = 'https://www.toshiba-lifestyle.com/jp/batteries-other/db-82';
const SETAGAYA = 'https://www.city.setagaya.lg.jp/mokuji/kodomo/002/006/d00005885.html';
const KOKUSEN18 = 'https://www.kokusen.go.jp/news/data/n-20180419_2.html';
const MEXT_H27 = 'https://anzenkyouiku.mext.go.jp/report-gakkouanzen/data/report-h27.pdf';

const steps = [
  { k: '付ける', v: 'すぐに手が届き、人目につく場所に付けます。首から下げるのは首が締まる危険性があるため避けます。', s: '埼玉県警察' },
  { k: '練習する', v: '鳴らし方と止め方を、普段から子どもと一緒に練習します。', s: '埼玉県警察・大阪府警察' },
  { k: '鳴らす', v: '身の危険を感じたら、ためらわずにすぐにブザーを鳴らします。', s: '埼玉県警察' },
  { k: '逃げる', v: '鳴らしたら、すぐに人がいる安全な方向に走って避難します。防犯ブザーを投げつけたり、ランドセルを落としたり投げたりする方法も覚えておきます。', s: '全防連 掲載資料' },
  { k: '点検する', v: '最低1か月に1回程度、点検・鳴動の試験をします。音量が小さくなったときは電池を交換します。', s: '全防連' },
];

const faqData = [
  {
    q: '防犯ブザーはランドセルのどこに付ければよいですか？',
    a: '埼玉県警察は「いざという時にすぐに手が届く場所に装着する・人目につく場所に付ける」よう呼びかけています。全防連のホームページに掲載されている使い方マニュアル（月刊『安心な街に』2017年3月号からの転載）では、肩ベルトのフックに取り付け、側面のフックだと手が届かないため必ず体の前面に装着するよう説明しています。',
  },
  {
    q: '防犯ブザーを鳴らしたら、その後はどうすればよいですか？',
    a: '全防連の掲載資料は、鳴らしたらすぐに人がいる安全な方向に走って避難するよう説明しています。鳴らすだけで安心せず、その場から離れることまでを子どもと練習しておくことが大切です。',
  },
  {
    q: '点検はどのくらいの頻度ですればよいですか？',
    a: '全防連は「最低1か月に1回程度、防犯ブザーの点検、鳴動の試験をしてみてください」としています。大阪府警察（泉佐野警察署）も、電池が切れていないか、故障していないかをこまめに点検するよう呼びかけています。',
  },
  {
    q: '電池はいつ交換すればよいですか？',
    a: '全防連は、音量が小さくなったときは電池の消耗が考えられるため交換するよう案内しています。メーカーによっては交換時期を示しており、例えば東芝の防犯ブザー DB-82 の公式ページは「電池は毎年交換してください」としています。自治体が配布したブザーでも、世田谷区のように電池の交換は各家庭で行うとしている例があります。',
  },
  {
    q: '防犯ブザーの音を聞いたら、大人はどうすればよいですか？',
    a: '大阪府警察（泉佐野警察署）は、防犯ブザーの音を聞いた周囲の人に「声を掛ける」「人を呼ぶ」「110番通報する」等の手助けをするよう呼びかけています。',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const th = 'p-3 text-left border-b-2 border-blue';
const td = 'p-3 text-g700';
const a = 'text-blue underline';

export default function BouhanBuzzerTsukaikataPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '防犯ブザーの使い方', datePublished: '2026-12-02', dateModified: '2026-12-02', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '防犯ブザーの使い方' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">使い方</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">防犯ブザーの使い方：付ける位置・鳴らした後の行動・点検と電池交換</h1>
          <p className="text-g600 text-lg">子どもが防犯ブザーをいざという時に使えるように、警察と全国防犯協会連合会（全防連）の資料で、付け方から点検までを確認しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：「すぐ手が届く所に付ける→練習する→鳴らしたら逃げる→月1回点検」の順で準備します</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>付ける位置</strong>：肩ベルトなど体の前面で、すぐ手が届く場所。首から下げない。</li>
              <li>・<strong>鳴らした後</strong>：すぐに人がいる安全な方向へ走って避難します。</li>
              <li>・<strong>点検</strong>：全防連は最低1か月に1回程度の点検・鳴動の試験を勧めています。</li>
            </ul>
          </div>

          <h2 className="section-title">使い方の手順</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>手順</th>
                  <th className={th}>内容（要約）</th>
                  <th className={th}>出典</th>
                </tr>
              </thead>
              <tbody>
                {steps.map((r) => (
                  <tr key={r.k} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{r.k}</td>
                    <td className={td}>{r.v}</td>
                    <td className={td}>{r.s}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={SAITAMA_KEI} target="_blank" rel="noopener noreferrer" className={a}>埼玉県警察「防犯速報」令和7年9月30日（PDF）</a>、<a href={OSAKA} target="_blank" rel="noopener noreferrer" className={a}>大阪府警察 泉佐野警察署</a>、<a href={ZENBOREN} target="_blank" rel="noopener noreferrer" className={a}>全防連「優良防犯ブザー推奨制度」</a>、<a href={USE} target="_blank" rel="noopener noreferrer" className={a}>全防連掲載「防犯ブザー使い方マニュアル」（月刊『安心な街に』2017年3月号より転載・PDF）</a>（{CHECKED}）。表の内容は当サイトで要約しています。
          </p>

          <h2 className="section-title">付ける位置</h2>
          <p className="text-sm text-g700 mb-3">
            全防連に掲載されている使い方マニュアルは、ランドセルの肩ベルトのフックに取り付け、側面のフックでは手が届かないため「必ず体の前面に装着しましょう」と説明しています。大阪府警察（泉佐野警察署）も、ランドセルや習い事のカバンなどの目立つ場所で、子どもがすぐ鳴らせる場所に付けるよう呼びかけています。
          </p>
          <p className="text-sm text-g700 mb-8">
            一方で、埼玉県警察は首から下げるのは首が締まる危険性があるため避けるよう呼びかけています。習い事のバッグや手提げに付け替える場合も、すぐ手が届く位置かを確かめます。
          </p>

          <h2 className="section-title">点検と電池交換</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>頻度</strong>：全防連は「最低1か月に1回程度」の点検・鳴動の試験を勧め、音量が小さくなったときは電池を交換するよう案内しています。</li>
            <li>・<strong>メーカーの案内の例</strong>：東芝の防犯ブザー DB-82 の公式ページは、定期的に本体・電池の点検（音・液もれ）をすること、電池は毎年交換することを記載しています。</li>
            <li>・<strong>配布品の電池</strong>：世田谷区は、区が支給した防犯ブザーでも電池の交換は各家庭で行うとしています。</li>
            <li>・<strong>電池の破裂事故</strong>：国民生活センターは2018年4月に、同型の防犯ブザーに同梱されていた乾電池が破裂したというテスト依頼が3件寄せられ、テストの結果、電池が消耗すると破裂する可能性があることが分かったと公表しています。お持ちのブザーについてお知らせが学校・自治体・メーカーから届いた場合は、その指示に従ってください。</li>
          </ul>
          <p className="text-xs text-g400 mb-3">
            出典：<a href={ZENBOREN} target="_blank" rel="noopener noreferrer" className={a}>全防連</a>・<a href={TOSHIBA} target="_blank" rel="noopener noreferrer" className={a}>東芝ライフスタイル DB-82</a>・<a href={SETAGAYA} target="_blank" rel="noopener noreferrer" className={a}>世田谷区</a>・<a href={KOKUSEN18} target="_blank" rel="noopener noreferrer" className={a}>国民生活センター「乾電池が破裂した防犯ブザー」</a>（{CHECKED}）
          </p>
          <p className="text-sm text-g700 mb-8">
            文部科学省の平成27年度実績の調査では、防犯ブザーを配付している学校のうち、学校で点検しているのが14.6％、家庭に点検を依頼しているのが40.6％、両方が35.6％でした（<a href={MEXT_H27} target="_blank" rel="noopener noreferrer" className={a}>学校安全の推進に関する計画に係る取組状況調査（平成27年度実績）</a>）。家庭での点検が前提になっている学校が多いことが分かります。
          </p>

          <h2 className="section-title">家庭で練習するときのポイント（当サイトの整理）</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>鳴らす・止めるを本人が行う</strong>：引きヒモやボタンを子ども自身で操作し、止め方も確認します（止め方は商品によって異なります）。</li>
            <li>・<strong>鳴らしたら走る</strong>：鳴らして終わりにせず、人がいる方向（お店・<Link href="/knowledge/kodomo-110ban-no-ie/" className={a}>こども110番の家</Link>など）へ走るところまで練習します。</li>
            <li>・<strong>点検日を決める</strong>：月初めなど日を決めて、家の中で鳴るかを確かめます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">上記は警察・全防連の資料をもとに当サイトで整理したものです（{CHECKED}）。</p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              防犯ブザーの選び方（音量・連続吹鳴時間・自治体の配布）は「<Link href="/knowledge/bouhan-buzzer-shogakusei/" className={a}>小学生の防犯ブザーの選び方</Link>」、ブザーを鳴らすと保護者に通知が届く端末は「<Link href="/knowledge/bouhan-buzzer-gps/" className={a}>防犯ブザー付きのGPS・キッズケータイ</Link>」をご覧ください。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の埼玉県警察・大阪府警察・全防連・東芝ライフスタイル・世田谷区・国民生活センター・文部科学省の資料（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/bouhan-buzzer-shogakusei/" className="btn-primary">防犯ブザーの選び方</Link>
              <Link href="/knowledge/ikanoosushi/" className="btn-accent">いかのおすし</Link>
              <Link href="/knowledge/kodomo-110ban-no-ie/" className="btn-primary">こども110番の家</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
