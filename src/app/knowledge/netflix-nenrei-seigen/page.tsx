import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "Netflixの年齢制限は何歳から？｜契約は18歳以上、日本の6区分とプロフィールごとの年齢制限・作品ブロック・ロックの設定手順をNetflix公式で確認【2026年12月】",
  description:
    "Netflixの年齢制限を利用規約と公式ヘルプで確認しました。契約できるのは18歳以上、日本の区分は全カテゴリ共通から18+までの6段階です。プロフィールごとの年齢制限、作品のブロック、暗証番号のロック、キッズプロフィール、視聴履歴、自動再生、ゲームの扱いをまとめています。",
  keywords: ["Netflix 年齢制限", "Netflix 年齢制限 設定", "Netflix ペアレンタルコントロール", "Netflix キッズ", "Netflix 子供"],
};

const CHECKED = '2026年12月19日確認';

const faqData = [
  {
    q: "Netflixは何歳から契約できますか？",
    a: "利用規約では、アカウントを作成できるのもゲストメンバーになれるのも18歳以上です。未成年者は成人の監督下でのみ利用できます。子どもに見せる場合は、保護者の契約の中に子ども用のプロフィールを作ります。",
  },
  {
    q: "Netflixの年齢制限はどんな区分がありますか？",
    a: "日本から閲覧した公式ヘルプでは、全カテゴリ共通・7+・10+・13+・16+・18+の6段階が表示されます。作品を再生したときの画面の上隅と、作品の詳細ページで確認できます。",
  },
  {
    q: "子どもが大人のプロフィールで見てしまうのを防げますか？",
    a: "保護者のプロフィールに4桁の暗証番号でロックをかけると、暗証番号なしでは開けなくなります。メインプロフィールのロック時に「新しいプロフィールの追加時に暗証番号を要求する」も選ぶと、新しいプロフィールを勝手に作ることも防げます。",
  },
  {
    q: "Netflixの年齢制限は映倫の区分と同じですか？",
    a: "同じではありません。映倫は劇場公開の映画を G・PG12・R15+・R18+ の4区分で審査しており、Netflix は6段階の独自の表示を使っています。当サイトが確認した Netflix の公式ヘルプには、映倫の区分との対応の記載は見当たりませんでした。",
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

export default function NetflixNenreiSeigenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Netflixの年齢制限", datePublished: '2026-12-19', dateModified: '2026-12-19', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "Netflixの年齢制限" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">動画配信</span>
            <span className="tag-pill bg-orange text-white">年齢制限</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">Netflixの年齢制限は何歳から？区分・設定手順・ロック</h1>
          <p className="text-g600 text-lg">Netflix を何歳から契約できるかと、子どもに見せるときの年齢制限の区分と設定を、Netflix の利用規約と公式ヘルプで確認しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：契約は18歳以上。子どもには保護者の契約内のプロフィールで年齢制限をかけます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>契約年齢</strong>：アカウント作成もゲストメンバーも18歳以上。未成年者は成人の監督下で利用（利用規約）。</li>
              <li>・<strong>区分</strong>：全カテゴリ共通・7+・10+・13+・16+・18+の6段階（日本の公式ヘルプ）。</li>
              <li>・<strong>設定</strong>：プロフィールごとに年齢制限・作品ブロック・4桁の暗証番号ロック・自動再生のオフ。</li>
              <li>・<strong>注意</strong>：保護者のプロフィールをロックしないと、子どもが切り替えて制限なしで見られます。</li>
            </ul>
          </div>

          <h2 className="section-title">利用規約の年齢：アカウントを作れるのは18歳以上</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">利用規約上の扱い</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">アカウントの作成</td>
                  <td className="p-3 text-left text-g700">18歳以上の方に限る</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ゲストメンバー</td>
                  <td className="p-3 text-left text-g700">18歳以上の方に限る</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">未成年者の利用</td>
                  <td className="p-3 text-left text-g700">成人の監督下でのみ利用できる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">Netflix の利用規約（最終更新：2026年4月10日）は、第1.2条「年齢制限」で、Netflix アカウントを作成できる人とゲストメンバーになれる人を18歳以上に限っています。未成年者は、成人の監督下でのみサービスを利用できるとしています。日本の成年年齢は、民法の改正により2022年4月1日から18歳です。</p>
          <p className="text-sm text-g700 mb-3">つまり、子どもが自分で契約するのではなく、保護者の契約の中に子ども用のプロフィールを作って見せる形が前提になります。以下の設定は、すべてこのプロフィール単位で行います。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.netflix.com/legal/termsofuse", "Netflix 利用規約 第1.2条")}、{a("https://www.moj.go.jp/MINJI/minji07_00218.html", "法務省「民法（成年年齢関係）改正」")}（{CHECKED}）</p>
          <h2 className="section-title">日本での年齢制限の区分：6段階</h2>
          <p className="text-sm text-g700 mb-3">Netflix の公式ヘルプでは、日本から閲覧した場合、映画やドラマに次の年齢制限（レーティング）が使われると表示されます。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">分類</th>
                  <th className="p-3 text-left border-b-2 border-blue">表示</th>
                  <th className="p-3 text-left border-b-2 border-blue">公式ヘルプの説明</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">キッズにオススメ</td>
                  <td className="p-3 text-left text-g700">全カテゴリ共通</td>
                  <td className="p-3 text-left text-g700">すべての視聴者にオススメ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">キッズにオススメ</td>
                  <td className="p-3 text-left text-g700">7+</td>
                  <td className="p-3 text-left text-g700">7才以上にオススメ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">キッズにオススメ</td>
                  <td className="p-3 text-left text-g700">10+</td>
                  <td className="p-3 text-left text-g700">10才以上にオススメ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中高生にオススメ</td>
                  <td className="p-3 text-left text-g700">13+</td>
                  <td className="p-3 text-left text-g700">13才以上にオススメ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">成人の方にオススメ</td>
                  <td className="p-3 text-left text-g700">16+</td>
                  <td className="p-3 text-left text-g700">16才以上にオススメ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">成人の方にオススメ</td>
                  <td className="p-3 text-left text-g700">18+</td>
                  <td className="p-3 text-left text-g700">18才以上にオススメ</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・年齢制限は、Netflix または現地の標準機構が設定します。暴力・性行為・成人向けの言葉遣い・ヌード・薬物使用などの頻度と影響をもとに決めると説明されています。</li>
            <li>・作品を初めて再生したときに画面の上隅に短時間表示されるほか、作品の詳細ページにも表示されます。決定理由となった内容（性行為・言葉遣い・暴力など）も併せて表示されます。</li>
            <li>・ドラマの詳細ページの年齢制限は、シリーズ全体で最も高いものを反映しています。シーズンごとの年齢制限はこれと異なる場合があります。</li>
            <li>・年齢制限は地域によって異なる場合があります。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.netflix.com/ja/node/2064", "Netflix ヘルプ「Netflixの映画やドラマの年齢制限」")}。区分は日本から閲覧した時点の表示です（{CHECKED}）</p>
          <h2 className="section-title">映倫の区分との関係</h2>
          <p className="text-sm text-g700 mb-3">映画館で公開される映画は、映画倫理機構（映倫）が G・PG12・R15+・R18+ の4区分で審査しています。一方、Netflix の年齢制限は上の6段階で、区分の数も名前も異なります。</p>
          <p className="text-sm text-g700 mb-3">当サイトが確認した Netflix の公式ヘルプ（年齢制限・ペアレンタルコントロール関連の記事）には、映倫の区分との対応についての記載は見当たりませんでした。劇場で R15+ だった作品が Netflix で何歳以上になるかは、作品ごとに Netflix の詳細ページで確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.eirin.jp/", "映画倫理機構 トップページ（区分一覧）")}、{a("https://www.eirin.jp/outline/index.html", "映画倫理機構「映倫について」")}、{a("https://help.netflix.com/ja/node/2064", "Netflix ヘルプ「年齢制限」")}（{CHECKED}）</p>
          <h2 className="section-title">保護者が使える機能の比較</h2>
          <p className="text-sm text-g700 mb-3">Netflix の公式ヘルプに書かれている保護者向けの機能を、当サイトで一覧にしました。いずれもプロフィールごとの設定です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">機能</th>
                  <th className="p-3 text-left border-b-2 border-blue">できること</th>
                  <th className="p-3 text-left border-b-2 border-blue">設定できる端末（公式ヘルプの記載）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">年齢制限</td>
                  <td className="p-3 text-left text-g700">選んだ区分以下の作品とゲームだけを表示する</td>
                  <td className="p-3 text-left text-g700">スマホ・タブレットのアプリ、ウェブブラウザ（キッズプロフィールはブラウザのみ）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">作品の視聴制限</td>
                  <td className="p-3 text-left text-g700">特定の作品を表示しない。同じコレクションの関連作品もブロックされる</td>
                  <td className="p-3 text-left text-g700">スマホ・タブレットのアプリ、ウェブブラウザ（テレビからは不可、キッズプロフィールはブラウザのみ）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">プロフィールロック</td>
                  <td className="p-3 text-left text-g700">4桁の暗証番号がないとプロフィールを開けないようにする</td>
                  <td className="p-3 text-left text-g700">スマホ・タブレットのアプリ、ウェブブラウザ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">新規プロフィールの暗証番号</td>
                  <td className="p-3 text-left text-g700">プロフィールを追加するときに暗証番号を求める</td>
                  <td className="p-3 text-left text-g700">ウェブブラウザ（メインプロフィールのみ）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">キッズプロフィール</td>
                  <td className="p-3 text-left text-g700">子ども向けに厳選された作品とゲームだけを表示する</td>
                  <td className="p-3 text-left text-g700">テレビ、スマホ・タブレット、ウェブブラウザ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">視聴履歴</td>
                  <td className="p-3 text-left text-g700">プロフィールごとに見た作品を確認し、CSV でダウンロードする</td>
                  <td className="p-3 text-left text-g700">ウェブブラウザ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">自動再生</td>
                  <td className="p-3 text-left text-g700">プレビューと次のエピソードの自動再生をそれぞれオフにする</td>
                  <td className="p-3 text-left text-g700">スマホ・タブレットのアプリ、ウェブブラウザ</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.netflix.com/ja/node/264", "Netflix ヘルプ「Netflixのペアレンタルコントロール」")}、{a("https://help.netflix.com/ja/node/114276", "同「プロフィールで年齢制限を設定または作品をブロックする方法」")}、{a("https://help.netflix.com/ja/node/114277", "同「プロフィールの暗証番号を追加、編集または削除する方法」")}（{CHECKED}）</p>
          <h2 className="section-title">プロフィールに年齢制限を設定する手順</h2>
          <p className="text-sm text-g700 mb-3"><strong>スマホ・タブレットのアプリ</strong>（Android・iPhone・iPad）</p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. Netflix アプリを開き、右下の「マイNetflix」をタップします。</li>
            <li>2. 画面上部のプロフィール名をタップし、「編集」をタップします。別のプロフィールは「プロフィールの管理」から選びます。</li>
            <li>3. 「ペアレンタルコントロール」→「年齢制限」をタップします。</li>
            <li>4. Netflix アカウントのパスワードを入力して本人確認をします。</li>
            <li>5. 希望する年齢制限のレベルを選びます。</li>
          </ol>
          <p className="text-sm text-g700 mb-3"><strong>ウェブブラウザ</strong></p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. ブラウザで「アカウント」ページを開き、「プロフィール」を選びます。</li>
            <li>2. 「ペアレンタルコントロールの設定」を選び、対象のプロフィールを選びます。</li>
            <li>3. メールアドレスか携帯電話番号に届いたコード、またはアカウントのパスワードで本人確認をします。</li>
            <li>4. 希望する年齢制限のレベルを選びます。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">アプリから変更するにはアカウントのパスワードが必要です。パスワードを設定していないアカウントは、ブラウザの手順で変更すると案内されています。キッズプロフィールの年齢制限を変える場合も、ブラウザを使う必要があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.netflix.com/ja/node/114276", "Netflix ヘルプ「プロフィールで年齢制限を設定または作品をブロックする方法」")}、{a("https://help.netflix.com/ja/node/2064", "同「年齢制限」")}（{CHECKED}）</p>
          <h2 className="section-title">特定の作品をブロックする</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・アプリでは「ペアレンタルコントロール」→「作品の視聴制限」、ブラウザでは「ペアレンタルコントロールの設定」→「作品の視聴制限」で、作品名を入力して追加します。</li>
            <li>・作品をブロックすると、同じコレクションや同じシリーズの関連作品もブロックされます。関連作品はブロック済みリストには個別に表示されません。</li>
            <li>・テレビやストリーミング端末からはブロックできません。キッズプロフィールで作品をブロックするにはブラウザが必要です。</li>
            <li>・ゲームでブロックできるのは、テレビやパソコンでプレイするゲームだけです。モバイルゲームはブロックできません。</li>
            <li>・ブロック済みリストに表示されるのは最初の100件です。それ以降も追加できますが、解除するときは作品を検索する必要があります。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.netflix.com/ja/node/114276", "Netflix ヘルプ「プロフィールで年齢制限を設定または作品をブロックする方法」")}（{CHECKED}）</p>
          <h2 className="section-title">プロフィールのロック（暗証番号）</h2>
          <p className="text-sm text-g700 mb-3">年齢制限は「そのプロフィールで見られる作品」を絞る設定です。子どもが保護者のプロフィールに切り替えれば制限のない作品が表示されるため、保護者のプロフィールには暗証番号のロックを併せてかけておくことを当サイトではおすすめしています。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・アプリでは「マイNetflix」→プロフィール名→「プロフィールの管理」→対象のプロフィール→「プロフィールロック」で、4桁の数字を設定します。</li>
            <li>・ロックしたプロフィールは、暗証番号を入力しないと開けず、そのプロフィールでダウンロードした作品も再生できません。</li>
            <li>・ブラウザでメインプロフィールにロックをかける際、「新しいプロフィールの追加時に暗証番号を要求する」にチェックを入れると、子どもが新しいプロフィールを勝手に作れなくなります。この設定はメインプロフィールでのみ使えます。</li>
            <li>・暗証番号を忘れた場合は、「暗証番号をお忘れですか?」か netflix.com/account から変更・削除できます。一部の古い端末ではプロフィールロックを使えません。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.netflix.com/ja/node/114277", "Netflix ヘルプ「プロフィールの暗証番号を追加、編集または削除する方法」")}、{a("https://help.netflix.com/ja/node/122551", "同「新しいプロフィールを追加する際に暗証番号を要求する方法」")}（{CHECKED}）</p>
          <h2 className="section-title">キッズプロフィールの特徴</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・プロフィールを追加するときに「キッズ」「お子様用プロフィール」などを選ぶと、Netflix キッズ向け画面になります（名称は端末によって異なります）。</li>
            <li>・子ども向けに厳選された映画・シリーズ・ゲームだけが表示され、アカウント設定には直接アクセスできません。</li>
            <li>・メールアドレスを登録できないため、子どもが直接 Netflix にログインすることはできません。</li>
            <li>・キッズプロフィールはメインプロフィールにはできません。</li>
            <li>・キッズ向け画面で許可されたレベルより上の年齢制限を選ぶと、そのプロフィールはキッズ向け画面ではなくなります。アカウントの利用開始時に自動で作られたキッズプロフィールは、許可されたレベルを超えて変更できません。</li>
            <li>・プロフィールは2013年以降に製造された端末でのみ追加できます。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">キッズ向け画面で許可される上限が日本でどの区分にあたるかは、当サイトが確認した公式ヘルプには明記されていませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.netflix.com/ja/node/114275", "Netflix ヘルプ「お子様用のプロフィールの作成方法」")}、{a("https://help.netflix.com/ja/node/108211", "同「Netflixキッズ向け画面で年齢制限を変更できません」")}（{CHECKED}）</p>
          <h2 className="section-title">視聴履歴の確認と、自動再生のオフ</h2>
          <p className="text-sm text-g700 mb-3"><strong>視聴履歴</strong>は、ブラウザで「アカウント」→「プロフィール」→対象のプロフィール→「視聴履歴」の順に開くと確認できます。ページ下部の「すべてダウンロード」で CSV ファイルとして保存することもできます。</p>
          <p className="text-sm text-g700 mb-3">なお、キッズではないプロフィールでは、利用者が視聴履歴の作品を非表示にできます（全端末から消えるまで最大24時間）。キッズプロフィールの「視聴履歴と評価」ページからは非表示にできません。履歴だけで視聴内容をすべて把握できるとは限らない点にご注意ください。</p>
          <p className="text-sm text-g700 mb-3"><strong>自動再生</strong>は2種類あり、どちらもプロフィールごとにオン・オフを切り替えます。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">設定</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">場所</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">プレビューの自動再生</td>
                  <td className="p-3 text-left text-g700">作品を選んでいる画面で予告などが自動で流れる</td>
                  <td className="p-3 text-left text-g700">アプリ：「マイNetflix」→プロフィール名→「プロフィールの管理」。ブラウザ：プロフィール→「再生設定」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">次のエピソードの自動再生</td>
                  <td className="p-3 text-left text-g700">シリーズの次の話が自動で始まる</td>
                  <td className="p-3 text-left text-g700">同上</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">iPad と一部の古いテレビ・ストリーミング端末は、プレビューの自動再生に対応していません。設定を変えたあと反映されない場合は、別のプロフィールに切り替えて戻すか、ログインし直すよう案内されています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.netflix.com/ja/node/101917", "Netflix ヘルプ「視聴履歴およびデバイスアクティビティの確認方法」")}、{a("https://help.netflix.com/ja/node/22205", "同「視聴履歴の作品を非表示にするには」")}、{a("https://help.netflix.com/ja/node/2102", "同「プレビューの自動再生をオン/オフする方法」")}、{a("https://help.netflix.com/ja/node/121518", "同「次のエピソードを自動再生する方法」")}（{CHECKED}）</p>
          <h2 className="section-title">Netflix ゲームの年齢制限</h2>
          <p className="text-sm text-g700 mb-3">Netflix のゲームの年齢制限は、国際年齢評価連合（IARC）と Apple の App Store が設定しており、端末の OS によって表示の形式が異なります。日本から閲覧した公式ヘルプでは、次の区分が表示されます。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">Android</th>
                  <th className="p-3 text-left border-b-2 border-blue">iPhone・iPad</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">3+（3才以上）</td>
                  <td className="p-3 text-left text-g700">4+（好ましくない内容は含まれない）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">7+</td>
                  <td className="p-3 text-left text-g700">9+</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">12+</td>
                  <td className="p-3 text-left text-g700">13+</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">16+</td>
                  <td className="p-3 text-left text-g700">16+</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">18+（成人のみに推奨）</td>
                  <td className="p-3 text-left text-g700">18+</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・プロフィールに設定した年齢制限によって、遊べるゲームが決まります。年齢制限がゲームの区分に満たない場合、そのプロフィールにはゲームが表示されないことがあります。</li>
            <li>・映画・ドラマの年齢制限とゲームの年齢制限の対応表は、日本から閲覧した公式ヘルプでは表示されず、確認できませんでした。</li>
            <li>・モバイルゲームはアプリストアからダウンロードし、Netflix のアカウントとプロフィールで遊びます。公式ヘルプには「広告や追加料金、アプリ内購入は一切ありません」と書かれています。</li>
            <li>・前述のとおり、モバイルゲームは作品ごとのブロックができません。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.netflix.com/ja/node/121877", "Netflix ヘルプ「Netflixのゲームの年齢制限」")}、{a("https://help.netflix.com/ja/node/121442", "同「モバイルデバイスでゲームをプレイする」")}（{CHECKED}）</p>
          <h2 className="section-title">料金とアプリの年齢区分</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">広告つきスタンダード</td>
                  <td className="p-3 text-left text-g700">月額990円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">スタンダード</td>
                  <td className="p-3 text-left text-g700">月額1,790円（ゲストメンバー1人を月額590円で追加可能）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">プレミアム</td>
                  <td className="p-3 text-left text-g700">月額2,590円（ゲストメンバーを1人あたり月額590円で2人まで追加可能）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">App Store（日本）</td>
                  <td className="p-3 text-left text-g700">12+</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Google Play（日本）</td>
                  <td className="p-3 text-left text-g700">12歳以上・保護者の指導を推奨</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">当サイトが確認したペアレンタルコントロールの公式ヘルプには、プランによって使える機能が違うという記載はありませんでした。アプリストアの年齢区分は、Netflix の利用規約の契約年齢（18歳以上）や作品ごとの年齢制限とは別の基準です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.netflix.com/ja/node/24926", "Netflix ヘルプ「プランと料金」")}、{a("https://apps.apple.com/jp/app/netflix/id363590051", "App Store Netflix")}、{a("https://play.google.com/store/apps/details?id=com.netflix.mediaclient&hl=ja&gl=JP", "Google Play Netflix")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://help.netflix.com/legal/termsofuse", "Netflix 利用規約")}、{a("https://help.netflix.com/ja/node/2064", "Netflix ヘルプ「年齢制限」")}、{a("https://help.netflix.com/ja/node/114277", "同「プロフィールの暗証番号」")}、{a("https://www.eirin.jp/outline/index.html", "映画倫理機構「映倫について」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/parental-control/" className="btn-primary">ペアレンタルコントロール</Link>
              <Link href="/knowledge/youtube-jidou-saisei-off/" className="btn-accent">YouTubeの自動再生をオフにする方法</Link>
              <Link href="/knowledge/twitch-nenrei-seigen/" className="btn-primary">Twitchの年齢制限</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
