import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { MimamorumeAffText } from '@/components/AffiliateMimamorume';

// 2026年12月24日に株式会社ミマモルメの公式サイト（https://www.hanshin-anshin.jp/ の gps2・gps_hikaku・gps・gps/payments・mimamorume・company）、
// 公式オンラインストアのGPS2ページ（https://mimamorume-store.jp/pages/gps-lp）、公式FAQ（helpfeel）を開いて確認した内容のみを掲載
const CHECKED = '2026年12月24日';
// 解約・新入学特典・充電・保証・行動履歴：2026年12月29日に公式FAQ（helpfeel）・GPS会員規約（2026年11月20日施行）・スペックページを開いて確認
const FAQ_CHECKED = '2026年12月29日';
const FAQ_URL = 'https://helpfeel.com/mimamorume-faq/';
const OFFICIAL = 'https://www.hanshin-anshin.jp/gps2/';
const STORE = 'https://mimamorume-store.jp/pages/gps-lp';
// 口コミ節：2026年12月14日に App Store の公開データ（iTunes Search API・カスタマーレビューRSS）を取得して当サイトで集計
const APP_CHECKED = '2026年12月14日';
const APP_URL = 'https://apps.apple.com/jp/app/id1077120198';

export const metadata: Metadata = {
  title: 'ミマモルメGPS2のレビュー【2026年12月】月額638円・電池1か月以上・登下校ミマモルメとの違いを公式情報で解説',
  description:
    'ミマモルメGPS2（株式会社ミマモルメ・阪神電鉄グループ）を公式サイトで確認しました。初期登録料6,380円（本体代含む）・月額638円（登下校ミマモルメ等の契約者は528円）、電池1か月以上（条件付き）・約50gです。2年総額と登下校ミマモルメとの違いを整理しています（2026年12月24日 公式確認）。',
};

const faqData = [
  { q: 'ミマモルメGPS2の料金はいくらですか？', a: '初期登録料（本体代含む・申込時のみ）6,380円と、月あたり利用料638円です（税込）。登下校ミマモルメ・まちなかミマモルメを契約している方は、月額528円になります。登下校ミマモルメ等を途中で解約すると、次回の請求から割引は適用されません（2026年12月24日 公式確認）。' },
  { q: '2年間使うと総額はいくらですか？', a: '当サイトの料金比較と同じ計算式（本体・初期費用＋月額×24か月）では、6,380円＋638円×24か月＝21,692円です。登下校ミマモルメ等の契約者は6,380円＋528円×24か月＝19,052円です（登下校ミマモルメ自体の利用料は含みません）。' },
  { q: '電池はどれくらい持ちますか？', a: '公式の仕様では、1回の充電で1か月以上です。ただし「おすすめモード」で1日の総移動時間が約3時間の場合の値で、環境や持ち方によって変動すると注記されています。従来モデル（ミマモルメGPS・約10日）と比べて持ち時間は約3倍です。' },
  { q: 'リアルタイムで位置を追えますか？', a: '公式サイトには「位置情報の変化をカーナビゲーションのようにリアルタイムで自動的に捉え、地図上に表示することはできません」と記載されています。位置の検知間隔は3段階（頻度優先 約2〜3分／おすすめ 約3〜5分／バランス 約10〜15分）から選びます。' },
  { q: '登下校ミマモルメとは何が違いますか？', a: '登下校ミマモルメは、ランドセルに入れたICタグが校門のセンサーを通過したときに通知するサービスで、お子さまの学校が導入校である必要があります。ミマモルメGPS2は学校に関係なく申し込めるGPS端末で、学校外の現在地や移動履歴を確認できます。公式サイトでは2つの併用を案内しています。' },
  { q: '最低利用期間や解約金はありますか？', a: '公式オンラインストアのよくある質問では、契約期間の縛りや解約時の違約金はないと案内されています。一括お支払いコースの場合は、残りの利用料金から返金手数料1,100円（税込）を差し引いて返金されます（2026年12月24日 公式確認）。' },
  { q: 'ミマモルメGPS2を解約するにはどうすればよいですか？', a: '保護者のマイページから手続きします。公式FAQでは、最短の解約日は手続きをした月の翌月末とされています。例外は3月で、3月25日までに手続きをすれば3月末で解約できます。端末を返却しただけでは解約になりません。卒業しても自動では解約されないため、続けない場合は手続きが必要です（2026年12月29日 公式確認）。' },
  { q: '新入生はミマモルメGPS2を割引で申し込めますか？', a: '2027年4月に入学する新入生には、初期登録料の値引きがあります。通常6,380円のところ、2027年4月1日時点で登下校メールサービスを利用していれば880円、利用していなければ4,180円です（税込）。対象は2026年9月1日〜2027年5月21日に新規で申し込んだ場合で、特典の内容は学校ごとに異なると案内されています（2026年12月29日 公式確認）。' },
  { q: 'ミマモルメGPSの口コミ・評判はどうですか？', a: 'App Store のアプリ「ミマモルメ」は評価4.3（26,841件）です。ただし、このアプリは登下校ミマモルメ（ICタグ）と共通のため、GPSの評価だけを表す数字ではありません。公開されている最新のレビュー413件のうち、GPS・位置情報に触れた64件を当サイトで分類したところ、位置のずれ・精度に触れたものが28件、更新や表示が遅い・止まるが19件、アプリの起動・動作が重いが10件で、★1〜2が49件でした。安心・便利といった好意的な内容は10件です（2026年12月14日取得）。端末の機種はレビューから判別できません。' },
  { q: 'どのスマートフォンで使えますか？', a: '公式オンラインストアのよくある質問では、アプリ「ミマモルメ」の対応OSはiOS 11以上・Android 8.0以上で、通信キャリアは問わないと案内されています。契約者が許可した家族であれば、何名でもアプリにGPS端末を登録できます。' },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
};

export default function MimamorumeGpsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "ミマモルメGPS2のレビュー", "datePublished": "2026-12-02", "dateModified": "2026-12-29", "author": {"@type": "Organization", "name": "子供見守りGPS最新情報 編集部", "url": "https://gps-kodomo.com/"}, "publisher": {"@type": "Organization", "name": "子供見守りGPS最新情報"}}) }} />
      <Breadcrumb items={[{ name: 'GPS端末レビュー', href: '/review/' }, { name: 'ミマモルメGPS2' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">阪神電鉄グループ</span>
            <span className="tag-pill bg-orange text-white">電池1か月以上</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">
            ミマモルメGPS2のレビュー｜料金・電池持ち・登下校ミマモルメとの併用
          </h1>
          <p className="text-g600 text-lg">株式会社ミマモルメ運営 | 月額638円（登下校ミマモルメ等の契約者は528円） | 家族は何名でも登録可</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          {/* 結論box */}
          <div className="rounded-2xl border-l-4 border-blue bg-blue-light/40 p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">登下校ミマモルメの導入校に通うご家庭は月額528円で使える、電池持ちを重視したGPS端末です（{CHECKED} 公式確認）</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>料金</strong>：初期登録料<strong>6,380円</strong>（本体代含む）＋月額<strong>638円</strong>。登下校ミマモルメ・まちなかミマモルメの契約者は<strong>月額528円</strong>です。</li>
              <li>・<strong>新入生の値引き</strong>：2027年4月に入学するお子さまは、2027年5月21日までの申込で初期登録料が<strong>880円または4,180円</strong>になります（<a href="#campaign" className="text-blue underline">条件</a>・{FAQ_CHECKED} 公式確認）。</li>
              <li>・<strong>電池</strong>：1回の充電で<strong>1か月以上</strong>（おすすめモード・1日の総移動時間約3時間の場合）。約50g・50×50×16.5mmです。</li>
              <li>・<strong>機能</strong>：現在地・移動履歴・通知場所への到着通知・電池残量通知。お子さまが端末のボタンを長押しすると保護者のアプリに通知が届きます。<strong>通話・メッセージ機能は公式の機能一覧に記載がありません</strong>。</li>
              <li>・<strong>注意点</strong>：位置をカーナビのようにリアルタイムで追う表示はできないと公式に記載されています。ACアダプターは付属しません。</li>
            </ul>
            <p className="text-xs text-g500 mt-3">出典：<a href={OFFICIAL} target="_blank" rel="noopener noreferrer nofollow" className="text-blue underline">株式会社ミマモルメ「ミマモルメGPS2」</a>・<a href="https://www.hanshin-anshin.jp/gps_hikaku/" target="_blank" rel="noopener noreferrer nofollow" className="text-blue underline">仕様を比較する</a>（{CHECKED}確認）。<Link href="/compare/price/" className="text-blue underline">他機種との料金比較はこちら</Link></p>
            <div className="mt-4"><MimamorumeAffText /></div>
            <div className="mt-4">
              <a href={OFFICIAL} target="_blank" rel="noopener noreferrer nofollow" className="btn-accent">公式サイトで料金・仕様を確認する</a>
            </div>
          </div>

          <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 mb-6 text-sm text-gray-700">
            <strong>【お知らせ・{CHECKED} 公式確認】</strong>株式会社ミマモルメは、2026年10月7日から「登下校メールサービス（白色のビーコンタグ）」と「まちなかミマモルメ」で通過情報が通知されない障害が発生したと告知しています。原因はサーバーへの不正アクセスとランサムウェア攻撃で、2026年10月31日に仮復旧し、一部の受信器・機能を除いて通知が再開されています。2026年12月1日の追記では、攻撃を受けたサーバーの情報（タグ固有番号・受信機ID・受信時刻・電池残量）の外部流出は確認されなかったとしています。告知の対象サービスにGPSサービスは記載されていません。また、2026年8月21日付で「改札ミマモルメ」のサービス終了が告知されています。最新の状況は<a href="https://www.hanshin-anshin.jp/" target="_blank" rel="noopener noreferrer nofollow" className="underline text-blue-600">公式サイト</a>のお知らせでご確認ください。
          </div>

          <h2 className="section-title">ミマモルメGPS2とは</h2>
          <p className="text-g600 mb-6">
            ミマモルメGPS2は、阪神電気鉄道株式会社の100%子会社である株式会社ミマモルメ（大阪市福島区）が提供するGPS端末です。
            ランドセルやかばんに入れて持ち歩き、保護者はアプリ「ミマモルメ」で現在地や移動履歴を確認します。
            同社は校門のセンサーでICタグを検知する「登下校ミマモルメ」も運営しており、公式トップでは全国2,000校・30万人の家庭で利用されていると案内しています。
            従来モデルの「ミマモルメGPS」は、申込サイトからの新規受付を終了しています（{CHECKED} 公式確認）。
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="card-hover p-5">
              <h3 className="font-bold text-blue mb-3">基本スペック</h3>
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ['運営会社', '株式会社ミマモルメ（阪神電気鉄道 100%出資）'],
                    ['初期登録料', '6,380円（税込・本体代含む・申込時のみ）'],
                    ['月額料金', '638円（登下校ミマモルメ等の契約者は528円）'],
                    ['バッテリー', '1か月以上（おすすめモード・1日の総移動時間約3時間の場合）'],
                    ['サイズ・重さ', '50×50×16.5mm・約50g'],
                    ['検索モード', '頻度優先 約2〜3分／おすすめ 約3〜5分／バランス 約10〜15分間隔'],
                    ['対応衛星', 'GPS・QZSS（みちびき）・BeiDou・Galileo・SBAS'],
                    ['測位補助', 'Wi-Fi・携帯基地局・A-GPS'],
                    ['センサー', '加速度・ジャイロ'],
                    ['防水', '生活防水'],
                    ['充電', 'USB Type-C（ACアダプターは別途・推奨5V/2A）'],
                    ['通話・メッセージ', '公式の機能一覧に記載なし（端末ボタンの長押しで保護者に通知）'],
                  ].map(([k, v]) => (
                    <tr key={k} className="border-b border-g100">
                      <td className="py-2 font-semibold text-g700 w-1/3">{k}</td>
                      <td className="py-2 text-g600">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="card-hover p-5">
              <h3 className="font-bold text-blue mb-3">新旧モデルの違い（公式の比較表）</h3>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-g100"><th className="py-2 text-left text-g700"></th><th className="py-2 text-left text-g700">GPS2（現行）</th><th className="py-2 text-left text-g700">GPS（旧型）</th></tr>
                </thead>
                <tbody>
                  {[
                    ['電池', '1か月以上', '約10日'],
                    ['サイズ', '50×50×16.5mm', '38×57×15mm'],
                    ['重さ', '50g', '34g'],
                    ['検索モード', '3段階', '4段階＋手動検索'],
                    ['新規申込', '受付中', '申込サイトでは終了'],
                  ].map(([k, a, b]) => (
                    <tr key={k} className="border-b border-g100">
                      <td className="py-2 font-semibold text-g700">{k}</td>
                      <td className="py-2 text-g600">{a}</td>
                      <td className="py-2 text-g600">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-xs text-g500 mt-2">GPS2は旧型より16g重くなった代わりに、電池持ちが約3倍になっています。旧型の手動検索とエコモード（約60分間隔）はGPS2にはありません。</p>
            </div>
          </div>

          <h2 className="section-title">料金と2年間の総額</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="py-3 px-3 text-left font-bold text-g800">契約の状況</th>
                  <th className="py-3 px-3 text-right font-bold text-g800">初期登録料（本体代含む）</th>
                  <th className="py-3 px-3 text-right font-bold text-g800">月額</th>
                  <th className="py-3 px-3 text-right font-bold text-g800">1年目</th>
                  <th className="py-3 px-3 text-right font-bold text-g800">2年総額</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-g100">
                  <td className="py-3 px-3 font-semibold text-g700">GPS2のみ</td>
                  <td className="py-3 px-3 text-right text-g600">6,380円</td>
                  <td className="py-3 px-3 text-right text-g600">638円</td>
                  <td className="py-3 px-3 text-right text-g600">14,036円</td>
                  <td className="py-3 px-3 text-right text-g600">21,692円</td>
                </tr>
                <tr className="border-b border-g100">
                  <td className="py-3 px-3 font-semibold text-g700">登下校ミマモルメ・まちなかミマモルメの契約者</td>
                  <td className="py-3 px-3 text-right text-g600">6,380円</td>
                  <td className="py-3 px-3 text-right text-g600">528円</td>
                  <td className="py-3 px-3 text-right text-g600">12,716円</td>
                  <td className="py-3 px-3 text-right text-g600">19,052円</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g500 mb-4">※ 税込。1年目＝初期登録料＋月額×12か月、2年総額＝初期登録料＋月額×24か月で当サイトが計算しました（<Link href="/compare/price/" className="text-blue underline">料金比較</Link>と同じ計算式）。登下校ミマモルメ等の利用料は含みません。支払い方法はクレジットカードまたは口座振替です。登下校ミマモルメ等を利用中の場合、支払い方法と月払い・年払いのコースはそちらに統一されます。公式オンラインストアでは、本体の送料は無料・注文後5営業日程度で発送と表示されています（{CHECKED} 公式確認）。公式サイトから申し込む場合の発送の目安は、公式FAQで約2〜3週間とされています（{FAQ_CHECKED}確認）。</p>
          <p className="text-g600 mb-4 text-sm">
            登下校ミマモルメの導入校に通い、すでに登下校メールを契約しているご家庭では、月額が110円安くなり、2年間で2,640円の差になります。
            登下校ミマモルメ（保護者が直接契約する場合）の料金は、初期登録料2,620円と、一括払いの場合は年5,280円（440円×12か月）、毎月払いの場合は月515円です（{CHECKED} 公式確認）。
          </p>
          <h3 className="font-bold text-g800 mb-2" id="campaign">2027年度の新入生・進学する方の初期登録料の値引き</h3>
          <p className="text-g600 mb-3 text-sm">
            2027年4月に入学する新入生が、2026年9月1日〜2027年5月21日にGPS2を新規で申し込むと、初期登録料が値引きされます。金額は、2027年4月1日時点で登下校メールサービスを利用しているかどうかで変わります。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="py-3 px-3 text-left font-bold text-g800">登下校メールの利用</th>
                  <th className="py-3 px-3 text-right font-bold text-g800">初期登録料</th>
                  <th className="py-3 px-3 text-right font-bold text-g800">月額</th>
                  <th className="py-3 px-3 text-right font-bold text-g800">2年総額</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-g100">
                  <td className="py-3 px-3 font-semibold text-g700">あり</td>
                  <td className="py-3 px-3 text-right text-g600">880円（5,500円引き）</td>
                  <td className="py-3 px-3 text-right text-g600">528円</td>
                  <td className="py-3 px-3 text-right text-g600">13,552円</td>
                </tr>
                <tr className="border-b border-g100">
                  <td className="py-3 px-3 font-semibold text-g700">なし</td>
                  <td className="py-3 px-3 text-right text-g600">4,180円（2,200円引き）</td>
                  <td className="py-3 px-3 text-right text-g600">638円</td>
                  <td className="py-3 px-3 text-right text-g600">19,492円</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g500 mb-6">※ 税込。2年総額は上の表と同じ計算式で当サイトが計算しました（登下校メールの利用料は含みません）。申込の時期によっては先に高いほうの金額で請求され、差額は後日返金されます（公式の返金予定は2027年6月末）。小学6年生・中学3年生で進学手続きをする方にも同額の値引きがあり、進学手続きの期限は2027年3月25日です。特典の内容は学校ごとに異なるため、学校から配布される案内資料もご確認ください。出典：<a href={FAQ_URL} target="_blank" rel="noopener noreferrer nofollow" className="text-blue underline">ミマモルメ公式FAQ</a>「【2027年度】新入学・進学キャンペーンについて」（{FAQ_CHECKED}確認）。</p>
          {/* ASP: A8 s00000027044001 承認後に設置 */}
          <div className="text-center mb-8">
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer nofollow" className="btn-accent">公式サイトで申込方法を確認する</a>
          </div>

          <h2 className="section-title" id="cancel">解約の方法と締め日</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>手続きの場所</strong>：保護者のマイページです。端末を返却しただけでは解約になりません</li>
            <li>・<strong>解約日</strong>：最短で、手続きをした月の<strong>翌月末</strong>です。当月末での解約はできません</li>
            <li>・<strong>3月の例外</strong>：<strong>3月25日まで</strong>に手続きをすれば、3月末で解約できます。3月25日を過ぎると最短で4月末になり、次年度の利用料がかかります</li>
            <li>・<strong>更新</strong>：契約の有効期間は3月31日までで、申し出がなければ1年ごとに自動で更新されます。卒業しても自動では解約されません</li>
            <li>・<strong>返金</strong>：一括払いの場合は、残りの利用料から端末1台につき1,100円（税込）を差し引いて返金されます</li>
            <li>・<strong>登下校メールだけを解約した場合</strong>：GPSの契約は続き、月額は528円から638円に変わります</li>
          </ul>
          <p className="text-xs text-g500 mb-8">出典：<a href={FAQ_URL} target="_blank" rel="noopener noreferrer nofollow" className="text-blue underline">ミマモルメ公式FAQ</a>「有料サービスの解約」「卒業・進学時のGPSサービスについて」、<a href="https://www.hanshin-anshin.jp/agreement/" target="_blank" rel="noopener noreferrer nofollow" className="text-blue underline">GPS利用規約</a>（2026年11月20日施行）（{FAQ_CHECKED}確認）。</p>

          <h2 className="section-title" id="battery">電池・充電と故障時の扱い</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>残量の通知</strong>：アプリで「バッテリー低下通知」をオンにすると、残量25%と15%の2段階で通知が届きます。設定はアプリごとのため、家族それぞれのスマートフォンで必要です</li>
            <li>・<strong>充電器</strong>：推奨は出力5V/2AのACアダプターと、Type-AからType-Cへのケーブルです。USB Power Delivery（急速充電）には対応していません。パソコンやたこ足配線からの充電では、満充電にならない場合があるとされています</li>
            <li>・<strong>買い替えの目安</strong>：電池の劣化を考慮し、2〜3年に一度の買い替えが勧められています。電池の劣化による交換は保証の対象外で、再購入が必要です</li>
            <li>・<strong>保証</strong>：購入から1年以内の自然故障は無償で交換されます。落下・水没・紛失・破損は対象外です。雨で多少濡れる程度は問題ないものの、水没させると故障すると案内されています</li>
            <li>・<strong>移動履歴</strong>：当日を含む直近8日分が残ります</li>
          </ul>
          <p className="text-xs text-g500 mb-8">出典：<a href={FAQ_URL} target="_blank" rel="noopener noreferrer nofollow" className="text-blue underline">ミマモルメ公式FAQ</a>「ミマモルメGPSの電池残量の確認方法」「ミマモルメGPS２故障切り分け」「ミマモルメGPSの買い替えの目安」「GPS端末の紛失・水没・破損」、公式サイト「スペック・GPS機能」（{FAQ_CHECKED}確認）。</p>

          <h2 className="section-title">GPS2と登下校ミマモルメ（ICタグ）の違い</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="py-3 px-3 text-left font-bold text-g800">項目</th>
                  <th className="py-3 px-3 text-left font-bold text-g800">ミマモルメGPS2</th>
                  <th className="py-3 px-3 text-left font-bold text-g800">登下校ミマモルメ</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['わかること', '現在地・移動履歴・登録した場所への到着', '校門を通過した時刻（登校・下校）'],
                  ['しくみ', 'GPS等で端末が位置を測る', '校門のセンサーがランドセル内のICタグを検知'],
                  ['申込の条件', 'なし（学校に関係なく申込可）', 'お子さまの学校が導入校であること'],
                  ['充電', '必要（1か月以上・条件付き）', '不要（6年間使えると記載）'],
                  ['大きさ', '50×50×16.5mm・約50g', '40.0×57.8×6.1mm'],
                  ['料金', '初期6,380円＋月額638円（528円）', '初期2,620円＋年5,280円または月515円'],
                ].map(([k, a, b]) => (
                  <tr key={k} className="border-b border-g100 align-top">
                    <td className="py-3 px-3 font-semibold text-g700 whitespace-nowrap">{k}</td>
                    <td className="py-3 px-3 text-g600">{a}</td>
                    <td className="py-3 px-3 text-g600">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-g600 mb-8 text-sm">
            校門を通過した時刻だけを知りたい場合は、導入校であれば充電不要の登下校ミマモルメで足ります。下校後の寄り道や習い事の行き帰りなど学校の外の居場所も確認したい場合は、GPS端末が必要です。
            通過記録型の見守りサービスとしては、ほかに<Link href="/knowledge/otta-mimamori/" className="text-blue underline">otta（オッタ）</Link>があります。学校へのGPS端末の持ち込みについては「<Link href="/knowledge/school-rules/" className="text-blue underline">学校のGPS持ち込みルール</Link>」をご覧ください。
            出典：<a href="https://www.hanshin-anshin.jp/mimamorume/" target="_blank" rel="noopener noreferrer nofollow" className="text-blue underline">株式会社ミマモルメ「登下校ミマモルメ」</a>（{CHECKED}確認）。
          </p>

          <h2 className="section-title" id="reviews">口コミ・評判（App Store のレビューを当サイトで集計）</h2>
          <div className="mb-8 text-sm text-g700 leading-relaxed">
            <p className="mb-3">
              当サイトはミマモルメGPS2を実際に使った体験談を持っていません。そのため、保護者が使うアプリ「ミマモルメ」の App Store の公開データを{APP_CHECKED}に取得し、件数を数えた結果のみを掲載しています。
            </p>
            <div className="overflow-x-auto mb-3">
              <table className="w-full text-sm border-collapse">
                <tbody>
                  <tr className="border-b border-g200"><th className="text-left py-2 pr-4 whitespace-nowrap">アプリ全体の評価</th><td className="py-2">4.3（26,841件。★のみの評価を含む）</td></tr>
                  <tr className="border-b border-g200"><th className="text-left py-2 pr-4 whitespace-nowrap">取得できた文章つきレビュー</th><td className="py-2">最新413件（2016年4月〜2026年12月10日）。うち★1〜2が338件</td></tr>
                  <tr className="border-b border-g200"><th className="text-left py-2 pr-4 whitespace-nowrap">GPS・位置情報に触れたレビュー</th><td className="py-2">64件（★1 35件・★2 14件・★3 6件・★4 4件・★5 5件）。うち2025年以降は25件</td></tr>
                  <tr className="border-b border-g200"><th className="text-left py-2 pr-4 whitespace-nowrap">64件の内容（1件が複数に該当）</th><td className="py-2">位置のずれ・精度 28件／更新や表示が遅い・止まる 19件／アプリの起動・動作が重い 10件／地下鉄で追えない 2件／安心・便利など好意的な内容 10件</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mb-3">
              GPSに触れたレビューでは、「学校内に居るのに道を挟んだ公園にいるように表示されている」（2026年10月）のような位置のずれや、「登下校の時間、一番確認したい時間帯は画面すら表示されない」（2026年4月）のような表示の遅さを挙げる声が多くありました。一方で、「少しズレた位置で検知することもありますが、やはり何も状況が分からないのとは違って安心できます」（2026年4月・★5）という声もあります。
            </p>
            <p className="text-xs text-g500">
              ※アプリ「ミマモルメ」は登下校ミマモルメ（ICタグ）と共通のため、全体の評価はGPSだけの評価ではありません。レビューからは旧モデル（ミマモルメGPS）とGPS2のどちらの利用者かを判別できません。不満がある方ほどレビューを書く傾向があるため、目安としてご覧ください。公式サイトでも、位置をリアルタイムで追う表示はできないと記載されています。出典：<a href={APP_URL} target="_blank" rel="noopener noreferrer nofollow" className="text-blue underline">App Store「ミマモルメ」</a>（{APP_CHECKED}取得・分類は当サイト）。
            </p>
          </div>

          <h2 className="section-title">メリット・デメリット</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="bg-green-light rounded-xl p-6">
              <h3 className="font-bold text-green-dark mb-3">メリット</h3>
              <ul className="space-y-2 text-sm text-g700">
                <li>・電池が1か月以上持ち、充電の手間が少ない（条件付き）</li>
                <li>・Wi-Fi・携帯基地局で屋内の位置も補える</li>
                <li>・契約者が許可すれば家族は何名でもアプリに登録できる</li>
                <li>・登下校ミマモルメ等の契約者は月額528円</li>
                <li>・契約期間の縛り・解約金がない（公式ストアのFAQ）</li>
              </ul>
            </div>
            <div className="bg-orange-light rounded-xl p-6">
              <h3 className="font-bold text-orange-dark mb-3">デメリット</h3>
              <ul className="space-y-2 text-sm text-g700">
                <li>・通話・メッセージ機能は公式の機能一覧に記載がない</li>
                <li>・リアルタイムで位置を追う表示はできない</li>
                <li>・約50gで、旧型（34g）より重い</li>
                <li>・ACアダプターは付属しない</li>
                <li>・防水は生活防水</li>
                <li>・App Store のレビューでは位置のずれ・表示の遅さを挙げる声が多い（<a href="#reviews" className="text-blue underline">口コミの集計</a>）</li>
              </ul>
            </div>
          </div>

          <h2 className="section-title">向いているご家庭・向かないご家庭</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="card-hover p-5">
              <h3 className="font-bold text-blue mb-2">向いているご家庭</h3>
              <ul className="space-y-1.5 text-sm text-g700">
                <li>・お子さまの学校が登下校ミマモルメの導入校で、すでに契約しているご家庭</li>
                <li>・充電の回数をできるだけ減らしたいご家庭</li>
                <li>・祖父母など複数の家族で見守りたいご家庭</li>
              </ul>
            </div>
            <div className="card-hover p-5">
              <h3 className="font-bold text-orange-dark mb-2">向かないご家庭</h3>
              <ul className="space-y-1.5 text-sm text-g700">
                <li>・お子さまと音声やメッセージでやり取りしたいご家庭（<Link href="/review/bot-talk/" className="text-blue underline">BoTトーク</Link>・<Link href="/review/mitene/" className="text-blue underline">みてねみまもりGPS</Link>など）</li>
                <li>・できるだけ軽い端末を求めるご家庭（<Link href="/compare/size-weight/" className="text-blue underline">サイズ・重さ比較</Link>）</li>
                <li>・電池持ちを他機種と比べたいご家庭（<Link href="/compare/battery-life/" className="text-blue underline">電池持ち比較</Link>）</li>
              </ul>
            </div>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g500 mt-3">出典：株式会社ミマモルメ公式サイト（ミマモルメGPS2・仕様を比較する・支払い方法・料金表・会社概要）、<a href={STORE} target="_blank" rel="noopener noreferrer nofollow" className="text-blue underline">公式オンラインストア「ミマモルメGPS2」</a>（{CHECKED}確認）。当サイトはミマモルメGPS2を使用・計測しておらず、本ページは公式情報にもとづいています。</p>

          <div className="mt-10 text-center bg-green-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">ミマモルメGPS2の申込前に</h2>
            <p className="text-g600 mb-6 text-sm">料金・仕様は変更される場合があります。お申込み前に公式サイトで最新情報をご確認ください。</p>
            <div className="mb-6"><MimamorumeAffText /></div>
            <div className="flex flex-wrap justify-center gap-4">
              <a href={OFFICIAL} target="_blank" rel="noopener noreferrer nofollow" className="btn-accent">公式サイトを見る</a>
              <Link href="/compare/price/" className="btn-primary">他の機種と料金を比較する</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
