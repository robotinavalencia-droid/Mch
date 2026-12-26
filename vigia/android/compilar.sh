#!/bin/bash
# Uso: SDK_BT=<build-tools> SDK_PLAT=<platforms/android-35> CLAVE=<keystore> ./compilar.sh
# Compila sin Gradle ni dependencias. La clave de firma no se guarda en el repositorio.
set -euo pipefail
cd "$(dirname "$0")"
O=$(mktemp -d); J="$SDK_PLAT/android.jar"
mkdir -p "$O/assets" "$O/cls" "$O/gen"
cp ../index.html "$O/assets/"
"$SDK_BT/aapt2" compile --dir res -o "$O/res.zip"
"$SDK_BT/aapt2" link -I "$J" --manifest AndroidManifest.xml -A "$O/assets" --java "$O/gen" -o "$O/a.apk" "$O/res.zip"
javac -nowarn -Xlint:-options --release 11 -cp "$J" -d "$O/cls" $(find src "$O/gen" -name '*.java')
"$SDK_BT/d8" --release --min-api 29 --lib "$J" --output "$O" $(find "$O/cls" -name '*.class')
(cd "$O" && zip -q a.apk classes.dex)
"$SDK_BT/zipalign" -f -p 4 "$O/a.apk" "$O/b.apk"
"$SDK_BT/apksigner" sign --ks "$CLAVE" --ks-pass pass:android --out vigia.apk "$O/b.apk"
rm -rf "$O" vigia.apk.idsig
echo "Listo: $(pwd)/vigia.apk"
