import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'いかのおすしとは｜5つの約束の意味と家庭での教え方、声かけ事案が多い場所・時間帯を警視庁の公表データで確認【2026年12月】',
  description:
    '防犯標語「いかのおすし」の意味を警視庁の資料で確認し、家庭での教え方、名古屋市「つみきおに」など地域の標語、子どもの被害件数（警察白書）と声かけ事案の場所・時間帯（警視庁の公開データを当サイトで集計）をまとめています。',
  keywords: ['いかのおすし', 'いかのおすし 意味', 'いかのおすし 教え方', '防犯標語 子供', '声かけ事案 子供'],
};

const CHECKED = '2026年12月1日確認';
const MPD = 'https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/kodomo/kodomo110.html';
const MPD_LEAF = 'https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/kodomo/kodomo110.files/leaflet.pdf';
const MPD_ZENCHO = 'https://www.keishicho.metro.tokyo.lg.jp/about_mpd/jokyo_tokei/jokyo/zencho.html';
const NPA = 'https://www.npa.go.jp/hakusyo/r08/honbun/html/cc2213000.html';
const NAGOYA = 'https://www.city.nagoya.jp/bousai/anzen/1014448/1014449/1014460.html';
const SHIZUOKA = 'https://www.pref.shizuoka.jp/police/kurashi/bohan/kodomo/5yakusoku.html';

const words = [
  { k: 'いか', m: '知らない人について「いか」ない', p: '具体的な断り方を親子で考えておきます。警視庁は、道を聞かれたときの断り方の例として「すみません、大人の人に聞いてください」を挙げています。' },
  { k: 'の', m: '知らない人の車に「の」らない', p: '「このバイク、かっこいいでしょ。乗らない？」のような誘い方も例に挙げられています。' },
  { k: 'お', m: '「お」おごえをだす', p: '「いやだな」「こわいな」と思ったら、ためらわず大声で助けを呼びます。大声が出せないときは防犯ブザーでも同じ効果があるとされています。' },
  { k: 'す', m: '「す」ぐにげる', p: '通学路や習い事への道を親子で歩き、駆け込める場所（子ども110番の家・店舗など）を確認しておきます。' },
  { k: 'し', m: 'おとなの人に「し」らせる', p: '子どもは声かけなどを黙っていることがあります。些細なことでも警察への通報と学校への連絡を、と警視庁は呼びかけています。' },
];

const npa = [
  { y: '平成28年', all: '17,252', kid: 106 },
  { y: '令和2年', all: '8,788', kid: 114 },
  { y: '令和3年', all: '8,688', kid: 108 },
  { y: '令和4年', all: '9,600', kid: 120 },
  { y: '令和5年', all: '11,953', kid: 204 },
  { y: '令和6年', all: '13,253', kid: 217 },
  { y: '令和7年', all: '13,780', kid: 186 },
];

const zencho = [
  { k: '声掛け事案', n: 570, r: '45.8%' },
  { k: 'つきまとい事案', n: 198, r: '15.9%' },
  { k: '不審者', n: 183, r: '14.7%' },
  { k: 'その他', n: 124, r: '10.0%' },
  { k: '卑わいな言動', n: 88, r: '7.1%' },
  { k: '痴漢', n: 53, r: '4.3%' },
  { k: '盗撮', n: 28, r: '2.3%' },
];

const places = [
  { k: '道路上', n: 908, r: '73.0%' },
  { k: '公園', n: 175, r: '14.1%' },
  { k: 'その他', n: 55, r: '4.4%' },
  { k: '自宅', n: 37, r: '3.0%' },
  { k: '店舗内', n: 34, r: '2.7%' },
  { k: '駅構内', n: 23, r: '1.8%' },
  { k: '駐車（輪）場', n: 12, r: '1.0%' },
];

const faqData = [
  {
    q: '「いかのおすし」は何の略ですか？',
    a: '知らない人について「いか」ない、車に「の」らない、「お」おごえをだす、「す」ぐにげる、おとなの人に「し」らせる、の5つの頭文字です。警視庁は「誘拐などの犯罪から、子供達を守るための標語」と説明しています（2026年12月1日確認）。',
  },
  {
    q: '相手が知っている人の場合はどうすればよいですか？',
    a: '警視庁の子ども向けリーフレットは「もし、あいてがきみのしりあいでも、おうちの人に『いいですよ』といわれてなかったら、いっしょにいってはいけないよ」と書いています。家族が事前に伝えていない人にはついて行かない、と決めておくと迷いにくくなります。',
  },
  {
    q: '声かけ事案はどこで、何時ごろに多いですか？',
    a: '警視庁が公開している令和7年の前兆事案データを当サイトで集計すると、被害者が小学生・未就学児童の1,244件のうち、道路上が908件（73.0％）、公園が175件（14.1％）でした。発生時刻は14時〜17時台が863件（69.4％）です。東京都内のデータで、全国の傾向とは異なる場合があります。',
  },
  {
    q: '「いかのおすし」以外の標語もありますか？',
    a: '地域によって別の標語も使われています。名古屋市は連れ去り防止の合言葉「つみきおに」（ついていかない・みんなといつもいっしょ・きちんとしらせる・おおごえでたすけをよぶ・にげる）、静岡県警は「5つのおやくそく」を「いかのおすし」と並べて紹介しています。',
  },
  {
    q: '子ども用GPSがあれば「いかのおすし」は要りませんか？',
    a: 'GPS端末は保護者が居場所を確認するための道具で、子どもがその場で危険を避ける行動の代わりにはなりません。「いかのおすし」で子ども自身の行動を練習し、GPSや防犯ブザーは補助として使う、という分け方が考えられます。',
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

export default function IkanoosushiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'いかのおすしとは｜5つの約束の意味と家庭での教え方', datePublished: '2026-12-01', dateModified: '2026-12-01', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'いかのおすし' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">公的データ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">いかのおすしとは：5つの約束の意味と、家庭での教え方</h1>
          <p className="text-g600 text-lg">防犯標語「いかのおすし」の意味と教え方を警視庁の資料で確認し、子どもが被害に遭っている状況を警察白書と警視庁の公開データで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：5つの行動を、具体的な場面で繰り返し練習します</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>意味</strong>：いか（ついて行かない）・の（車に乗らない）・お（大声を出す）・す（すぐ逃げる）・し（大人に知らせる）の5つです。</li>
              <li>・<strong>教え方</strong>：警視庁は「繰り返し 具体的に、子どもに伝え、親子で一緒に確認すること」が大切としています。</li>
              <li>・<strong>多い場面</strong>：東京都内の令和7年のデータでは、小学生・未就学児童への声かけ等は道路上が73.0％、14時〜17時台が69.4％でした（当サイト集計）。</li>
            </ul>
          </div>

          <h2 className="section-title">「いかのおすし」5つの意味と、保護者が確認すること</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>文字</th>
                  <th className={th}>意味</th>
                  <th className={th}>家庭で確認すること（警視庁の説明から）</th>
                </tr>
              </thead>
              <tbody>
                {words.map((r) => (
                  <tr key={r.k} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{r.k}</td>
                    <td className={td}>{r.m}</td>
                    <td className={td}>{r.p}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={MPD} target="_blank" rel="noopener noreferrer" className={a}>警視庁「おやこでまなぼう！『いかのおすし』で毎日安全！」</a>（更新日 2026年10月15日）・<a href={MPD_LEAF} target="_blank" rel="noopener noreferrer" className={a}>同 リーフレット（PDF）</a>（{CHECKED}）。表の右列は当サイトで要約しています。
          </p>

          <h2 className="section-title">家庭での教え方</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>「〇〇だったらどうする？」と場面で聞く</strong>：警視庁は「こっちにきてゲームを一緒にやらない？」「あっちに秘密基地があるから来ない？」などの声かけの例を挙げ、親子でシミュレーションすることを勧めています。</li>
            <li>・<strong>断る言葉を決めておく</strong>：リーフレットでは「イヤです」「いきません」「できません」とはっきり断るよう書かれています。</li>
            <li>・<strong>知り合いでも、家族の了解がなければついて行かない</strong>：リーフレットは、相手が知り合いでも、おうちの人に「いいですよ」と言われていなければ一緒に行かないよう教えています。</li>
            <li>・<strong>防犯ブザーは鳴らす練習まで</strong>：ランドセルの肩ベルトなどに付け、電池の確認とボタンを押す練習をするよう警視庁は呼びかけています。</li>
            <li>・<strong>駆け込める場所を一緒に歩いて確かめる</strong>：コンビニや理容室などの店舗は、親子で実際に入ってみるとよいとされています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：<a href={MPD} target="_blank" rel="noopener noreferrer" className={a}>警視庁</a>・<a href={MPD_LEAF} target="_blank" rel="noopener noreferrer" className={a}>同 リーフレット</a>（{CHECKED}）</p>

          <h2 className="section-title">子ども（13歳未満）の被害件数と、略取誘拐の件数</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>年</th>
                  <th className={th}>子供の被害件数（刑法犯）</th>
                  <th className={th}>うち略取誘拐</th>
                </tr>
              </thead>
              <tbody>
                {npa.map((r) => (
                  <tr key={r.y} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{r.y}</td>
                    <td className={td}>{r.all}件</td>
                    <td className={td}>{r.kid}件</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={NPA} target="_blank" rel="noopener noreferrer" className={a}>警察庁「令和8年版 警察白書」第2章 3（1）・統計2-23</a>（{CHECKED}）。白書は、認知件数に占める子供の被害件数の割合が最も高い罪種は略取誘拐で、令和7年中は30.7％（認知件数606件のうち186件）だったと説明しています。
          </p>

          <h2 className="section-title">東京都内の声かけ等（小学生・未就学児童・令和7年）</h2>
          <p className="text-sm text-g700 mb-3">
            警視庁は、子供と女性を対象とする性犯罪等の前兆とみられる声かけ・つきまとい等（刑罰法令に触れない程度のものを含む）の認知情報を CSV で公開しています。令和7年のデータ（5,629件）のうち、被害者の区分が「小学生・未就学児童」の1,244件を当サイトで集計しました。
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-3">
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-blue-light">
                    <th className={th}>事案の種類</th>
                    <th className={th}>件数</th>
                    <th className={th}>割合</th>
                  </tr>
                </thead>
                <tbody>
                  {zencho.map((r) => (
                    <tr key={r.k} className="border-b border-gray-100">
                      <td className="p-3 font-bold text-g800">{r.k}</td>
                      <td className={td}>{r.n}件</td>
                      <td className={td}>{r.r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-blue-light">
                    <th className={th}>発生場所</th>
                    <th className={th}>件数</th>
                    <th className={th}>割合</th>
                  </tr>
                </thead>
                <tbody>
                  {places.map((r) => (
                    <tr key={r.k} className="border-b border-gray-100">
                      <td className="p-3 font-bold text-g800">{r.k}</td>
                      <td className={td}>{r.n}件</td>
                      <td className={td}>{r.r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>時間帯</strong>：14時台192件・15時台254件・16時台244件・17時台173件で、14時〜17時台の合計は863件（69.4％）です。登校時間帯の7時台・8時台は合計116件でした。</li>
            <li>・<strong>相手の移動手段</strong>：徒歩が949件（76.3％）、自転車175件、自動車47件、オートバイ10件、不明63件です。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={MPD_ZENCHO} target="_blank" rel="noopener noreferrer" className={a}>警視庁「前兆事案の認知情報」令和7年 CSV</a>（更新日 2026年11月19日・{CHECKED}）。件数と割合は、CSVの1行を1件として当サイトが集計したもので、警視庁の公表値ではありません。前年に発生し令和7年に認知された8件を含みます。東京都内のデータです。
          </p>

          <h2 className="section-title">地域で使われているほかの標語</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>標語</th>
                  <th className={th}>発信元</th>
                  <th className={th}>内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">つみきおに</td>
                  <td className={td}><a href={NAGOYA} target="_blank" rel="noopener noreferrer" className={a}>名古屋市</a></td>
                  <td className={td}>ついていかない／みんなといつもいっしょ／きちんとしらせる（出かけるときは誰と・どこで・何時ごろ帰るか）／おおごえでたすけをよぶ／にげる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">5つのおやくそく</td>
                  <td className={td}><a href={SHIZUOKA} target="_blank" rel="noopener noreferrer" className={a}>静岡県警察</a></td>
                  <td className={td}>外に行くときは必ず行き先を言う／ひとりで遊ばない／声をかけられてもついて行かない／こわいと思ったら大きな声を出して逃げる／今日あったことを家の人に話す</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：名古屋市「連れ去り防止の合言葉『つみきおに』」（更新日 2025年10月17日）・静岡県警察「『5つのおやくそく』と『いかのおすし』」（更新日 2024年2月28日）（{CHECKED}）。内容は当サイトで要約しています。どちらも「いかのおすし」にない「行き先を伝える」「一人にならない」を含んでいます。
          </p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              駆け込み先については「<Link href="/knowledge/stranger-danger/" className={a}>子供の不審者対策とGPS</Link>」、通学路の確認は「<Link href="/knowledge/commute-safety/" className={a}>通学路の安全対策</Link>」、防犯ブザーを搭載した見守り端末は「<Link href="/knowledge/bouhan-buzzer-gps/" className={a}>防犯ブザー付きのGPS・キッズケータイ</Link>」をご覧ください。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の警視庁・警察庁・名古屋市・静岡県警察の各ページ（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/stranger-danger/" className="btn-primary">不審者対策とGPS</Link>
              <Link href="/knowledge/bouhan-buzzer-gps/" className="btn-accent">防犯ブザー付きのGPS</Link>
              <Link href="/purpose/safety/" className="btn-primary">防犯・安全で選ぶ</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
