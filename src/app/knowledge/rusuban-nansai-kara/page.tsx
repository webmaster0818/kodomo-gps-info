import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '子どもの留守番は何歳から？｜法律の定め・学童の学年別登録数・警視庁の約束事を公的資料で確認【2026年12月】',
  description:
    '子どもの留守番を何歳からさせてよいかについて、国の法律の定め、埼玉県の条例改正案の経緯、学童の学年別登録児童数、警視庁・東京消防庁の注意点を公的資料で確認し、家庭で決めることを整理しています。',
  keywords: ['留守番 何歳から', '子供 留守番 何歳から', '留守番 小学生', '留守番 法律', '鍵っ子 何年生'],
};

const CHECKED = '2026年12月2日確認';
const GYAKUTAI = 'https://laws.e-gov.go.jp/law/412AC1000000082';
const JIFUKU = 'https://laws.e-gov.go.jp/law/322AC0000000164';
const SAITAMA_IINKAI = 'https://www.pref.saitama.lg.jp/documents/244147/kaigiroku_r0509_hukuho.pdf';
const SAITAMA_GIAN = 'https://www.pref.saitama.lg.jp/e1601/gikai-gaiyou/r0509/r0509-2.html';
const SAITAMA_DAYORI = 'https://www.pref.saitama.lg.jp/e1601/dayori-vol175/report.html';
const CFA_TEBIKI = 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/c0a1daf8-6309-48b7-8ba7-3a697bb3e13a/d04be438/20240329_policies_jidougyakutai_hourei-tsuuchi_taiou_tebiki_01.pdf';
const CLUB_R7 = 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/69799c33-85cb-44f6-8c70-08ed3a292ab5/c253a682/20251222_policies_kosodateshien_houkago-jidou_80.pdf';
const CLUB_R8 = 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/69799c33-85cb-44f6-8c70-08ed3a292ab5/65a48f05/20260710_policies_kosodateshien_houkago-jidou_87.pdf';
const MHLW_9 = 'https://www.mhlw.go.jp/toukei/saikin/hw/syusseiji/18/dl/gaikyou.pdf';
const KEISHICHO = 'https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/kodomo/checkpoint.html';
const SAITAMA_BOHAN = 'https://www.pref.saitama.lg.jp/a0311/bouhanjyohou/kodomonoanzentaisaku.html';
const TFD = 'https://www.tfd.metro.tokyo.lg.jp/lfe/nichijo/children_pwfire.html';

const grade = [
  { g: '小学1年生', n: '456,418人', p: '29.1%', w: '1,966人' },
  { g: '小学2年生', n: '422,493人', p: '26.9%', w: '1,805人' },
  { g: '小学3年生', n: '338,356人', p: '21.5%', w: '3,305人' },
  { g: '小学4年生', n: '198,714人', p: '12.7%', w: '5,589人' },
  { g: '小学5年生', n: '102,111人', p: '6.5%', w: '2,644人' },
  { g: '小学6年生', n: '52,553人', p: '3.3%', w: '1,021人' },
];

const faqData = [
  {
    q: '子どもの留守番は法律で何歳からと決まっていますか？',
    a: '2026年12月2日時点で、留守番をさせてよい年齢を定めた国の法律は確認できませんでした。埼玉県議会の委員会（令和5年10月）でも、提案議員が「児童の放置自体を全般的に禁止する国の法令や地方公共団体の条例は存在しない」と答弁しています。ただし、児童虐待防止法は「長時間の放置」など保護者としての監護を著しく怠ることを児童虐待（ネグレクト）としています。',
  },
  {
    q: '埼玉県の「小学3年生以下の留守番禁止」はどうなりましたか？',
    a: '令和5年10月4日に提出された「埼玉県虐待禁止条例の一部を改正する条例」（議第25号）は、委員会で原案可決された後、撤回請求が出され本会議で撤回が承認されました。改正案は、小学3年生までの児童を放置しない義務、小学4〜6年生には努力義務を課す内容でした。現在の埼玉県の条例に、この規定は入っていません。',
  },
  {
    q: '小学生の何年生くらいから学童をやめる子が多いですか？',
    a: 'こども家庭庁の令和7年5月1日現在の調査では、放課後児童クラブの登録児童数は小学1年生456,418人に対し、4年生198,714人、6年生52,553人で、小学1〜3年生が全体の約78％を占めています。ただし、これは学童に登録している人数で、学童をやめた子が一人で留守番をしているかどうかは調査では分かりません。',
  },
  {
    q: '留守番中に来客や電話があったらどうさせればよいですか？',
    a: '警視庁は、子どもが留守番をするときは玄関・窓の鍵を必ずしめる、ドアチェーンを閉めておく、誰かが訪ねてきても出ない、電話が鳴っても応答しないよう指導することを呼びかけています。埼玉県も、大人がいないことを知らない人に言わないよう呼びかけています。',
  },
  {
    q: '留守番の時間に火事が起きないか心配です。',
    a: '東京消防庁によると、平成30年から令和4年までに12歳以下の子どもの火遊びに起因する火災が87件発生し、年齢別では10歳が28件と最も多く、6歳以上では15時台から16時台に多く発生しています。ライターやマッチを子どもの手の届くところに置かないこと、子どもだけで火を使わせないことを家庭で決めておくことをおすすめします。',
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

export default function RusubanNansaiKaraPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '子どもの留守番は何歳から？', datePublished: '2026-12-02', dateModified: '2026-12-02', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '子どもの留守番は何歳から' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">留守番</span>
            <span className="tag-pill bg-orange text-white">防犯</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どもの留守番は何歳から？法律の定めと公的データ、家庭で決めておくこと</h1>
          <p className="text-g600 text-lg">留守番の年齢に関する法律・条例の状況、学童の学年別の登録児童数、警察・消防の注意点を、法令と官公庁の資料で確認しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：年齢を定めた法律はなく、時間の長さ・時間帯・約束事で判断します</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>法律</strong>：留守番をさせてよい年齢を定めた国の法律は確認できませんでした。一方で、児童虐待防止法は「長時間の放置」をネグレクトに含めています。</li>
              <li>・<strong>データ</strong>：学童（放課後児童クラブ）の登録児童数は小学4年生で1年生の半分以下になります（令和7年5月1日現在）。</li>
              <li>・<strong>約束事</strong>：警視庁は、鍵・ドアチェーンをしめる、来客に出ない、電話に応答しないことを呼びかけています。</li>
            </ul>
            <p className="text-xs text-g400 mt-2">「何歳なら大丈夫」という公的な目安は見つかりませんでした。下記は資料の事実と、それをもとにした当サイトの整理です。</p>
          </div>

          <h2 className="section-title">法律・条例ではどう決まっているか</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>法令・資料</th>
                  <th className={th}>内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">児童虐待防止法 第2条第3号</td>
                  <td className={td}>「児童の心身の正常な発達を妨げるような著しい減食又は長時間の放置…その他の保護者としての監護を著しく怠ること」を児童虐待としています。年齢や時間の具体的な基準は書かれていません。</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">こども家庭庁「子ども虐待対応の手引き」</td>
                  <td className={td}>ネグレクトの例に「乳幼児を家に残したまま外出する」を挙げ、「親の仕事のため小学生の子どもが夜間家に一人でいる」状態も、子どもの状態が心配であればネグレクトと捉えて支援を検討する必要があるとしています。</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">埼玉県 条例改正案（議第25号・令和5年）</td>
                  <td className={td}>小学3年生までの児童を放置しない義務、小学4〜6年生には努力義務を課す案でした。委員会で原案可決後、撤回請求が出され本会議で撤回が承認されました。</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">埼玉県議会 委員会での答弁</td>
                  <td className={td}>提案議員が「児童の放置自体を全般的に禁止する国の法令や地方公共団体の条例は存在しない」と答弁しています。</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={GYAKUTAI} target="_blank" rel="noopener noreferrer" className={a}>児童虐待の防止等に関する法律（e-Gov法令検索）</a>、<a href={CFA_TEBIKI} target="_blank" rel="noopener noreferrer" className={a}>こども家庭庁「子ども虐待対応の手引き（令和6年3月改正版）」</a> PDF 17頁・305頁、<a href={SAITAMA_IINKAI} target="_blank" rel="noopener noreferrer" className={a}>埼玉県議会 令和5年9月定例会 福祉保健医療委員会の概要（令和5年10月6日）</a> 11頁、<a href={SAITAMA_GIAN} target="_blank" rel="noopener noreferrer" className={a}>埼玉県議会 令和5年9月定例会 議案</a>、<a href={SAITAMA_DAYORI} target="_blank" rel="noopener noreferrer" className={a}>埼玉県議会だより175号</a>（{CHECKED}）
          </p>

          <h2 className="section-title">学童（放課後児童クラブ）の学年別登録児童数</h2>
          <p className="text-sm text-g700 mb-3">
            学童を利用しなくなる時期は、留守番を始める時期を考える一つの手がかりになります。こども家庭庁の調査では、登録児童数は学年が上がるにつれて減り、待機児童数は小学4年生が最も多くなっています。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>学年</th>
                  <th className={th}>登録児童数</th>
                  <th className={th}>割合</th>
                  <th className={th}>待機児童数</th>
                </tr>
              </thead>
              <tbody>
                {grade.map((r) => (
                  <tr key={r.g} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{r.g}</td>
                    <td className={td}>{r.n}</td>
                    <td className={td}>{r.p}</td>
                    <td className={td}>{r.w}</td>
                  </tr>
                ))}
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">合計</td>
                  <td className={td}>1,570,645人</td>
                  <td className={td}>-</td>
                  <td className={td}>16,330人</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-3">
            出典：<a href={CLUB_R7} target="_blank" rel="noopener noreferrer" className={a}>こども家庭庁「令和７年 放課後児童健全育成事業（放課後児童クラブ）の実施状況（令和７年５月１日現在）」</a> 1頁・表6（{CHECKED}）。令和8年5月1日現在の速報値は、登録児童数1,602,037人・待機児童数14,713人です（<a href={CLUB_R8} target="_blank" rel="noopener noreferrer" className={a}>同 速報値</a>・確報値は12月下旬に公表予定とされています）。
          </p>
          <p className="text-sm text-g700 mb-8">
            学童の対象は、児童福祉法第6条の3第2項で「小学校に就学している児童であつて、その保護者が労働等により昼間家庭にいないもの」とされており、平成27年度から小学6年生まで対象であることが明確化されています（<a href={JIFUKU} target="_blank" rel="noopener noreferrer" className={a}>児童福祉法</a>）。高学年の登録が少ない理由は調査で示されておらず、学童をやめた子が一人で留守番をしているかどうかも分かりません。
          </p>

          <h2 className="section-title">放課後をどこで過ごしているか（小学3年生）</h2>
          <p className="text-sm text-g700 mb-3">
            厚生労働省「第9回21世紀出生児縦断調査」（平成22年出生児・小学3年生）では、放課後を過ごす場所は「自宅」が77.2％と最も高く、「習い事、スポーツクラブ、学習塾等」40.7％、「公園」34.6％、「学童保育」26.3％でした（複数回答）。「自宅」には大人と一緒にいる場合も含まれ、一人で留守番をしている割合ではありません。子どもが一人で留守番をする割合を直接示した公的な調査は、確認した範囲では見つかりませんでした。
          </p>
          <p className="text-xs text-g400 mb-8">出典：<a href={MHLW_9} target="_blank" rel="noopener noreferrer" className={a}>厚生労働省「第9回21世紀出生児縦断調査（平成22年出生児）の概況」</a> 4頁（{CHECKED}）</p>

          <h2 className="section-title">警察・消防が呼びかけている留守番の約束事</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>機関</th>
                  <th className={th}>呼びかけの内容（要約）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">警視庁</td>
                  <td className={td}>玄関ドア・窓の鍵は必ずしめる／ドアチェーンがある場合は閉めておく／誰かが訪ねてきても出ない／電話が鳴っても応答しないよう指導する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">埼玉県（防犯・交通安全課）</td>
                  <td className={td}>一人で留守番をする時は玄関や窓の鍵を必ずかけ、大人がいないことを知らない人に言わない／家に誰もいなくても「ただいま」と言いながら入る／インターホンで相手を確認し、知らない人なら玄関を開けない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">東京消防庁</td>
                  <td className={td}>幼い子どもだけを残して外出しない。12歳以下の子どもの火遊びに起因する火災は平成30年〜令和4年で87件、年齢別では10歳が28件と最多、6歳以上では15時台〜16時台に多く発生</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={KEISHICHO} target="_blank" rel="noopener noreferrer" className={a}>警視庁「防犯チェックポイント」</a>、<a href={SAITAMA_BOHAN} target="_blank" rel="noopener noreferrer" className={a}>埼玉県「子供をねらった不審者対策」</a>、<a href={TFD} target="_blank" rel="noopener noreferrer" className={a}>東京消防庁「日常生活における火災や事故を防止しよう」</a>（{CHECKED}）。埼玉県のページでは、子どもへの声かけ事案は約4割が15時から17時の下校時間帯に発生し、約6割が子どもが一人でいる時に発生しているとしています。
          </p>

          <h2 className="section-title">始める前に家庭で決めておくこと（当サイトの整理）</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>時間と時間帯</strong>：最初は短い時間・明るい時間帯から始めます。手引きが「夜間家に一人でいる」状態に触れている点も踏まえ、夜の留守番は慎重に判断します。</li>
            <li>・<strong>来客・電話への対応</strong>：警視庁の呼びかけどおり、来客に出ない・電話に出ないことを約束し、保護者からの連絡方法だけを別に決めておきます。</li>
            <li>・<strong>火と危険物</strong>：ライター・マッチを手の届く所に置かず、子どもだけで火を使わないことを決めます。</li>
            <li>・<strong>鍵の扱い</strong>：鍵を外から見える所に付けない、家に入る前に周りを確認するなど、<Link href="/knowledge/kodomo-kagi-motasekata/" className={a}>子どもに鍵を持たせるときの注意</Link>もあわせて確認します。</li>
            <li>・<strong>困ったときの連絡先</strong>：保護者・祖父母などの連絡先を、<Link href="/knowledge/kinkyu-renrakusaki-card/" className={a}>緊急連絡先カード</Link>などで子どもが見られるようにしておきます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">上記は警視庁・埼玉県・東京消防庁・こども家庭庁の資料をもとに当サイトで整理したもので、年齢の基準を示すものではありません（{CHECKED}）。</p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              子ども用GPS端末やキッズケータイには、家や学校に着いたことを保護者に知らせる機能があるものもあります。帰宅の確認に使う場合は「<Link href="/knowledge/geofence/" className={a}>エリア通知（ジオフェンス）の使い方</Link>」や「<Link href="/knowledge/after-school/" className={a}>学童・放課後の見守り</Link>」をご覧ください。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の法令・こども家庭庁・厚生労働省・埼玉県・警視庁・東京消防庁の資料（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/walking-alone/" className="btn-primary">一人歩きはいつから</Link>
              <Link href="/knowledge/after-school/" className="btn-accent">学童・放課後の見守り</Link>
              <Link href="/knowledge/ikanoosushi/" className="btn-primary">いかのおすし</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
