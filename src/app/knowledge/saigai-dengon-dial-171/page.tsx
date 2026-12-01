import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '災害用伝言ダイヤル171の使い方｜録音・再生の手順、体験利用日、web171・携帯各社の伝言板との違いを公式で確認【2026年12月】',
  description:
    '災害用伝言ダイヤル（171）の録音・再生の手順、30秒・最大20件などの条件、体験利用日、通話料、web171と携帯各社の災害用伝言板の違いを、NTT東日本と各社の公式ページで確認し、子どもに教えるときのポイントとあわせてまとめています。',
  keywords: ['災害用伝言ダイヤル', '災害用伝言ダイヤル 171 使い方', '171 体験利用日', 'web171', '災害用伝言板', '子供 災害 連絡'],
};

const CHECKED = '2026年12月1日確認';
const INTRO = 'https://www.ntt-east.co.jp/saigai/voice171s/intro.html';
const REC = 'https://www.ntt-east.co.jp/saigai/voice171s/rec.html';
const QA02 = 'https://www.ntt-east.co.jp/saigai/qa_voice171/v_02.html';
const QA04 = 'https://www.ntt-east.co.jp/saigai/qa_voice171/v_04.html';
const WEB = 'https://www.ntt-east.co.jp/saigai/web171s/shikumi.html';
const KIDS = 'https://www.ntt-east.co.jp/ptd/kousyukids/parent/';
const KIDS_LEARN = 'https://www.ntt-east.co.jp/ptd/kousyukids/learn/learn03.html';
const AU_DIAL = 'https://www.au.com/mobile/service/dial/';

const steps = [
  { s: '1', rec: '「171」にかける', play: '「171」にかける' },
  { s: '2', rec: '「1」を押す（暗証番号を使う録音は「3」）', play: '「2」を押す（暗証番号つきの伝言は「4」）' },
  { s: '3', rec: '自宅など、伝言を残す電話番号を市外局番から押す', play: '伝言を聞きたい相手の電話番号を市外局番から押す' },
  { s: '4', rec: '合図の後、30秒以内で話し、「9」を押して終了', play: '新しい伝言から再生される（「8」で繰り返し、「9」で次へ）' },
];

const boards = [
  { n: '災害用伝言ダイヤル（171）', how: '電話で音声を録音・再生', cnt: '電話番号あたり1〜20件（提供時に案内）', len: '1件30秒以内', keep: '171の運用期間終了まで', src: INTRO },
  { n: '災害用伝言板（web171）', how: 'インターネットで文字を登録・閲覧', cnt: '最大20件', len: '1件100文字以下', keep: '最大6か月', src: WEB },
  { n: 'ドコモ 災害用伝言板', how: '携帯電話・ネットで登録・閲覧', cnt: '1番号10件', len: '全角100文字以内', keep: '1つの災害でのサービス終了まで', src: 'https://www.docomo.ne.jp/info/disaster/disaster_board/index.html' },
  { n: 'au 災害用伝言板', how: '同上', cnt: '1番号10件', len: '100文字まで', keep: '1つの災害でのサービス終了まで', src: 'https://www.au.com/mobile/anti-disaster/saigai-dengon/' },
  { n: 'ソフトバンク 災害用伝言板', how: '同上', cnt: '1番号80件', len: '全角100文字まで', keep: '1災害の伝言板終了時まで', src: 'https://www.softbank.jp/mobile/service/dengon/boards/' },
  { n: '楽天モバイル 災害用伝言板', how: '同上', cnt: '1番号10件', len: '—', keep: '—', src: 'https://network.mobile.rakuten.co.jp/service/disaster_board/' },
];

const trial = [
  { d: '毎月1日・15日', t: '0:00〜24:00' },
  { d: '正月三が日', t: '1月1日0:00〜1月3日24:00' },
  { d: '防災とボランティア週間', t: '1月15日9:00〜1月21日17:00' },
  { d: '防災週間', t: '8月30日9:00〜9月5日17:00' },
];

const faqData = [
  {
    q: '災害用伝言ダイヤルはいつ使えますか？',
    a: 'NTT東日本によると、震度6弱以上の地震発生時等には、その事実を知ってからおおむね30分をめどに利用できるようになります。震度5強以下の地震やその他の災害では、通信状況などを見てNTT東日本・西日本が提供を判断します。ふだんは体験利用日（毎月1日・15日など）にだけ試せます（2026年12月1日確認）。',
  },
  {
    q: '通話料はかかりますか？',
    a: 'NTT東日本・西日本の電話サービスから録音・再生する場合の通話料は無料で、伝言録音等のセンタ利用料も無料です。他社の電話や携帯電話からかける場合は各社に確認するよう案内されています。例えば au は「災害用伝言ダイヤル『171』（通話料有料）」と記載しています。',
  },
  {
    q: '登録する電話番号はどれにすればよいですか？',
    a: '加入電話・ひかり電話・携帯電話などの番号を登録番号にでき、固定電話は市外局番から入力します。被災地以外の固定電話番号では利用できない旨のアナウンスが流れることがあります。NTT東日本は、あらかじめ家族で伝言を録音する電話番号を決めておくことを勧めています。',
  },
  {
    q: '子どもでも使えますか？',
    a: 'NTT東日本の「はじめての公衆電話キッズページ」に、公衆電話から171で伝言を録音・再生する手順が子ども向けに説明されています。同社は、子どもは家族の携帯番号を覚えていないことが多いとして、「公衆電話の使い方カード」を作って持たせ、171に使う番号も決めておくよう勧めています。',
  },
  {
    q: '録音した伝言は消せますか？',
    a: 'NTT東日本のQ&Aによると、一度録音した伝言は消去できません。録音開始の合図の後に電話を切った場合も1件として登録されます。',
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

export default function SaigaiDengonDial171Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '災害用伝言ダイヤル171の使い方', datePublished: '2026-12-01', dateModified: '2026-12-01', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '災害用伝言ダイヤル171の使い方' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">防災</span>
            <span className="tag-pill bg-orange text-white">家族の連絡</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">災害用伝言ダイヤル171の使い方：録音・再生の手順と体験利用日</h1>
          <p className="text-g600 text-lg">大きな災害で電話がつながりにくいときに家族の安否を伝え合う「災害用伝言ダイヤル（171）」の使い方と条件を、NTT東日本と携帯各社の公式ページで確認しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：171→1で録音、171→2で再生。家族で使う番号を決め、体験利用日に試しておきます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>手順</strong>：「171」→「1」（録音）または「2」（再生）→ 電話番号を市外局番から入力 → 録音は30秒以内です。</li>
              <li>・<strong>試せる日</strong>：毎月1日・15日、正月三が日、防災とボランティア週間、防災週間です。</li>
              <li>・<strong>文字で残すなら</strong>：インターネットの web171（100文字以下）や携帯各社の災害用伝言板も使えます。</li>
            </ul>
          </div>

          <h2 className="section-title">録音・再生の手順</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>手順</th>
                  <th className={th}>伝言を残す（録音）</th>
                  <th className={th}>伝言を聞く（再生）</th>
                </tr>
              </thead>
              <tbody>
                {steps.map((r) => (
                  <tr key={r.s} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{r.s}</td>
                    <td className={td}>{r.rec}</td>
                    <td className={td}>{r.play}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={REC} target="_blank" rel="noopener noreferrer" className={a}>NTT東日本「伝言の録音方法」</a>・<a href={INTRO} target="_blank" rel="noopener noreferrer" className={a}>「災害用伝言ダイヤル（171）とは」</a>（{CHECKED}）。プッシュ式の電話機では番号入力の後に「1」を押します。暗証番号は任意の4桁で、伝言ごとに設定できます。
          </p>

          <h2 className="section-title">体験利用日（ふだん試せる日）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>体験利用日</th>
                  <th className={th}>時間</th>
                </tr>
              </thead>
              <tbody>
                {trial.map((r) => (
                  <tr key={r.d} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{r.d}</td>
                    <td className={td}>{r.t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={QA02} target="_blank" rel="noopener noreferrer" className={a}>NTT東日本 Q&amp;A「体験利用はできますか」</a>（{CHECKED}）。災害が発生した際には体験利用ができない場合があります。この記事の公開日（2026年12月1日）から見ると、次の体験利用日は12月15日、その次は2027年1月1日〜3日です。
          </p>

          <h2 className="section-title">171・web171・携帯各社の伝言板の違い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>サービス</th>
                  <th className={th}>使い方</th>
                  <th className={th}>件数</th>
                  <th className={th}>1件の長さ</th>
                  <th className={th}>保存期間</th>
                </tr>
              </thead>
              <tbody>
                {boards.map((r) => (
                  <tr key={r.n} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800"><a href={r.src} target="_blank" rel="noopener noreferrer" className={a}>{r.n}</a></td>
                    <td className={td}>{r.how}</td>
                    <td className={td}>{r.cnt}</td>
                    <td className={td}>{r.len}</td>
                    <td className={td}>{r.keep}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：各社公式ページ（表内のリンク・{CHECKED}）。「—」は公式ページで確認できなかった項目です。件数を超えると古い伝言から削除・上書きされます。171 の伝言は web171 などで音声ファイルとして再生でき、web171 などの文字の伝言は音声に変換して171で再生できます（NTT東日本）。ドコモ・au は、他社の携帯電話番号でも検索できると案内しています。
          </p>

          <h2 className="section-title">子どもと決めておくこと</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>伝言を残す番号を1つに決める</strong>：171は電話番号ごとに伝言が預けられるため、家族全員が同じ番号（例：自宅の固定電話）に録音・再生すると決めておきます。</li>
            <li>・<strong>番号をカードにして持たせる</strong>：NTT東日本は、子どもは家族の携帯番号を覚えていないことが多いとして「公衆電話の使い方カード」を作り、171に使う番号も決めておくよう勧めています。</li>
            <li>・<strong>公衆電話の使い方を一緒に試す</strong>：同社の調査では、公衆電話を知らない・使ったことがない子どもは合わせて84.3％でした（2017年12月「公衆電話に関する調査」）。</li>
            <li>・<strong>体験利用日に実際に録音・再生する</strong>：毎月1日・15日に家族で試せます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={KIDS} target="_blank" rel="noopener noreferrer" className={a}>NTT東日本「はじめての公衆電話キッズページ」保護者の方へ</a>・<a href={KIDS_LEARN} target="_blank" rel="noopener noreferrer" className={a}>災害時のかけかた</a>（{CHECKED}）。1つ目の項目は、NTT東日本の「あらかじめ家族や友人間で伝言を録音する電話番号を決めておく」という案内を、当サイトで具体例にしたものです。
          </p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              提供開始の条件は<a href={QA04} target="_blank" rel="noopener noreferrer" className={a}>NTT東日本 Q&amp;A</a>、携帯電話からの通話料は各社（例：<a href={AU_DIAL} target="_blank" rel="noopener noreferrer" className={a}>au の特番一覧</a>）でご確認ください。子ども用GPS端末の位置情報は、通信網が混み合う災害時には更新が遅れることがあります。祖父母など家族で位置を共有する方法は「<Link href="/knowledge/grandparents/" className={a}>おじいちゃん・おばあちゃんとGPS位置情報を共有する方法</Link>」をご覧ください。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の NTT東日本・携帯各社の公式ページ（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/grandparents/" className="btn-primary">祖父母と位置情報を共有</Link>
              <Link href="/knowledge/kids-keitai-tsuwaryo/" className="btn-accent">キッズケータイの通話料</Link>
              <Link href="/purpose/safety/" className="btn-primary">防犯・安全で選ぶ</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
