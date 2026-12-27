#!/bin/bash
# Internet Ajani, Mac olcumu. Hicbir ayari degistirmez, yonetici sifresi istemez.
# bash olc.sh [hepsi|baglanti|hiz|uygulama|cihaz|nobet] [dakika]
MOD="${1:-hepsi}"
KART=$(route -n get default 2>/dev/null | awk '/interface:/{print $2}')
MODEM=$(route -n get default 2>/dev/null | awk '/gateway:/{print $2}')
[ -z "$MODEM" ] && { echo "HATA: internet baglantisi yok"; exit 1; }
var() { [ "$MOD" = hepsi ] || [ "$MOD" = "$1" ]; }

if var baglanti; then
  echo "## BAGLANTI"; echo "kart: $KART  modem: $MODEM"
  system_profiler SPAirPortDataType 2>/dev/null | awk '/Current Network Information/{a=1} /Other Local Wi-Fi/{a=0} a' | grep -E 'PHY Mode|Channel|Signal|Transmit Rate'
  echo "komsu aglarin kanallari:"; system_profiler SPAirPortDataType 2>/dev/null | awk '/Other Local Wi-Fi/{a=1} a' | grep 'Channel' | sort | uniq -c | sort -rn | head -8
  echo "dns:"; scutil --dns 2>/dev/null | awk '/nameserver/{print $3}' | sort -u | head -4
fi
if var hiz; then
  echo "## BOSKEN CEVAP SURESI (modem, sonra internet)"
  ping -c 20 -i 0.2 "$MODEM" | tail -2; ping -c 20 -i 0.2 1.1.1.1 | tail -2
  echo "## HIZ VE HAT DOLUYKEN CEVAP (networkQuality; responsiveness ne kadar yuksekse o kadar iyi, 200 alti zayif)"
  if command -v networkQuality >/dev/null; then networkQuality -v -s 2>&1 | grep -iE 'capacity|responsiveness|latency'; else echo "Bu Mac'te networkQuality yok (macOS 12 ve ustu gerekir), kullaniciya fast.com actir"; fi
fi
if var uygulama; then
  echo "## 20 SANIYEDE INTERNET KULLANAN UYGULAMALAR (uygulama, indirme bayt, yukleme bayt)"
  nettop -P -x -d -L 2 -s 20 -t external -J bytes_in,bytes_out 2>/dev/null | awk -F, '/bytes_in/{n++; next} n==2 && $2+$3>0 {print $2+$3 "," $0}' | sort -t, -rn | head -15 | cut -d, -f2-
  echo "## ACILISTAN BERI TOPLAM (uygulama, indirme bayt, yukleme bayt)"
  nettop -P -x -L 1 -t external -J bytes_in,bytes_out 2>/dev/null | awk -F, '!/bytes_in/ && $2+$3>0 {print $2+$3 "," $0}' | sort -t, -rn | head -15 | cut -d, -f2-
  echo "## SU AN INTERNETE BAGLI UYGULAMALAR"
  lsof -nP -iTCP -sTCP:ESTABLISHED 2>/dev/null | awk 'NR>1 && $9 !~ /->(127\.|10\.|192\.168\.|\[)/{print $1}' | sort | uniq -c | sort -rn
fi
if [ "$MOD" = nobet ]; then
  D="${2:-10}"; SON=$(( $(date +%s) + D * 60 )); N=0; EV=0; HAT=0
  echo "## NOBET, $D dakika. Yalniz kotu anlar yazilir (ms, yok = cevap gelmedi)"
  while [ "$(date +%s)" -lt "$SON" ]; do
    M=$(ping -c 1 -W 900 "$MODEM" | sed -n 's/.*time=\([0-9]*\).*/\1/p'); I=$(ping -c 1 -W 900 1.1.1.1 | sed -n 's/.*time=\([0-9]*\).*/\1/p'); N=$((N+1))
    if [ -z "$M" ] || [ "$M" -gt 80 ]; then EV=$((EV+1)); echo "$(date +%T) ev ici, modem ${M:-yok} internet ${I:-yok}"
    elif [ -z "$I" ] || [ "$I" -gt 150 ]; then HAT=$((HAT+1)); echo "$(date +%T) hat, modem $M internet ${I:-yok}"; fi
    sleep 1
  done
  echo "toplam $N olcum, ev ici kotu $EV, hat kotu $HAT"
fi
if var cihaz; then
  echo "## MODEME BAGLI CIHAZLAR (adres, varsa ad)"
  KOK="${MODEM%.*}"
  for i in $(seq 1 254); do ping -c 1 -W 700 "$KOK.$i" >/dev/null 2>&1 & done; wait
  arp -a -i "$KART" | grep -v incomplete | grep "($KOK\." | grep -v "$KOK.255" | while read -r AD IP _ MAC _; do
    IP="${IP//[()]/}"; ILK="${MAC%%:*}"; [ ${#ILK} -eq 1 ] && ILK="0$ILK"
    case "${ILK:1:1}" in 2|6|a|e) NOT="gizli adresli, genelde telefon ya da tablet";; *) NOT=$(curl -s -m 4 "https://api.macvendors.com/$(echo "$MAC" | cut -d: -f1-3)"; sleep 1.1);; esac
    [ "$IP" = "$MODEM" ] && NOT="MODEM, $NOT"
    echo "$IP  $AD  $NOT"
  done
  echo "Bu Mac listede yok, onu da say. Uyuyan telefon gorunmeyebilir."
fi
