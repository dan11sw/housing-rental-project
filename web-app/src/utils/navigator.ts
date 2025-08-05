/**
 * Обёртка над navigate для стандартизации очерёдного функционала
 * @param {() => void} handler Функция для осуществления перехода
 */
export const navigateTo = (handler: () => void) => {
    window.scroll(0, 0);
    handler();
}