import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "ながらスマホの危険性と罰則｜自転車の死亡・重傷事故は19歳以下が55.3％・歩きスマホの条例と家庭のルール【2026年12月】",
  description:
    "ながらスマホの罰則は、歩行中と自転車の運転中で異なります。自転車のながらスマホによる死亡・重傷事故は19歳以下が55.3％です。警察庁と東京消防庁の統計、反則金12,000円の対象年齢、歩きスマホの条例、家庭のルールをまとめました。",
  keywords: ["ながらスマホ", "歩きスマホ", "ながらスマホ 自転車 罰則", "ながらスマホ 子供"],
};

const CHECKED = '2026年12月22日確認';

const faqData = [
  {
    q: "歩きスマホは法律違反ですか？",
    a: "道路交通法に、歩行者が画面を見ることだけを直接禁じた規定は見当たりません。大和市や足立区など、条例で禁止している自治体はあります。法律で禁止されていない場所でも、事故や他の人のけがにつながるおそれがあります。",
  },
  {
    q: "自転車を止めているときにスマホを見るのは違反ですか？",
    a: "道路交通法の規定は、自転車が停止しているときを除いています。見る場合は、通行の妨げにならない安全な場所で完全に止まってからにしてください。",
  },
  {
    q: "中学生が自転車でながらスマホをすると反則金を払いますか？",
    a: "反則金の対象は16歳以上のため、15歳以下の中学生は対象外です。ただし、禁止されている行為であることは変わらず、事故を起こせば責任を問われることがあります。",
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

export default function NagaraSmartphonePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ながらスマホの危険性", datePublished: '2026-12-22', dateModified: '2026-12-22', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "ながらスマホの危険性" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">交通安全</span>
            <span className="tag-pill bg-orange text-white">小中高生</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ながらスマホの危険性と罰則：子どもに教えたい歩行中・自転車のルール</h1>
          <p className="text-g600 text-lg">歩きスマホと自転車のながらスマホについて、事故の統計と罰則、家庭で決めたいルールをまとめました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">自転車では法律で禁止。歩行中も事故が続いており「見るときは止まる」が基本です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・自転車で走行中の画面の注視や手に持った通話は禁止で、16歳以上は反則金12,000円の対象です。</li>
              <li>・自転車のながらスマホによる死亡・重傷事故の55.3％は、運転者が19歳以下でした（令和2〜6年）。</li>
              <li>・東京消防庁の管内では、歩きスマホなどの事故で5年間に171人が救急搬送されています。</li>
            </ul>
          </div>

          <h2 className="section-title">ながらスマホとは：歩行中と運転中で扱いが違う</h2>
          <p className="text-sm text-g700 mb-3">ながらスマホは、歩く、自転車に乗る、車を運転するなど、別のことをしながらスマートフォンを使うことを指します。法律上の扱いは場面によって異なります。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">場面</th>
                  <th className="p-3 text-left border-b-2 border-blue">法律での扱い</th>
                  <th className="p-3 text-left border-b-2 border-blue">罰則など</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">歩行中（歩きスマホ）</td>
                  <td className="p-3 text-left text-g700">道路交通法に、歩行者の画面の注視だけを直接禁じた規定は見当たらない。禁止する条例を設けた自治体がある</td>
                  <td className="p-3 text-left text-g700">下の7つの単独条例のうち、当サイトで確認した4つ（大和市・足立区・荒川区・池田市）は罰則なし</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">自転車の運転中</td>
                  <td className="p-3 text-left text-g700">走行中に手で持って通話することと、画面を注視することが禁止（停止中を除く）</td>
                  <td className="p-3 text-left text-g700">6月以下の拘禁刑または10万円以下の罰金。反則金は12,000円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">自転車で交通の危険を生じさせた場合</td>
                  <td className="p-3 text-left text-g700">上と同じ違反で、事故などの危険を生じさせたもの</td>
                  <td className="p-3 text-left text-g700">1年以下の拘禁刑または30万円以下の罰金。反則金の対象外</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">自転車の反則金は2026年4月から始まった制度で、対象は16歳以上です。15歳以下でも禁止されている行為であることは変わりません。スマートフォンをホルダーに固定していても、走行中に画面を注視すれば違反になります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/traffic/keitai/info.html", "警察庁「やめよう！運転中のスマートフォン・携帯電話等使用」")}、{a("https://www.pref.nagano.lg.jp/police/anshin/koutsu/kouhoutirasi/documents/2601nagarasumaho.pdf", "警察庁・都道府県警察のリーフレット（長野県警察掲載・PDF）")}、{a("https://www.mext.go.jp/content/20261019_mxt_kyousei02_000052497_02.pdf", "文部科学省掲載の警察庁資料（2026年10月・PDF）")}、{a("https://www.rilg.or.jp/htdocs/img/reiki/049_taching_smartphone_on_walking.htm", "地方自治研究機構「歩きスマホ防止に関する条例」")}、{a("https://www.city.yamato.lg.jp/material/files/group/22/arukisumahokinnshi070604.pdf", "大和市（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">自転車のながらスマホ：事故の半数以上は19歳以下</h2>
          <p className="text-sm text-g700 mb-3">警察庁の資料では、令和2年から令和6年までの5年間に、自転車の運転者のながらスマホが要因となった死亡・重傷事故は114件ありました。年齢層別の内訳は次のとおりです。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">自転車の運転者の年齢</th>
                  <th className="p-3 text-left border-b-2 border-blue">件数</th>
                  <th className="p-3 text-left border-b-2 border-blue">割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">19歳以下</td>
                  <td className="p-3 text-left text-g700">63件</td>
                  <td className="p-3 text-left text-g700">55.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">20歳代</td>
                  <td className="p-3 text-left text-g700">22件</td>
                  <td className="p-3 text-left text-g700">19.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">30歳代</td>
                  <td className="p-3 text-left text-g700">14件</td>
                  <td className="p-3 text-left text-g700">12.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">40歳代</td>
                  <td className="p-3 text-left text-g700">9件</td>
                  <td className="p-3 text-left text-g700">7.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">50歳代</td>
                  <td className="p-3 text-left text-g700">1件</td>
                  <td className="p-3 text-left text-g700">0.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">60歳以上</td>
                  <td className="p-3 text-left text-g700">5件</td>
                  <td className="p-3 text-left text-g700">4.4％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">19歳以下の中の小学生・中学生・高校生の内訳は、この資料には載っていません。19歳以下以外の割合は、当サイトで件数から計算しました。</p>
          <p className="text-sm text-g700 mb-3">けがの程度を問わない事故の件数（自転車側の過失が重いもの）は、令和5年の139件が最も多く、令和6年は112件、令和7年は103件でした。令和7年の103件のうち90件は、通話ではなく画面を見る目的で使っていた事故です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pref.nagano.lg.jp/police/anshin/koutsu/kouhoutirasi/documents/2601nagarasumaho.pdf", "警察庁・都道府県警察のリーフレット（長野県警察掲載・PDF）")}、{a("https://www.npa.go.jp/bureau/traffic/keitai/info.html", "警察庁「やめよう！運転中のスマートフォン・携帯電話等使用」")}（{CHECKED}）</p>
          <h2 className="section-title">2秒間に進む距離</h2>
          <p className="text-sm text-g700 mb-3">警察庁は、2秒以上画面を見ると運転者が危険を感じるという点で、各種の研究報告が一致していると説明しています。2秒間に進む距離を速さごとに計算すると、次のようになります。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">乗り物と速さ</th>
                  <th className="p-3 text-left border-b-2 border-blue">2秒間に進む距離</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">自転車・時速15km</td>
                  <td className="p-3 text-left text-g700">約8.3m</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">自転車・時速20km</td>
                  <td className="p-3 text-left text-g700">約11.1m</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">自動車・時速60km</td>
                  <td className="p-3 text-left text-g700">約33.3m</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">自動車の値は警察庁、自転車の値は当サイトの計算です。通知を一度見るだけでも、その間は前を見ないまま車2台分ほどの距離を進むことになります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/traffic/keitai/info.html", "警察庁「やめよう！運転中のスマートフォン・携帯電話等使用」")}（{CHECKED}）</p>
          <h2 className="section-title">歩きスマホの事故：5年間で171人が救急搬送</h2>
          <p className="text-sm text-g700 mb-3">東京消防庁の管内では、令和3年から令和7年までの5年間に、歩きながらや自転車に乗りながらのスマホなどによる事故で171人が救急搬送されました。令和7年は43人（速報値）です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">事故の種類</th>
                  <th className="p-3 text-left border-b-2 border-blue">人数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ころぶ</td>
                  <td className="p-3 text-left text-g700">71人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">落ちる</td>
                  <td className="p-3 text-left text-g700">47人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ぶつかる</td>
                  <td className="p-3 text-left text-g700">46人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">そのほか（合計からの差）</td>
                  <td className="p-3 text-left text-g700">7人</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">年代では20歳代の31人が最も多く、子どもに集中しているわけではありません。ただし、10歳代の人がスマートフォンを見ながら駅のホームを歩き、線路に転落して腰にけがをした事例が紹介されています。入院が必要とされる中等症以上は36人でした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.tfd.metro.tokyo.lg.jp/lfe/topics/nichijou/mobile.html", "東京消防庁「歩きスマホ等に係る事故に注意！」")}（{CHECKED}）</p>
          <h2 className="section-title">歩きスマホを扱う条例がある自治体</h2>
          <p className="text-sm text-g700 mb-3">地方自治研究機構がまとめた、2025年11月1日時点で確認できる単独の条例は次の7つです。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">自治体</th>
                  <th className="p-3 text-left border-b-2 border-blue">施行日</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">神奈川県大和市</td>
                  <td className="p-3 text-left text-g700">2020年7月1日</td>
                  <td className="p-3 text-left text-g700">公共の場所での歩きスマホを禁止</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">東京都足立区</td>
                  <td className="p-3 text-left text-g700">2020年7月13日</td>
                  <td className="p-3 text-left text-g700">歩行中と自転車のながらスマホを禁止</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">東京都荒川区</td>
                  <td className="p-3 text-left text-g700">2021年1月1日</td>
                  <td className="p-3 text-left text-g700">歩行中と自転車のながらスマホを禁止</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">大阪府池田市</td>
                  <td className="p-3 text-left text-g700">2021年7月1日</td>
                  <td className="p-3 text-left text-g700">歩行中と自転車のながらスマホを禁止</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">東京都墨田区</td>
                  <td className="p-3 text-left text-g700">2022年10月1日</td>
                  <td className="p-3 text-left text-g700">禁止ではなく、事故防止の対策を定める</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">愛知県江南市</td>
                  <td className="p-3 text-left text-g700">2023年4月1日</td>
                  <td className="p-3 text-left text-g700">公共の場所での歩きスマホを禁止</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">東京都葛飾区</td>
                  <td className="p-3 text-left text-g700">2024年1月1日</td>
                  <td className="p-3 text-left text-g700">公共の場所での歩きスマホを禁止（特別の事情がある場合を除く）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">このほか、京都府や三重県などのように、交通安全に関する条例の中で歩きスマホに触れている自治体もあります。大和市は、罰則を設けず、啓発を続けることで定着を目指すと説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.rilg.or.jp/htdocs/img/reiki/049_taching_smartphone_on_walking.htm", "地方自治研究機構「歩きスマホ防止に関する条例」")}、{a("https://www.city.yamato.lg.jp/material/files/group/22/arukisumahokinnshi070604.pdf", "大和市（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">家庭で決めておきたいルール</h2>
          <p className="text-sm text-g700 mb-3">以下は、上の資料をもとに当サイトがまとめた項目です。</p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. <strong>見るときは止まる</strong>：歩道の端や建物のそばなど、通行の妨げにならない場所で立ち止まってから画面を見ます。</li>
            <li>2. <strong>自転車ではしまう</strong>：乗る前にスマートフォンをかばんに入れ、通知音が鳴らない設定にします。</li>
            <li>3. <strong>地図は出発前に確認する</strong>：迷ったら自転車を降り、安全な場所で見直します。</li>
            <li>4. <strong>保護者は移動中に返信を求めない</strong>：登下校の時間に「すぐ返事をして」と連絡すると、歩きスマホの原因になります。</li>
            <li>5. <strong>居場所の確認は画面操作のいらない方法にする</strong>：見守りGPSなど、子どもが操作しなくても保護者が位置を確認できる方法もあります。</li>
          </ol>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.npa.go.jp/bureau/traffic/keitai/info.html", "警察庁「やめよう！運転中のスマートフォン・携帯電話等使用」")}、{a("https://www.mext.go.jp/content/20261019_mxt_kyousei02_000052497_02.pdf", "文部科学省掲載の警察庁資料（2026年10月・PDF）")}、{a("https://www.rilg.or.jp/htdocs/img/reiki/049_taching_smartphone_on_walking.htm", "地方自治研究機構「歩きスマホ防止に関する条例」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-tobidashi/" className="btn-primary">子どもの飛び出し事故</Link>
              <Link href="/knowledge/shogakusei-kotsujiko-tokei/" className="btn-accent">小学生の交通事故の統計</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-primary">子どものスマホのルール</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
