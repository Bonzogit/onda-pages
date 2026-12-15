// 总开关：桌面走原生CSS滚动动效，手机统一走JS模拟动效(避免安卓双重叠加冲突)
// 手机宽度下不设置 data-8b-live，让 11~14-mobile-*.js 独占动效
var isMobile = matchMedia('(max-width:699px)').matches;
var canScrollDrive = CSS.supports('animation-timeline: view()');
if (!isMobile && canScrollDrive) document.documentElement.setAttribute('data-8b-live', '');
