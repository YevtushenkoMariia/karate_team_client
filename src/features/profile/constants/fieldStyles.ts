/**
 * Поле в режимі редагування профілю. Та сама мова, що у `FormField` на
 * вході й реєстрації — рамка, підкладка, червона рамка у фокусі, — але
 * компактніша: підпис стоїть над полем, тож вісім полів лишаються в
 * межах одного-двох екранів. Раніше поля були прозорі й не відрізнялися
 * від тексту перегляду.
 */
export const EDIT_FIELD_CLASSNAME =
  "w-full rounded-xl border border-(--grey) bg-(--grey)/40 px-3 py-2 " +
  "text-small-bold text-(--black) transition-colors " +
  "placeholder:font-normal placeholder:text-(--dark-grey) " +
  "focus:border-(--red) focus:bg-(--white)";
