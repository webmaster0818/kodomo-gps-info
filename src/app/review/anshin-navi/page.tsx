import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { AnshinNaviAffText } from '@/components/AffiliateAnshinNavi';

export const metadata: Metadata = {
  title: '安心ナビ（au）の口コミ・評判｜App Store★1.6・直近99件の不満の内訳と月額330円の料金・対応機種【2026年12月】',
  description:
    'auの見守りサービス「安心ナビ」の口コミ・評判を、App Storeの直近レビュー99件を当サイトで分類して整理しています。ログインできない21件・位置の取得が遅い18件などの内訳と、月額330円（初月無料）の料金・対応機種をau公式で確認しています（2027年1月2日確認）。',
};

const CHECKED = '2027年1月2日確認';
const SERVICE = 'https://www.au.com/mobile/service/anshin-navi/family-app/service/';
const USAGE = 'https://www.au.com/mobile/service/anshin-navi/usage/';
const FAQ_GPS = 'https://www.au.com/support/faq/details/00/0000/000028/pg00002829/';
const TOP = 'https://www.au.com/mobile/service/anshin-navi/';
const APP = 'https://www.au.com/mobile/service/anshin-navi/family-app/';
const DEVICE = 'https://www.au.com/mobile/service/anshin-navi/enabled-device/';
const PLAY = 'https://play.google.com/store/apps/details?id=com.au.android.safetynavi.familyshare&hl=ja';
const STORE = 'https://apps.apple.com/jp/app/id6451435394';

const faqData = [
  { q: '安心ナビの口コミ・評判はどうですか？', a: 'App Storeの「家族の安心ナビ」（提供：KDDI）の評価は★1.6（147件）、Google Playは★2.2（165件）です（2027年1月2日確認）。当サイトがApp Storeの公開レビュー99件（2024年10月〜2026年12月・12月11日取得）を分類したところ、★1が85件で、内容は「ログインできない・認証で先に進めない」21件、「位置の取得・表示が遅い／更新されない」18件、「位置がずれる」10件などでした。好意的な★4〜5は7件で、「塾の行き帰りをタイマーで見守れて便利」「アプリ化で使いやすくなった」といった声です。' },
  { q: '安心ナビの料金はいくらですか？', a: 'au公式では、月額利用料（情報料）は探す方（保護者）が330円（税込）、探される方（お子さま）が無料です。新規の方は初月無料で、無料期間終了後は自動的に通常料金になります。2回目以降の加入は加入日から情報料がかかります。別途データ通信料が必要です。' },
  { q: 'au以外の携帯会社でも使えますか？', a: 'au公式の安心ナビのページには「通信会社はどこでもご利用可能です」と記載されています。ただし、探す方の家族の安心ナビアプリの利用には、auで契約している携帯電話・自宅のインターネット・クレジットカード情報のいずれかを登録したau IDが必要です。また、SMSを受信できない端末では使えず、povo2.0契約など設定アプリで電話番号が表示されないSIMは古い「安心ナビ（探される：お子さま用）」アプリでは利用できませんが、「家族の安心ナビ」アプリでは利用できると案内されています。' },
  { q: '子どもがiPhoneでも使えますか？', a: '探される方が「家族の安心ナビ」アプリを使う場合は、iOS 15以降のiPhone・Android 9.0以降のスマートフォンが対象です。2027年2月15日にiOS 18未満・Android 14未満のサポートが終了する予定と公式に掲載されています。なお、古い「安心ナビ（探される：お子さま用）」アプリはAndroidの一部機種のみで、iPhoneでは使えません。' },
  { q: 'mamorino（キッズケータイ）で使えますか？', a: 'au契約のmamorinoシリーズは、本体の「げんざいち」機能で探される方として利用できます（eSIMは非対応）。mamorino6のジュニアケータイプランME（月額847円）に、保護者側の安心ナビ月額330円が加わる形です。' },
  { q: '見守る相手がmamorinoの場合とスマートフォンの場合で、機能は違いますか？', a: 'au公式では、「家族の安心ナビ」アプリ同士の場合は、お互いの居場所をすぐに確認できる「常時位置測位」と、学校などへの出入りを通知する「スポットでお知らせ」が使えます。探される方がmamorinoシリーズや4G LTEケータイの場合は、常時位置測位のかわりに30分間の「みまもりサーチ」を使い、出入りの通知は日程・時間・エリアを先に指定する「エリアでお知らせ」になります（2027年1月2日確認）。' },
  { q: '安心ナビの解約（退会）はどうすればよいですか？', a: '探す方（保護者）は、家族の安心ナビアプリでパートナーを削除したあと、マイページの「このアプリについて」にある退会ボタンから退会します。探される方（お子さま）は退会操作が不要で、パートナー削除後にアプリをアンインストールします。mamorinoや4G LTEケータイのパートナーを削除するときは、お子さまの端末の電源を入れた状態で操作するよう案内されています（au公式・2027年1月2日確認）。退会すると登録データは削除され、2回目以降の加入では加入日から情報料がかかります。App Storeのレビューには「ログインできず解約もできない」という声もあるため、ログインできない場合はauのお問い合わせ窓口へご確認ください。' },
  { q: '機種変更をしたら、安心ナビの設定はやり直しになりますか？', a: '保護者側（探す方）の機種変更では設定の変更は不要で、同じau IDでログインすれば使えます。お子さま側（探される方）の機種変更では、変更前にパートナーを削除し、新しい端末でもう一度パートナー登録をする必要があります（au公式・2027年1月2日確認）。'},
  { q: '位置がずれたり、検索できないことはありますか？', a: 'au公式の注意事項では、通話中・メール送受信中・圏外・拒否設定中は位置検索ができず、地下街・建物内・ビルの陰では精度が低くなる場合があると記載されています。バッテリー省電力モードなどでGPSがオフになると使えない場合があり、探される方のアプリは起動した状態（バックグラウンド可）にしておく必要があります。' },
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

export default function AnshinNaviPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "安心ナビ（au）の口コミ・評判｜App Store直近99件の不満の内訳と料金・対応機種", "datePublished": "2026-12-11", "dateModified": "2027-01-02", "author": {"@type": "Organization", "name": "子供見守りGPS最新情報 編集部", "url": "https://gps-kodomo.com/"}, "publisher": {"@type": "Organization", "name": "子供見守りGPS最新情報"}}) }} />
      <Breadcrumb items={[{ name: 'GPS端末レビュー', href: '/review/' }, { name: '安心ナビ（au）' }]} />

      <section className="bg-orange-light py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">au公式サービス</span>
            <span className="tag-pill bg-orange text-white">月額330円</span>
            <span className="tag-pill bg-green text-white">2027年1月2日 更新</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">
            安心ナビ（au）の口コミ・評判と料金・対応機種
          </h1>
          <p className="text-g600 text-lg">探す方 月額330円（初月無料）| 探される方 無料 | App Store★1.6（147件）・Google Play★2.2（165件）| 通信会社を問わず利用可</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8 bg-blue-light/50 border-l-4 border-blue rounded-xl">
            <h2 className="font-extrabold text-g800 mb-3">結論：安心ナビの評判の要点</h2>
            <ul className="space-y-2 text-sm text-g700">
              <li>・<strong>アプリの評価は低めです</strong>：App Store「家族の安心ナビ」は<strong>★1.6（147件）</strong>、Google Playは<strong>★2.2（165件）</strong>です。当サイトがApp Storeの99件を分類したところ、<strong>ログインできない（21件）</strong>と<strong>位置の取得が遅い・更新されない（18件）</strong>が多く挙げられています。</li>
              <li>・<strong>料金</strong>：探す方（保護者）が<strong>月額330円</strong>（新規は初月無料）、探される方（お子さま）は無料です。別途データ通信料がかかります。</li>
              <li>・<strong>向いている方</strong>：mamorinoシリーズなどauのキッズケータイを持たせていて、通話と見守りを1台にまとめたいご家庭です。電話をかけられるキッズケータイ自体の便利さを評価する声もあります。</li>
              <li>・<strong>注意したい点</strong>：位置検索は通話中・圏外・省電力設定時にはできず、探される側のアプリは起動したままにしておく必要があります。すぐに居場所を確認したい方は、初月無料のうちに通学路で試すことをおすすめします。</li>
              <li>・<strong>端末による機能の違い</strong>：お子さまがmamorinoの場合は、居場所を常時表示する機能（常時位置測位）は使えず、必要なときに30分間サーチする方式です。</li>
            </ul>
            <p className="text-xs text-g500 mt-3">出典：<a href={STORE} target="_blank" rel="noopener noreferrer" className="text-blue underline">App Store「家族の安心ナビ」</a>（評価・件数はiTunes Search APIで取得）、<a href={PLAY} target="_blank" rel="noopener noreferrer" className="text-blue underline">Google Play「家族の安心ナビ」</a>、<a href={APP} target="_blank" rel="noopener noreferrer" className="text-blue underline">au公式「家族の安心ナビアプリ」</a>（{CHECKED}）</p>
          </div>

          <h2 className="section-title">安心ナビとは（au公式の説明）</h2>
          <p className="text-g600 mb-4">
            安心ナビは、KDDI（au）が提供する、GPS機能を使って家族の居場所を探せる・見守れるサービスです。保護者が「探す方」、お子さまが「探される方」として登録し、現在地の確認、1日の移動経路の確認、学校や習い事を「スポット」に登録した出入りの通知などが使えます。au公式ページには「通信会社はどこでもご利用可能です」と記載されています。
          </p>
          <p className="text-g600 mb-6">
            現在は「家族の安心ナビ」アプリ（iPhone・Android）と、ブラウザで使う「Web版安心ナビ」があります。同じau IDで両方を使うことはできますが、同時ログインはできず、片方でしか使えない機能がある点に注意が必要です。au Starlink Direct の対応機種では、au の電波が届かない場所で衛星モードの見守りも利用できると案内されています。
          </p>

          <div className="card-hover p-5 mb-8">
            <h3 className="font-bold text-blue mb-3">料金と申し込み条件（au公式・{CHECKED}）</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ['探す方（保護者）', '月額330円（税込・情報料）。新規は初月無料、無料期間終了後は自動で通常料金'],
                    ['探される方（お子さま）', '無料（別途データ通信料）'],
                    ['2回目以降の加入', '加入日から情報料が必要（初月無料なし）'],
                    ['探す方に必要なもの', 'au ID（auで契約している携帯電話・自宅のインターネット・クレジットカード情報のいずれかを登録したもの）とSMS認証'],
                    ['アプリの対応OS', 'iOS 15以降・Android 9.0以降（2027年2月15日にiOS 18未満・Android 14未満のサポート終了予定）'],
                    ['探される方で使える端末', '家族の安心ナビアプリ（iPhone・Android）、au契約のmamorinoシリーズ（げんざいち）、au契約の4G LTEケータイの一部機種'],
                    ['使えない主な条件', 'SMSを受信できない端末、デュアルSIM（探される方）、省電力設定でGPSがオフの状態'],
                  ].map(([k, v]) => (
                    <tr key={k} className="border-b border-g100 align-top">
                      <td className="py-2 font-semibold text-g700 w-1/3">{k}</td>
                      <td className="py-2 text-g600">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-g400 mt-2">出典：<a href={TOP} target="_blank" rel="noopener noreferrer" className="text-blue underline">au公式「安心ナビ」</a>・<a href={APP} target="_blank" rel="noopener noreferrer" className="text-blue underline">「家族の安心ナビアプリ」</a>・<a href={DEVICE} target="_blank" rel="noopener noreferrer" className="text-blue underline">「対応機種一覧」</a>（{CHECKED}）。料金は変わる場合があるため、お申し込みの前に公式サイトでご確認ください。</p>
          </div>

          <div className="mb-8"><AnshinNaviAffText /></div>

          <h2 className="section-title">見守る相手の端末による機能の違い（スマートフォンとmamorino）</h2>
          <div className="card-hover p-5 mb-8">
            <p className="text-sm text-g600 mb-3">
              安心ナビは、お子さまがスマートフォンに「家族の安心ナビ」アプリを入れる場合と、mamorinoシリーズ・4G LTEケータイを持つ場合とで、使える機能が異なります。申し込みの前に、お子さまの端末がどちらに当てはまるかをご確認ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-g200 text-left">
                    <th className="py-2 px-2 text-g700">確認したいこと</th>
                    <th className="py-2 px-2 text-g700">スマートフォン（アプリ同士）</th>
                    <th className="py-2 px-2 text-g700">mamorino・4G LTEケータイなど</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['いまの居場所', '常時位置測位（お互いの居場所をすぐに確認）', 'みまもりサーチ（常時位置測位のかわりに30分間）'],
                    ['学校・習い事への出入り', 'スポットでお知らせ（登録した場所の出入りをプッシュ通知）', 'エリアでお知らせ（日程・時間・エリアを先に指定）'],
                    ['決まった時刻の居場所', '—', 'タイマーでお知らせ（日程と時間を指定して自動で取得）'],
                    ['居場所が分からないとき', '見つけてお知らせ', '見つけてお知らせ'],
                    ['電池の残りが少ないとき', '電池残量でお知らせ', '電池残量でお知らせ'],
                  ].map(([k, a, b]) => (
                    <tr key={k} className="border-b border-g100 align-top">
                      <td className="py-2 px-2 font-semibold text-g700">{k}</td>
                      <td className="py-2 px-2 text-g600">{a}</td>
                      <td className="py-2 px-2 text-g600">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-g600 mt-3">
              口コミに見られる「サーチしないと現在地が分からない」「30分で自動的に切れる」という不満は、mamorinoなどを見守る場合の仕様と重なります。常に位置を表示したい場合は、スマートフォンのアプリ同士で使うか、<Link href="/compare/2026-ranking/" className="text-blue underline">子ども用GPS端末</Link>と比べて選ぶことをおすすめします。お子さまがAndroidスマートフォンを使う場合は、<Link href="/knowledge/family-link-settei/" className="text-blue underline">Google ファミリーリンク</Link>でも端末の位置を確認できます。
            </p>
            <p className="text-xs text-g400 mt-2">出典：<a href={APP} target="_blank" rel="noopener noreferrer" className="text-blue underline">au公式「家族の安心ナビアプリ」機能紹介</a>・<a href={DEVICE} target="_blank" rel="noopener noreferrer" className="text-blue underline">「対応機種一覧」</a>（{CHECKED}）</p>
          </div>

          <h2 className="section-title">安心ナビの口コミ・評判（App Storeレビュー99件の集計）</h2>
          <div className="card-hover p-6 mb-8">
            <p className="text-sm text-g600 mb-3">
              App Storeの「家族の安心ナビ」（提供：KDDI CORPORATION）の評価は<strong>★1.6（147件）</strong>、Google Playの評価は<strong>★2.2（165件）</strong>です（{CHECKED}）。App Storeで公開されているレビュー<strong>99件</strong>（投稿日2024年10月〜2026年12月）を2026年12月11日に当サイトで取得し、本文とタイトルのキーワードで分類しました。
            </p>
            <div className="overflow-x-auto mb-3">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-g200 text-left">
                    <th className="py-2 px-2 text-g700">内容（キーワードで分類・1件に複数該当あり）</th>
                    <th className="py-2 px-2 text-g700">件数</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['有料（月額330円）に見合わないという不満（「有料」「課金」「330円」などを含む）', '23件'],
                    ['ログインできない・SMS認証で「既に登録されています」と表示され先に進めない', '21件'],
                    ['位置の取得・表示が遅い／更新されない（「確認中のまま」「30秒かかる」など）', '18件'],
                    ['接続が切れる・急に使えなくなる・パートナー登録が外れる', '11件'],
                    ['位置がずれる・違う場所が表示される', '10件'],
                    ['サポート・ショップの対応への不満（たらい回しなど）', '8件'],
                  ].map(([k, n]) => (
                    <tr key={k} className="border-b border-g100">
                      <td className="py-2 px-2 text-g700">{k}</td>
                      <td className="py-2 px-2 text-g600">{n}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="space-y-1 text-sm text-g600 mb-3">
              <li>・参考として、App Storeの累計の評価147件（星だけの評価を含む）では、★1が113件（約77％）、★2が13件、★3が4件、★4が1件、★5が16件です（{CHECKED}）</li>
              <li>・当サイトが分類した99件の星の内訳は★1が85件・★2が5件・★3が2件・★4が2件・★5が5件です。2025年12月以降の投稿は37件でした</li>
              <li>・好意的な★4〜5（7件）では、「塾や習い事の行き帰りをタイマー設定で見守れて、何かあると電話もできて便利」「TOP画面の更新ボタンで最新の位置がすぐ分かるようになった」「Web版より使いやすくなった」「iPhoneを探せるようになった」といった声がありました</li>
              <li>・不満では、他社の見守りGPS（みてねみまもりGPSなど）と比べて「アプリを開いてもサーチしないと現在地が出ない」「兄弟2人を1人ずつサーチする必要がある」という比較の声が複数見られました</li>
              <li>・App Storeのレビューは不具合を感じた方が投稿しやすい傾向があり、満足している利用者の声は少なく出やすい点にご留意ください。件数は当サイトの分類によるもので、サービス全体の不具合の発生率を示すものではありません</li>
            </ul>
            <p className="text-xs text-g400">
              出典：<a href={PLAY} target="_blank" rel="noopener noreferrer" className="text-blue underline">Google Play「家族の安心ナビ」</a>、<a href={STORE} target="_blank" rel="noopener noreferrer" className="text-blue underline">App Store「家族の安心ナビ」</a>（評価・件数はiTunes Search API・いずれも{CHECKED}。レビューは2026年12月11日にApp Storeの公開レビューフィードから取得し、当サイトで分類）。口コミの転載・創作はしていません。
            </p>
          </div>

          <h2 className="section-title">口コミの不満と、au公式の注意事項の照合</h2>
          <div className="card-hover p-5 mb-8">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-g200 text-left">
                    <th className="py-2 px-2 text-g700">口コミで多い不満</th>
                    <th className="py-2 px-2 text-g700">au公式に書かれていること</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['位置が出ない・更新されない', '探される方の端末ではアプリを起動した状態（バックグラウンド可）で使う必要があり、アプリを終了すると位置情報を取得できない。起動していても取得できないときは、アプリを一度終了して開き直すと取得できるようになる。mamorinoなどは登録直後には地図に表示されず、「更新」を押すとサーチが始まる。通話中・メール送受信中・圏外・拒否設定中は位置検索不可'],
                    ['位置がずれる', '地下街・建物内・ビルの陰などでは精度が低くなる場合がある。測位はGPSや端末のセンサーの精度に依存する'],
                    ['電池がすぐ減る', 'アプリ同士で使う場合、「常時位置測位」により電池の消耗が早くなる場合がある。省電力モードではGPSがオフになり使えない場合がある'],
                    ['ログインできない', 'au IDを統合した場合は統合先のau IDでしか使えない。SMSを受信できない端末では使えない。探す方の登録ではSMSが2通（本人確認用と情報料の登録用）届き、両方の手続きが必要'],
                    ['通知が二重に来る', 'Web版を使っていた方がアプリも使うと、メールとプッシュの両方で通知が届く。メールを止めるには一度退会（登録データは削除）が必要'],
                  ].map(([k, v]) => (
                    <tr key={k} className="border-b border-g100 align-top">
                      <td className="py-2 px-2 font-semibold text-g700">{k}</td>
                      <td className="py-2 px-2 text-g600">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-g400 mt-2">出典：<a href={TOP} target="_blank" rel="noopener noreferrer" className="text-blue underline">au公式「安心ナビ」ご注意</a>・<a href={APP} target="_blank" rel="noopener noreferrer" className="text-blue underline">「家族の安心ナビアプリ」注意事項</a>・<a href={SERVICE} target="_blank" rel="noopener noreferrer" className="text-blue underline">「家族の安心ナビアプリ」ご利用方法</a>・<a href={FAQ_GPS} target="_blank" rel="noopener noreferrer" className="text-blue underline">よくあるご質問（位置情報が取得できない場合）</a>（{CHECKED}）</p>
          </div>

          <h2 className="section-title">安心ナビの登録・機種変更・解約の手順</h2>
          <div className="card-hover p-5 mb-8">
            <p className="text-sm text-g600 mb-3">
              口コミでは登録・ログインの段階でのつまずきが21件あったため、au公式の案内から、手続きごとに必要な操作をまとめました。お子さまの端末がmamorinoの場合は、操作の順番が異なります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ['保護者の利用登録', 'アプリで「パートナーを見守る（探す方）」を選び、au IDでログイン → 本人確認用のSMSのURLを開く → 情報料登録用のSMSのURLを開き、「新しく始める」から暗証番号を入力して登録'],
                    ['お子さまの登録（スマートフォン）', 'お子さまの端末にも「家族の安心ナビ」アプリを入れ、二次元コードまたは電話番号で登録リクエストを送り、お子さまの端末で承認'],
                    ['お子さまの登録（mamorino）', '先にmamorinoの電話帳へ保護者の電話番号を登録 → 保護者のアプリで「mamorinoシリーズ」を選んで電話番号を登録 → 画面の手順でmamorino側を設定 → 「更新」を押して居場所を表示'],
                    ['機種変更（保護者）', '設定の変更は不要。同じau IDでログイン'],
                    ['機種変更（お子さま）', '変更前にパートナーを削除し、新しい端末で再度パートナー登録'],
                    ['解約（保護者）', 'パートナーを削除 → マイページの「このアプリについて」→「退会」'],
                    ['解約（お子さま）', '退会操作は不要。パートナー削除後にアプリをアンインストール。mamorino・4G LTEケータイは、端末の電源を入れた状態で保護者側から削除'],
                  ].map(([k, v]) => (
                    <tr key={k} className="border-b border-g100 align-top">
                      <td className="py-2 pr-2 font-semibold text-g700 w-1/3">{k}</td>
                      <td className="py-2 text-g600">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-g600 mt-3">
              アプリは、2027年2月15日にiOS 18未満・Android 14未満のサポートが終了する予定です。お子さまに古いスマートフォンを持たせる場合は、OSを更新できるかを登録の前にご確認ください。
            </p>
            <p className="text-xs text-g400 mt-2">出典：<a href={SERVICE} target="_blank" rel="noopener noreferrer" className="text-blue underline">au公式「家族の安心ナビアプリ」ご利用方法</a>・<a href={APP} target="_blank" rel="noopener noreferrer" className="text-blue underline">退会方法・一部OSサポート終了のお知らせ</a>・<a href={USAGE} target="_blank" rel="noopener noreferrer" className="text-blue underline">「安心ナビ」利用方法（機種変更）</a>（{CHECKED}）</p>
          </div>

          <h2 className="section-title">他社のキャリア見守りサービスとの料金比較</h2>
          <div className="card-hover p-5 mb-8">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-g200 text-left">
                    <th className="py-2 px-2 text-g700">サービス</th>
                    <th className="py-2 px-2 text-g700">保護者側の月額</th>
                    <th className="py-2 px-2 text-g700">無料期間</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-g100"><td className="py-2 px-2 font-semibold text-g700">au 安心ナビ</td><td className="py-2 px-2 text-g600">330円</td><td className="py-2 px-2 text-g600">新規は初月無料（{CHECKED}）</td></tr>
                  <tr className="border-b border-g100"><td className="py-2 px-2 font-semibold text-g700"><Link href="/review/imadoco-search/" className="text-blue underline">ドコモ イマドコサーチ</Link></td><td className="py-2 px-2 text-g600">330円</td><td className="py-2 px-2 text-g600">新規契約後31日間無料（2026年11月19日確認）</td></tr>
                  <tr className="border-b border-g100"><td className="py-2 px-2 font-semibold text-g700">ソフトバンク 位置ナビ</td><td className="py-2 px-2 text-g600">220円</td><td className="py-2 px-2 text-g600">—（<Link href="/knowledge/kids-keitai-kishuhenko/" className="text-blue underline">キッズケータイの機種変更</Link>のページで確認・2026年11月24日確認）</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-g600 mt-3">
              キャリアのキッズケータイにGPSを使う場合、本体の月額（auはジュニアケータイプランME 月額847円）に、保護者側の見守り料金が加わります。キッズケータイを持たせず、ランドセルに入れるGPS端末で見守る場合の比較は<Link href="/compare/2026-ranking/" className="text-blue underline">子ども用GPSのランキング</Link>をご覧ください。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}

          <div className="mt-10 text-center bg-orange-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">安心ナビをご検討中の方へ</h2>
            <p className="text-g600 mb-6 text-sm">新規は初月無料のため、通学路や習い事の行き帰りで位置の表示の速さを試してから続けるかどうかを決められます。</p>
            <div className="mb-6"><AnshinNaviAffText /></div>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/review/mamorino6/" className="btn-primary">mamorino6のレビューを見る</Link>
              <Link href="/review/imadoco-search/" className="btn-accent">イマドコサーチと比べる</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
