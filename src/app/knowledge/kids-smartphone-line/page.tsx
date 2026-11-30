import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'キッズスマホ・キッズケータイでLINEは使える？機種別の可否・18歳未満の機能制限・フィルタリングの初期設定を公式で確認【2026年11月】',
  description:
    'キッズケータイ（KY-41C・SK-41D・mamorino6・キッズフォン4）とキッズ向けスマホでLINEが使えるかを、各社公式ページで確認しています。18歳未満の機能制限、年齢確認、あんしんフィルターでのLINEの扱いもまとめています。',
  keywords: ['キッズスマホ LINE', 'キッズケータイ LINE', 'キッズフォン LINE', '子供 LINE 何歳から', 'LINE 年齢確認 18歳未満'],
};

const CHECKED = '2026年11月30日確認';

type Row = { device: string; carrier: string; line: string; basis: string; href: string };

const rows: Row[] = [
  { device: 'KY-41C', carrier: 'ドコモ', line: '使えない', basis: '通話・「＋メッセージ」・GPSに機能を限定し、サイトへのアクセスやSNSへの投稿ができない', href: 'https://www.docomo.ne.jp/product/ky41c/' },
  { device: 'SK-41D', carrier: 'ドコモ', line: '使えない', basis: '家族など登録した相手とのみ、通話や「＋メッセージ」でやりとりできる', href: 'https://www.docomo.ne.jp/product/sk41d/' },
  { device: 'mamorino6', carrier: 'au', line: '使えない', basis: '登録した相手とのみ通話・「+メッセージ」・SMSが可能。Google Play ストアは利用できない', href: 'https://www.au.com/mobile/product/featurephone/mamorino6/' },
  { device: 'キッズフォン4', carrier: 'ソフトバンク', line: '使えない', basis: 'ウェブサイトの閲覧やアプリケーションの追加ができない', href: 'https://www.softbank.jp/mobile/products/mimamorimobile/kids-phone4/' },
  { device: 'TONE e22 など', carrier: 'トーンモバイル', line: '使える（一部機能を制限可）', basis: 'LINE のオープンチャットやスタンプの課金など一部の機能だけを制限できる（対象：TONE e22・e21・e20・e19・m17・動作確認済み Android）', href: 'https://tone.ne.jp/pickup/kids.html' },
  { device: '一般のスマートフォン', carrier: '各社', line: '使える（18歳未満は機能制限あり）', basis: '年齢確認ができない場合、ID・電話番号での友だち検索などが使えない（LINE ヘルプ）', href: 'https://help.line.me/line/smartphone/sp?lang=ja&contentId=20000400' },
];

const faqData = [
  {
    q: 'キッズケータイでLINEは使えますか？',
    a: 'ドコモ KY-41C・SK-41D、au mamorino6、ソフトバンク キッズフォン4 の公式ページでは、アプリの追加や SNS の利用ができない（または Google Play ストアが使えない）と案内されています。LINE の名前を挙げた記載はありませんが、アプリを追加できないため LINE は使えません。家族との連絡は通話と「＋メッセージ」・SMS で行います（2026年11月30日確認）。',
  },
  {
    q: 'LINEは何歳から使えますか？',
    a: 'LINE の利用規約に年齢の下限は書かれておらず、未成年者は親権者等の法定代理人の同意を得て利用するよう定められています。LINE の保護者向けページは、アプリストアの利用推奨年齢を12歳以上に引き上げると告知し、12歳未満の利用を禁止するものではないが家庭で話し合い保護者の許可を得て使うよう求めています。',
  },
  {
    q: '18歳未満だとLINEで使えない機能はありますか？',
    a: 'LINE は携帯各社と連携し、18歳未満には部分的な機能制限をしています。年齢確認ができない場合、LINE ID の設定、ID・電話番号による友だち検索、グループへの招待、オープンチャットの一部機能（検索など）が使えません。招待されたオープンチャットには参加できます。',
  },
  {
    q: '年齢確認は契約者と利用者のどちらの年齢で行われますか？',
    a: 'LINE の保護者向けページでは、契約者情報ではなく利用者情報で確認すると説明されています。正しく判定するには、携帯電話会社でお子さまを利用者として登録しておく必要があります。格安SIM（LINEモバイルを除く）では年齢確認ができない場合があるとも案内されています。',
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

export default function KidsSmartphoneLinePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'キッズスマホ・キッズケータイでLINEは使える？機種別の可否と18歳未満の機能制限', datePublished: '2026-11-30', dateModified: '2026-11-30', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'キッズスマホでLINEは使える？' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">LINE</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">キッズスマホ・キッズケータイでLINEは使える？機種別の可否と18歳未満の機能制限</h1>
          <p className="text-g600 text-lg">キッズケータイ4機種とキッズ向けスマホについて、LINE が使えるかどうかを各社の公式ページと LINE の公式ヘルプで確認しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：キッズケータイでは使えず、スマートフォンなら18歳未満も使えます（一部機能は制限）</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>キッズケータイ</strong>：ドコモ・au・ソフトバンクの現行機種はアプリを追加できないため、LINE は使えません。家族との連絡は通話と「＋メッセージ」・SMS です。</li>
              <li>・<strong>スマートフォン</strong>：LINE は使えますが、18歳未満と年齢確認をしていない利用者は ID・電話番号での友だち検索などが制限されます。</li>
              <li>・<strong>フィルタリング</strong>：ソフトバンクのあんしんフィルターでは、小学生・中学生の設定で LINE が「利用不可」になっています。使わせる場合は保護者が許可を設定します。</li>
            </ul>
          </div>

          <h2 className="section-title">機種別：LINE が使えるかどうか</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">機種</th>
                  <th className="p-3 text-left border-b-2 border-blue">会社</th>
                  <th className="p-3 text-left border-b-2 border-blue">LINE</th>
                  <th className="p-3 text-left border-b-2 border-blue">公式ページの記載</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.device} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{r.device}</td>
                    <td className="p-3 text-g700 whitespace-nowrap">{r.carrier}</td>
                    <td className="p-3 text-g700">{r.line}</td>
                    <td className="p-3 text-g700">{r.basis}（{a(r.href, '公式')}）</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：表内の各社公式ページ（{CHECKED}）。キッズケータイ4機種の公式ページには LINE の名前を挙げた記載はなく、「アプリを追加できない」「Google Play ストアが使えない」などの記載から当サイトで判断しています。</p>

          <h2 className="section-title">18歳未満の LINE でできないこと</h2>
          <p className="text-sm text-g700 mb-2">LINE は携帯各社と連携し、18歳未満の利用者に部分的な機能制限をしています。年齢確認ができない場合は、次の機能が使えません。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・LINE ID の設定</li>
            <li>・ID・電話番号による友だち検索</li>
            <li>・グループへの招待</li>
            <li>・オープンチャットの一部機能（検索など）。招待されたオープンチャットには参加できます</li>
          </ul>
          <p className="text-sm text-g700 mb-3">年齢確認は、ドコモ・au・ソフトバンク（ワイモバイル・LINEMO を含む）・楽天モバイルと一部の MVNO が提供する年齢情報判定サービスで行われます。判定は契約者ではなく利用者の情報で行われるため、お子さまを利用者として登録しておく必要があります。格安SIM（LINEモバイルを除く）では年齢確認ができない場合があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a('https://help.line.me/line/smartphone/sp?lang=ja&contentId=20000400', 'LINE ヘルプ「年齢確認」')}、{a('https://guide.line.me/ja/safety/parents', 'LINE 安心安全ガイド（保護者の方へ）')}、{a('https://guide.line.me/ja/safety/family', '同（ご家族の方へ）')}、{a('https://terms.line.me/line_terms?lang=ja', 'LINE 利用規約 2.3')}（{CHECKED}）</p>

          <h2 className="section-title">あんしんフィルターでの LINE の扱い</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>ソフトバンク</strong>：アクセス制限の一覧で、LINE は Android の「小学生」「中学生」、iOS の「4+」「9+」で利用不可、それより上の設定で利用可となっています（Android は2023年3月31日時点、iOS は2026年4月15日時点の表）。</li>
            <li>・<strong>au</strong>：案内資料（2026年10月時点）で、LINE などの一部アプリは初期設定時に利用を許可できると説明されています。</li>
            <li>・<strong>トーンモバイル</strong>：LINE を使わせたまま、オープンチャット・LINE 内課金・LINE カメラだけを制限する機能があります（Android のみ）。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a('https://www.softbank.jp/mobile/service/filtering/anshin-filter/access_control/', 'ソフトバンク あんしんフィルター アクセス制限')}、{a('https://www.au.com/content/dam/au-com/mobile/information/filtering.pdf', 'au フィルタリング案内（PDF）')}、{a('https://tone.ne.jp/family.html', 'TONE ファミリー')}（{CHECKED}）。ドコモの現行の公式ページでは、学齢ごとの LINE の扱いを確認できませんでした。</p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              LINE を使わせる場合の具体的な設定（友だち追加の許可・メッセージ受信拒否・利用時間の上限）は「<Link href="/knowledge/line-kodomo-seigen/" className="text-blue underline">LINEを子ども向けに制限する設定</Link>」で、フィルタリングの各社比較は「<Link href="/knowledge/anshin-filter/" className="text-blue underline">あんしんフィルターとは</Link>」でまとめています。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の各社公式ページ・LINE 公式ヘルプ（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/line-kodomo-seigen/" className="btn-primary">LINEの子ども向け制限設定</Link>
              <Link href="/knowledge/kids-keitai-shashin/" className="btn-accent">キッズケータイで写真を送る方法</Link>
              <Link href="/review/kids-phone4/" className="btn-primary">キッズフォン4のレビュー</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
