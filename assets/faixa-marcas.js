(function(){
var data=[["HP", "hp", "#0071a2"], ["Dell", "dell", "#0072a9"], ["Lenovo", "lenovo", "#cf2017"], ["ASUS", "asus", "#000000"], ["Acer", "acer", "#537510"], ["Samsung", "samsung", "#1428a0"], ["MSI", "msi", "#db0000"], ["Apple", "apple", "#555555"], ["Toshiba", "toshiba", "#db0000"], ["Huawei", "huawei", "#db0000"], ["LG", "lg", "#a50034"], ["Sony", "sony", "#000000"], ["Microsoft", "microsoft", "#5e5e5e"], ["Canon", "canon", "#cc0000"], ["Epson", "epson", "#003399"], ["Brother", "brother", "#00569d"], ["Xerox", "xerox", "#d12028"], ["Ricoh", "ricoh", "#c8102e"], ["Kyocera", "kyocera", "#d60420"], ["Lexmark", "lexmark", "#467628"], ["Seagate", "seagate", "#44752d"], ["Western Digital", "westerndigital", "#0061aa"], ["SanDisk", "sandisk", "#d51920"], ["Kingston", "kingston", "#cc0000"], ["Crucial", "crucial", "#0057b8"], ["Corsair", "corsair", "#000000"], ["Intel", "intel", "#006ec1"], ["AMD", "amd", "#d51920"], ["NVIDIA", "nvidia", "#4b7600"], ["Logitech", "logitech", "#00729c"], ["TP-Link", "tplink", "#2a757c"], ["QNAP", "qnap", "#0a5bd3"], ["Synology", "synology", "#6c6c6d"], ["Sophos", "sophos", "#006dbe"], ["Kaspersky", "kaspersky", "#006d5c"], ["Bitdefender", "bitdefender", "#d51920"], ["Avast", "avast", "#ad5100"], ["ESET", "eset", "#007682"]];
document.querySelectorAll('.brand-strip-track').forEach(function(track){
var set=document.createElement('ul');set.className='brand-strip-set';
data.forEach(function(b){var li=document.createElement('li');var s=document.createElement('span');s.className='brand-strip-word';s.textContent=b[0];s.style.color=b[2];li.appendChild(s);set.appendChild(li)});
var clone=set.cloneNode(true);clone.setAttribute('aria-hidden','true');
track.appendChild(set);track.appendChild(clone);
});
})();
