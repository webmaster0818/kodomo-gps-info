import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'セーフサーチの設定方法｜Google・Yahoo! JAPAN・Bing・iPhoneの初期設定と子ども向けのロック方法を公式ヘルプで比較【2026年12月】',
  description:
    'セーフサーチの設定方法を各社の公式ヘルプで整理しています。Google（フィルタ・ぼかし・オフ）、Yahoo! JAPAN（強・中・弱とチャイルドロック）、Bing（厳密・中程度・オフ）の初期設定と、ファミリーリンクや iPhone のスクリーンタイムで子ども向けに固定する方法を比較しています。',
  keywords: ['セーフサーチ 設定', 'セーフサーチ 設定方法', 'セーフサーチ ロック', 'セーフサーチ 子供', 'Yahoo セーフサーチ'],
};

const CHECKED = '2026年12月7日確認';

const engines: [string, string, string, string][] = [
  ['Google', 'フィルタ／ぼかし／オフ', '18歳未満の可能性が検出された場合は「フィルタ」、それ以外は「ぼかし」', 'ファミリーリンクで管理する子どものアカウントは「フィルタ」でロックされ、変更できるのは保護者だけ'],
  ['Yahoo! JAPAN', '強／中／弱', '「中」（画像・動画だけが対象で、ウェブ検索は対象外）', '「チャイルドロック」で、未ログインまたは18歳未満の ID のときは自動で「強」。「弱」は18歳以上で登録した ID が必要'],
  ['Bing', '厳密／中程度／オフ', '「中程度」（画像・動画を除外し、テキストは除外しない）', '18歳未満は自動で厳格モードになる場合あり。ルーターや PC で strict.bing.com に割り当てると固定できる'],
];

const faqData = [
  {
    q: 'セーフサーチをオンにすれば有害なサイトは全部見えなくなりますか？',
    a: 'なりません。Google は「100% の精度ではありません」、Yahoo! JAPAN は「完全に除外されていることを保証するものではありません」と公式ヘルプで説明しています。また、Google のセーフサーチは Google 検索にだけ効き、他の検索エンジンやウェブサイトには影響しません（2026年12月7日確認）。',
  },
  {
    q: '子どもが自分でセーフサーチをオフにできないようにするには？',
    a: 'Google はファミリーリンクで子どものアカウントを管理すると「フィルタ」が自動でオンになりロックされ、子どもは変更できなくなります。Yahoo! JAPAN は18歳以上の ID でチャイルドロックを設定します。iPhone はスクリーンタイムの「成人向けウェブサイトを制限」を使います。家庭のネットワーク全体で固定する方法として、Google は forcesafesearch.google.com、Bing は strict.bing.com への割り当てを案内しています。',
  },
  {
    q: 'ファミリーリンクで管理していてもセーフサーチが効かないことはありますか？',
    a: 'Google の公式ヘルプでは、子どもが Google アカウントにログインしていない場合や、Google Go など別の検索アプリをインストールしている場合は、この設定が適用されないと案内されています。',
  },
  {
    q: 'iPhone の Safari でもセーフサーチは効きますか？',
    a: 'セーフサーチは検索エンジン側の設定で、Google の公式ヘルプでは Google 検索に対してのみ機能すると説明されています。iPhone 側では、スクリーンタイムの「成人向けウェブサイトを制限」が18歳未満の子どもに初期設定でオンになっており、検索エンジンの設定とは別にウェブサイトを制限できます。',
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

export default function SafesearchSetteiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'セーフサーチの設定方法', datePublished: '2026-12-07', dateModified: '2026-12-07', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'セーフサーチの設定方法' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">検索</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">セーフサーチの設定方法と子ども向けのロック</h1>
          <p className="text-g600 text-lg">Google・Yahoo! JAPAN・Bing のセーフサーチと、iPhone の Web フィルタの設定を、各社の公式ヘルプで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：子ども用は「一番強い設定」にして、変更できないようロックします</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>Google</strong>：google.com/safesearch で「フィルタ」を選びます。子どもの Android はファミリーリンクで管理すると「フィルタ」でロックされます。</li>
              <li>・<strong>Yahoo! JAPAN</strong>：初期設定の「中」ではウェブ検索が対象外です。「強」にしてチャイルドロックをかけます。</li>
              <li>・<strong>iPhone</strong>：スクリーンタイムの「成人向けウェブサイトを制限」が18歳未満には初期設定でオンです。セーフサーチはどの検索エンジンでも完全ではありません。</li>
            </ul>
          </div>

          <h2 className="section-title">検索エンジン別の設定と初期設定（当サイト整理）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">検索</th>
                  <th className="p-3 text-left border-b-2 border-blue">選べる設定</th>
                  <th className="p-3 text-left border-b-2 border-blue">初期設定</th>
                  <th className="p-3 text-left border-b-2 border-blue">子ども向けに固定する方法</th>
                </tr>
              </thead>
              <tbody>
                {engines.map(([e, s, d, l]) => (
                  <tr key={e} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{e}</td>
                    <td className="p-3 text-g700">{s}</td>
                    <td className="p-3 text-g700">{d}</td>
                    <td className="p-3 text-g700">{l}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a('https://support.google.com/websearch/answer/510?hl=ja', 'Google 検索ヘルプ「セーフサーチ」')}・{a('https://support.yahoo-net.jp/PccSearch/s/article/H000007973', 'Yahoo!検索ヘルプ「セーフサーチ」')}・{a('https://support.microsoft.com/ja-jp/bing/blocking-explicit-content-with-safesearch', 'Microsoft サポート「Bing のセーフサーチ」')}（{CHECKED}）</p>

          <h2 className="section-title">Google のセーフサーチ</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>設定方法</strong>：パソコンでセーフサーチ設定（google.com/safesearch）を開き、［フィルタ］［ぼかし］［オフ］から選びます。右上に鍵のアイコンがある場合は、設定がロックされています。</li>
            <li>・<strong>フィルタ</strong>：露骨な表現を含む結果をブロックします。18歳未満の可能性が Google のシステムで検出された場合の初期設定です。</li>
            <li>・<strong>ぼかし</strong>：露骨な表現を含む画像にぼかしが入ります。フィルタが適用されない場合の初期設定です。</li>
            <li>・<strong>効く範囲</strong>：Google 検索に対してのみ機能し、他の検索エンジンやウェブサイトには影響しません。保護者や学校はセーフサーチをロックできます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a('https://support.google.com/websearch/answer/510?hl=ja', 'Google 検索ヘルプ「セーフサーチ」')}（{CHECKED}）</p>

          <h2 className="section-title">ファミリーリンクで子どものセーフサーチを管理する</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・ファミリーリンクで子どものアカウントの管理を始めると、セーフサーチの「フィルタ」が自動的にオンになってロックされ、子どもは設定を変更できなくなります。</li>
            <li>・保護者はファミリーリンク アプリで子どもを選び、［管理］→［Google 検索］から設定を確認・変更できます。</li>
            <li>・子どもが Google アカウントにログインしていない場合や、Google Go など別の検索アプリをインストールしている場合は、この設定が適用されません。</li>
          </ul>
          <p className="text-xs text-g400 mb-3">出典：{a('https://support.google.com/families/answer/7086922?hl=ja', 'Google For Families ヘルプ「Google 検索の管理」')}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">ファミリーリンクの始め方は「<Link href="/knowledge/family-link-settei/" className="text-blue underline">ファミリーリンクの設定方法</Link>」で紹介しています。</p>

          <h2 className="section-title">Yahoo! JAPAN のセーフサーチとチャイルドロック</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・「検索設定」のページで、セーフサーチのレベルを［強］［中］［弱］から選びます。</li>
            <li>・［強］はウェブ検索・画像検索・動画検索の結果から成人向けデータを除きます。［中］は画像・動画が対象で、ウェブ検索は対象外です。初期設定は［中］です。</li>
            <li>・［弱］にするには、18歳以上として登録されている Yahoo! JAPAN ID でのログインが必要です。</li>
            <li>・チャイルドロックをかけると、未ログインまたは18歳未満の ID のときに自動でレベルが［強］になります。設定と解除は18歳以上の ID で行います。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：Yahoo!検索ヘルプ {a('https://support.yahoo-net.jp/PccSearch/s/article/H000007973', 'セーフサーチ')}・{a('https://support.yahoo-net.jp/PccSearch/s/article/H000007977', 'セーフサーチの設定')}（{CHECKED}）</p>

          <h2 className="section-title">Bing のセーフサーチ</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・［厳密］は露骨なテキスト・画像・動画を除外し、［中程度］は画像・動画を除外してテキストは除外しません。初期設定は［中程度］です。</li>
            <li>・現地の法律に準拠するため、18歳未満のユーザーは自動的に厳格モードに設定される場合があると案内されています。</li>
            <li>・ルーターや PC で www.bing.com を strict.bing.com に割り当てると、すべての検索で厳密な結果になります。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a('https://support.microsoft.com/ja-jp/bing/blocking-explicit-content-with-safesearch', 'Microsoft サポート「Bing のセーフサーチ」')}（{CHECKED}）</p>

          <h2 className="section-title">iPhone で成人向けサイトを制限する</h2>
          <ol className="space-y-2 text-sm text-g700 mb-3 list-decimal pl-5">
            <li>保護者の iPhone で設定アプリを開き、［ファミリー］→子どもの名前をタップします。</li>
            <li>［アプリとウェブサイト］をタップし、スクリーンタイムのパスコードを入力します。</li>
            <li>［機能制限］→「ウェブサイト」の下の［フィルタリング］で、「成人向けウェブサイトを制限」か「閲覧のリクエスト」を選びます。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">「成人向けウェブサイトを制限」は18歳未満、「閲覧のリクエスト」は13歳未満の子どもに初期設定でオンになっています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a('https://support.apple.com/ja-jp/105121', 'Apple サポート「ペアレンタルコントロール」')}（{CHECKED}）。手順は新しいペアレンタルコントロールの画面です。</p>

          <h2 className="section-title">家庭のネットワーク全体で固定する（Google）</h2>
          <p className="text-sm text-g700 mb-3">Google は、ネットワークの管理者向けに、Google のドメインを forcesafesearch.google.com に割り当てる方法を案内しています。DNS で設定するとネットワーク全体にかかり、ブラウザ側では元に戻せません。ルーターの設定が必要なため、対応しているかは機器の説明書で確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a('https://support.google.com/websearch/answer/186669?hl=ja', 'Google 検索ヘルプ「ネットワークでセーフサーチを強制する」')}（{CHECKED}）</p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              セーフサーチは検索結果だけの対策です。スマホの契約時に携帯会社が提供するフィルタリングは「<Link href="/knowledge/anshin-filter/" className="text-blue underline">あんしんフィルターとは</Link>」、YouTube の設定は「<Link href="/knowledge/youtube-jikan-seigen/" className="text-blue underline">YouTubeの時間制限のかけ方</Link>」で整理しています。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の各社公式ヘルプ・{a('https://support.google.com/websearch/answer/9448272?hl=ja', 'Google 検索ヘルプ')}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/anshin-filter/" className="btn-primary">あんしんフィルターとは</Link>
              <Link href="/knowledge/family-link-settei/" className="btn-accent">ファミリーリンクの設定方法</Link>
              <Link href="/knowledge/smartphone-izon-app/" className="btn-primary">スマホ依存対策の無料機能</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
