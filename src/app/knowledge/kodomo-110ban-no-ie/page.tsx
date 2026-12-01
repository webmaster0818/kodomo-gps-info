import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'こども110番の家とは｜駆け込んだ子どもへの対応・始まり・郵便局やコンビニなど駆け込み先の種類を警察の公式情報で確認【2026年12月】',
  description:
    'こども110番の家の役割と、子どもが駆け込んだときの対応（保護・110番通報）を警視庁・神奈川県警・岐阜県警の公式情報で確認し、始まり、郵便局・コンビニ（セーフティステーション）など駆け込み先の種類、親子で確認する方法をまとめています。',
  keywords: ['こども110番の家', '子ども110番の家 とは', '子供110番の家 対応', 'こども110番 コンビニ', 'こども110番 郵便局'],
};

const CHECKED = '2026年12月1日確認';
const MPD = 'https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/kodomo/kodomo110.html';
const MPD_MANUAL = 'https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/kodomo/kodomo110.files/kodomo110ban.pdf';
const KANAGAWA = 'https://www.police.pref.kanagawa.jp/kurashi/kodomo_jyosei/mesd0129.html';
const GIFU = 'https://www.pref.gifu.lg.jp/site/police/2579.html';
const NIIGATA = 'https://www.pref.niigata.lg.jp/site/kenkei/anzen-kodomo-jyosei-kodomo-kodomo.html';
const POST = 'https://www.post.japanpost.jp/about/csr/society/';
const SS1 = 'https://ss.jfa-fc.or.jp/article/article_1.html';
const SS3 = 'https://ss.jfa-fc.or.jp/article/article_3.html';
const PLAN = 'https://www.mext.go.jp/a_menu/kenko/anzen/__icsFiles/afieldfile/2019/05/17/1416724_01.pdf';

const places = [
  { k: '民家・事務所・店舗（こども110番の家）', who: '地域のボランティア（自治体・教育委員会・PTA・警察などが推進）', note: '表示プレート・ステッカー・旗など。マークは地域や事業者ごとに異なります（神奈川県警）。', src: KANAGAWA, sn: '神奈川県警察' },
  { k: '郵便局', who: '日本郵便', note: '2015年度から全国の郵便局で子ども110番の活動を実施。ビル内の郵便局など一部実施していない局もあります。', src: POST, sn: '日本郵便' },
  { k: 'コンビニエンスストア（セーフティステーション）', who: '日本フランチャイズチェーン協会の加盟店', note: '2000年の警察庁からの要請を受け、2005年から活動。現在は約57,000店舗。駆け込んだ女性や子どもを店内で保護し、必要に応じて警察などに連絡します。', src: SS1, sn: '日本フランチャイズチェーン協会' },
];

const faqData = [
  {
    q: 'こども110番の家に駆け込むと、どうしてもらえますか？',
    a: '警察官が到着するまでの間、子どもの安全を確保し、110番通報や学校・家族への連絡をしてもらえます（神奈川県警察）。警視庁の活動マニュアルは、子どもを落ち着かせて何があったかを聞き、110番通報したうえで、警察・保護者・学校関係者に確実に引き渡すこと、子どもを1人で帰さないことを求めています（2026年12月1日確認）。',
  },
  {
    q: 'こども110番の家はいつ、どこで始まりましたか？',
    a: '岐阜県警察は「平成8年に全国に先駆けて、可児市今渡北小学校下においてPTAが主体となって『子供110番の家』制度が始まり、その後全国に普及していきました」と説明しています。',
  },
  {
    q: '全国に何か所ありますか？',
    a: '全国の合計を公表している公的な資料は確認できませんでした。都道府県単位では、例えば岐阜県警察が県内16,831か所（令和8年3月末現在）、新潟県警察が「令和7年3月末現在、約14,000か所」と公表しています。',
  },
  {
    q: '自分の学区以外の110番の家に駆け込んでもよいですか？',
    a: '新潟県警察は「『こども110番の家』は校区外でも駆け込めます」と案内しています。コンビニ（セーフティステーション）や郵便局も駆け込み先になります。',
  },
  {
    q: '親は何をしておけばよいですか？',
    a: '岐阜県警察は「住んでいる地域に設置されている『子供110番の家』を実際に子供と一緒に確認しましょう」と呼びかけています。国の「登下校防犯プラン」（平成30年）も、保護者が自宅周辺の「1人区間」の状況や「子供110番の家」の所在地等を子どもと確認することを挙げています。',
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

export default function Kodomo110banNoIePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'こども110番の家とは', datePublished: '2026-12-01', dateModified: '2026-12-01', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'こども110番の家とは' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">通学路</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">こども110番の家とは：駆け込んだときの対応と、親子で確認しておくこと</h1>
          <p className="text-g600 text-lg">「こども110番の家」の役割と駆け込み先の種類を、警視庁・各県警・日本郵便・日本フランチャイズチェーン協会の公式情報で確認しています（{CHECKED}）。名称は地域により「子ども」「子供」「こども」「いえ」などの表記があります。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：危険を感じた子どもを一時的に保護し、110番通報してくれる地域の拠点です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>役割</strong>：警察官が来るまで子どもの安全を確保し、110番通報や学校・家族への連絡をします（神奈川県警察）。</li>
              <li>・<strong>駆け込み先</strong>：民家・店舗のほか、郵便局、コンビニ（約57,000店舗のセーフティステーション）も対象です。</li>
              <li>・<strong>家庭で</strong>：通学路の110番の家を親子で歩いて確かめておくよう、警察と国の計画が呼びかけています。</li>
            </ul>
          </div>

          <h2 className="section-title">駆け込んだ子どもへの対応（警察の資料から）</h2>
          <ol className="space-y-2 text-sm text-g700 mb-3 list-decimal pl-5">
            <li>子どもを安全な場所で落ち着かせ、何があったかを聞きます。</li>
            <li>110番通報します。神奈川県警察は、通報時に「子ども110番の家」であり、子どもを保護していることを伝えるよう案内しています。</li>
            <li>学校・家族へ連絡し、子どもを警察・保護者・学校関係者に確実に引き渡します。子どもを1人で帰しません。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">協力者には、危険を冒してまで不審者を追跡したり取り押さえたりすることまでは求められていません（神奈川県警察）。</p>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={MPD_MANUAL} target="_blank" rel="noopener noreferrer" className={a}>警視庁「子ども110番の家」活動マニュアル（PDF）</a>・<a href={KANAGAWA} target="_blank" rel="noopener noreferrer" className={a}>神奈川県警察「子ども110番の家」</a>（{CHECKED}）。手順は当サイトで要約しています。
          </p>

          <h2 className="section-title">駆け込み先の種類</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>駆け込み先</th>
                  <th className={th}>担い手</th>
                  <th className={th}>内容</th>
                  <th className={th}>出典</th>
                </tr>
              </thead>
              <tbody>
                {places.map((r) => (
                  <tr key={r.k} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{r.k}</td>
                    <td className={td}>{r.who}</td>
                    <td className={td}>{r.note}</td>
                    <td className={td}><a href={r.src} target="_blank" rel="noopener noreferrer" className={a}>{r.sn}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            {CHECKED}。日本フランチャイズチェーン協会の「2025年度版 セーフティステーション活動アンケートリポート」によると、子どもの駆け込みに対応した店舗は2,628店、女性の駆け込みに対応した店舗は3,627店でした（<a href={SS3} target="_blank" rel="noopener noreferrer" className={a}>同協会</a>）。
          </p>

          <h2 className="section-title">始まりと設置数</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>始まり</strong>：岐阜県警察によると、平成8年に岐阜県可児市の今渡北小学校下で、PTAが主体となって「子供110番の家」制度が始まり、その後全国に普及しました。</li>
            <li>・<strong>設置数の例</strong>：岐阜県警察は県内に16,831か所（令和8年3月末現在）、新潟県警察は「令和7年3月末現在、約14,000か所」としています。全国の合計を示した公的な資料は確認できませんでした。</li>
            <li>・<strong>実際の例</strong>：岐阜県警察は、自転車で帰宅途中につきまとわれた女子生徒が「子供110番の家」のコンビニエンスストアに駆け込み、従業員が110番通報して警察官が駆け付けるまで保護した事例（令和7年9月）を紹介しています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={GIFU} target="_blank" rel="noopener noreferrer" className={a}>岐阜県警察「子供110番の家」</a>・<a href={NIIGATA} target="_blank" rel="noopener noreferrer" className={a}>新潟県警察「こども110番の家」</a>（{CHECKED}）
          </p>

          <h2 className="section-title">親子で確認しておくこと</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>通学路を一緒に歩いて場所を確かめる</strong>：警視庁は、コンビニや理容室などの店舗は親子で実際に入ってみるとよいとしています。</li>
            <li>・<strong>「1人区間」を把握する</strong>：国の「登下校防犯プラン」は、自宅周辺で子どもが1人になる区間の状況と、110番の家の所在地を子どもと確認することを挙げています。</li>
            <li>・<strong>駆け込んだら何と言うかを練習する</strong>：「助けてください」「知らない人についてこられた」など、短く伝える言葉を決めておきます。</li>
            <li>・<strong>校区外でも駆け込める</strong>ことを伝えておきます（新潟県警察）。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={MPD} target="_blank" rel="noopener noreferrer" className={a}>警視庁「おやこでまなぼう！『いかのおすし』で毎日安全！」</a>・<a href={PLAN} target="_blank" rel="noopener noreferrer" className={a}>登下校防犯プラン（平成30年6月22日 登下校時の子供の安全確保に関する関係閣僚会議）</a>（{CHECKED}）。3つ目の項目は当サイトの提案です。
          </p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              声かけを受けたときの行動は「<Link href="/knowledge/ikanoosushi/" className={a}>いかのおすし</Link>」、通学路で子どもが1人になる区間の見守りは「<Link href="/knowledge/commute-safety/" className={a}>通学路の安全対策</Link>」をご覧ください。子ども用GPS端末で、登下校のルートや1人になる時間帯を把握しておくこともできます。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の警視庁・各県警・日本郵便・日本フランチャイズチェーン協会・文部科学省掲載資料（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/ikanoosushi/" className="btn-primary">いかのおすし</Link>
              <Link href="/knowledge/commute-safety/" className="btn-accent">通学路の安全対策</Link>
              <Link href="/knowledge/stranger-danger/" className="btn-primary">不審者対策とGPS</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
