import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { MyfirstAffText } from '@/components/AffiliateMyfirst';
import { HamicAffText } from '@/components/AffiliateHamic';

export const metadata: Metadata = {
  title: '子供GPS トーク機能付き比較 | 話せるGPS端末おすすめランキング',
  description:
    'トーク・通話機能付きの子供用GPS端末を比較します。BoTトーク、みてねみまもりGPS、SayuU、myFirst Foneなどの音声メッセージ・通話機能を比較し、会話ができるGPS端末のおすすめランキングを掲載しています。',
};

const faqData = [
  { q: '子供用GPSで会話ができる機種はどれですか？', a: '音声メッセージに対応しているのは、BoTトーク（月額748円）、みてねみまもりGPS トークPlus（月額748円）、SayuU 2（月額1,210円）、みもりGPSトーク（月額748円）、はろここトーク（音声ありで月額748円）です。音声通話に対応しているのは、SayuU 2とmyFirst Fone（SIM別契約）です（SayuU 2・はろここトークは2026年10月26日 公式確認）。' },
  { q: '音声メッセージと通話の違いは何ですか？', a: '音声メッセージはボイスメールのように録音して送る方式で、リアルタイムの会話はできません。通話は、myFirst Foneのように電話と同じ感覚でリアルタイムに会話できます。' },
  { q: 'トーク機能の月額料金はいくらですか？', a: 'BoTトークのトーク付きプランは月額748円、みてねみまもりGPSのトークPlusプランも月額748円です。SayuUは月額1,210円にトーク機能が含まれています。' },
  { q: 'トーク機能なしの基本プランから変更できますか？', a: '多くの機種では、アプリ上でプランを変更できます。まずは基本プランで試し、必要に応じてトーク付きプランに切り替えることが可能です。' },
  { q: '子供からもメッセージを送れますか？', a: 'BoTトーク（GPS＆トークプラン）では、お子さまが端末のボタンを長押しして声を録音し、保護者に送信できます。みてねみまもりGPSのトークPlusプランでは、お子さまがGPS端末のボタンを押して音声メッセージや定型文を送信できます。myFirst Foneでは音声通話が可能です。' },
  { q: '学校にトーク機能付きGPSを持って行けますか？', a: '基本的にはGPS端末として持ち込めますが、授業中の通知音が問題となる場合があります。マナーモードを設定できる機種を選び、学校の規則も事前にご確認ください。' },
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

export default function TalkPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "子供GPS トーク機能付き比較", "datePublished": "2026-03-15", "dateModified": "2026-12-29", "author": {"@type": "Organization", "name": "子供見守りGPS最新情報 編集部", "url": "https://gps-kodomo.com/"}, "publisher": {"@type": "Organization", "name": "子供見守りGPS最新情報"}}) }} />
      <Breadcrumb items={[{ name: '目的別', href: '/purpose/' }, { name: 'トーク機能付き' }]} />

      {/* Hero */}
      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-orange text-white">会話ができるGPS</span>
            <span className="tag-pill bg-blue text-white">トーク機能比較</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">
            トーク機能付き子供用GPSのおすすめ比較
          </h1>
          <p className="text-g600 text-lg">音声メッセージと通話の違い、トーク対応GPS端末のランキングを掲載しています。</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="section-title">トーク機能の種類</h2>
          <p className="text-g600 mb-6">
            子供用GPS端末のトーク機能は大きく3種類に分かれます。
            お子さまとどの程度の連絡を取りたいかによって、最適な機種が変わります。
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            <div className="card-hover p-5">
              <h3 className="font-bold text-blue mb-2">音声メッセージ</h3>
              <p className="text-sm text-g600 mb-3">録音した音声を送り合うボイスメール方式です。リアルタイムではありませんが、手軽に使えます。</p>
              <p className="text-xs text-g500">対応機種: BoTトーク、みてねGPS、みもりGPSトーク</p>
            </div>
            <div className="card-hover p-5">
              <h3 className="font-bold text-orange mb-2">テキストメッセージ</h3>
              <p className="text-sm text-g600 mb-3">定型文やスタンプを送信します。文字が読めないお子さまでも、スタンプで返信できます。</p>
              <p className="text-xs text-g500">対応機種: みてねGPS、Hamic（新規契約は終了）</p>
            </div>
            <div className="card-hover p-5">
              <h3 className="font-bold text-green-dark mb-2">音声通話</h3>
              <p className="text-sm text-g600 mb-3">電話のようにリアルタイムで会話できます。緊急時の安心感が高い方式です。</p>
              <p className="text-xs text-g500">対応機種: myFirst Fone、キッズケータイ</p>
            </div>
          </div>

          {/* 比較表 */}
          <h2 className="section-title">トーク対応機種の比較表</h2>
          <div className="overflow-x-auto mb-8">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue text-white">
                  <th className="p-3 text-left">機種名</th>
                  <th className="p-3 text-center">音声<br />メッセージ</th>
                  <th className="p-3 text-center">テキスト<br />メッセージ</th>
                  <th className="p-3 text-center">音声通話</th>
                  <th className="p-3 text-center">ビデオ<br />通話</th>
                  <th className="p-3 text-center">月額料金</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['BoTトーク', '○', '△（保護者のテキストを音声で代読）', '×', '×', '748円', '/review/bot-talk/'],
                  ['みてねGPS（トークPlus）', '○', '○（定型文）', '×', '×', '748円', '/review/mitene/'],
                  ['SayuU 2', '○', '○（テキストチャット）', '○', '×', '1,210円', '/review/sayuu/'],
                  ['はろここトーク', '○', '×', '×', '×', '748円', '/review/halococo/'],
                  ['みもりGPSトーク', '○', '△（文字を音声に変換して送信）', '×', '×', '748円', '/review/mimori/'],
                  ['myFirst Fone', '○', '○', '○', '○', '約980円〜', '/review/myfirst-fone/'],
                  ['Hamic（新規契約は終了）', '×', '○（チャット形式）', '○（Hamicアプリ）', '×', '1,100円', '/review/hamic/'],
                  ['キッズケータイ', '×', '○（SMS）', '○', '×', '660円〜', '/review/kids-phone/'],
                ].map(([name, voice, text, call, video, price, href]) => (
                  <tr key={name} className="border-b border-g100">
                    <td className="p-3"><Link href={href} className="text-blue hover:underline font-semibold">{name}</Link></td>
                    <td className="p-3 text-center text-g600">{voice}</td>
                    <td className="p-3 text-center text-g600">{text}</td>
                    <td className="p-3 text-center text-g600">{call}</td>
                    <td className="p-3 text-center text-g600">{video}</td>
                    <td className="p-3 text-center font-semibold text-g800">{price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* おすすめランキング */}
          <h2 className="section-title">トーク機能付きGPSのおすすめランキング</h2>
          <div className="space-y-4 mb-8">
            {[
              { rank: 1, name: 'BoTトーク', reason: '月額748円で親子の声のメッセージ（トーク）を無制限に送受信できます。保護者のテキストは音声AIが代読し、お子さまの声は文字起こしされます。見守りAIによる到着・出発の通知も備えています（BoT公式・2026年10月28日確認）。', href: '/review/bot-talk/' },
              { rank: 2, name: 'みてねみまもりGPS トークPlus', reason: '公式サイトで「利用者数No.1」と表記している機種にトーク機能を追加したプランです。月額748円で、使い慣れた「みてね」アプリで操作できる点が特長です。', href: '/review/mitene/' },
              { rank: 3, name: 'myFirst Fone', reason: '唯一、音声通話とビデオ通話の両方に対応しています。リアルタイムの会話を重視する場合に最適です。SOS機能も搭載しています。', href: '/review/myfirst-fone/' },
              { rank: 4, name: 'Hamic', reason: '端末の販売とシェアプランの新規受付が終了しており、これから契約することはできません（2026年12月29日 公式確認）。LINEに似たメッセージ機能でスタンプや写真をやり取りでき、利用中の方は2028年春のサービス終了予定まで使えます。', href: '/review/hamic/' },
              { rank: 5, name: 'SayuU', reason: 'トヨタの交通安全サポートを備えています。音声メッセージに加え、独自の安全機能が充実しています。', href: '/review/sayuu/' },
            ].map((item) => (
              <div key={item.rank} className="flex gap-4 items-start card-hover p-4">
                <span className="flex-shrink-0 w-10 h-10 rounded-full bg-blue text-white flex items-center justify-center font-bold">
                  {item.rank}
                </span>
                <div>
                  <h3 className="font-bold text-g800">
                    <Link href={item.href} className="text-blue hover:underline">{item.name}</Link>
                  </h3>
                  <p className="text-sm text-g600">{item.reason}</p>
                  {item.name === 'myFirst Fone' && <div className="mt-3"><MyfirstAffText /></div>}
                  {item.name === 'Hamic' && <div className="mt-3"><HamicAffText /></div>}
                </div>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}

          {/* CTA */}
          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">お子さまと会話ができるGPS端末の選び方</h2>
            <p className="text-g600 mb-6 text-sm">トーク機能付きGPSは、位置確認に加えて連絡手段も確保できます。</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/" className="btn-primary">全機種ランキングを見る</Link>
              <Link href="/purpose/safety/" className="btn-accent">防犯重視で選ぶ</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
