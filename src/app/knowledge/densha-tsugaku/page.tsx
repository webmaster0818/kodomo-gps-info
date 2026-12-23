import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "小学生の電車通学｜通学時間の目安は40〜45分以内、改札通知「まもレール」「エキッズ」の料金とGPSとの違い・混雑対策を公式資料で確認【2026年12月】",
  description:
    "小学生の電車通学は、片道40〜45分以内を基準にする学校があります。3校の基準、改札を通ると通知が届く「まもレール」「エキッズ」の料金（月額550円）、GPS端末との違い、女性専用車両に男の子が乗れる条件、入学前の練習を公式資料で整理しました。",
  keywords: ["小学生 電車通学", "小学生 電車通学 見守り", "まもレール エキッズ 比較", "小学生 電車 一人"],
};

const CHECKED = '2026年12月24日確認';

const faqData = [
  {
    q: "小学1年生から1人で電車通学できますか？",
    a: "学校の方針によります。広島大学附属三原小学校のように、原則として子どもだけで登下校するよう求める学校もあります。入学前に登校時間帯の電車で練習し、付き添いの期間は学校に確認してください。",
  },
  {
    q: "まもレールはどの駅でも通知されますか？",
    a: "JR東日本・都営交通・東京メトロの対象496駅の自動改札機で通知されます。バスや、有人改札、他社線との乗換改札などは対象外です。東急線は別サービスのエキッズが対応しています。",
  },
  {
    q: "男の子は女性専用車両に乗れますか？",
    a: "西武鉄道とJR西日本は、小学生以下の男の子の利用を認めています。条件は会社によって異なるため、利用する路線の公式ページで確認してください。",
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

export default function DenshaTsugakuPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "小学生の電車通学", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "小学生の電車通学" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">小学生</span>
            <span className="tag-pill bg-orange text-white">登下校</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">小学生の電車通学：時間の目安と見守りの方法</h1>
          <p className="text-g600 text-lg">小学生が電車で通うときの時間の目安、見守りサービス、混雑への備えを、学校・鉄道会社・警視庁の公式資料で整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">通学時間は片道40〜45分以内が一つの目安です。見守りは「改札の通知」と「GPS」で分かることが違います</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・確認した3校は、通学時間を40分または45分以内としています。</li>
              <li>・改札の通知サービスは、まもレール・エキッズとも月額550円（税込）です。</li>
              <li>・改札の通知で分かるのは駅の通過までです。駅から先を確認するにはGPS端末が必要です。</li>
            </ul>
          </div>

          <h2 className="section-title">通学時間の目安：40〜45分以内とする学校がある</h2>
          <p className="text-sm text-g700 mb-3">通学区域が広い国立大学の附属小学校などには、電車で通う小学生がいます。学校が通学時間の上限を決めている場合があるため、公式資料で3校の基準を確認しました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">学校</th>
                  <th className="p-3 text-left border-b-2 border-blue">基準</th>
                  <th className="p-3 text-left border-b-2 border-blue">計算の条件</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">東京学芸大学附属大泉小学校</td>
                  <td className="p-3 text-left text-g700">自宅から片道40分以内</td>
                  <td className="p-3 text-left text-g700">平日午前8時ごろに着く時間帯で計算。歩く速さは分速60m、改札の通過は最低1分、電車とバスの乗り換えは最低5分</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">都立立川国際中等教育学校附属小学校</td>
                  <td className="p-3 text-left text-g700">概ね40分以内の駅・バス停がある区市町村</td>
                  <td className="p-3 text-left text-g700">区市町村の全体を通学区域とする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">奈良女子大学附属小学校（令和9年度入学）</td>
                  <td className="p-3 text-left text-g700">45分以内</td>
                  <td className="p-3 text-left text-g700">到着時刻を平日午前8時として乗換案内で検索。駅から学校までは徒歩7分で計算</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">大人の足で調べた時間より、子どもの通学時間は長くなります。学芸大附属大泉小のように分速60mで計算すると、駅まで600mの道のりは10分です。志望校の基準は、必ず最新の募集要項で確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.es.oizumi.u-gakugei.ac.jp/wp/wp-content/themes/oizumi/assets/pdf/document/tsugakukuiki.pdf", "東京学芸大学附属大泉小学校「通学区域 計算方法と主な駅・バス停からの通学時間」（PDF）")}、{a("https://tachikawa-e.metro.ed.jp/admission/pdf/faq_202606.pdf", "東京都立立川国際中等教育学校附属小学校 よくある質問（2026年6月・PDF）")}、{a("https://www.nara-wu.ac.jp/fusyo/new_student/R09area.pdf", "奈良女子大学附属小学校「令和9年度入学者 通学許可範囲について」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">学校が保護者に求めていること</h2>
          <p className="text-sm text-g700 mb-3">広島大学附属三原小学校は「原則児童による自力登下校」とし、保護者に次のような点の指導を求めています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">場面</th>
                  <th className="p-3 text-left border-b-2 border-blue">確認すること</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">駅・ホーム</td>
                  <td className="p-3 text-left text-g700">走り回ったり大声で騒いだりしない。並んで待つ。用がないのに店に入らない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">車内</td>
                  <td className="p-3 text-left text-g700">荷物を座席に置かない。席をゆずる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">時間</td>
                  <td className="p-3 text-left text-g700">時計の見方を覚える。電車の時間をカードなどにメモしておく</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">道のり</td>
                  <td className="p-3 text-left text-g700">危険な場所を実際に歩いて確かめる。「子ども110番」など緊急時の避難場所を確認する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">人数</td>
                  <td className="p-3 text-left text-g700">近所の友だちや上級生と複数で登下校する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.hiroshima-u.ac.jp/system/files/259753/%E9%80%9A%E5%AD%A6%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E3%81%AE%E3%81%8A%E9%A1%98%E3%81%84%E3%80%80250408%20%20R7.pdf", "広島大学附属三原小学校「通学についてのお願い」（令和7年4月9日・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">改札を通ると保護者に通知が届くサービス</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">まもレール</th>
                  <th className="p-3 text-left border-b-2 border-blue">エキッズ</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">対象の路線</td>
                  <td className="p-3 text-left text-g700">JR東日本・都営交通・東京メトロの首都圏496駅</td>
                  <td className="p-3 text-left text-g700">東急線の駅と東急バス</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">対象の年齢</td>
                  <td className="p-3 text-left text-g700">小学生〜高校生（満18歳の3月31日まで）</td>
                  <td className="p-3 text-left text-g700">小学生〜20歳</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">月額（税込）</td>
                  <td className="p-3 text-left text-g700">550円（通知先を2件にすると660円）</td>
                  <td className="p-3 text-left text-g700">550円（子ども1名・メールアドレス1個）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">必要なもの</td>
                  <td className="p-3 text-left text-g700">記名式のSuicaまたはPASMO</td>
                  <td className="p-3 text-left text-g700">PASMO</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">届く内容</td>
                  <td className="p-3 text-left text-g700">通過時刻・利用駅・入場か出場か・チャージ残額</td>
                  <td className="p-3 text-left text-g700">改札やバス運賃機の通過情報</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">まもレールは入会金がなく、サービス開始月は無料です。支払いは申込者名義のクレジットカードに限られます。通信状況によって通知が遅れたり届かなかったりすることがあり、有人改札や他社線との乗換改札などは対象外です。</p>
          <p className="text-sm text-g700 mb-3">契約は毎年3月31日までで、自動で更新されます。更新しない場合の申し出の期限は、料金ページでは1か月前まで、よくあるご質問では2か月前までと書かれており、一致していません。解約を考えている場合は、早めに問い合わせてください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mamorail.jp/fee/", "まもレール「ご利用料金」")}、{a("https://www.mamorail.jp/faq/", "まもレール「よくあるご質問」")}、{a("https://media.jreast.co.jp/articles/1108", "JR東日本 JREメディア「まもレール」紹介記事")}、{a("https://www.tokyu.co.jp/area/digital-services/article/arti-01KPMPPJSQP9T59RTP3DY7RKZK/", "東急「東急線沿線を子どもと暮らす〜安全・安心編〜」")}（{CHECKED}）</p>
          <h2 className="section-title">改札の通知とGPS端末の違い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">比べる点</th>
                  <th className="p-3 text-left border-b-2 border-blue">改札の通知</th>
                  <th className="p-3 text-left border-b-2 border-blue">GPS端末</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">分かること</td>
                  <td className="p-3 text-left text-g700">どの駅を何時に通ったか</td>
                  <td className="p-3 text-left text-g700">端末のおおよその現在地</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">駅から自宅・学校まで</td>
                  <td className="p-3 text-left text-g700">分からない</td>
                  <td className="p-3 text-left text-g700">分かる（精度は場所による）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">充電</td>
                  <td className="p-3 text-left text-g700">不要</td>
                  <td className="p-3 text-left text-g700">必要</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">子どもの操作</td>
                  <td className="p-3 text-left text-g700">改札を通るだけ</td>
                  <td className="p-3 text-left text-g700">持ち歩くだけ（機種により通話・メッセージも可）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">JR東日本は、まもレールについて「お子さまの居場所を特定できるサービスではありません」と説明しています。乗り過ごしや、駅を出た後の寄り道を確認したい場合は、GPS端末の方が向いています。地下では位置を測りにくいため、両方を使い分ける方法もあります。GPS端末の列は当サイトの整理です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://media.jreast.co.jp/articles/1108", "JR東日本 JREメディア「まもレール」紹介記事")}（{CHECKED}）</p>
          <h2 className="section-title">混雑と痴漢への備え</h2>
          <p className="text-sm text-g700 mb-3">警視庁によると、2025年に都内で検挙した痴漢667件のうち、467件（70.0％）が電車などの乗物内でした。時間帯では6〜8時が127件、8〜10時が159件で、合わせると約43％です（合計の割合は当サイトの計算）。被害者の年齢を限定した数字ではありません。</p>
          <p className="text-sm text-g700 mb-3">警視庁は、女性専用車両を利用する、ドア付近など混雑の激しい場所を避けるといった対策を勧めています。女性専用車両には、男の子も乗れる場合があります。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">鉄道会社</th>
                  <th className="p-3 text-left border-b-2 border-blue">男の子の利用条件</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">西武鉄道</td>
                  <td className="p-3 text-left text-g700">小学生以下の男子児童は、1人でも利用できる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">JR西日本</td>
                  <td className="p-3 text-left text-g700">小学6年生以下の男性は利用できる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">条件や実施する時間帯は会社や路線によって異なります。利用する路線の公式ページで確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/koramu2/koramu8.html", "警視庁「痴漢等の性犯罪被害防止対策」")}、{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/koramu2/koramu8.files/hassei.xlsx", "同「令和7年中の痴漢・盗撮事犯に係る検挙状況」（Excel）")}、{a("https://www.seiburailway.jp/safety/cooperationrequest/womenonlycar/index.html", "西武鉄道「女性専用車両」")}、{a("https://www.jr-odekake.net/railroad/service/train-woman.html", "JR西日本「女性専用車」")}（{CHECKED}）</p>
          <h2 className="section-title">入学前に練習しておくこと（当サイトの整理）</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 登校する時間帯の電車に、親子で乗ってみる</li>
            <li>2. 乗る車両とドアの位置、乗り換えの道順を決める</li>
            <li>3. 乗り過ごしたときは「次の駅で降りて駅員に話す」と決める</li>
            <li>4. 電車が止まったときの連絡先と、待つ場所を決める</li>
            <li>5. ICカードをなくしたときに頼る相手を決める</li>
          </ol>
          <p className="text-sm text-g700 mb-3">この一覧は、上の学校と警視庁の資料をもとに当サイトが作成したものです。学校に決まりがある場合は、学校の指示を優先してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.hiroshima-u.ac.jp/system/files/259753/%E9%80%9A%E5%AD%A6%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E3%81%AE%E3%81%8A%E9%A1%98%E3%81%84%E3%80%80250408%20%20R7.pdf", "広島大学附属三原小学校「通学についてのお願い」（令和7年4月9日・PDF）")}、{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/koramu2/koramu8.html", "警視庁「痴漢等の性犯罪被害防止対策」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.hiroshima-u.ac.jp/system/files/259753/%E9%80%9A%E5%AD%A6%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E3%81%AE%E3%81%8A%E9%A1%98%E3%81%84%E3%80%80250408%20%20R7.pdf", "広島大学附属三原小学校「通学についてのお願い」（令和7年4月9日・PDF）")}、{a("https://www.mamorail.jp/faq/", "まもレール「よくあるご質問」")}、{a("https://www.seiburailway.jp/safety/cooperationrequest/womenonlycar/index.html", "西武鉄道「女性専用車両」")}、{a("https://www.jr-odekake.net/railroad/service/train-woman.html", "JR西日本「女性専用車」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/indoor-accuracy/" className="btn-primary">屋内・地下でのGPSの精度</Link>
              <Link href="/knowledge/kinkyu-renrakusaki-card/" className="btn-accent">緊急連絡先カード</Link>
              <Link href="/knowledge/commute-safety/" className="btn-primary">通学路の安全対策</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
