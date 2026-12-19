#!/bin/bash
# 背景自動測試（無頭 Chrome，約 4~5 分鐘）：tools/flowtest.sh → 印出 PASS/FAIL 與失敗項
cd "$(dirname "$0")/.."
CH="/c/Program Files (x86)/Google/Chrome/Application/chrome.exe"; [ -f "$CH" ] || CH="/c/Program Files/Google/Chrome/Application/chrome.exe"
one() { # $1=輸出檔 $2=額外參數
  timeout 1800 "$CH" --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --user-data-dir="$TEMP/edoflow_$1" --window-size=800,600 --virtual-time-budget=3000000 --dump-dom "http://localhost:${PORT:-8811}/index.html?test=flow&auto=%E6%B8%AC%E8%A9%A6&t=0.5&v=$RANDOM$2" 2>/dev/null > shots/$1.html
  grep -o "<title>[^<]*</title>" shots/$1.html | sed 's/<[^>]*>//g'; grep -o "✘[^<]*" shots/$1.html | head
  grep -q "<title>PASS" shots/$1.html
}
R=0; [ "$1" = story ] || one flow "" || R=1                           # 全部玩法
[ "$1" = main ] || one flowstory "&only=story&nohelp=1&server=none" || R=1 # 捕物帳主線
exit $R
