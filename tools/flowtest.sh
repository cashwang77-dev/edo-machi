#!/bin/bash
# 背景自動測試（無頭 Chrome，約 4~5 分鐘）：tools/flowtest.sh → 印出 PASS/FAIL 與失敗項
cd "$(dirname "$0")/.."
CH="/c/Program Files (x86)/Google/Chrome/Application/chrome.exe"; [ -f "$CH" ] || CH="/c/Program Files/Google/Chrome/Application/chrome.exe"
one() { # $1=輸出檔 $2=額外參數
  local D; D=$(mktemp -d "$TEMP/edoflow_$1_XXXXXX") # 每次全新存檔，避免上次蓋好的房子讓「買地」測試失敗
  timeout 1800 "$CH" --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --user-data-dir="$D" --window-size=800,600 --enable-logging=stderr --virtual-time-budget=6000000 --dump-dom "http://localhost:${PORT:-8811}/index.html?test=flow&auto=%E6%B8%AC%E8%A9%A6&t=0.5&v=$RANDOM$2" 2> shots/$1.log > shots/$1.html
  [ -n "$D" ] && rm -rf "$D" 2>/dev/null
  grep -o "<title>[^<]*</title>" shots/$1.html | sed 's/<[^>]*>//g'; grep -o "✘[^<]*" shots/$1.html | head
  grep -q "<title>\(PASS\|FAIL\)" shots/$1.html || { echo "沒跑完，停在："; grep -a "\[TEST\]" shots/$1.log | tail -1 | cut -c1-200; }
  grep -q "<title>PASS" shots/$1.html
}
R=0
if [ "$1" != story ]; then # 全部玩法：拆兩段同時跑（kashi＝河岸/蓋房/打工/溫泉/花街，nokashi＝其餘），合起來才是完整的 main
  one flowkashi "&only=kashi" & K=$!
  sleep 12 # 錯開載入，同一瞬間載入會有一邊沒載完
  one flow "&only=nokashi" || R=1
  wait $K || R=1
fi
[ "$1" = main ] || one flowstory "&only=story&nohelp=1&server=none" || R=1 # 捕物帳主線
exit $R
