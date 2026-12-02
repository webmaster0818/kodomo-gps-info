import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '子どもの緊急連絡先カードの書き方｜自治体の様式4例の記載項目・持たせ方・アレルギーの伝え方を公的資料で確認【2026年12月】',
  description:
    '子どもに持たせる緊急連絡先カードについて、自治体・公的機関の様式4例の記載項目を比較し、名前を外から見えないようにする警察の注意、アレルギーの伝え方、公衆電話と171の使い方を公的資料で整理しています。',
  keywords: ['緊急連絡先カード', '緊急連絡先カード 子供', '子供 連絡先カード 書き方', '防災カード 子供', 'アレルギーカード 子供'],
};

const CHECKED = '2026年12月2日確認';
const SETAGAYA = 'https://www.city.setagaya.lg.jp/documents/612/14_setagayabosai_bosaimemo.pdf';
const KORIYAMA = 'https://www.city.koriyama.lg.jp/uploaded/attachment/18788.pdf';
const HIGASHIHIROSHIMA = 'https://www.city.higashihiroshima.lg.jp/soshiki/kenkofukushi/3/6/44747.html';
const ERCA = 'https://www.erca.go.jp/yobou/zensoku/sukoyaka/55/feature/';
const HELP_GUIDE2 = 'https://www.fukushi.metro.tokyo.lg.jp/documents/d/fukushi/2helpcard_guide';
const CAO = 'https://www.bousai.go.jp/kyoiku/keigen/gensai/pdf/tebiki.pdf';
const KANTEI = 'https://www.kantei.go.jp/jp/headline/bousai/sonae.html';
const KANAGAWA = 'https://www.police.pref.kanagawa.jp/kurashi/kodomo_jyosei/mesd0050.html';
const MHLW_QA = 'https://www.mhlw.go.jp/content/10600000/001733573.pdf';
const TOKYO_ALLERGY = 'https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/besshi6-202503';
const NTT_PHONE = 'https://www.ntt-east.co.jp/ptd/contents/mag_public_kind.html';
const NTT_PTD = 'https://www.ntt-east.co.jp/ptd/';
const NTT_171 = 'https://www.ntt-east.co.jp/saigai/voice171s/goriyou.html';

const Y = '○';
const N = '－';
const items = [
  { k: '氏名', s: Y, ko: Y, h: Y, e: Y },
  { k: '血液型', s: Y, ko: Y, h: Y, e: N },
  { k: '住所', s: Y, ko: N, h: Y, e: Y },
  { k: '電話番号', s: Y, ko: Y, h: Y, e: Y },
  { k: '緊急連絡先', s: Y, ko: Y, h: '○（最大3名）', e: Y },
  { k: '持病・アレルギー', s: Y, ko: Y, h: Y, e: '○（アレルギー疾患名・緊急時の対応）' },
  { k: '常備薬', s: N, ko: Y, h: N, e: N },
  { k: 'かかりつけ医療機関', s: N, ko: N, h: Y, e: Y },
  { k: '避難場所・集合場所', s: Y, ko: Y, h: N, e: N },
];

const faqData = [
  {
    q: '子どもの緊急連絡先カードには何を書けばよいですか？',
    a: '自治体や公的機関の様式では、氏名・電話番号・緊急連絡先が共通して載っています。世田谷区の防災メモは血液型・住所・持病・アレルギー・家族の集合場所など、環境再生保全機構の「緊急時お願いカード」は保護者氏名・かかりつけの医療機関連絡先・アレルギー疾患名や緊急時の対応などを項目にしています。お子さまに必要な情報を選んで書きます。',
  },
  {
    q: 'カードはランドセルの外に付けてもよいですか？',
    a: '神奈川県警察は、名前入りの用具を持っていると「○○ちゃん」と声をかけられて思わず反応してしまうことがあるため、氏名入りのものは外から見えないようにさせるよう呼びかけています。東京都のヘルプカードのガイドラインも、緊急連絡先等が書いてあるものは普段はかばんの内側に入れておき、困ったときに取り出す方法を挙げています。',
  },
  {
    q: '食物アレルギーがある子はどうすればよいですか？',
    a: '厚生労働省のホームページに掲載されている「アレルギー疾患の災害対応Q＆A集」は、アレルギーのある食品・服用中の薬・かかりつけの医療機関・家族の連絡先を記載したアレルギーカードを非常用持ち出し袋に入れておくことを紹介しています。東京都の食物アレルギー緊急時対応マニュアルは、119番通報の際にエピペン®の処方や使用の有無を伝えることを挙げています。',
  },
  {
    q: '子どもが携帯電話を持っていない場合、どう連絡させればよいですか？',
    a: 'NTT東日本によると、公衆電話から110番・119番などの緊急通話をかけるときは硬貨やカードは不要です。家族への連絡用に硬貨を持たせる場合は、カードに保護者の電話番号を書いておきます。NTT東日本は、公衆電話のある場所を知っておき、普段から実際に使ってみることも大切だとしています。',
  },
  {
    q: 'カードの内容はいつ見直せばよいですか？',
    a: '進級・転居・保護者の勤務先や電話番号の変更があったときに見直します。木更津市教育委員会は学校で保管する「救急こども安心カード」を毎年年度初めに保護者へ配布し記載事項の確認と修正を依頼しており、年度初めは見直しの目安になります。',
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

export default function KinkyuRenrakusakiCardPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '子どもの緊急連絡先カードの書き方', datePublished: '2026-12-02', dateModified: '2026-12-02', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '子どもの緊急連絡先カード' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">防災</span>
            <span className="tag-pill bg-orange text-white">防犯</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どもの緊急連絡先カード：書く項目・持たせ方・アレルギーの伝え方</h1>
          <p className="text-g600 text-lg">迷子・災害・けがのときに子どもが持っている連絡先カードについて、自治体・公的機関の様式と警察・NTT東日本の案内で確認しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：氏名・緊急連絡先を中心に必要な項目だけを書き、外から見えない場所に入れます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>書く項目</strong>：自治体の様式では氏名・電話番号・緊急連絡先が共通です。持病・アレルギー、かかりつけ医、集合場所を加える様式もあります。</li>
              <li>・<strong>持たせ方</strong>：警察は氏名入りのものを外から見えないようにするよう呼びかけています。</li>
              <li>・<strong>連絡手段</strong>：公衆電話から110番・119番は硬貨・カード不要です（NTT東日本）。</li>
            </ul>
          </div>

          <h2 className="section-title">自治体・公的機関の様式の記載項目（4例を当サイトで比較）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>項目</th>
                  <th className={th}>世田谷区「防災メモ」</th>
                  <th className={th}>郡山市「家族の緊急メモ」</th>
                  <th className={th}>東広島市「私の緊急連絡先カード」</th>
                  <th className={th}>環境再生保全機構「緊急時お願いカード」</th>
                </tr>
              </thead>
              <tbody>
                {items.map((r) => (
                  <tr key={r.k} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{r.k}</td>
                    <td className={td}>{r.s}</td>
                    <td className={td}>{r.ko}</td>
                    <td className={td}>{r.h}</td>
                    <td className={td}>{r.e}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-3">
            出典：<a href={SETAGAYA} target="_blank" rel="noopener noreferrer" className={a}>世田谷区「防災メモ」（PDF）</a>、<a href={KORIYAMA} target="_blank" rel="noopener noreferrer" className={a}>郡山市「わが家の防災メモ」（浸水ハザードマップ所収・PDF）</a>、<a href={HIGASHIHIROSHIMA} target="_blank" rel="noopener noreferrer" className={a}>東広島市「私の緊急連絡先カード」</a>、<a href={ERCA} target="_blank" rel="noopener noreferrer" className={a}>環境再生保全機構 すこやかライフ Vol.55「災害対策」</a>（{CHECKED}）。○は様式に欄があるもの、－は欄が無いものです。東広島市のカードは主に高齢者向けですが、希望すればどなたでも利用でき、記入内容は本人の判断で選べるとしています。
          </p>
          <p className="text-sm text-g700 mb-8">
            内閣府「減災のてびき」は、外出先でいつも身につけておきたいものとして「万一の際に役立つ身元や連絡先を記したカード」を挙げています（<a href={CAO} target="_blank" rel="noopener noreferrer" className={a}>内閣府防災</a>）。首相官邸も、日頃から安否確認の方法や集合場所などを事前に話し合っておくよう呼びかけています（<a href={KANTEI} target="_blank" rel="noopener noreferrer" className={a}>首相官邸「災害への備え」</a>）。
          </p>

          <h2 className="section-title">持たせ方：外から見えない場所に入れる</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>神奈川県警察</strong>：名前入りの用具を持っていると「○○ちゃん」と声をかけられて思わず反応してしまうことがあるとして、氏名入りのものは外から見えないようにさせるよう呼びかけています。</li>
            <li>・<strong>東京都ヘルプカードのガイドライン</strong>：緊急連絡先等が書いてあるものは、普段はかばんの内側に入れておき、困ったときに取り出す方法を挙げています。一方で、本人の意識がない場合に備え、外見からカードの有無が分かる方が効果的という東京消防庁の声も紹介しています。</li>
          </ul>
          <p className="text-xs text-g400 mb-3">
            出典：<a href={KANAGAWA} target="_blank" rel="noopener noreferrer" className={a}>神奈川県警察「防犯テキスト 子どもを犯罪から守るために」</a>、<a href={HELP_GUIDE2} target="_blank" rel="noopener noreferrer" className={a}>東京都「ヘルプカード作成・活用ガイドライン」（PDF）</a>（{CHECKED}）
          </p>
          <p className="text-sm text-g700 mb-8">
            二つの考え方を踏まえ、当サイトでは「カードはランドセルの内ポケットなど外から見えない場所に入れ、入れた場所を子ども本人と学校・習い事の先生に伝えておく」方法を一つの例として整理しています。
          </p>

          <h2 className="section-title">アレルギー・持病がある場合</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>アレルギーカード</strong>：厚生労働省のホームページに掲載されている「アレルギー疾患の災害対応Q＆A集」（令和7年3月）は、災害時に子どもと親がはぐれた場合にアレルギーの情報を伝えられるものとして、アレルギーのある食品・服用中の薬・かかりつけの医療機関・家族の連絡先を記載したアレルギーカードを紹介しています。</li>
            <li>・<strong>エピペン®</strong>：東京都の「食物アレルギー緊急時対応マニュアル」は、症状があったら5分以内に判断すること、119番通報の際にエピペン®の処方や使用の有無を伝えることを挙げています。処方を受けている場合は、カードにもその旨を書いておくと伝わりやすくなります。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={MHLW_QA} target="_blank" rel="noopener noreferrer" className={a}>アレルギー疾患の災害対応Q＆A集（厚生労働省ホームページ掲載・PDF）</a> 28頁、<a href={TOKYO_ALLERGY} target="_blank" rel="noopener noreferrer" className={a}>東京都「食物アレルギー緊急時対応マニュアル」（2025年3月版・PDF）</a>（{CHECKED}）
          </p>

          <h2 className="section-title">カードと一緒に教えておく連絡の方法</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>方法</th>
                  <th className={th}>NTT東日本の案内（要約）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">公衆電話の緊急通話</td>
                  <td className={td}>110番・118番・119番は硬貨やカードは不要。赤い緊急通報ボタンがある機種はボタンを押してからダイヤルします。停電時はテレホンカードは使えません。</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">公衆電話の場所</td>
                  <td className={td}>家・学校の近くなど公衆電話のある場所を知っておき、普段から実際に使ってみることも大切としています。</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 font-bold text-g800">災害用伝言ダイヤル171</td>
                  <td className={td}>あらかじめ家族間で伝言を録音する電話番号を決めておくことを勧めています。カードに「171で使う番号」を書いておくと迷いません。</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：<a href={NTT_PHONE} target="_blank" rel="noopener noreferrer" className={a}>NTT東日本「公衆電話の種類と利用方法」</a>、<a href={NTT_PTD} target="_blank" rel="noopener noreferrer" className={a}>NTT東日本「公衆電話インフォメーション」</a>、<a href={NTT_171} target="_blank" rel="noopener noreferrer" className={a}>NTT東日本「災害用伝言ダイヤル（171）ご利用方法」</a>（{CHECKED}）。171の詳しい使い方は「<Link href="/knowledge/saigai-dengon-dial-171/" className={a}>災害用伝言ダイヤル171</Link>」で整理しています。
          </p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              子ども用GPS端末やキッズケータイを持たせている場合も、電池切れや通信障害に備えて紙のカードを併用すると安心です。端末の電池の持ちは「<Link href="/knowledge/battery/" className={a}>GPS端末のバッテリー</Link>」、留守番を始めるときの約束事は「<Link href="/knowledge/rusuban-nansai-kara/" className={a}>子どもの留守番は何歳から</Link>」をご覧ください。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">
            出典は上記の各資料と<a href="https://www.city.kisarazu.lg.jp/soshiki/kyoiku/gakkokyoiku/1/1035.html" target="_blank" rel="noopener noreferrer" className={a}>木更津市教育委員会「救急こども安心カード」</a>（{CHECKED}）
          </p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/saigai-dengon-dial-171/" className="btn-primary">災害用伝言ダイヤル171</Link>
              <Link href="/knowledge/hikiwatashi-kunren/" className="btn-accent">引き渡し訓練</Link>
              <Link href="/knowledge/maigo-boushi-gps/" className="btn-primary">迷子防止のGPS</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
