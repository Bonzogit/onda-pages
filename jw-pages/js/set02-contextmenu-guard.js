(function(){
  document.addEventListener('contextmenu', function(e){ e.preventDefault(); return false; });
  document.addEventListener('keydown', function(e){
    var k = e.key;
    var ck = (e.ctrlKey || e.metaKey);
    var sk = e.shiftKey;
    if (k === 'F12' ||
        (ck && sk && (k === 'I' || k === 'i' || k === 'J' || k === 'j' || k === 'C' || k === 'c')) ||
        (ck && (k === 'u' || k === 'U' || k === 's' || k === 'S'))) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  });
})();
