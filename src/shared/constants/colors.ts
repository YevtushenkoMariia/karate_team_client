/**
 * Пари «фон + ініціали» для аватарок — лише токени з index.css.
 * М'які фони не сперечаються з червоною кнопкою дії, а контраст
 * ініціалів не нижче WCAG AA (4,5:1).
 */
export type AvatarColor = {
  background: string;
  color: string;
};

export const AVATAR_COLORS: readonly AvatarColor[] = [
  { background: "var(--avatar-bg)", color: "var(--green)" }, // 4,8:1
  { background: "var(--light-pink)", color: "var(--dark-red)" }, // 6,3:1
  { background: "var(--grey)", color: "var(--black)" }, // 15,1:1
  { background: "var(--pink)", color: "var(--black)" }, // 9,3:1
  { background: "var(--grey)", color: "var(--green)" }, // 5,4:1
];

/**
 * Позначка не-людини: група, клуб, розділ. Колір там нічого не означає,
 * тому він один для всіх — а різнобарвність лишається людям.
 */
export const NEUTRAL_AVATAR_COLOR: AvatarColor = {
  background: "var(--light-grey)",
  color: "var(--medium-black)",
};
