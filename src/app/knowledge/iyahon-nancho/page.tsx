import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "イヤホン難聴とは｜子どもは75dB・週40時間が上限（WHO）・1日の目安時間の換算表とiPhoneで音量を制限する方法【2026年12月】",
  description:
    "イヤホン難聴（ヘッドホン難聴）の症状と予防を、WHOと厚生労働省の資料で整理しました。子どもは75dBで週40時間という上限を1日の時間に換算した表と、iPhoneで子どもの音量を制限する設定も掲載しています。",
  keywords: "イヤホン難聴,ヘッドホン難聴,イヤホン難聴 子供,イヤホン 音量 目安,iPhone 音量制限",
};

const CHECKED = '2026年12月21日確認';

const faqData = [
  {
    q: "イヤホン難聴は治りますか？",
    a: "厚生労働省 e-ヘルスネットによると、有毛細胞が壊れる前であれば耳の安静で回復するとされていますが、失った聴覚は戻らないと説明されています。耳鳴りや耳が詰まった感じがあれば、早めに耳鼻咽喉科を受診してください。",
  },
  {
    q: "子どもは何dBまで、何時間まで聞いてよいですか？",
    a: "WHOとITUの規格では、子どもは75dBで1週間に40時間が上限の目安です（大人は80dBで40時間）。1日あたりに換算すると約5時間43分です（当サイトの計算）。",
  },
  {
    q: "音量はどのくらいにすればよいですか？",
    a: "WHOは、端末の音量を最大の60％以下にすることを勧めています。厚生労働省は、少なくとも1時間に1回、10分程度耳を休めることを勧めています。",
  },
  {
    q: "iPhoneで子どもの音量を固定できますか？",
    a: "「設定」＞「サウンドと触覚」＞「ヘッドフォンの安全性」で「大きな音量を低減」をオンにし、スクリーンタイムの「コンテンツとプライバシーの制限」で「大きな音を抑える」を「許可しない」にすると、子どもが変更できなくなります。",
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

export default function IyahonNanchoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "イヤホン難聴とは", datePublished: '2026-12-21', dateModified: '2026-12-21', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "イヤホン難聴とは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">お役立ち</span>
            <span className="tag-pill bg-orange text-white">スマホ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">イヤホン難聴とは｜子どもの安全な音量と時間の目安</h1>
          <p className="text-g600 text-lg">イヤホンで大きな音を長時間聞き続けると、少しずつ聞こえが悪くなる「イヤホン難聴」になることがあります。WHOと厚生労働省の資料をもとに、子どもの安全な音量・時間の目安と予防の方法を整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：子どもは75dBで週40時間が上限の目安です。音量は最大の60％以下、1時間に1回は耳を休め、違和感があれば早めに耳鼻咽喉科へ</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・イヤホン難聴は少しずつ進むため初期に気づきにくく、失った聴覚は戻らないと厚生労働省は説明しています</li>
              <li>・WHO-ITU の規格では子どもは75dB・大人は80dBで、いずれも1週間に40時間が上限です</li>
              <li>・90dBなら週4時間（1日約34分）まで。音量が上がるほど安全な時間は短くなります</li>
              <li>・iPhoneは「大きな音量を低減」とスクリーンタイムで、子どもの音量の上限を固定できます</li>
            </ul>
          </div>

          <h2 className="section-title">イヤホン難聴（ヘッドホン難聴）とは</h2>
          <p className="text-sm text-g700 mb-3">厚生労働省の e-ヘルスネットによると、ヘッドホン難聴（イヤホン難聴）は、大きな音を長時間聞き続けることで、音の振動を脳へ伝える有毛細胞が徐々に壊れて起こる難聴です。少しずつ両耳の聞こえが悪くなるため、初期には自覚しにくいとされています。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>主な症状</strong>：聞こえにくさのほか、耳閉感（耳が詰まった感じ）や耳鳴りを伴う場合があります。</li>
            <li>・<strong>回復について</strong>：有毛細胞が壊れる前であれば、耳の安静を図ることで回復するとされています。一方で、厚生労働省は「失った聴覚は戻りません」と説明しており、予防が重要です。</li>
            <li>・<strong>受診</strong>：耳の違和感に気づいたら、早めに耳鼻咽喉科を受診することが勧められています。本ページの内容で自己判断せず、医師にご相談ください。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://kennet.mhlw.go.jp/information/information/sensory-organ/s-002.html", "厚生労働省 e-ヘルスネット「ヘッドホン難聴（イヤホン難聴）」")}、{a("https://www.mhlw.go.jp/stf/web_magazine/closeup/45.html", "厚生労働省 WEBマガジン")}、{a("https://www.mhlw.go.jp/nanntyou/noise.html", "厚生労働省「聞こえにくさ」")}（{CHECKED}）</p>
          <h2 className="section-title">WHOが示す「安全に聞ける音量と時間」の目安</h2>
          <p className="text-sm text-g700 mb-3">WHOとITU（国際電気通信連合）は2019年に、音楽プレーヤーやスマートフォン向けの「安全な聴取」の規格を公表しました。子ども向けの上限は大人より低く設定されています。当サイトでは、WHOと厚生労働省の資料に載っている数値を、1日あたりの時間にも換算して表にしました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">音量の目安</th>
                  <th className="p-3 text-left border-b-2 border-blue">1週間に安全に聞ける時間</th>
                  <th className="p-3 text-left border-b-2 border-blue">1日あたりに換算（当サイトの計算）</th>
                  <th className="p-3 text-left border-b-2 border-blue">出典</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">75dB（子どもの上限）</td>
                  <td className="p-3 text-left text-g700">40時間</td>
                  <td className="p-3 text-left text-g700">約5時間43分</td>
                  <td className="p-3 text-left text-g700">WHO 規格（2019年）、厚生労働省</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">80dB（大人の上限）</td>
                  <td className="p-3 text-left text-g700">40時間</td>
                  <td className="p-3 text-left text-g700">約5時間43分</td>
                  <td className="p-3 text-left text-g700">WHO 規格（2019年）、厚生労働省</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">90dB</td>
                  <td className="p-3 text-left text-g700">4時間</td>
                  <td className="p-3 text-left text-g700">約34分</td>
                  <td className="p-3 text-left text-g700">WHO Q&A</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">98dB</td>
                  <td className="p-3 text-left text-g700">75分</td>
                  <td className="p-3 text-left text-g700">約11分</td>
                  <td className="p-3 text-left text-g700">厚生労働省（e-ヘルスネット「ヘッドホン難聴の予防」）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">1日あたりの時間は、1週間の時間を7日で割った当サイトの計算で、毎日同じ時間だけ聞いた場合の目安です。厚生労働省のWEBマガジンでは、80dBは走行中の地下鉄の車内ほどの音のレベルと説明されています。WHOは、端末の音量を最大の60％以下にすることも勧めています。</p>
          <p className="text-sm text-g700 mb-3">WHOは、12〜35歳の若者の10億人以上（2019年の発表では11億人）が、安全でない聞き方により難聴のリスクにさらされているとしています。日本の患者数については、厚生労働省も「現時点で明らかになっていない」としています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.who.int/news/item/12-02-2019-new-who-itu-standard-aims-to-prevent-hearing-loss-among-1.1-billion-young-people", "WHO ニュース（2019年2月12日）")}、{a("https://www.who.int/publications/i/item/9789241515276", "WHO-ITU 安全な聴取の規格")}、{a("https://www.who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss-safe-listening", "WHO Q&A「Safe listening」")}、{a("https://www.who.int/activities/making-listening-safe", "WHO「Make Listening Safe」")}、{a("https://kennet.mhlw.go.jp/tools/tools_headphone/index.html", "厚生労働省 e-ヘルスネット「ヘッドホン難聴の予防」")}、{a("https://www.mhlw.go.jp/stf/web_magazine/closeup/45.html", "厚生労働省 WEBマガジン")}（{CHECKED}）</p>
          <h2 className="section-title">子どもと決めておきたい予防のルール</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. <strong>音量は小さめに</strong>：WHOは端末の最大音量の60％以下を目安としています。周りの声が聞こえない音量は大きすぎるサインです。</li>
            <li>2. <strong>1時間に1回は休む</strong>：厚生労働省は、少なくとも1時間に1回、10分程度は耳を休めることを勧めています。</li>
            <li>3. <strong>騒がしい場所で音量を上げない</strong>：電車の中など周囲がうるさい場所では、音量を上げがちになります。e-ヘルスネットでは、ノイズキャンセリング機能のあるイヤホンの使用や、音量制限・監視機能の利用で平均80dB未満に抑えることが挙げられています。</li>
            <li>4. <strong>耳鳴りや詰まった感じがあれば伝える</strong>：違和感を感じたら、すぐに保護者に話すよう約束しておくと、早めの受診につながります。</li>
          </ol>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss-safe-listening", "WHO Q&A")}、{a("https://www.mhlw.go.jp/stf/web_magazine/closeup/45.html", "厚生労働省 WEBマガジン")}、{a("https://kennet.mhlw.go.jp/information/information/sensory-organ/s-002.html", "厚生労働省 e-ヘルスネット")}、{a("https://kennet.mhlw.go.jp/tools/pdf/leaf-headphone.pdf", "厚生労働省リーフレット（2024年8月版）")}（{CHECKED}）</p>
          <h2 className="section-title">iPhoneで子どものイヤホンの音量を制限する方法</h2>
          <p className="text-sm text-g700 mb-3">iPhoneには、ヘッドフォンの音量を抑える機能と、その設定を子どもが変更できないようにする機能があります（Apple公式のiPhoneユーザガイドで確認）。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">機能</th>
                  <th className="p-3 text-left border-b-2 border-blue">設定の場所</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">大きな音量を低減</td>
                  <td className="p-3 text-left text-g700">「設定」＞「サウンドと触覚」＞「ヘッドフォンの安全性」</td>
                  <td className="p-3 text-left text-g700">オンにしてスライダで上限を決めると、設定した音量以上のサウンドを抑えます</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">設定の変更を禁止</td>
                  <td className="p-3 text-left text-g700">「設定」＞「スクリーンタイム」＞「コンテンツとプライバシーの制限」＞「大きな音を抑える」＞「許可しない」</td>
                  <td className="p-3 text-left text-g700">ファミリーメンバーが上限の音量を変更できなくなります</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ヘッドフォン通知</td>
                  <td className="p-3 text-left text-g700">「ヘッドフォンの安全性」の中</td>
                  <td className="p-3 text-left text-g700">過去7日間で80dB超の音を合計40時間聞いた場合などに通知します（通話の音量は数えません）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">スピーカーの最大音量の制限</td>
                  <td className="p-3 text-left text-g700">iPhoneの音量の設定（スクリーンタイムで固定可）</td>
                  <td className="p-3 text-left text-g700">内蔵スピーカーの最大音量を制限できます</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">設定画面とスクリーンタイムで項目名が異なり、設定画面では「大きな音量を低減」、スクリーンタイムの制限では「大きな音を抑える」と表示されます。Androidについては、Google公式ヘルプで確認できたのは Pixel Buds Pro・Pro 2・2a の「ヒアリング ウェルネス」機能のみで、Android 端末全体の音量制限の手順は公式ヘルプで確認できませんでした。機種ごとの設定は各メーカーの説明書をご確認ください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/guide/iphone/iph0596a9152/ios", "iPhoneユーザガイド「ヘッドフォンの音量レベルを確認する」")}、{a("https://support.apple.com/ja-jp/108968", "Apple サポート 108968「ヘッドフォン通知」")}、{a("https://support.apple.com/ja-jp/guide/iphone/iphb71f9b54d/ios", "iPhoneユーザガイド「音量を調整する」")}、{a("https://support.google.com/googlepixelbuds/answer/14005705?hl=ja", "Pixel Buds ヘルプ 14005705")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://kennet.mhlw.go.jp/information/information/sensory-organ/s-002.html", "厚生労働省 e-ヘルスネット")}、{a("https://www.who.int/publications/i/item/9789241515276", "WHO-ITU 規格")}、{a("https://www.who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss-safe-listening", "WHO Q&A")}、{a("https://support.apple.com/ja-jp/guide/iphone/iph0596a9152/ios", "iPhoneユーザガイド")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-primary">子どものスマホのルール</Link>
              <Link href="/knowledge/kodomo-game-jikan/" className="btn-accent">子どものゲーム時間</Link>
              <Link href="/knowledge/sns-tsukare/" className="btn-primary">SNS疲れ</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
