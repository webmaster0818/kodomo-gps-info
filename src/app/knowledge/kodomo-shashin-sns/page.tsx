import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '子どもの写真をSNSに載せるときの注意点｜写り込み・位置情報の消し方（iPhone・Googleフォト）・他の子の掲載許可を公式資料で確認【2026年12月】',
  description:
    '子どもの写真をSNSに投稿するときに確認したい点を、総務省・警察庁の資料とApple・Googleの公式ヘルプをもとに整理しています。写り込みから生活範囲が分かる危険、写真の位置情報の消し方、他の子どもが写った写真の扱い、顔写真の加工被害の統計を紹介しています。',
  keywords: ['子供 写真 SNS', '子供 写真 SNS 危険', '子供 写真 位置情報', '子供 写真 投稿 注意', 'SNS 子供の顔'],
};

const CHECKED = '2026年12月3日確認';

const SOUMU_PRE = 'https://www.soumu.go.jp/use_the_internet_wisely/preschool/seikatsu/4/';
const SOUMU_17 = 'https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case17.html';
const SOUMU_REF09 = 'https://www.soumu.go.jp/use_the_internet_wisely/trouble/reference/reference09.html';
const APPLE_META = 'https://support.apple.com/ja-jp/guide/personal-safety/ips0d7a5df82/web';
const GOOGLE_PHOTOS = 'https://support.google.com/photos/answer/6153599?hl=ja';
const NPA_REPORT = 'https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenhikoujyokyo.pdf';
const NPA_PR = 'https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenkohosiryo.pdf';

type Check = { item: string; why: string; how: string };
const checks: Check[] = [
  { item: '園・学校の名前、名札、制服、通学かばん', why: '所属や名前から子どもが特定される', how: '写らない角度で撮る。写った部分は切り抜く・ぼかす・隠す' },
  { item: '自宅や周辺の景色、店、看板', why: '写り込んだものや訪れた店・地域から生活範囲が推測される', how: '投稿前に拡大して背景を確認する' },
  { item: '写真に記録された位置情報', why: '共有相手が撮影場所を知ることができる場合がある', how: '共有時に位置情報を外す、またはカメラの位置情報の記録を止める（次の節）' },
  { item: '自分の子以外の子ども', why: '他の家庭の子どもを無断で公開することになる', how: 'その子の保護者の許可を事前に取る。行事の様子は園・学校にも確認する' },
  { item: '公開範囲', why: 'SNSは誰でも見られるのが基本', how: '鍵アカウントなどで見せる相手を限る' },
];

const faqData = [
  {
    q: '子どもの写真をSNSに載せると、どんな危険がありますか？',
    a: '総務省は、写真に写り込んだものや訪れた店・地域から撮影場所や生活範囲が推測されること、園の名前や名札から子どもに危険がおよぶ可能性があることを挙げています。また、顔写真が生成AIなどで性的な画像に加工される被害もあり、警察庁は令和7年に114件の事案を把握しています。',
  },
  {
    q: 'iPhoneで写真の位置情報を消すにはどうすればよいですか？',
    a: 'Appleの公式ガイドでは、共有時に外す場合は写真を選んで共有ボタンから「オプション」をタップし「位置情報」をオフにします。写真自体から消す場合は、写真を開いて情報ボタンから「情報を調整」→「位置情報を調整」→「位置情報なし」を選びます。今後記録しない場合は「設定」→「プライバシーとセキュリティ」→「位置情報サービス」→「カメラ」で「しない」を選びます。',
  },
  {
    q: '運動会や発表会で撮った写真を載せてもよいですか？',
    a: '総務省の保護者向け資料は、自分の子以外が写っている写真や動画は事前の掲載許可が必須とし、顔が判別できるなど個人が特定できそうな子の保護者、行事の様子なら園にも確認して了承を得てから公開するよう勧めています。PTAの広報活動でも同様としています。',
  },
  {
    q: 'Googleフォトで共有すると撮影場所も相手に伝わりますか？',
    a: 'Googleフォトのヘルプでは、カメラで撮影場所が追加された写真や、撮影場所を追加・編集した写真をGoogleフォトで共有すると、撮影場所が共有されることがあるとしています。共有アルバム・リンク・スレッドごとに撮影場所を共有するかを指定できます。なお、カメラが自動で追加した撮影場所はGoogleフォトでは変更・削除できません。',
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

const th = 'p-3 text-left border-b-2 border-blue';

export default function KodomoShashinSnsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '子どもの写真をSNSに載せるときの注意点', datePublished: '2026-12-03', dateModified: '2026-12-03', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '子どもの写真をSNSに載せるときの注意点' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">写真の投稿</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どもの写真をSNSに載せるときの注意点</h1>
          <p className="text-g600 text-lg">保護者が子どもの写真を投稿するとき、また子ども自身が写真を投稿するときに確認したい点を、総務省・警察庁の資料とApple・Googleの公式ヘルプをもとに整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：写り込み・位置情報・他の子の許可・公開範囲の4点を投稿前に確認します</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>写り込み</strong>：園の名前・名札・景色から子どもや生活範囲が特定されることがあります。スマホの写真は高画質なので、拡大して確認します。</li>
              <li>・<strong>位置情報</strong>：カメラで位置情報を記録した写真は、共有相手が撮影場所を知ることができる場合があります。共有時に外せます。</li>
              <li>・<strong>他の子ども</strong>：自分の子以外が写った写真は、その子の保護者の事前の許可が必要です（総務省の保護者向け資料）。</li>
              <li>・<strong>公開範囲</strong>：鍵アカウントなどで見せる相手を限る方法があります。</li>
            </ul>
          </div>

          <h2 className="section-title">投稿前に確認したい5項目</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className={th}>確認する点</th>
                  <th className={th}>注意する理由</th>
                  <th className={th}>対処</th>
                </tr>
              </thead>
              <tbody>
                {checks.map((c) => (
                  <tr key={c.item} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{c.item}</td>
                    <td className="p-3 text-g700">{c.why}</td>
                    <td className="p-3 text-g700">{c.how}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a(SOUMU_PRE, '総務省「園の様子をネットに上げる保護者」（未就学児の保護者向け 第5章④）')}、{a(SOUMU_17, '総務省 インターネットトラブル事例集 事例17「気をつけてアップしてたはずなのに」')}、{a(APPLE_META, 'Apple「『写真』で位置情報メタデータを管理する」')}（{CHECKED}）。表は各資料の内容を当サイトで項目ごとにまとめたものです。</p>

          <h2 className="section-title">写真の位置情報を消す・記録しない方法</h2>
          <h3 className="font-bold text-g800 mb-2">iPhone（Apple公式の手順）</h3>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>共有するときだけ外す</strong>：写真アプリで写真を選び、共有ボタンをタップしてから「オプション」をタップし、「位置情報」をオフにします。「オプション」ボタンの上に「位置情報なし」と表示されます。</li>
            <li>・<strong>写真から位置情報を消す</strong>：写真を開いて情報ボタンをタップし、「情報を調整」→「位置情報を調整」→「位置情報なし」をタップします。</li>
            <li>・<strong>今後は記録しない</strong>：「設定」→「プライバシーとセキュリティ」→「位置情報サービス」→「カメラ」で「しない」をタップします。</li>
            <li>・<strong>位置情報が付いた写真を探す</strong>：写真アプリの「コレクション」にある「地図」コレクションに、位置情報が埋め込まれた写真とビデオだけが表示されます。</li>
          </ul>
          <p className="text-xs text-g400 mb-6">出典：{a(APPLE_META, 'Apple 個人の安全ユーザガイド「『写真』で位置情報メタデータを管理する」')}（発行日 2026年9月・{CHECKED}）。iOSのバージョンにより画面の表記が異なる場合があります。</p>

          <h3 className="font-bold text-g800 mb-2">Googleフォト（Google公式ヘルプ）</h3>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・カメラで撮影場所が追加された写真や、撮影場所を追加・編集した写真をGoogleフォトで共有すると、撮影場所が共有されることがあります。</li>
            <li>・共有アルバム・リンク・スレッドごとに、撮影場所を共有するかどうかを指定できます。パートナーとの共有を設定している場合は、共有するすべての写真に撮影場所が含まれます。</li>
            <li>・Googleフォトで変更・削除できるのは、推定された撮影場所と手動で追加した撮影場所だけです。カメラが自動で追加した撮影場所は、Googleフォトでは更新・削除できません。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a(GOOGLE_PHOTOS, 'Google フォト ヘルプ「写真の撮影場所の情報を確認、編集する」')}（{CHECKED}）。Androidのカメラアプリ側の位置情報の設定は、機種やカメラアプリによって異なります。</p>

          <h2 className="section-title">他の子どもが写った写真の扱い</h2>
          <p className="text-sm text-g700 mb-3">総務省の未就学児の保護者向け資料は、園の行事や友だち家族と出かけたときの写真・動画について、次のように勧めています。</p>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・自分の子以外が写っているものは、事前の掲載許可が必須です。</li>
            <li>・顔が判別できるなど個人が特定できそうな子の保護者、行事の様子なら園にも確認し、了承を得てから公開します。PTAの広報活動でも同様です。</li>
            <li>・切り抜く、ぼかす、隠すといった工夫も有効です。</li>
            <li>・自分の子だけの写真でも、拡大して見るなど、投稿前に細かく確認します。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a(SOUMU_PRE, '総務省「上手にネットと付き合おう！」未就学児の保護者向け 第5章④')}（{CHECKED}）</p>

          <h2 className="section-title">顔写真の加工被害と、子どもが撮った写真の被害</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>生成AIによる加工</strong>：警察庁は、生成AI等を悪用して児童の性的画像を作った事案を令和7年に114件把握しています（生成AI使用24件・画像加工アプリ2件・不明88件）。被害児童は中学生66人・高校生32人・小学生6人・その他10人で、行為者は同級生・同じ学校の者が65件でした。主な事例には、女子生徒のSNS投稿画像を生成AIで加工したものや、卒業アルバムの画像が使われたものがあります。</li>
            <li>・<strong>子どもが自分を撮影した画像の被害</strong>：だまされたり脅されたりして子どもが自分の裸体を撮影させられ、送らされる被害は、令和7年に515人でした。小学生61人、中学生283人、高校生163人、その他8人です。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">総務省は、SNSやインターネットに安易に自分や友人の顔写真を載せないこと、信頼できない相手にはDMでも顔写真を送らないこと、加工された画像で脅されてもお金を払わずに周りの大人に相談することを勧めています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(NPA_PR, '警察庁「令和7年における少年非行及び子供の性被害の状況」広報資料')} トピックス④、{a(NPA_REPORT, '同 本編')}第3の3(3)(4)、{a(SOUMU_REF09, '総務省 特集「あなたの卒アル写真が狙われる?!生成AIによる画像被害とは」')}（{CHECKED}）</p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              SNSがきっかけの被害の人数や、きっかけになった投稿の内訳は「<Link href="/knowledge/kodomo-sns-trouble/" className="text-blue underline">子どものSNSトラブル</Link>」で整理しています。キッズケータイで写真を送れる相手は「<Link href="/knowledge/kids-keitai-shashin/" className="text-blue underline">キッズケータイで写真を送る方法</Link>」をご覧ください。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の総務省・警察庁・Apple・Googleの資料（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-sns-trouble/" className="btn-primary">子どものSNSトラブル</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-accent">子どものスマホのルール</Link>
              <Link href="/knowledge/kids-keitai-shashin/" className="btn-primary">キッズケータイで写真を送る方法</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
