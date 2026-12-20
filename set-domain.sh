set -e
[ -z "$1" ] && { echo "Pemakaian: $0 https://domain-kamu.com"; exit 1; }
URL="${1%/}"
sed -i.bak "s#https://GANTI-DOMAIN-KAMU#$URL#g" index.html && rm -f index.html.bak
echo "Domain diset ke $URL"
