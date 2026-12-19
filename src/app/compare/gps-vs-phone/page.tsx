import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { MiteneAffText } from '@/components/AffiliateMitene';

export const metadata: Metadata = {
  title: '子供GPSとキッズケータイの違い｜料金・通話・防犯ブザーを6機種で比較【2026年12月】',
  description:
    '子供用GPS（みてねみまもりGPS・BoTトーク・あんしんウォッチャー）とキッズケータイ（ドコモ KY-41C・au mamorino6・ソフトバンク キッズフォン4）を、本体価格・月額・居場所確認の料金・24か月の総額・通話・防犯ブザー・重さ・電池で比較しました。各社の公式サイトで確認した値と確認日を載せています。',
};

const faqData = [
  {
    q: '子供GPSとキッズケータイの一番の違いは何ですか？',
    a: 'キッズケータイは電話番号を持つ携帯電話で、登録した家族などと音声通話ができます。子供用GPSは居場所の確認が中心で、通話はできない機種が多く、連絡は音声メッセージ（トーク機能）で行う機種が中心です。料金の面では、キッズケータイは月額の回線契約に加えて、居場所を確認するサービス（ドコモ イマドコサーチ 月額330円、ソフトバンク 位置ナビ 月額220円）が別に必要です。',
  },
  {
    q: '24か月使うと、どちらが安いですか？',
    a: '本体価格＋月額×24か月で単純計算すると、当サイトで比べた機種では、子供用GPSが約17,952円〜23,936円、キッズケータイが約37,840円〜52,752円でした（au mamorino6 は au PAY カードお支払い割を適用した場合の下限。ドコモ KY-41C は本体価格を12月18日に確認できなかったため除外）。キッズケータイは別に通話料がかかる場合があります。',
  },
  {
    q: '保護者のスマホのキャリアは関係ありますか？',
    a: 'ソフトバンクの位置ナビは、保護者側がソフトバンクかワイモバイルの回線である必要があります。ドコモのイマドコサーチは、見守る保護者がドコモ以外の回線でも利用できます。キッズケータイの家族間の通話無料は、同じキャリアの家族割への加入が条件です（au・ソフトバンク）。子供用GPSは機種ごとの専用アプリで見守るため、保護者のキャリアを問わない機種が中心です。',
  },
  {
    q: '防犯ブザーが付いているのはどちらですか？',
    a: '当サイトで比べたキッズケータイ3機種（KY-41C・mamorino6・キッズフォン4）は、いずれも防犯ブザーを搭載しています。子供用GPSでは搭載している機種が一部に限られます（例：みてねみまもりGPS トークPlus〈MB06〉）。作動したときに保護者へ届く内容は機種ごとに異なるため、防犯ブザー付きの機種の比較ページで確認できます。',
  },
  {
    q: '学校に持って行けるのはどちらですか？',
    a: '持ち込みの可否は学校ごとに決まっており、GPS端末・キッズケータイのどちらも一律ではありません。auは mamorino6 の製品ページで、学校への持ち込みは事前に学校へ確認するよう案内しています。購入前に学校の決まりを確認してください。',
  },
  {
    q: '両方持たせる必要はありますか？',
    a: '通話が必要になった時点でキッズケータイを追加するご家庭もありますが、月額は両方分かかります。子供用GPSの中にも、SayuU 2（月額1,210円）のように通話に対応した機種や、音声メッセージに対応した機種（月額748円前後）があるため、まずは連絡の方法（通話が必要か、メッセージで足りるか）を決めてから選ぶと重複を避けられます。',
  },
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

const typeRows: [string, string, string][] = [
  ['連絡の方法', '音声メッセージ（トーク機能のある機種）が中心。通話できる機種は一部（SayuU 2・myFirst Fone など）', '電話番号での音声通話（登録した家族など）。SMS・メッセージにも対応'],
  ['居場所の確認', '機種ごとの専用アプリ。月額料金に含まれる', 'キャリアの位置確認サービスを別に契約（イマドコサーチ 月額330円／位置ナビ 月額220円）'],
  ['保護者のキャリア', '問わない機種が中心', '位置ナビは保護者がソフトバンク・ワイモバイル。家族間の通話無料は同じキャリアの家族割が条件'],
  ['月額（税込）', '528円〜748円（下表の3機種）', '660円〜847円（回線）＋位置確認サービス'],
  ['本体価格（税込）', '5,280円〜11,000円（下表の3機種）', '22,000円〜29,520円（確認できた2機種）'],
  ['防犯ブザー', '搭載は一部の機種', '下表の3機種とも搭載'],
  ['重さ', '約53g〜61g（下表の3機種）', '約101g〜117g（SK-41D は約39g）'],
  ['充電の頻度（公式値）', '最大2か月（あんしんウォッチャー・みてね MG05）など', '連続待受 約260〜380時間（静止時の規格値）'],
];

type Model = {
  name: string;
  kind: 'GPS' | 'キッズケータイ';
  href: string;
  body: string;
  monthly: string;
  locate: string;
  total24: string;
  call: string;
  buzzer: string;
  weight: string;
  checked: string;
};

const models: Model[] = [
  {
    name: 'みてねみまもりGPS（MG05）',
    kind: 'GPS',
    href: '/review/mitene/',
    body: '5,280円',
    monthly: '528円',
    locate: '月額に含む',
    total24: '17,952円',
    call: '×（トーク機種 MT05・MB06 は音声メッセージ・月額748円）',
    buzzer: '×（MB06 は搭載）',
    weight: '61g',
    checked: '2026年12月18日',
  },
  {
    name: 'BoTトーク',
    kind: 'GPS',
    href: '/review/bot-talk/',
    body: '5,280円＋送料',
    monthly: '528円（GPSプラン）／748円（GPS&トークプラン）',
    locate: '月額に含む',
    total24: '17,952円（GPSプラン・送料別）',
    call: '×（GPS&トークプランで音声メッセージ）',
    buzzer: '×',
    weight: '約58g',
    checked: '2026年12月13日',
  },
  {
    name: 'あんしんウォッチャー',
    kind: 'GPS',
    href: '/review/anshin-watcher/',
    body: '11,000円',
    monthly: '539円',
    locate: '月額に含む',
    total24: '23,936円',
    call: '×',
    buzzer: '×',
    weight: '約53g',
    checked: '2026年12月3日',
  },
  {
    name: 'ドコモ キッズケータイ KY-41C',
    kind: 'キッズケータイ',
    href: '/review/ky-41c/',
    body: '12月18日はドコモオンラインショップがメンテナンス中で確認できず（公式でご確認ください）',
    monthly: '660円（キッズケータイプラン・2026年12月1日改定）',
    locate: 'イマドコサーチ 330円（見守る方）',
    total24: '月額分のみ 23,760円＋本体代',
    call: '○（家族など登録した相手と通話）',
    buzzer: '○ 約100dB（作動時に緊急連絡先へ発信）',
    weight: '約109g',
    checked: '2026年12月9日（月額）',
  },
  {
    name: 'au mamorino6',
    kind: 'キッズケータイ',
    href: '/review/mamorino6/',
    body: '22,000円（auオンラインショップ）',
    monthly: '847円（ジュニアケータイプランME。au PAY カードお支払い割で660円）',
    locate: '製品の居場所お知らせ機能（ココセコム連携など）',
    total24: '42,328円（割引適用時 37,840円）',
    call: '○（家族間の国内通話無料は同一の家族割が条件）',
    buzzer: '○（保護者へ発信・位置と画像を送信）',
    weight: '約101g',
    checked: '2026年12月18日（本体）・11月18日（月額）',
  },
  {
    name: 'ソフトバンク キッズフォン4',
    kind: 'キッズケータイ',
    href: '/review/kids-phone4/',
    body: '29,520円（820円×36回）',
    monthly: '748円（基本プラン2〈キッズフォン〉）',
    locate: '位置ナビ 220円（保護者側・ソフトバンクかワイモバイルが必要）',
    total24: '52,752円',
    call: '○（家族間の国内通話無料は家族割引が必要）',
    buzzer: '○（撮影機能付き・位置と写真を送信）',
    weight: '約117g',
    checked: '2026年11月29日（本体）・11月18日（月額）',
  },
];

const sources: [string, string][] = [
  ['ドコモ キッズケータイ KY-41C 製品ページ（2026年12月18日確認）', 'https://www.docomo.ne.jp/product/ky41c/'],
  ['ドコモ キッズケータイ SK-41D 製品ページ（2026年12月18日確認）', 'https://www.docomo.ne.jp/product/sk41d/'],
  ['au mamorino6 製品ページ（2026年12月18日確認）', 'https://www.au.com/mobile/product/featurephone/mamorino6/'],
  ['ソフトバンク キッズフォン4（当サイトのレビュー：2026年11月29日確認）', '/review/kids-phone4/'],
  ['キッズケータイの料金プランと位置確認サービス（当サイト：2026年11月18日・12月9日確認）', '/review/kids-phone/'],
  ['みてねみまもりGPS・BoTトーク・あんしんウォッチャーの料金と仕様（各レビューに公式URLと確認日を掲載）', '/compare/bot-vs-mitene/'],
];

export default function GpsVsPhonePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '子供GPSとキッズケータイの違い｜料金・通話・防犯ブザーを6機種で比較', datePublished: '2026-03-15', dateModified: '2026-12-18', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: '比較', href: '/compare/' }, { name: 'GPS vs キッズケータイ' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">比較</span>
            <span className="tag-pill bg-orange text-white">6機種・公式値</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">
            子供GPSとキッズケータイの違い｜料金・通話・防犯ブザーを6機種で比較
          </h1>
          <p className="text-g600">
            子供用GPS 3機種とキッズケータイ 3機種を、各社の公式サイトで確認した値で比べました。確認日は表の各行に記載しています（最終確認 2026年12月18日）。
          </p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="rounded-2xl border-2 border-blue p-6 mb-10">
            <h2 className="text-xl font-extrabold text-g800 mb-3">結論：決め手は「通話が必要か」と「24か月の総額」</h2>
            <ul className="space-y-2 text-g700">
              <li>・<strong>電話で話したい</strong>なら<strong>キッズケータイ</strong>。電話番号での通話と防犯ブザー（3機種とも搭載）が使えます。</li>
              <li>・<strong>居場所がわかればよい・メッセージで足りる</strong>なら<strong>子供用GPS</strong>。24か月の総額は約17,952円〜23,936円で、キッズケータイ（約37,840円〜52,752円）の半分以下でした。</li>
              <li>・キッズケータイで居場所を見るには、<strong>回線の月額とは別に位置確認サービス</strong>（イマドコサーチ 330円／位置ナビ 220円）が必要です。</li>
            </ul>
          </div>

          <h2 className="section-title">種類ごとの違い（早見表）</h2>
          <div className="overflow-x-auto mb-10">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="py-3 px-3 text-left font-bold text-g800">項目</th>
                  <th className="py-3 px-3 text-left font-bold text-blue">子供用GPS</th>
                  <th className="py-3 px-3 text-left font-bold text-orange">キッズケータイ</th>
                </tr>
              </thead>
              <tbody>
                {typeRows.map(([item, gps, phone]) => (
                  <tr key={item} className="border-b border-g100 align-top">
                    <td className="py-3 px-3 font-semibold text-g700 whitespace-nowrap">{item}</td>
                    <td className="py-3 px-3 text-g600">{gps}</td>
                    <td className="py-3 px-3 text-g600">{phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="section-title">6機種の料金と機能（税込）</h2>
          <p className="text-sm text-g600 mb-3">
            24か月の総額は「本体価格＋（月額＋位置確認サービス）×24か月」の単純計算です。通話料・送料・事務手数料・割引キャンペーンは含みません。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-xs md:text-sm border-collapse min-w-[900px]">
              <thead>
                <tr className="bg-blue-light">
                  <th className="py-2 px-2 text-left font-bold text-g800">機種</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">本体価格</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">月額</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">居場所の確認</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">24か月の総額</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">通話</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">防犯ブザー</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">重さ</th>
                  <th className="py-2 px-2 text-left font-bold text-g800">確認日</th>
                </tr>
              </thead>
              <tbody>
                {models.map((m) => (
                  <tr key={m.name} className="border-b border-g100 align-top">
                    <td className="py-2 px-2 font-semibold">
                      <span className={m.kind === 'GPS' ? 'text-blue' : 'text-orange'}>{m.kind}</span>
                      <br />
                      <Link href={m.href} className="text-g800 underline">{m.name}</Link>
                    </td>
                    <td className="py-2 px-2 text-g600">{m.body}</td>
                    <td className="py-2 px-2 text-g600">{m.monthly}</td>
                    <td className="py-2 px-2 text-g600">{m.locate}</td>
                    <td className="py-2 px-2 text-g800 font-semibold">{m.total24}</td>
                    <td className="py-2 px-2 text-g600">{m.call}</td>
                    <td className="py-2 px-2 text-g600">{m.buzzer}</td>
                    <td className="py-2 px-2 text-g600">{m.weight}</td>
                    <td className="py-2 px-2 text-g500">{m.checked}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g500 mb-10">
            ※ドコモ KY-41C の本体価格は、2026年12月18日・19日ともドコモオンラインショップがメンテナンス中で確認できませんでした。購入前にドコモの公式サイトでご確認ください。小型の SK-41D（約39g・SOSボタン）も同じキッズケータイプラン（月額660円）で使えます。
          </p>

          <h2 className="section-title">居場所の確認方法の違い</h2>
          <div className="grid md:grid-cols-2 gap-4 mb-10">
            <div className="card-hover p-5">
              <h3 className="font-bold text-blue mb-2">子供用GPS：専用アプリで確認（料金は月額に含む）</h3>
              <p className="text-sm text-g700">
                保護者のスマートフォンに専用アプリを入れて見守ります。上の3機種は、居場所の確認が月額料金に含まれています。見守る人数は、みてねみまもりGPSが「制限なし」、BoTトークが「何人で見守っても追加料金なし」と公式FAQで案内しています。
              </p>
            </div>
            <div className="card-hover p-5">
              <h3 className="font-bold text-orange mb-2">キッズケータイ：キャリアの位置確認サービスを別に契約</h3>
              <p className="text-sm text-g700">
                ドコモは「イマドコサーチ」（月額330円・見守る方が契約。保護者はドコモ以外の回線でも可）、ソフトバンクは「位置ナビ」（月額220円・保護者側がソフトバンクかワイモバイル）を使います。保護者のキャリアによっては使えない組み合わせがあるため、契約前に確認が必要です。
              </p>
            </div>
          </div>

          <h2 className="section-title">連絡の方法：通話か、メッセージか</h2>
          <p className="text-g700 mb-3">
            キッズケータイは電話番号を持つため、登録した家族などと通話できます。子供用GPSは、ボタンを押して録音した声を送る<strong>音声メッセージ（トーク機能）</strong>が中心です。
          </p>
          <p className="text-g700 mb-10">
            子供用GPSでも、<Link href="/review/sayuu/" className="text-blue underline">SayuU 2</Link>（月額1,210円）は保護者のアプリとの双方向通話に対応し、<Link href="/review/myfirst-fone/" className="text-blue underline">myFirst Fone</Link> は専用SIM（月額980円）でアプリ通話ができます（電話番号での通話は不可）。通話できる機種は<Link href="/purpose/talk/" className="text-blue underline">トーク・通話機能付きの比較</Link>にまとめています。
          </p>

          <h2 className="section-title">防犯ブザー・重さ・充電</h2>
          <ul className="space-y-2 text-g700 mb-10">
            <li>・<strong>防犯ブザー</strong>：キッズケータイ3機種はいずれも搭載し、鳴らすと保護者へ発信や位置の送信をします。子供用GPSで搭載しているのは一部の機種です。作動時に届く内容は<Link href="/knowledge/bouhan-buzzer-gps/" className="text-blue underline">防犯ブザー付きのGPS・キッズケータイの比較</Link>で機種ごとに確認できます。</li>
            <li>・<strong>重さ</strong>：キッズケータイは約101g〜117g（KY-41C 約109g・mamorino6 約101g・キッズフォン4 約117g）、子供用GPSは約53g〜61gです。ドコモの SK-41D は約39gと小型です。</li>
            <li>・<strong>充電</strong>：あんしんウォッチャーとみてね MG05 は公式値で最大2か月です。キッズケータイの連続待受は約260〜380時間（静止時の規格値）で、通話や位置確認の回数で短くなります。</li>
          </ul>

          <h2 className="section-title">どちらを選ぶか（条件別）</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <div className="card-hover p-6">
              <h3 className="font-bold text-blue mb-3">子供用GPSが合う条件</h3>
              <ul className="space-y-2 text-sm text-g700">
                <li>・連絡は音声メッセージで足り、居場所の確認が主な目的</li>
                <li>・24か月の総額を2万円前後に抑えたい</li>
                <li>・保護者のスマホのキャリアがばらばら</li>
                <li>・ランドセルに入れておける軽い端末がよい</li>
              </ul>
            </div>
            <div className="card-hover p-6">
              <h3 className="font-bold text-orange mb-3">キッズケータイが合う条件</h3>
              <ul className="space-y-2 text-sm text-g700">
                <li>・塾や習い事の行き帰りに電話で連絡を取りたい</li>
                <li>・防犯ブザーと通話を1台にまとめたい</li>
                <li>・保護者が同じキャリアで、家族割を使える</li>
                <li>・本体代を含めて4〜5万円台（24か月）を許容できる</li>
              </ul>
            </div>
          </div>
          <p className="text-g700 mb-10">
            学年ごとの選び方は<Link href="/purpose/elementary/" className="text-blue underline">小学生のGPS比較</Link>、スマホとの比較は<Link href="/knowledge/smartphone-vs-gps/" className="text-blue underline">スマホとGPSのどちらがよいか</Link>で解説しています。
          </p>

          <div className="mb-10"><MiteneAffText /></div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}

          <h2 className="section-title mt-10">出典</h2>
          <ul className="space-y-1 text-sm text-g600 mb-10">
            {sources.map(([label, url]) => (
              <li key={url}>・{url.startsWith('/') ? <Link href={url} className="text-blue underline">{label}</Link> : <a href={url} target="_blank" rel="noopener noreferrer" className="text-blue underline">{label}</a>}</li>
            ))}
          </ul>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">子供用GPSの全機種比較</h2>
            <p className="text-g600 mb-6 text-sm">子供用GPSを選ぶ場合は、全機種の比較ランキングと料金比較をご覧ください。</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/compare/2026-ranking/" className="btn-primary">GPS端末ランキング</Link>
              <Link href="/compare/price/" className="btn-accent">月額料金比較</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
