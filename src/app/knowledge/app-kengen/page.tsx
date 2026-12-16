import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "アプリの権限とは｜子どものスマホで確認したい位置情報・カメラ・マイク・連絡先の見直し方と、保護者だけが許可できる設定【2026年12月】",
  description:
    "アプリの権限の意味と確認手順を、AppleとGoogleの公式ヘルプで整理しています。位置情報の4つの選択肢、ファミリーリンクで保護者だけが許可できるようにする設定、見守りアプリの権限を切るときの注意点も掲載しています。",
  keywords: ["アプリ 権限", "アプリ 権限 確認", "アプリ 権限 子供", "アプリ 権限 位置情報"],
};

const CHECKED = '2026年12月17日確認';

const faqData = [
  {
    q: "アプリの権限を「許可しない」にすると、どうなりますか？",
    a: "その機能だけが使えなくなります。たとえばカメラを許可しない場合、そのアプリでは撮影ができません。アプリによっては正常に動作しない場合がありますが、設定から後で許可に変更できます。",
  },
  {
    q: "「アプリの使用中のみ許可」と「常に許可」はどちらを選べばよいですか？",
    a: "一般的なアプリでは、使用中のみの許可で足りる場合が多いと当サイトでは考えています。到着の通知など、画面を閉じている間も位置情報を使う見守りアプリでは「常に許可」が必要な場合があります。各アプリの案内をご確認ください。",
  },
  {
    q: "使っていないアプリの権限はどうなりますか？",
    a: "Androidには、使用していないアプリを一時停止し、権限を自動的に削除する設定があります。設定アプリ＞［アプリ］＞アプリ名＞［使用されていないアプリの設定］で確認できます。",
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

export default function AppKengenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "アプリの権限の見直し方", datePublished: '2026-12-17', dateModified: '2026-12-17', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "アプリの権限の見直し方" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">スマホ</span>
            <span className="tag-pill bg-orange text-white">プライバシー</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">アプリの権限とは｜子どものスマホで見直す手順と保護者の設定</h1>
          <p className="text-g600 text-lg">子どものスマートフォンに入っているアプリの権限を見直す手順を、AppleとGoogleの公式ヘルプで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">アプリの権限は、アプリに位置情報・カメラ・連絡先などの利用を許可する設定で、後からいつでも変更できます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>iPhone</strong>：「設定」＞「プライバシーとセキュリティ」で、情報の種類ごとに確認します。</li>
              <li>・<strong>Android</strong>：設定アプリ＞［アプリ］＞アプリ名＞［権限］で、アプリごとに確認します。</li>
              <li>・<strong>子どものAndroid</strong>：ファミリーリンクで、権限を許可できる人を「保護者のみ」に変更できます。</li>
            </ul>
          </div>

          <h2 className="section-title">権限の種類と、許可するとできること</h2>
          <p className="text-sm text-g700 mb-3">Androidヘルプに掲載されている権限のうち、子どものスマートフォンで確認しておきたいものを抜き出しました。右の列は、許可を判断するときの当サイトの目安です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">権限</th>
                  <th className="p-3 text-left border-b-2 border-blue">許可するとアプリができること</th>
                  <th className="p-3 text-left border-b-2 border-blue">許可を見直す目安</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">位置情報</td>
                  <td className="p-3 text-left text-g700">端末の位置情報を使う</td>
                  <td className="p-3 text-left text-g700">地図や見守りアプリには必要です。ゲームや写真加工のアプリでは、必要な理由を確かめます</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">カメラ</td>
                  <td className="p-3 text-left text-g700">写真や動画を撮影する</td>
                  <td className="p-3 text-left text-g700">撮影やビデオ通話の機能を使わないアプリでは、許可しない選択もできます</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">マイク</td>
                  <td className="p-3 text-left text-g700">音声を録音する</td>
                  <td className="p-3 text-left text-g700">通話や音声の投稿をしないアプリでは、許可しない選択もできます</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">連絡先</td>
                  <td className="p-3 text-left text-g700">連絡先の情報を使う</td>
                  <td className="p-3 text-left text-g700">友だちの電話番号も含まれます。友だち検索を使わない場合は、許可しない選択もできます</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">写真と動画</td>
                  <td className="p-3 text-left text-g700">端末の写真と動画を使う</td>
                  <td className="p-3 text-left text-g700">投稿しないアプリでは、許可しない選択もできます</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">SMS</td>
                  <td className="p-3 text-left text-g700">SMSの送信と確認を行う</td>
                  <td className="p-3 text-left text-g700">SMSを使うアプリ以外が求めてきた場合は、許可する前に保護者が確認します</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">許可しないと動かない機能があるため、すべてを拒否する必要はありません。Googleも、権限を無効にすると正常に動作しないアプリがあると案内しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/android/answer/9431959?hl=ja", "Androidヘルプ「アプリの権限を変更する」")}・{a("https://support.google.com/families/answer/10436839?hl=ja", "Google For Families ヘルプ「お子様が利用するアプリの権限を管理する」")}。右の列は当サイトの見解です（{CHECKED}）</p>
          <h2 className="section-title">iPhoneで確認・変更する手順</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 「設定」＞「プライバシーとセキュリティ」を開きます。</li>
            <li>2. カレンダー、モーションとフィットネスなど、情報の種類を選びます。利用を求めたアプリが一覧で表示されます。</li>
            <li>3. アプリごとに、オンとオフを切り替えます。</li>
            <li>4. 位置情報は「位置情報サービス」からアプリを選びます。「正確な位置情報」をオフにすると、おおよその位置だけを共有します。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">実際に使われた記録は、「プライバシーとセキュリティ」＞「アプリプライバシーレポート」で確認できます。許可した権限の使用状況と、アプリの通信の状況が表示されます。</p>
          <p className="text-sm text-g700 mb-3">「アプリのトラッキング」は権限とは別の設定です。Appleによると、子ども用アカウントや18歳未満の人がサインインしている場合などは、「アプリからのトラッキング要求を許可」をオンにできないことがあります。オンにできなくても、故障ではありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/guide/iphone/iph251e92810/ios", "Apple iPhoneユーザガイド「アプリ内の情報へのアクセスを制御する」")}・{a("https://support.apple.com/ja-jp/guide/iphone/iph3dd5f9be/ios", "同「共有する位置情報を制御する」")}、{a("https://support.apple.com/ja-jp/102420", "Appleサポート「アプリがアクティビティを追跡してもよいか確認してくる場合」")}（{CHECKED}）</p>
          <h2 className="section-title">Androidで確認・変更する手順</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 設定アプリを開き、［アプリ］をタップします。</li>
            <li>2. 確認するアプリを選び、［権限］をタップします。見つからない場合は［アプリをすべて表示］をタップします。</li>
            <li>3. 変更する権限を選び、許可の範囲を選びます。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">権限の種類から探す場合は、［セキュリティとプライバシー］＞［プライバシー］＞［権限マネージャ］を開きます。機種やAndroidの版によって、表示が異なる場合があります。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">選択肢</th>
                  <th className="p-3 text-left border-b-2 border-blue">意味</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">常に許可（位置情報のみ）</td>
                  <td className="p-3 text-left text-g700">アプリを使っていないときも利用できる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">アプリの使用中のみ許可</td>
                  <td className="p-3 text-left text-g700">アプリを使っている間だけ利用できる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">毎回確認</td>
                  <td className="p-3 text-left text-g700">アプリを開くたびに許可を求められる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">許可しない</td>
                  <td className="p-3 text-left text-g700">アプリを使っている間も利用できない</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">［プライバシー ダッシュボード］では、どのアプリがいつ権限を使ったかを確認できます。Android 13は過去7日間、Android 12は過去24時間が対象です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/android/answer/9431959?hl=ja", "Androidヘルプ「アプリの権限を変更する」")}・{a("https://support.google.com/android/answer/13530434?hl=ja", "同「プライバシー ダッシュボード」")}（{CHECKED}）</p>
          <h2 className="section-title">保護者が子どもの端末を管理する設定</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">端末</th>
                  <th className="p-3 text-left border-b-2 border-blue">設定の場所</th>
                  <th className="p-3 text-left border-b-2 border-blue">できること</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Android（ファミリーリンク）</td>
                  <td className="p-3 text-left text-g700">ファミリーリンク＞子どもを選択＞［管理］＞［ログインしているデバイス］＞端末を選択＞［アプリの権限］</td>
                  <td className="p-3 text-left text-g700">権限ごとに［保護者のみ］を選ぶと、子どもは新しいアプリにも既存のアプリにも権限を付与できなくなる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone（ファミリー共有）</td>
                  <td className="p-3 text-left text-g700">「設定」＞「ファミリー」＞子どもの名前＞「コンテンツとプライバシーの制限」＞「プライバシーの制限」</td>
                  <td className="p-3 text-left text-g700">項目ごとに「許可」「許可しない」を選ぶ</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">ファミリーリンクで［保護者のみ］に変えても、<strong>すでに許可した権限はそのまま残ります</strong>。設定を変える前に、許可済みの権限を一度見直してください。対象はAndroid 6.0以降の端末と、Chrome OS 71以降のChromebookです。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/families/answer/10436839?hl=ja", "Google For Families ヘルプ「お子様が利用するアプリの権限を管理する」")}、{a("https://support.apple.com/ja-jp/105121", "Appleサポート「ペアレンタルコントロール」")}（{CHECKED}）</p>
          <h2 className="section-title">見守りアプリの位置情報を切ると、居場所を確認できなくなる場合があります</h2>
          <p className="text-sm text-g700 mb-3">子どものスマートフォンの位置情報を使う見守りアプリでは、権限を切ると居場所や到着の通知が届かなくなる場合があります。権限を整理するときは、家族で使っている見守りアプリを先に書き出し、そのアプリを対象から外してください。権限を切る代わりに、使わないアプリそのものを削除する方法もあります。</p>
          <p className="text-sm text-g700 mb-3">保護者のスマートフォン側の設定は「<Link href="/knowledge/setup/" className="text-blue underline">子供GPSの初期設定</Link>」、位置情報の取扱いは「<Link href="/knowledge/privacy/" className="text-blue underline">子供GPSのプライバシー</Link>」で紹介しています。</p>
          <h2 className="section-title">家庭で決めておきたいこと</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・新しいアプリが許可を求めてきたら、押す前に保護者に見せます。</li>
            <li>・「何に使うのか」を子どもと一緒に考え、説明できない権限は許可しないでおきます。必要になった時点で許可に変更できます。</li>
            <li>・学期に1回など時期を決めて、使っていないアプリを削除します。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">この節は当サイトの提案です。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://support.google.com/android/answer/9431959?hl=ja", "Androidヘルプ「アプリの権限を変更する」")}。2つ目の回答には当サイトの見解を含みます（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kakushi-app-mitsukekata/" className="btn-primary">隠しアプリの見つけ方</Link>
              <Link href="/knowledge/parental-control/" className="btn-accent">ペアレンタルコントロール</Link>
              <Link href="/knowledge/free-wifi-kiken/" className="btn-primary">フリーWi-Fiの危険性</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
