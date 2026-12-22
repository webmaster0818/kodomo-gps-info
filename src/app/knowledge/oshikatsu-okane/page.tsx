import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "推し活のお金はいくら使う？｜高校生の平均は月4,840円・支出の分布と、家庭で決める上限・チケット詐欺の防ぎ方【2026年12月】",
  description:
    "高校生の推し活の支出は平均で月4,840円、家族からのお小遣いは平均3,764円という調査があります。支出の分布と使い道、SNSのチケット譲渡で高校生が約3万円を失った事例、家庭で決めておきたい5つのことをまとめました。",
  keywords: ["推し活 お金", "推し活 高校生 平均", "推し活 お小遣い", "推し活 使いすぎ"],
};

const CHECKED = '2026年12月22日確認';

const faqData = [
  {
    q: "推し活にお金を使いすぎているかどうかは、どう判断すればよいですか？",
    a: "公的な基準は見当たりません。調査の平均（高校生で月4,840円）は目安になりますが、収入は人によって違います。決めた上限を超えていないか、必要な支出や貯金を削っていないか、支払いを隠していないかを確認することをおすすめします。",
  },
  {
    q: "SNSで「定価で譲ります」という人からチケットを買ってもよいですか？",
    a: "おすすめできません。国民生活センターには、支払った直後に連絡が取れなくなった相談が寄せられています。公式の販売サイトや公式リセールをご利用ください。",
  },
  {
    q: "投げ銭や課金も推し活のお金に含めますか？",
    a: "含めて考えると、合計額を把握しやすくなります。調査では、推し活をしている15〜19歳の13.3％が推しのために課金や投げ銭をしていました。",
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

export default function OshikatsuOkanePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "推し活のお金", datePublished: '2026-12-22', dateModified: '2026-12-22', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "推し活のお金" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">お金</span>
            <span className="tag-pill bg-orange text-white">中高生</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">推し活のお金はいくら使う？高校生の平均と家庭で決めること</h1>
          <p className="text-g600 text-lg">推し活に使う金額の調査結果と、チケットなどで起きているトラブル、家庭での決め方をまとめました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">高校生の平均は月4,840円。上限と「個人間で送金しない」を先に決めます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・推し活をしている高校生は42.5％、支出の平均は月4,840円です（2024年・民間調査）。</li>
              <li>・5,000円未満の人が57.3％を占めます（大学生などを含む15〜19歳）。</li>
              <li>・SNSのチケット譲渡で、高校生が約3万円を支払って連絡が取れなくなった相談があります。</li>
            </ul>
          </div>

          <h2 className="section-title">推し活に使う金額：高校生の平均は月4,840円</h2>
          <p className="text-sm text-g700 mb-3">SMBCコンシューマーファイナンスが2024年7月に15〜19歳の学生1,000人に行った調査では、推し活をしている人は45.2％でした。推し活をしている人の1か月の支出は、高校生が平均4,840円、大学生などが平均7,439円です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">区分</th>
                  <th className="p-3 text-left border-b-2 border-blue">推し活をしている割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">高校生全体</td>
                  <td className="p-3 text-left text-g700">42.5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">高校生（女子）</td>
                  <td className="p-3 text-left text-g700">58.0％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">高校生（男子）</td>
                  <td className="p-3 text-left text-g700">28.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">大学生など全体</td>
                  <td className="p-3 text-left text-g700">49.3％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">同じ調査で、高校生が家族からもらっているお小遣いは平均3,764円でした。推し活の平均額はこれを約1,000円上回ります。ただし、お小遣いは高校生全体の平均で、推し活の支出は推し活をしている人だけの平均です。アルバイト代やお年玉から出している場合もあるため、「お小遣いでは足りない」と単純に読むことはできません。</p>
          <p className="text-sm text-g700 mb-3">月4,840円を1年続けると58,080円になります（当サイトの計算）。月ごとの額だけでなく、年間の合計で考えると、家庭での話し合いがしやすくなります。</p>
          <p className="text-sm text-g700 mb-3">中学生だけを対象にした推し活の支出額は、公的な調査では見当たりませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://smbc-cf.com/news/data/2024/08/news_20240822.pdf", "SMBCコンシューマーファイナンス「10代の金銭感覚についての意識調査2024」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">1か月の支出の分布</h2>
          <p className="text-sm text-g700 mb-3">平均だけでは多い・少ないを判断しにくいため、推し活をしている15〜19歳452人の分布もご覧ください。大学生なども含む数字です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">1か月の支出</th>
                  <th className="p-3 text-left border-b-2 border-blue">割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">0円（お金をかけていない）</td>
                  <td className="p-3 text-left text-g700">8.2％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1,000円未満</td>
                  <td className="p-3 text-left text-g700">6.0％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1,000円以上2,000円未満</td>
                  <td className="p-3 text-left text-g700">15.5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2,000円以上3,000円未満</td>
                  <td className="p-3 text-left text-g700">11.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">3,000円以上5,000円未満</td>
                  <td className="p-3 text-left text-g700">15.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">5,000円以上10,000円未満</td>
                  <td className="p-3 text-left text-g700">22.6％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">10,000円以上20,000円未満</td>
                  <td className="p-3 text-left text-g700">14.2％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">20,000円以上</td>
                  <td className="p-3 text-left text-g700">6.0％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">5,000円未満の人を合計すると57.3％です。一部の高額な支出が平均を押し上げている面があります。</p>
          <p className="text-sm text-g700 mb-3">使い道は「作品・グッズの購入」が73.2％で最も多く、「コラボ商品・サービスの購入」49.3％、「ライブ・イベントへの参加」49.1％が続きます。「推しのために課金・投げ銭」は13.3％でした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://smbc-cf.com/news/data/2024/08/news_20240822.pdf", "SMBCコンシューマーファイナンス「10代の金銭感覚についての意識調査2024」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">10代は推し活にお金を使いたい気持ちが強い</h2>
          <p className="text-sm text-g700 mb-3">消費者庁の令和4年版消費者白書では、「有名人やキャラクター等を応援する活動にお金を使う」に当てはまると答えた人は、10歳代後半が42.1％、20歳代が31.8％で、ほかの年齢層より高い結果でした。推し活への出費は、この年代では珍しいことではありません。</p>
          <p className="text-sm text-g700 mb-3">一方で、金融広報中央委員会が2023年に高校1年生に行った調査では、お小遣い帳をつけている人は16.3％でした。使った額を把握しないまま、出費が重なる可能性があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.caa.go.jp/policies/policy/consumer_research/white_paper/2022/white_paper_132.html", "消費者庁「令和4年版 消費者白書」")}、{a("https://www.shiruporuto.jp/public/document/container/15sai_chosa/2023/pdf/2315sai_gaiyou.pdf", "金融広報中央委員会「15歳のお金とくらしに関する知識・行動調査2023年」概要（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">10代に起きやすいお金のトラブル</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">場面</th>
                  <th className="p-3 text-left border-b-2 border-blue">起きていること</th>
                  <th className="p-3 text-left border-b-2 border-blue">防ぎ方</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">SNSでのチケット譲渡</td>
                  <td className="p-3 text-left text-g700">高校生が約3万円をコード決済で支払った直後にブロックされ、チケットも届かなかった相談がある</td>
                  <td className="p-3 text-left text-g700">公式の販売サイトや公式リセールで買う</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">「再送金」の要求</td>
                  <td className="p-3 text-left text-g700">約2万円を送金した後に「詐欺防止のため再度送金を」と言われ、応じた後に連絡が途絶えた相談がある</td>
                  <td className="p-3 text-left text-g700">追加の送金を求められた時点でやめ、大人に相談する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">転売サイトでの購入</td>
                  <td className="p-3 text-left text-g700">規約で転売が禁止されたチケットは、無効になったり入場を断られたりすることがある</td>
                  <td className="p-3 text-left text-g700">買う前に公演の公式サイトで転売のルールを確認する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">チケットを売る側になる</td>
                  <td className="p-3 text-left text-g700">条件を満たすチケットを、業として定価を超える価格で転売すると、1年以下の拘禁刑か100万円以下の罰金、またはその両方の対象になる</td>
                  <td className="p-3 text-left text-g700">行けなくなったときは公式リセールを使う</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">国民生活センターは、相手から運転免許証の画像が届いたために信用して送金し、だまされた事例も紹介しています。身分証の画像は、信用できる根拠になりません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.kokusen.go.jp/mimamori/kmj_mailmag/kmj-support235.html", "国民生活センター 見守り情報 第235号（2026年12月10日）")}、{a("https://www.kokusen.go.jp/news/data/n-20261006_1.html", "国民生活センター（2026年10月6日）")}、{a("https://www.kokusen.go.jp/soudan_now/data/ticket.html", "国民生活センター「チケットの転売に関するトラブルにご注意！」")}、{a("https://laws.e-gov.go.jp/law/430AC1000000103", "e-Gov 法令検索 チケット不正転売禁止法")}（{CHECKED}）</p>
          <h2 className="section-title">家庭で決めておきたい5つのこと</h2>
          <p className="text-sm text-g700 mb-3">以下は、上の調査と相談事例をもとに当サイトがまとめた項目です。金額の正解はないため、お子さまの収入に合わせて決めてください。</p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. <strong>1か月の上限</strong>：お小遣いやアルバイト代のうち、推し活に使ってよい額を決めます。</li>
            <li>2. <strong>年間の大きな出費</strong>：ライブの遠征や記念グッズは、月の上限とは別に、いつ・いくら必要かを先に書き出します。</li>
            <li>3. <strong>支払い方法</strong>：チャージした分だけ使える方法にすると、使いすぎに気づきやすくなります。</li>
            <li>4. <strong>個人間の送金</strong>：SNSで知り合った相手には送金しないと決めておきます。</li>
            <li>5. <strong>足りなくなったとき</strong>：借りたり、保護者のカードを使ったりする前に相談することを約束します。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">お金を送ってしまった場合は、やり取りの画面と決済の記録を残し、消費者ホットライン「188」に相談してください。詐欺が疑われるときは、最寄りの警察署か警察相談専用電話「#9110」が窓口になります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.kokusen.go.jp/mimamori/kmj_mailmag/kmj-support235.html", "国民生活センター 見守り情報 第235号（2026年12月10日）")}、{a("https://www.kokusen.go.jp/soudan_now/data/ticket.html", "国民生活センター「チケットの転売に関するトラブルにご注意！」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://smbc-cf.com/news/data/2024/08/news_20240822.pdf", "SMBCコンシューマーファイナンス「10代の金銭感覚についての意識調査2024」（PDF）")}、{a("https://www.kokusen.go.jp/mimamori/kmj_mailmag/kmj-support235.html", "国民生活センター 見守り情報 第235号（2026年12月10日）")}、{a("https://www.kokusen.go.jp/soudan_now/data/ticket.html", "国民生活センター「チケットの転売に関するトラブルにご注意！」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/live-haishin-nagesen/" className="btn-primary">ライブ配信の投げ銭</Link>
              <Link href="/knowledge/cashless-okozukai/" className="btn-accent">キャッシュレスのお小遣い</Link>
              <Link href="/knowledge/kodomo-kakin-henkin/" className="btn-primary">子どもの課金と返金</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
