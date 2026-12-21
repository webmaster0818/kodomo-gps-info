import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "キャッシュレスのお小遣い｜子どもが使える8種類の年齢・料金・見守り機能を比較・PayPayの12歳未満の条件【2026年12月】",
  description:
    "キャッシュレスでお小遣いを渡す方法を、ワンバンク・かぞくのおさいふ・PayPayなど8種類の年齢条件・料金・見守り機能で比較しました。お小遣いの平均額、年齢別の選び方、使いすぎや後払いのトラブルを防ぐ方法も掲載しています。",
  keywords: "キャッシュレス お小遣い,お小遣い PayPay,子供 プリペイドカード,お小遣い 電子マネー",
};

const CHECKED = '2026年12月21日確認';

const faqData = [
  {
    q: "子どものお小遣いをPayPayで渡せますか？",
    a: "未成年は保護者の同意を得て利用できます。毎月または毎週の自動送金も設定できます。12歳未満は、2026年10月28日から新たに本人確認ができなくなりました。",
  },
  {
    q: "小学生が使えるキャッシュレスは何ですか？",
    a: "こども用Suica・小児用PASMO、WAONカード、保護者の同意を得たnanacoカード、ワンバンク ジュニアカードなどがあります。モバイルSuicaは小学生は利用できません。",
  },
  {
    q: "使いすぎを防ぐにはどうすればよいですか？",
    a: "入金した分だけ使える前払い式を選び、後払いは使わないようにします。金額を週ごとに分けて渡し、親子で利用履歴を確認する方法があります。",
  },
  {
    q: "お小遣いの平均はいくらですか？",
    a: "金融広報中央委員会の2023年の調査では、高校1年生の平均は月4,787円です。中学生は2015年度の調査で平均2,536円でした。",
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

export default function CashlessOkozukaiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "キャッシュレスのお小遣い", datePublished: '2026-12-21', dateModified: '2026-12-21', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "キャッシュレスのお小遣い" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">お役立ち</span>
            <span className="tag-pill bg-orange text-white">お金</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">キャッシュレスのお小遣い｜子どもが使えるサービスの比較と渡し方の注意点</h1>
          <p className="text-g600 text-lg">お小遣いをキャッシュレスで渡す方法を、使える年齢・費用・保護者の見守り機能で比較し、トラブルを防ぐ渡し方を整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：初めてなら、保護者が入金し、使うたびに通知が届く子ども専用のプリペイドカードが管理しやすい方法です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・入金した分だけ使える前払い式を選ぶと、使いすぎを防ぎやすくなります</li>
              <li>・PayPay は未成年でも保護者の同意があれば使えますが、12歳未満は新たに本人確認ができません</li>
              <li>・モバイルSuica は小学生が使えず、モバイルPASMO も小児用に対応していないため、こども用のカードを選びます</li>
              <li>・お小遣いを現金だけでもらっている高校1年生は87.7%で、急いで切り替える必要はありません</li>
            </ul>
          </div>

          <h2 className="section-title">キャッシュレスのお小遣いはまだ少数派</h2>
          <p className="text-sm text-g700 mb-3">金融広報中央委員会が2023年に高校1年生3,000人に行った調査では、お小遣いのもらい方は次のとおりでした。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">もらい方</th>
                  <th className="p-3 text-left border-b-2 border-blue">割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">現金のみ</td>
                  <td className="p-3 text-left text-g700">87.7%</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">現金とキャッシュレスの両方</td>
                  <td className="p-3 text-left text-g700">10.5%</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">キャッシュレスのみ</td>
                  <td className="p-3 text-left text-g700">1.8%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">キャッシュレス決済を使ったことがある人は64.4%でした。お小遣いは現金でもらい、支払いではキャッシュレスも使う人が多いことが分かります。</p>
          <p className="text-sm text-g700 mb-3">お小遣いの額は、同じ調査の高校1年生で平均月4,787円です。小学生と中学生は2015年度の調査が当サイトで確認できた最新のもので、月に1回もらう小学生の平均は低学年1,004円、中学年864円、高学年1,085円、中学生の平均は2,536円でした。10年ほど前の数字のため、目安としてご覧ください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.shiruporuto.jp/education/data/container/15sai_chosa/2023/pdf/2315sai.pdf", "金融広報中央委員会「15歳のお金とくらしに関する知識・行動調査2023年」（PDF）")}、{a("https://www.shiruporuto.jp/public/document/container/kodomo_chosa/2015/pdf/15kodomo.pdf", "同「子どものくらしとお金に関する調査（第3回）2015年度」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">年齢・料金・見守り機能の比較</h2>
          <p className="text-sm text-g700 mb-3">子どもに持たせられる主なサービスを、公式の情報で比べました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">サービス</th>
                  <th className="p-3 text-left border-b-2 border-blue">使える年齢</th>
                  <th className="p-3 text-left border-b-2 border-blue">主な費用</th>
                  <th className="p-3 text-left border-b-2 border-blue">保護者ができること</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ワンバンク ジュニアカード（旧B/43）</td>
                  <td className="p-3 text-left text-g700">開設時に18歳未満の被扶養者</td>
                  <td className="p-3 text-left text-g700">月額無料・発行手数料500円</td>
                  <td className="p-3 text-left text-g700">入金は保護者のみ（月10万円まで）。決済のたびに保護者のアプリへ通知。利用停止も可能</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">かぞくのおさいふ（三井住友カード）</td>
                  <td className="p-3 text-left text-g700">6歳以上（小学生以上）</td>
                  <td className="p-3 text-left text-g700">チャージは無料（インターネットバンキングのみ1回204円）</td>
                  <td className="p-3 text-left text-g700">保護者が本会員なら、アプリで送金・利用状況の確認・利用停止ができる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">PayPay</td>
                  <td className="p-3 text-left text-g700">未成年は保護者の同意が必要。12歳未満は新たに本人確認ができない</td>
                  <td className="p-3 text-left text-g700">記載を確認できず</td>
                  <td className="p-3 text-left text-g700">毎月または毎週の自動送金。利用履歴は子どもの PayPay で確認</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">バンドルカード</td>
                  <td className="p-3 text-left text-g700">13歳以上（未成年は保護者の同意が必要）</td>
                  <td className="p-3 text-left text-g700">バーチャルカードの発行は無料</td>
                  <td className="p-3 text-left text-g700">保護者への通知機能は公式で確認できず</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">au PAY プリペイドカード</td>
                  <td className="p-3 text-left text-g700">年齢制限なし（未成年は親権者の同意が前提）</td>
                  <td className="p-3 text-left text-g700">カード発行600円・年会費無料</td>
                  <td className="p-3 text-left text-g700">保護者の見守り機能は公式で確認できず</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">WAONカード</td>
                  <td className="p-3 text-left text-g700">年齢制限なし（年齢を定めたカードもある）</td>
                  <td className="p-3 text-left text-g700">発行手数料350円</td>
                  <td className="p-3 text-left text-g700">使った分は残高で管理</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">nanacoカード</td>
                  <td className="p-3 text-left text-g700">15歳以下は親権者の同意（署名）が必要</td>
                  <td className="p-3 text-left text-g700">発行手数料300円</td>
                  <td className="p-3 text-left text-g700">使った分は残高で管理</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">こども用Suica・小児用PASMO</td>
                  <td className="p-3 text-left text-g700">小学校を卒業する年の3月31日まで</td>
                  <td className="p-3 text-left text-g700">—</td>
                  <td className="p-3 text-left text-g700">利用履歴を駅の券売機などで確認</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">子ども向けのプリペイドカード「シャトルペイ」は、確認した時点で公式サイトに「新規申込を一時停止中」と表示されていました。「かぞくのおさいふ」は年会費や現在の受付状況を当サイトで確認できなかったため、申し込む前に公式サイトをご確認ください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://onebank.jp/card/junior/", "ワンバンク ジュニアカード")}、{a("https://support.onebank.jp/hc/ja/articles/11571232888601", "ワンバンク ヘルプ（対象年齢）")}、{a("https://support.onebank.jp/hc/ja/articles/11568482207513", "同（使い方）")}、{a("https://faq-prepaid.smbc-card.com/--6985da3ee4f5d121e654a1c7", "三井住友カード かぞくのおさいふ（申込条件）")}、{a("https://faq-prepaid.smbc-card.com/--6985da3e725532c747d4945f", "同（子どもに持たせる場合）")}、{a("https://faq-prepaid.smbc-card.com/--6985da3ea6a0400b046ac072", "同（チャージ手数料）")}、{a("https://about.paypay.ne.jp/terms/consumer/rule/balance/", "PayPay残高利用規約")}、{a("https://paypay.ne.jp/notice/20261007/t-kyc_under12/", "PayPay（12歳未満の本人確認）")}、{a("https://paypay.ne.jp/article/send/", "PayPay（おこづかいを送る）")}、{a("https://support.vandle.jp/hc/ja/articles/227245767", "バンドルカード（発行対象）")}、{a("https://aupay.auone.jp/contents/lp/renewal2024/", "au PAY プリペイドカード")}、{a("https://www.waon.net/faq/", "WAON よくある質問")}、{a("https://www.nanaco-net.jp/entry/nyukai_shop.html", "nanaco（店頭での入会）")}、{a("https://media.jreast.co.jp/articles/2821", "JR東日本「こども用Suica」")}、{a("https://shuttlepay.jp/", "シャトルペイ")}（{CHECKED}）</p>
          <h2 className="section-title">年齢別の選び方の目安</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">時期</th>
                  <th className="p-3 text-left border-b-2 border-blue">向いている方法</th>
                  <th className="p-3 text-left border-b-2 border-blue">理由</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学生（低・中学年）</td>
                  <td className="p-3 text-left text-g700">現金と、こども用の交通系 IC カード</td>
                  <td className="p-3 text-left text-g700">お金が減る感覚をつかみやすい。スマホがなくても使える</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学生（高学年）</td>
                  <td className="p-3 text-left text-g700">保護者が入金する子ども専用カード</td>
                  <td className="p-3 text-left text-g700">使える額が入金した分に限られ、保護者が利用を確認できる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中学生</td>
                  <td className="p-3 text-left text-g700">子ども専用カード、または保護者の同意を得たスマホ決済</td>
                  <td className="p-3 text-left text-g700">送金の上限や履歴の見方を、保護者と一緒に決められる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">高校生</td>
                  <td className="p-3 text-left text-g700">スマホ決済やプリペイドカードを、毎月の予算を決めて使う</td>
                  <td className="p-3 text-left text-g700">自分で履歴を見て、使い方を振り返る練習になる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">この表は、各サービスの年齢の条件をもとにした当サイトの考え方です。公的な基準ではありません。</p>
          <p className="text-sm text-g700 mb-3">スマホの交通系 IC は、小学生が使えない点に注意が必要です。モバイルSuica は Android が12歳以上、Apple Pay が満13歳以上で、いずれも小学生は対象外です。モバイルPASMO も小児用 PASMO には対応していません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://msfaq.mobilesuica.com/faq/show/133", "モバイルSuica（Android）")}、{a("https://apfaq.mobilesuica.com/faq/show/6593", "Apple Pay のSuica")}、{a("https://www.pasmo.co.jp/assets/pdf/mobile-common/mobilepasmo_user_guide.pdf", "モバイルPASMO ユーザーガイド（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">PayPayでお小遣いを渡すときの注意</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>年齢</strong>：未成年は保護者の同意を得て利用します。2026年10月28日から、12歳未満は新たに本人確認ができなくなりました。すでに PayPayマネーのアカウントがある場合は、引き続き使えます。</li>
            <li>・<strong>送れる上限</strong>：送る人の本人確認が済んでいれば24時間で30万円まで、済んでいなければ10万円までです。お小遣いには大きすぎる額なので、アプリの「利用可能額の設定」で、使える額を低くしておくことができます。</li>
            <li>・<strong>見守り</strong>：公式の説明では、利用履歴は子どもの PayPay で確認するとされています。保護者のスマホに利用の通知が届く機能は確認できませんでした。</li>
            <li>・<strong>現金に戻せない残高がある</strong>：PayPayマネーライトとポイントは、銀行口座へ送金できません。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://about.paypay.ne.jp/terms/consumer/rule/balance/", "PayPay残高利用規約")}、{a("https://paypay.ne.jp/notice/20261007/t-kyc_under12/", "PayPay（12歳未満の本人確認）")}、{a("https://paypay.ne.jp/help/c0043/", "PayPay ヘルプ（利用上限）")}、{a("https://paypay.ne.jp/article/send/", "PayPay（おこづかいを送る）")}、{a("https://paypay.ne.jp/help/c0042/", "PayPay ヘルプ（銀行口座への送金）")}（{CHECKED}）</p>
          <h2 className="section-title">起こりやすいトラブルと防ぎ方</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. <strong>使いすぎる</strong>：2023年の調査で、現金よりキャッシュレスのほうが使い過ぎることが「ある」と答えた人は、キャッシュレス決済を使ったことのある高校1年生の33.9%でした。月に1回にまとめて渡さず、週ごとに分ける方法があります。</li>
            <li>2. <strong>保護者の決済手段を使ってしまう</strong>：小中高生のオンラインゲームの相談は2022年度に4,024件あり、平均は約33万円でした。保護者のアカウントやクレジットカードを、子どもの端末に登録しないことが基本です。</li>
            <li>3. <strong>後払いを使ってしまう</strong>：国民生活センターは、小学生が保護者に無断でコンビニ後払いを利用し、約8千円の請求が届いた例を紹介しています。残高の分だけ使える前払い式を選び、後払いは使わない約束をします。</li>
            <li>4. <strong>自動で入金される設定にしてしまう</strong>：東急カードのジュニアオートチャージは、1日1万円・月5万円が限度です。入金の条件と金額は子ども自身でも変更できると説明されているため、履歴を定期的に確認します。</li>
            <li>5. <strong>残高を戻せない</strong>：解約しても払い戻しを受けられないサービスがあります。一度に多く入金しないようにします。</li>
          </ol>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.shiruporuto.jp/education/data/container/15sai_chosa/2023/pdf/2315sai.pdf", "金融広報中央委員会「15歳のお金とくらしに関する知識・行動調査2023年」（PDF）")}、{a("https://www.kokusen.go.jp/news/data/n-20240313_1.html", "国民生活センター（2024年3月13日）")}、{a("https://www.kokusen.go.jp/mimamori/kmj_mailmag/kmj-support208.html", "国民生活センター（コンビニ後払い）")}、{a("https://www.topcard.co.jp/services/autocharge/topjr", "東急カード ジュニアオートチャージ")}、{a("https://faq-prepaid.smbc-card.com/--6985da3e725532c747d4945f", "同（子どもに持たせる場合）")}、{a("https://support.onebank.jp/hc/ja/articles/13083168921625", "同（解約）")}。ワンバンクは、解約時の残高が保護者のカードに全額返金されます（{CHECKED}）</p>
          <h2 className="section-title">始める前に家族で決めておくこと</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 毎月の金額と、渡す日を決める。</li>
            <li>2. 使ってよいものと、買う前に相談するものを分ける。</li>
            <li>3. 週に1回、親子で利用履歴を見る。</li>
            <li>4. カードやスマホをなくしたときに、誰がどう止めるかを確認しておく。</li>
            <li>5. 友だちとのお金の貸し借りや、残高の送り合いはしない。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">小学校の家庭科でも、買物が売買契約であることや、プリペイドカードなどは金銭と同じように大切に扱う必要があることを学びます。学校で習う時期に合わせて、家庭でも話し合うと理解が深まります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607_02.pdf", "文部科学省 小学校学習指導要領解説 家庭編（PDF）")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://about.paypay.ne.jp/terms/consumer/rule/balance/", "PayPay残高利用規約")}、{a("https://paypay.ne.jp/notice/20261007/t-kyc_under12/", "PayPay（12歳未満の本人確認）")}、{a("https://paypay.ne.jp/article/send/", "PayPay（おこづかいを送る）")}、{a("https://onebank.jp/card/junior/", "ワンバンク ジュニアカード")}、{a("https://msfaq.mobilesuica.com/faq/show/133", "モバイルSuica（Android）")}、{a("https://www.shiruporuto.jp/education/data/container/15sai_chosa/2023/pdf/2315sai.pdf", "金融広報中央委員会「15歳のお金とくらしに関する知識・行動調査2023年」（PDF）")}、{a("https://www.shiruporuto.jp/public/document/container/kodomo_chosa/2015/pdf/15kodomo.pdf", "同「子どものくらしとお金に関する調査（第3回）2015年度」（PDF）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-kakin-henkin/" className="btn-primary">子どもの課金は返金できる？</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-accent">子どものスマホのルール</Link>
              <Link href="/knowledge/live-haishin-nagesen/" className="btn-primary">ライブ配信の投げ銭</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
