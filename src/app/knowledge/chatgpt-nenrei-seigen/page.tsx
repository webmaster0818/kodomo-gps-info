import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'ChatGPTの年齢制限は何歳から？｜13歳以上・18歳未満は保護者の許可、ペアレンタルコントロールの設定項目と年齢予測を OpenAI 公式で確認【2026年12月】',
  description:
    'ChatGPT の年齢制限を OpenAI 公式で整理しています。利用規約では13歳以上、18歳未満は保護者の許可が必要です。ペアレンタルコントロールで設定できる項目と初期値、利用制限時間、安全に関する通知、年齢予測、18歳になったときの扱いをまとめています。',
  keywords: ['ChatGPT 年齢制限', 'ChatGPT 何歳から', 'ChatGPT 子供', 'ChatGPT ペアレンタルコントロール', 'ChatGPT 中学生'],
};

const CHECKED = '2026年12月7日確認';
const TERMS = 'https://openai.com/ja-JP/policies/terms-of-use/';
const PC = 'https://help.openai.com/ja-jp/articles/12315553-managing-parental-controls-in-chatgpt';
const AGE = 'https://help.openai.com/ja-jp/articles/12652064-age-prediction-in-chatgpt';
const TEEN = 'https://help.openai.com/ja-jp/articles/20001421-chatgpt-for-teens';
const T18 = 'https://help.openai.com/ja-jp/articles/20001262-what-changes-when-a-chatgpt-user-turns-18';

const settings: [string, string, string][] = [
  ['センシティブなコンテンツの表示を減らす', '刺激の強い表現や年齢にふさわしくない内容の表示を減らす', 'オン'],
  ['保存されたメモリを参照する', '保存済みのメモリを回答に使う', '利用可能な場合はオン'],
  ['音声モード', '音声モードを使えるようにする', 'オン'],
  ['画像生成', '画像の作成・編集を使えるようにする', 'オン'],
  ['すべてのユーザー向けにモデルを改善する', '会話をモデルの改善に使う', 'オン'],
  ['利用制限時間', '設定した時間帯は ChatGPT を使えないようにする', 'オフ（時間帯の設定なし）'],
];

const faqData = [
  {
    q: 'ChatGPT は何歳から使えますか？',
    a: 'OpenAI の利用規約では、13歳以上（またはお住まいの国で必要な最低年齢以上）であることが条件です。18歳未満の場合は、親権者または法定後見人の許可を得る必要があります（2026年12月7日確認）。',
  },
  {
    q: '保護者は子どもの会話を見られますか？',
    a: '見られません。OpenAI のヘルプでは、アカウントを連携しても保護者が10代の会話、チャット履歴、リアルタイムのアクティビティにアクセスできるようになることはないと説明されています。安全に関する通知にも会話の内容は含まれません。',
  },
  {
    q: '夜は ChatGPT を使えないようにできますか？',
    a: 'ペアレンタルコントロールの「利用制限時間」をオンにし、開始時刻と終了時刻を選ぶと、その時間帯は ChatGPT を使えなくなります。複数の時間枠を追加でき、会話の中からは変更できません。',
  },
  {
    q: '年齢をごまかして登録した場合は？',
    a: 'OpenAI は、話題や利用する時間帯、アカウントの使い方などから18歳未満かどうかを推定する「年齢予測」を行っています。18歳未満と判断されると、10代向けの保護（ChatGPT for Teens）が自動で有効になります。誤って判断された18歳以上の利用者は、本人確認で年齢を確認できます。',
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

export default function ChatgptNenreiSeigenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'ChatGPTの年齢制限は何歳から？', datePublished: '2026-12-07', dateModified: '2026-12-07', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'ChatGPTの年齢制限' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">生成AI</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ChatGPTの年齢制限は何歳から？子どもが使うときの条件と保護者の設定</h1>
          <p className="text-g600 text-lg">ChatGPT の利用年齢と、10代の子どもが使う場合に保護者が設定できる内容を、OpenAI の利用規約とヘルプセンターで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：13歳以上が条件で、18歳未満は保護者の許可が必要です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>利用規約</strong>：13歳以上（または国ごとの最低年齢以上）。18歳未満は親権者または法定後見人の許可が必要です。13歳未満は利用できません。</li>
              <li>・<strong>保護者の設定</strong>：ペアレンタルコントロールで子どものアカウントと連携すると、音声モード・画像生成・メモリ・利用制限時間などを管理できます。会話の中身は保護者に見えません。</li>
              <li>・<strong>年齢予測</strong>：18歳未満と推定された場合は、10代向けの保護が自動で有効になります。</li>
            </ul>
          </div>

          <h2 className="section-title">ペアレンタルコントロールで管理できる主な項目と初期値</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">設定</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">連携直後の初期値</th>
                </tr>
              </thead>
              <tbody>
                {settings.map(([k, d, v]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800">{k}</td>
                    <td className="p-3 text-g700">{d}</td>
                    <td className="p-3 text-g700">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">表は OpenAI ヘルプの設定一覧から、家庭で使うことの多い項目を当サイトで抜き出したものです。ほかに学習モード・学習時間・ヘルスケア・Codex のネットワークアクセス・クラウドブラウザーの項目があります。連携している間、10代はこれらの設定を変更できません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(PC, 'OpenAI ヘルプセンター「ChatGPT のペアレンタルコントロールを管理する」')}（{CHECKED}）</p>

          <h2 className="section-title">保護者が連携する手順</h2>
          <ol className="space-y-2 text-sm text-g700 mb-3 list-decimal pl-5">
            <li>保護者の ChatGPT で「設定」→「ペアレンタルコントロール」を開きます。</li>
            <li>「ファミリーメンバーを追加」を選び、子どもの電話番号またはメールアドレスで招待します。</li>
            <li>子どもが招待を承諾すると連携されます。ファミリーメンバーから子どもを選んで、各項目を設定します。</li>
          </ol>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・10代の側から保護者を招待することもできます。保護者1人に複数の子どもを連携できますが、子ども1人に同時に連携できる保護者は1人だけです。</li>
            <li>・連携はどちらからでも解除でき、10代が解除した場合は保護者に通知されます。</li>
            <li>・「利用制限時間」は、オンにして開始時刻と終了時刻を選びます。複数の時間枠を追加できます。</li>
            <li>・安全に関する通知：深刻な自傷などの懸念が確認された場合などに、保護者へメール・SMS・プッシュ通知で知らせる仕組みで、連携すると初期設定で有効になります。通知に会話の内容は含まれません。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a(PC, 'OpenAI ヘルプセンター「ChatGPT のペアレンタルコントロールを管理する」')}（{CHECKED}）。日本語のヘルプでは英語の Quiet hours がページによって「利用制限時間」「静かな時間」と訳されています。</p>

          <h2 className="section-title">年齢予測と「ChatGPT for Teens」</h2>
          <p className="text-sm text-g700 mb-3">OpenAI は、話題、利用する時間帯、アカウントの使い方、アカウント作成からの期間などから、利用者が18歳未満かどうかを推定しています。登録した年齢・確認済みの年齢・年齢予測のいずれかで18歳未満と判断されると、10代向けの保護（ChatGPT for Teens）が自動で有効になり、生々しい暴力、危険なチャレンジ、性的・恋愛的・暴力的なロールプレイなどの表示が制限されます。</p>
          <p className="text-sm text-g700 mb-3">18歳以上なのに10代と判断された場合は、本人確認サービス（Persona）で年齢を確認できます。身分証や自撮り写真は確認後7日以内に削除されると案内されています。年齢予測が日本で提供されているかどうかは、ヘルプに地域ごとの記載が無く、当サイトでは確認できていません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(AGE, 'OpenAI ヘルプセンター「ChatGPT の年齢予測」')}・{a(TEEN, '同「ChatGPT for Teens」（日本語版は機械翻訳と表示）')}（{CHECKED}）</p>

          <h2 className="section-title">18歳になったとき</h2>
          <p className="text-sm text-g700 mb-3">10代向けの保護が解除される予定日の約1週間前と、当日またはその直前に通知が届きます。ペアレンタルコントロールの連携は解除され、保護者にも通知されます。「利用制限時間（静かな時間）」などのスケジュールも効かなくなります。保護者が10代の代わりに年齢確認をすることはできません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(T18, 'OpenAI ヘルプセンター「ChatGPT ユーザーが18歳になると何が変わりますか」')}（{CHECKED}）</p>

          <p className="text-sm text-g700 mb-8">Google の生成AIの年齢条件は「<Link href="/knowledge/gemini-nenrei-seigen/" className="text-blue underline">Geminiの年齢制限</Link>」、スマホ全体の制限は「<Link href="/knowledge/parental-control/" className="text-blue underline">ペアレンタルコントロールとは</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a(TERMS, 'OpenAI 利用規約')}・{a(PC, 'ペアレンタルコントロール')}・{a(AGE, '年齢予測')}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/gemini-nenrei-seigen/" className="btn-primary">Geminiの年齢制限</Link>
              <Link href="/knowledge/parental-control/" className="btn-accent">ペアレンタルコントロールとは</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-primary">子どものスマホのルール</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
