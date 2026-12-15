#!/usr/bin/env bash
# 同步本地 jiwai-studio-v2 到线上 onda.nbshunyikeji.com
# 用法: bash sync-to-onda.sh
set -euo pipefail

LOCAL="D:/workbuddydata/2026-12-05-13-31-54/jiwai-studio-v2"
REMOTE="ubuntu@43.162.83.155"
REMOTE_DIR="/var/www/onda.nbshunyikeji.com"
URL="https://onda.nbshunyikeji.com/index.html"

echo "[1/5] 打包本地文件..."
TMP=$(mktemp -u /tmp/onda-sync-XXXXXX.tar.gz)
tar czf "$TMP" -C "$LOCAL" .
echo "  打包完成: $(du -h "$TMP" | cut -f1)"

echo "[2/5] 上传到服务器..."
scp -o BatchMode=yes -q "$TMP" "$REMOTE:/tmp/onda-sync.tar.gz"
echo "  上传完成"

echo "[3/5] 解压覆盖 + 清理标记 + 注入客服 widget（独立子域）..."
ssh -o BatchMode=yes "$REMOTE" "cd $REMOTE_DIR && sudo tar xzf /tmp/onda-sync.tar.gz && sudo chown -R ubuntu:ubuntu $REMOTE_DIR && sudo python3 /opt/jiwai-cms/sync_widget.py $REMOTE_DIR" && echo "  解压 + 清理 + widget 注入完成"

echo "[4/5] 生成并推送 GEO 文件到站点根目录..."
ssh -o BatchMode=yes "$REMOTE" "sudo python3 /opt/jiwai-cms/geo_build.py /opt/jiwai-cms/geo-output >/dev/null 2>&1; sudo cp /opt/jiwai-cms/geo-output/llms.txt /opt/jiwai-cms/geo-output/llms-full.txt /opt/jiwai-cms/geo-output/sitemap.xml /opt/jiwai-cms/geo-output/robots.txt $REMOTE_DIR/; sudo mkdir -p $REMOTE_DIR/posts && sudo cp -r /opt/jiwai-cms/geo-output/posts/. $REMOTE_DIR/posts/; sudo chown -R ubuntu:ubuntu $REMOTE_DIR" && echo "  GEO 文件已推送"

echo "[5/5] 验证线上..."
CODE=$(curl --noproxy '*' -s -o /dev/null -w '%{http_code}' --max-time 20 "$URL")
WIDGET_OK=$(curl --noproxy '*' -s --max-time 20 "$URL" | grep -c "jiwai-chat.nbshunyikeji.com" || true)
GEO_OK=$(curl --noproxy '*' -s -o /dev/null -w '%{http_code}' --max-time 20 https://onda.nbshunyikeji.com/llms.txt)
echo "  线上首页: HTTP $CODE, widget: $WIDGET_OK, llms.txt: $GEO_OK"

rm -f "$TMP" /tmp/onda-sync.tar.gz
if [ "$CODE" = "200" ] && [ "$WIDGET_OK" -ge 1 ]; then
  echo "同步成功: https://onda.nbshunyikeji.com/"
else
  echo "同步完成但校验异常，请检查"
  exit 1
fi
