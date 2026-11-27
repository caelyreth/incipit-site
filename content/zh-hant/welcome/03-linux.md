# 在 Linux 上安裝

::steps

1. **執行安裝腳本。** 腳本會將 Incipit 安裝至 `~/.local` 目錄下，使它無需 root 權限也能自動更新：

   ```sh
   curl -fsSL https://incipit.data.elm.fm/install.sh | sh
   ```

2. **啟動 Incipit。** 可從應用程式啟動器開啟，或在終端機中直接執行 `incipit`。
   ::

每次發佈除了上述腳本使用的可攜式壓縮檔（`.tar.gz` 與 `.tar.zst`）之外，也一併提供 `.deb` 與 `.rpm` 原生安裝套件。
