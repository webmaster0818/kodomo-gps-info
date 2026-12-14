import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'ネットいじめの現状｜認知件数は令和7年度30,471件（6年で1.6倍）・小中高別の推移・法律上の扱い・削除の相談先を文部科学省と法務省の資料で確認【2026年12月】',
  description:
    'ネットいじめ（パソコンや携帯電話等でのひぼう・中傷）を、文部科学省の問題行動・不登校等調査（令和2〜7年度）で整理しています。小中高別の件数と割合、いじめ防止対策推進法の定義、書き込みの削除と相談先をまとめています。',
  keywords: ['ネットいじめ', 'ネットいじめ 件数', 'ネットいじめ 対策', 'SNS いじめ', 'ネットいじめ 相談'],
};

const CHECKED = '2026年12月15日確認';
const R7 = 'https://www.mext.go.jp/content/20261126-mxt-jidou02-100002753_h.pdf';
const R7G = 'https://www.mext.go.jp/content/20261226-mxt-jidou02-100012536_g.pdf';
const R6 = 'https://www.mext.go.jp/content/20260116-mxt_jidou02-100002753_1_3.pdf';
const R5 = 'https://www.mext.go.jp/content/20241031-mxt_jidou02-100002753_1_2.pdf';
const LIST = 'https://www.mext.go.jp/a_menu/shotou/seitoshidou/1302902.htm';
const LAW = 'https://laws.e-gov.go.jp/law/425AC1000000071';
const SOS = 'https://www.mext.go.jp/a_menu/shotou/seitoshidou/06112216.html';
const MOJ110 = 'https://www.moj.go.jp/JINKEN/jinken112.html';
const MOJNET = 'https://www.moj.go.jp/JINKEN/jinken88.html';
const MOJSTAT = 'https://www.moj.go.jp/content/001458953.pdf';
const IHAHO = 'https://www.soumu.go.jp/main_sosiki/joho_tsusin/d_syohi/ihoyugai.html';

const years: [string, number, number, number, number, number, string][] = [
  ['令和2年度', 7407, 8662, 2598, 203, 18870, '3.6%'],
  ['令和3年度', 9454, 9783, 2454, 209, 21900, '3.6%'],
  ['令和4年度', 9690, 11404, 2564, 262, 23920, '3.5%'],
  ['令和5年度', 10356, 11327, 2724, 271, 24678, '3.4%'],
  ['令和6年度', 11890, 12574, 2627, 274, 27365, '3.6%'],
  ['令和7年度', 13951, 13609, 2671, 240, 30471, '3.8%'],
];

const shares: [string, string][] = [
  ['小学校', '2.2%'],
  ['中学校', '9.3%'],
  ['高等学校', '13.0%'],
  ['特別支援学校', '5.7%'],
];

const faqData = [
  {
    q: 'ネットいじめは何件ありますか？',
    a: '文部科学省の令和7年度の調査で、いじめの態様のうち「パソコンや携帯電話等で、ひぼう・中傷や嫌なことをされる」は30,471件でした。令和2年度の18,870件から約1.6倍に増えています（当サイト計算・2026年12月15日確認）。',
  },
  {
    q: 'SNSでの悪口も法律上の「いじめ」に当たりますか？',
    a: 'いじめ防止対策推進法2条は、いじめを「心理的又は物理的な影響を与える行為（インターネットを通じて行われるものを含む。）」で、対象の児童等が心身の苦痛を感じているもの、と定めています。同じ学校に在籍しているなど一定の人的関係にある児童等による行為が対象です。',
  },
  {
    q: 'ネットに書かれた悪口を消してもらうには？',
    a: 'まずスクリーンショットなどで内容とURLを保存します。法務省の人権相談では削除依頼の方法を助言し、人権侵害に当たると判断した場合は法務局がプロバイダ等に削除を要請します。いじめ防止対策推進法19条3項でも、削除や発信者情報の開示を求めるときに法務局の協力を求められると定めています。',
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

export default function NetIjimePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'ネットいじめの現状', datePublished: '2026-12-15', dateModified: '2026-12-15', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'ネットいじめの現状' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">学校</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ネットいじめの現状｜件数の推移・法律・削除と相談先</h1>
          <p className="text-g600 text-lg">SNS やメッセージアプリでの悪口・中傷などの「ネットいじめ」について、文部科学省の調査と法律、法務省の相談窓口で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：ネットいじめは令和2年度から毎年増え、令和7年度は30,471件。小学校の件数が中学校を上回りました</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>件数</strong>：文部科学省の調査で「パソコンや携帯電話等で、ひぼう・中傷や嫌なことをされる」は令和7年度30,471件。令和2年度の18,870件から約1.6倍です（当サイト計算）。</li>
              <li>・<strong>割合</strong>：いじめ全体に占める割合は3.8%ですが、高校では13.0%と高く、学年が上がるほど割合が大きくなります。</li>
              <li>・<strong>対応</strong>：書き込みは消さずに保存し、学校と相談窓口へ。削除は法務局が助言・要請を行っています。</li>
            </ul>
          </div>

          <h2 className="section-title">ネットいじめの件数の推移（令和2〜7年度）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年度</th>
                  <th className="p-3 text-right border-b-2 border-blue">小学校</th>
                  <th className="p-3 text-right border-b-2 border-blue">中学校</th>
                  <th className="p-3 text-right border-b-2 border-blue">高等学校</th>
                  <th className="p-3 text-right border-b-2 border-blue">特別支援学校</th>
                  <th className="p-3 text-right border-b-2 border-blue">合計</th>
                  <th className="p-3 text-right border-b-2 border-blue">いじめ全体に占める割合</th>
                </tr>
              </thead>
              <tbody>
                {years.map(([y, e, j, h, s, t, r]) => (
                  <tr key={y} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{y}</td>
                    <td className="p-3 text-right text-g700">{e.toLocaleString()}</td>
                    <td className="p-3 text-right text-g700">{j.toLocaleString()}</td>
                    <td className="p-3 text-right text-g700">{h.toLocaleString()}</td>
                    <td className="p-3 text-right text-g700">{s.toLocaleString()}</td>
                    <td className="p-3 text-right font-bold text-g800">{t.toLocaleString()}</td>
                    <td className="p-3 text-right text-g700">{r}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">令和7年度は小学校が13,951件となり、中学校（13,609件）を初めて上回りました（令和2〜7年度の範囲で当サイトが比較）。文部科学省は、いじめの認知件数が増えた背景の一つに「SNS等のネット上のいじめの積極的な認知が進んだこと」を挙げ、いじめの解消率が74.1%（前年度76.1%）に下がった背景として「SNS上のいじめなどの見えづらく解消が確認しにくい事案の増加」を挙げています。</p>
          <p className="text-sm text-g700 mb-3">令和7年度からは「卑わいなことを言われたり、身体を触られたり、性的な動画・画像を撮影・送信されたりする」という態様も新たに調べられ、8,158件でした。</p>
          <p className="text-xs text-g400 mb-8">出典：文部科学省「児童生徒の問題行動・不登校等生徒指導上の諸課題に関する調査」の各年度の調査結果「いじめの態様」（{a(R7, '令和7年度')}・{a(R6, '令和6年度')}・{a(R5, '令和5年度')}・{a(LIST, '過去の調査の一覧')}）、{a(R7G, '令和7年度 結果の概要')}（{CHECKED}）。件数は国公私立の計。態様は複数回答のため、割合は各学校種のいじめ認知件数に対する構成比です。</p>

          <h2 className="section-title">学校種別の割合（令和7年度）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">学校種</th>
                  <th className="p-3 text-right border-b-2 border-blue">いじめのうちネットいじめの割合</th>
                </tr>
              </thead>
              <tbody>
                {shares.map(([k, v]) => (
                  <tr key={k} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{k}</td>
                    <td className="p-3 text-right text-g700">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">小学校は件数こそ多いものの、いじめ全体に占める割合は2.2%です。中学校では約11件に1件、高校では約8件に1件がネットいじめで、スマートフォンを持つ年齢が上がるほど比重が大きくなっています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(R7, '文部科学省 令和7年度 調査結果')}（{CHECKED}）</p>

          <h2 className="section-title">法律上の扱い（いじめ防止対策推進法）</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>定義（2条）</strong>：同じ学校に在籍しているなど一定の人的関係にある児童等が行う、心理的または物理的な影響を与える行為（<strong>インターネットを通じて行われるものを含む</strong>）で、対象の児童等が心身の苦痛を感じているもの。</li>
            <li>・<strong>学校の役割（19条1項）</strong>：学校と設置者は、ネット上の情報が広がりやすく発信者が匿名になりやすいことを踏まえ、児童と保護者に啓発を行います。</li>
            <li>・<strong>削除・開示（19条3項）</strong>：いじめを受けた児童等や保護者は、情報の削除を求めるときや発信者情報の開示を請求しようとするときに、必要に応じて法務局・地方法務局の協力を求めることができます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：e-Gov 法令検索 {a(LAW, 'いじめ防止対策推進法（平成25年法律第71号）')} 2条・19条（{CHECKED}）</p>

          <h2 className="section-title">ネットいじめに気づいたときの対応と相談先</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>記録を残す</strong>：書き込みの画面・URL・日時をスクリーンショットなどで保存してから、学校に相談します。</li>
            <li>・<strong>24時間子供SOSダイヤル 0120-0-78310</strong>（文部科学省）：夜間・休日を含めていつでも、原則として電話をかけた所在地の教育委員会の相談機関につながります。</li>
            <li>・<strong>こどもの人権110番 0120-007-110</strong>（法務省）：平日8:30〜17:15・無料。メール・LINE でも相談できます。</li>
            <li>・<strong>法務局のインターネット人権相談</strong>：削除依頼の方法を助言し、人権侵害に当たると判断した情報はプロバイダ等に削除を要請します。令和7年のネット上の人権侵害の新規救済手続は1,569件で、法務局が削除を要請したのは349件でした（子どもに限らない件数です）。</li>
            <li>・<strong>違法・有害情報相談センター</strong>（総務省の事業）：削除依頼の方法などを Web フォームで相談できます。</li>
          </ul>
          <p className="text-xs text-g400 mb-3">出典：{a(SOS, '文部科学省 24時間子供SOSダイヤル')}・{a(MOJ110, '法務省 こどもの人権110番')}・{a(MOJNET, '法務省「インターネット上の人権侵害をなくしましょう」')}・{a(MOJSTAT, '法務省「令和7年における人権侵犯事件の状況（概要）」')}・{a(IHAHO, '総務省 違法・有害情報への対応')}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">SNS で起きている被害全体は「<Link href="/knowledge/kodomo-sns-trouble/" className="text-blue underline">子どものSNSトラブル</Link>」、LINE の設定で防げることは「<Link href="/knowledge/line-kodomo-seigen/" className="text-blue underline">LINEの子ども向け制限</Link>」、家庭のルールづくりは「<Link href="/knowledge/kodomo-smartphone-rule/" className="text-blue underline">子どものスマホのルール</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a(R7, '文部科学省')}・{a(LAW, 'e-Gov 法令検索')}・{a(MOJNET, '法務省')}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-sns-trouble/" className="btn-primary">子どものSNSトラブル</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-accent">子どものスマホのルール</Link>
              <Link href="/knowledge/parental-control/" className="btn-primary">ペアレンタルコントロール</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
