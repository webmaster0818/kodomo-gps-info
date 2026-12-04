// A8「ミマモルメGPS」提携コード（s00000027044001・テキストリンク・img ピクセル版。2026-12-04 設置）。コードは改変しない（rel への sponsored 付与のみ）。
// 計測リンク（px.a8.net）・計測ピクセル（*.a8.net/0.gif）は開かない・curl しない（自己クリック扱いになるため）。
// クリックリンクと 1x1 ピクセルは必ずセットで出す。
const TEXT_LINK =
  '<a href="https://px.a8.net/svt/ejp?a8mat=4BIH3G+CKHL5U+5SO8+5YRHE" rel="sponsored nofollow">登下校や外出時のお子様の見守りに。【ミマモルメGPS】</a> <img border="0" width="1" height="1" src="https://www11.a8.net/0.gif?a8mat=4BIH3G+CKHL5U+5SO8+5YRHE" alt="">';

/** テキストリンク：ミマモルメGPS2 のレビューの結論枠・申込前枠 */
export function MimamorumeAffText({ className = '' }: { className?: string }) {
  return (
    <span className={`aff-text ${className}`}>
      <span style={{ display: 'inline-block', fontSize: 10, lineHeight: '16px', padding: '0 5px', marginRight: 6, border: '1px solid #9ca3af', borderRadius: 3, color: '#6b7280', verticalAlign: 'middle' }}>PR</span>
      <span dangerouslySetInnerHTML={{ __html: TEXT_LINK }} />
    </span>
  );
}
