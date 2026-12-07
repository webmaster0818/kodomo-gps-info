import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '隠しアプリの見つけ方｜iPhoneの「非表示」フォルダ・購入履歴、Androidのアプリ一覧・プライベートスペースの確認方法を公式で整理【2026年12月】',
  description:
    '子どものスマホで非表示にされたアプリの見つけ方を Apple・Google の公式ヘルプで整理しています。iPhone はアプリライブラリの「非表示」フォルダ・設定の非表示のアプリ・購入履歴、Android は設定のアプリ一覧・Google Play・プライベートスペース・ファミリーリンクで確認できます。',
  keywords: ['隠しアプリ 見つけ方', '非表示アプリ 見つけ方', 'iPhone 隠しアプリ', 'Android 隠しアプリ', 'プライベートスペース 見つけ方'],
};

const CHECKED = '2026年12月7日確認';
const IPH = 'https://support.apple.com/ja-jp/guide/iphone/iph00f208d05/ios';
const IPH18 = 'https://support.apple.com/ja-jp/guide/iphone/iph00f208d05/18.0/ios/18.0';
const LIB = 'https://support.apple.com/ja-jp/guide/iphone/iph87abad19a/ios';
const HIDDEN_PURCHASE = 'https://support.apple.com/ja-jp/108091';
const ASK = 'https://support.apple.com/ja-jp/105055';
const CS_USAGE = 'https://support.apple.com/ja-jp/guide/child-safety/iqq3w0eqiq1j/web';
const AND_APPS = 'https://support.google.com/android/answer/9431959?hl=ja';
const PLAY = 'https://support.google.com/googleplay/answer/113410?hl=ja&co=GENIE.Platform%3DAndroid';
const PRIV = 'https://support.google.com/android/answer/15341885?hl=ja';
const FL_APPS = 'https://support.google.com/families/answer/7103028?hl=ja&co=GENIE.Platform%3DAndroid';
const FL_ASK = 'https://support.google.com/families/answer/7039872?hl=ja&co=GENIE.Platform%3DAndroid';

const rows: [string, string, string][] = [
  ['iPhone', 'アプリライブラリ下部の「非表示」フォルダ', 'Face ID・Touch ID・パスコードの認証が必要'],
  ['iPhone', '設定 → アプリ → 非表示のアプリ', '非表示にしたアプリの一覧'],
  ['iPhone', 'App Store の購入履歴・非表示の購入済みアイテム', '無料アプリも購入履歴に載る'],
  ['iPhone（保護者の端末）', '設定 → ファミリー → 子ども → スクリーンタイムの使用状況', 'よく使われたアプリを確認'],
  ['Android', '設定 → アプリ →［アプリをすべて表示］', '端末に入っているアプリの一覧'],
  ['Android', 'Google Play →［アプリとデバイスの管理］', '［未インストール］で以前入れていたアプリも表示'],
  ['Android 15 以降', '［すべてのアプリ］を下にスクロール・設定のプライバシー', 'プライベートスペースは非表示にできる'],
  ['Android（保護者の端末）', 'ファミリーリンク → 利用時間 → アプリの利用制限', '子どもの端末のアプリ一覧'],
];

const faqData = [
  {
    q: '13歳未満の子どもは iPhone のアプリを非表示にできますか？',
    a: 'できません。Apple の iPhone ユーザガイドでは、ファミリー共有グループの13歳未満の子どもはアプリをロックしたり非表示にしたりできないと案内されています。13歳以上17歳未満は非表示にできますが、保護者はダウンロードされたアプリや使用時間を確認でき、スクリーンタイムで制限することもできます（2026年12月7日確認）。',
  },
  {
    q: 'iPhone で非表示にしたアプリの名前はどこにも出ませんか？',
    a: 'iOS 18 のユーザガイドでは、非表示にしたアプリの名前も、設定の「スクリーンタイム」「アプリ毎のバッテリー使用状況」や App Store の購入履歴などには引き続き表示されると案内されています。最新版のユーザガイドでは同じ記載を確認できませんでした。',
  },
  {
    q: 'Android のプライベートスペースは見つけられますか？',
    a: 'プライベートスペースは Android 15 以降の機能で、ロックすると中のアプリは［すべてのアプリ］や検索などに表示されません。［ロックされているプライベート スペースを非表示にする］をオンにすると、ロック中はスペース自体も［すべてのアプリ］に出なくなります。メインスペースに管理対象のアカウントがログインしている端末では使えないと案内されています。',
  },
  {
    q: '隠されたアプリを入れられないようにするには？',
    a: 'iPhone はスクリーンタイムの「承認と購入のリクエスト」、Android はファミリーリンクの［購入とダウンロードの承認］で、子どもがアプリを入れる前に保護者の承認を必要にできます。iPhone では無料アプリのダウンロードも承認の対象です。',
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

export default function KakushiAppMitsukekataPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '隠しアプリの見つけ方', datePublished: '2026-12-07', dateModified: '2026-12-07', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '隠しアプリの見つけ方' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">設定</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どものスマホの隠しアプリの見つけ方（iPhone・Android）</h1>
          <p className="text-g600 text-lg">iPhone の「非表示」機能や Android のプライベートスペースで隠されたアプリを確認する場所を、Apple・Google の公式ヘルプで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：iPhone は「非表示」フォルダと購入履歴、Android はアプリ一覧とプライベートスペースを見ます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>iPhone</strong>：非表示にしたアプリはアプリライブラリの「非表示」フォルダに移ります。設定の「非表示のアプリ」や App Store の購入履歴でも確認できます。13歳未満の子どもはアプリを非表示にできません。</li>
              <li>・<strong>Android</strong>：設定の［アプリ］→［アプリをすべて表示］で一覧を見られます。Android 15 以降は、プライベートスペースの中のアプリがロック中は表示されません。</li>
              <li>・<strong>保護者の端末から</strong>：iPhone はファミリー共有のスクリーンタイム、Android はファミリーリンクで、子どもの端末のアプリを確認できます。</li>
            </ul>
          </div>

          <h2 className="section-title">隠しアプリを確認する場所の一覧（当サイト整理）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">端末</th>
                  <th className="p-3 text-left border-b-2 border-blue">確認する場所</th>
                  <th className="p-3 text-left border-b-2 border-blue">わかること・注意点</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([d, w, n]) => (
                  <tr key={d + w} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{d}</td>
                    <td className="p-3 text-g700">{w}</td>
                    <td className="p-3 text-g700">{n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：下の各節に記載（{CHECKED}）</p>

          <h2 className="section-title">iPhone：非表示にしたアプリを見つける</h2>
          <ol className="space-y-2 text-sm text-g700 mb-3 list-decimal pl-5">
            <li>ホーム画面のページをすべて左にスワイプして、アプリライブラリを開きます。</li>
            <li>アプリライブラリの下部にある「非表示」フォルダをタップし、Face ID・Touch ID・パスコードのいずれかで認証します。</li>
            <li>非表示のアプリを一覧で見る場合は、設定アプリの「アプリ」→「非表示のアプリ」を開きます。</li>
          </ol>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・アプリを非表示にすると、ホーム画面・アプリライブラリ・検索結果から消えます。非表示の状態はその iPhone だけに適用され、iCloud では同期されません。</li>
            <li>・iOS 18 以降、最初からインストールされているアプリは非表示にできません。非表示にできるのは App Store から別にダウンロードしたアプリです。</li>
            <li>・ホーム画面から「取り除いた」だけのアプリは削除されておらず、アプリライブラリに残っています。アプリライブラリ上部の検索欄で名前を入れて探せます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a(IPH, 'iPhone ユーザガイド「iPhoneでアプリをロックする/非表示にする」')}・{a(IPH18, '同 iOS 18 版')}・{a(LIB, 'iPhone ユーザガイド「iPhoneのアプリライブラリでアプリを見つけて使用する」')}（{CHECKED}）</p>

          <h2 className="section-title">iPhone：購入履歴と使用状況で確かめる</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>非表示の購入済みアイテム</strong>：App Store で自分の写真（アカウント）→ 名前 →「非表示の購入済みアイテム」を開くと、購入リストから隠したアプリを確認・再表示できます。</li>
            <li>・<strong>スクリーンタイム</strong>：保護者の端末で「設定」→「ファミリー」→ 子どもの名前を開き、「1日の平均」または「今日よく使われたもの」をタップすると、子どもがよく使ったアプリを確認できます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a(HIDDEN_PURCHASE, 'Apple サポート「App Storeの購入済みコンテンツのリストでアプリを表示／非表示にする」')}・{a(CS_USAGE, 'Apple サポート「お子様のスクリーンタイムアクティビティを確認する」')}（{CHECKED}）</p>

          <h2 className="section-title">Android：アプリ一覧と Google Play で確かめる</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>設定のアプリ一覧</strong>：設定アプリの［アプリ］を開き、見つからない場合は［アプリをすべて表示］をタップします（機種によりメニュー名が異なることがあります）。</li>
            <li>・<strong>Google Play</strong>：Play ストアでプロフィールアイコン →［アプリとデバイスの管理］→［管理］を開きます。画面上部の［このデバイス］を［未インストール］に切り替えると、以前インストールしていたアプリも表示されます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a(AND_APPS, 'Android ヘルプ「Android スマートフォンでアプリの権限を変更する」')}・{a(PLAY, 'Google Play ヘルプ「Android アプリを再インストールして再度有効にする」')}（{CHECKED}）。Google のヘルプには AI で翻訳された内容を含む場合がある旨の注記があります。</p>

          <h2 className="section-title">Android 15 以降：プライベートスペース</h2>
          <p className="text-sm text-g700 mb-3">プライベートスペースは、端末の中に別のロックをかけた領域を作り、アプリを分けて入れられる機能です。ロック中は中のアプリが停止し、［すべてのアプリ］・設定・検索などに表示されません。［ロックされているプライベート スペースを非表示にする］をオンにすると、ロック中はスペースのコンテナ自体も［すべてのアプリ］から消えます。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・確認する場所：ホーム画面または［すべてのアプリ］を開き、［プライベート スペース］まで下にスクロールします。設定アプリの［セキュリティとプライバシー］→［プライバシー］→［プライベート スペース］からも開けます。</li>
            <li>・使える条件：Android 15 以降で、管理対象デバイスではなく、メインスペースに管理対象のアカウントがログインしていないこと。ファミリーリンクの子どものアカウントがこの「管理対象のアカウント」に当たるかは、ヘルプに明記がなく当サイトでは確認できていません。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a(PRIV, 'Android ヘルプ「プライベート スペースを使ってプライベートのアプリを隠す」')}（{CHECKED}）</p>

          <h2 className="section-title">保護者の端末から確認・予防する</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>ファミリーリンク（Android）</strong>：子どもを選び［利用時間］→［利用時間の制限］→［アプリの利用制限］で、子どもの端末のアプリ一覧を確認し、アプリごとにブロックできます。［管理］→［Google Play］→［購入とダウンロードの承認］で「すべてのコンテンツ」などを選ぶと、ダウンロード前に承認が必要になります。</li>
            <li>・<strong>承認と購入のリクエスト（iPhone）</strong>：保護者の端末のファミリー共有で設定すると、子どもがアプリを入手する前に保護者の承認が必要になります。24時間以内に承認しなかった場合、子どもはリクエストを再送信する必要があります。</li>
          </ul>
          <p className="text-xs text-g400 mb-3">出典：{a(FL_APPS, 'Google For Families ヘルプ「お子様が利用する Google Play のアプリを管理する」')}・{a(FL_ASK, '同「Google Play での購入の承認」')}・{a(ASK, 'Apple サポート「「承認と購入のリクエスト」でお子様の購入やダウンロードを承認する」')}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">端末全体の保護者向け機能は「<Link href="/knowledge/parental-control/" className="text-blue underline">ペアレンタルコントロールとは</Link>」、ファミリーリンクの設定は「<Link href="/knowledge/family-link-settei/" className="text-blue underline">ファミリーリンクの設定方法</Link>」で紹介しています。アプリを隠す背景に困りごとがある場合もあるため、見つけたときは子どもを責めずに理由を聞くことをおすすめします。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a(IPH, 'iPhone ユーザガイド')}・{a(IPH18, '同 iOS 18 版')}・{a(PRIV, 'Android ヘルプ')}・{a(ASK, 'Apple サポート')}・{a(FL_ASK, 'Google For Families ヘルプ')}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/parental-control/" className="btn-primary">ペアレンタルコントロールとは</Link>
              <Link href="/knowledge/family-link-settei/" className="btn-accent">ファミリーリンクの設定方法</Link>
              <Link href="/knowledge/smartphone-izon-app/" className="btn-primary">スマホ依存対策の無料機能</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
