import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '小学生の防犯ブザーの選び方｜音量85dB以上・連続20分など全防連の基準と自治体の配布状況を確認【2026年12月】',
  description:
    '小学生に持たせる防犯ブザーの選び方を、全国防犯協会連合会の優良防犯ブザー規格（音量・連続吹鳴時間・電池）、自治体の新1年生への配布例、文部科学省の調査、メーカー公式の仕様で整理しています。',
  keywords: ['防犯ブザー 小学生', '防犯ブザー 選び方', '防犯ブザー 新1年生', '優良防犯ブザー', '防犯ブザー 何デシベル'],
};

const CHECKED = '2026年12月2日確認';
const ZENBOREN = 'https://www.bohan.or.jp/suishou/index.html';
const KIKAKU = 'https://www.bohan.or.jp/suishou/pdf/kikaku.pdf';
const MOKUROKU = 'https://www.bohan.or.jp/suishou/pdf/mokuroku20261025.pdf';
const BUNKYO = 'https://www.city.bunkyo.lg.jp/b047/p002323.html';
const SETAGAYA = 'https://www.city.setagaya.lg.jp/mokuji/kodomo/002/006/d00005885.html';
const NAGANO = 'https://www.pref.nagano.lg.jp/kyoiku/hokenko/happyou/20260316.html';
const MEXT_H27 = 'https://anzenkyouiku.mext.go.jp/report-gakkouanzen/data/report-h27.pdf';
const TOSHIBA = 'https://www.toshiba-lifestyle.com/jp/batteries-other/db-82';
const MIYAGI = 'https://www.pref.miyagi.jp/documents/13403/95295.pdf';
const SAITAMA_KEI = 'https://www.police.pref.saitama.lg.jp/documents/21675/bouhannsokuhou-2.pdf';

const kikaku = [
  { k: '音量', v: '85dB（A）以上（ブザーの正面前方1m・高さ1.2mで測定）' },
  { k: '連続吹鳴時間', v: '表示された音量の90％以上で鳴り続ける時間が20分以上' },
  { k: '操作', v: '児童でも容易に操作できること（引きヒモの長さは15cm以上が望ましいとされています）' },
  { k: '電源', v: 'ボタン形アルカリ電池を電源とするブザーは規格の対象外（破裂事故があったため）' },
  { k: '落下', v: '1mの高さからコンクリート床に6方向に各1回落下させる試験' },
  { k: '表示', v: '音量は「前方1m」での値を表示。「〇〇dB以上」の「以上」は記載しないよう求めています' },
];

const faqData = [
  {
    q: '小学生の防犯ブザーは何デシベルあればよいですか？',
    a: '公益財団法人全国防犯協会連合会（全防連）の優良防犯ブザー規格は、音量を「85dB（A）以上」（正面前方1mで測定）としています。宮城県の「騒音の尺度」では、80デシベルが地下鉄・電車の車内、90デシベルが大声による独唱・騒々しい工場の中の目安とされています。メーカーの表示を比べるときは、何m前方で測った値かを確認してください。',
  },
  {
    q: '学校や自治体から防犯ブザーはもらえますか？',
    a: '自治体によって異なります。例えば文京区は2026年度に区立小学校へ入学する新1年生などに防犯ブザーを配付し、世田谷区は区内在住の小・中学生に1人1回限りで支給、長野県は令和8年4月に県内の小学校等に入学する1年生全員（約17,000人）に信越放送から寄贈されると発表しています。お住まいの自治体や学校の案内をご確認ください。',
  },
  {
    q: '電池はボタン電池と乾電池のどちらがよいですか？',
    a: '全防連の規格は、ボタン形アルカリ電池を電源とするブザーを対象外としています。規格の解説では、破裂事故が散見されたため平成28年8月25日の改正で対象外にしたと説明しています。乾電池式やコイン形リチウム電池式など、電池の種類は商品ごとに異なるため、購入前にメーカーの表示を確認してください。',
  },
  {
    q: '首から下げてもよいですか？',
    a: '埼玉県警察の防犯速報（令和7年9月30日）は、防犯ブザーを首から下げるのは首が締まる危険性があるため避けるよう呼びかけています。ランドセルの肩ベルトなど、すぐに手が届き人目につく場所に付けるのが一般的です。付け方と鳴らし方は「防犯ブザーの使い方」のページで詳しく整理しています。',
  },
  {
    q: '「優良防犯ブザー」の推奨品はどこで確認できますか？',
    a: '全防連のホームページで「優良防犯ブザー推奨品目録」（2026年10月25日版）が公開されています。推奨は審査委員会で行われ、2026年12月2日時点のページでは令和7年12月と令和8年4月の審査委員会での推奨が掲載されています。',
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

export default function BouhanBuzzerShogakuseiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '小学生の防犯ブザーの選び方', datePublished: '2026-12-02', dateModified: '2026-12-02', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '小学生の防犯ブザーの選び方' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">新1年生</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">小学生の防犯ブザーの選び方：全防連の基準と自治体の配布状況</h1>
          <p className="text-g600 text-lg">防犯ブザーを選ぶときに見る音量・連続吹鳴時間・電池の基準を、全国防犯協会連合会の規格と自治体・文部科学省・メーカー公式の資料で確認しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：まず学校・自治体の配布を確認し、買うなら「85dB以上・連続20分以上」が目安です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>基準</strong>：全防連の優良防犯ブザー規格は、音量85dB（A）以上（前方1m）・連続吹鳴20分以上などを定めています。</li>
              <li>・<strong>配布</strong>：新1年生などに防犯ブザーを配布している自治体があります（文京区・世田谷区・長野県など）。</li>
              <li>・<strong>付け方</strong>：首から下げず、すぐ手が届く場所に付けるよう警察が呼びかけています。</li>
            </ul>
          </div>

          <h2 className="section-title">全防連「優良防犯ブザー規格」の主な基準</h2>
          <p className="text-sm text-g700 mb-3">
            公益財団法人全国防犯協会連合会（全防連）は、規格に適合した製品を「優良防犯ブザー」として推奨しています。警察庁も、文部科学省・経済産業省とともに、全防連・日本PTA全国協議会・電池工業会の協力を得て、音量85dB以上などの防犯ブザーの性能基準を策定しています（平成18年11月30日策定）。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>項目</th>
                  <th className={th}>規格の内容（要約）</th>
                </tr>
              </thead>
              <tbody>
                {kikaku.map((r) => (
                  <tr key={r.k} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{r.k}</td>
                    <td className={td}>{r.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={KIKAKU} target="_blank" rel="noopener noreferrer" className={a}>全防連「優良防犯ブザー規格」（PDF）</a> 4.1・4.3・4.4・4.6・6.1・解説、<a href={ZENBOREN} target="_blank" rel="noopener noreferrer" className={a}>全防連「優良防犯ブザー推奨制度」</a>、<a href="https://www.npa.go.jp/safetylife/seianki67/index.html" target="_blank" rel="noopener noreferrer" className={a}>警察庁「防犯ブザーの性能に関する基準」</a>（{CHECKED}）。推奨品の一覧は<a href={MOKUROKU} target="_blank" rel="noopener noreferrer" className={a}>優良防犯ブザー推奨品目録（2026年10月25日版）</a>で確認できます。規格に電池残量表示の項目はありません。
          </p>

          <h2 className="section-title">85dBはどのくらいの音か</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>音の大きさ</th>
                  <th className={th}>宮城県「騒音の尺度」の例</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100"><td className="p-3 font-bold text-g800">80デシベル</td><td className={td}>地下鉄・電車の車内</td></tr>
                <tr className="border-b border-gray-100"><td className="p-3 font-bold text-g800">90デシベル</td><td className={td}>大声による独唱、騒々しい工場の中</td></tr>
                <tr className="border-b border-gray-100"><td className="p-3 font-bold text-g800">100デシベル</td><td className={td}>電車が通るときのガード下</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={MIYAGI} target="_blank" rel="noopener noreferrer" className={a}>宮城県「騒音の尺度」（PDF）</a>（{CHECKED}）。音は離れるほど小さくなるため、同じ商品でも測定距離が違う表示は単純に比べられません。全防連の規格は前方1mで測った値を表示するよう定めています。
          </p>

          <h2 className="section-title">自治体・学校の配布状況</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>自治体</th>
                  <th className={th}>対象・内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">文京区</td>
                  <td className={td}>2026年度に区立小学校へ入学する新1年生と、区内在住で国私立小学校へ入学する新1年生に配付。2026年度の配付品はアルカリ単4電池・95dB（測定距離1m）・ピンが抜けきらないタイプ。</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">世田谷区</td>
                  <td className={td}>区内在住の小学生・中学生に支給（1人1回限り）。支給から3年以内の故障は交換可能。電池の交換は各家庭で行います。</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">長野県</td>
                  <td className={td}>令和8年4月に県内の小学校・特別支援学校小学部へ入学する1年生全員（約17,000人）に、信越放送から「SBCろくちゃん防犯ブザー」が寄贈。</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-3">
            出典：<a href={BUNKYO} target="_blank" rel="noopener noreferrer" className={a}>文京区</a>・<a href={SETAGAYA} target="_blank" rel="noopener noreferrer" className={a}>世田谷区</a>・<a href={NAGANO} target="_blank" rel="noopener noreferrer" className={a}>長野県教育委員会（令和8年3月16日発表）</a>（{CHECKED}）
          </p>
          <p className="text-sm text-g700 mb-8">
            文部科学省の「学校安全の推進に関する計画に係る取組状況調査（平成27年度実績）」では、防犯ブザーを児童生徒へ配付している学校の割合は全体で35.6％、小学校で78.5％でした（括弧内の前回値は全体39.1％・小学校81.9％）。この項目は、その後の同調査では確認できませんでした（<a href={MEXT_H27} target="_blank" rel="noopener noreferrer" className={a}>同調査 報告書（PDF）</a>・{CHECKED}）。入学前に、学校や自治体から配布があるかを確かめてから購入すると重複を避けられます。
          </p>

          <h2 className="section-title">購入するときに確認すること（当サイトの整理）</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>音量と測定距離</strong>：85dB以上か、前方1mで測った値かを確認します。</li>
            <li>・<strong>連続して鳴る時間</strong>：全防連の規格は20分以上としています。メーカーの表示がある場合は比べます。</li>
            <li>・<strong>電池の種類と入手しやすさ</strong>：例えば東芝の防犯ブザー DB-82 は単4形乾電池1本（別売）で、約95dB（A）（1m前方・電池初期時）、連続吹鳴約2時間30分、防滴構造（JIS IPX1）と公式に記載され、電池は毎年交換するよう案内しています（<a href={TOSHIBA} target="_blank" rel="noopener noreferrer" className={a}>東芝ライフスタイル DB-82</a>・{CHECKED}）。</li>
            <li>・<strong>子どもが操作できるか</strong>：引きヒモやボタンを子ども自身が操作できるか、止め方も含めて購入後に一緒に確かめます。</li>
            <li>・<strong>付ける場所</strong>：首から下げず、すぐ手が届く場所に付けるよう埼玉県警察が呼びかけています（<a href={SAITAMA_KEI} target="_blank" rel="noopener noreferrer" className={a}>防犯速報 令和7年9月30日</a>）。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">上記は全防連・埼玉県警察・メーカー公式の資料をもとに当サイトで整理したもので、特定の商品をおすすめするものではありません（{CHECKED}）。</p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              鳴らし方・点検・鳴らした後の行動は「<Link href="/knowledge/bouhan-buzzer-tsukaikata/" className={a}>防犯ブザーの使い方</Link>」で整理しています。ブザーを鳴らすと保護者に通知が届くGPS端末・キッズケータイは「<Link href="/knowledge/bouhan-buzzer-gps/" className={a}>防犯ブザー付きのGPS・キッズケータイ</Link>」をご覧ください。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の全防連・警察庁・埼玉県警察・宮城県・文京区・世田谷区・長野県教育委員会・文部科学省・東芝ライフスタイルの資料（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/bouhan-buzzer-tsukaikata/" className="btn-primary">防犯ブザーの使い方</Link>
              <Link href="/knowledge/bouhan-buzzer-gps/" className="btn-accent">防犯ブザー付きのGPS</Link>
              <Link href="/knowledge/first-grade-when-to-buy/" className="btn-primary">新1年生の準備</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
