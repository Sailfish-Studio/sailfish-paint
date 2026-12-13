const Fonts = {
    SANS_SERIF: 'Sans Serif',
    SERIF: 'Serif',
    HANDWRITING: 'Handwriting',
    MARKER: 'Marker',
    CURLY: 'Curly',
    PIXEL: 'Pixel',
    MOPED_LIKE: 'Scratch',
    CHINESE: '"Microsoft YaHei", "微软雅黑", STXihei, "华文细黑"',
    JAPANESE: '"ヒラギノ角ゴ Pro W3", "Hiragino Kaku Gothic Pro", Osaka, "メイリオ", Meiryo, "ＭＳ Ｐゴシック", "MS PGothic"',
    KOREAN: 'Malgun Gothic'
} as const;

/** A font family name known to the paint editor. */
export type Font = (typeof Fonts)[keyof typeof Fonts];

/**
 * Minimal description of a font handed to the editor by the host application.
 * The VM's `FontDescription` is structurally compatible.
 */
export interface CustomFont {
    family: string;
    name?: string;
    system?: boolean;
    data?: Uint8Array | null;
    format?: string | null;
}

export default Fonts;
