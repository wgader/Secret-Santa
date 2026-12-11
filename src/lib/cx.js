/** Concatène des classes en ignorant les valeurs falsy : cx('a', ok && 'b'). */
export const cx = (...classes) => classes.filter(Boolean).join(' ');
