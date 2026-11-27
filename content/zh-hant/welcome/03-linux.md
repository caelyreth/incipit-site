# 在 Linux 上

::steps

1. **執行安裝指令碼。** 它會把 Incipit 裝到 `~/.local`，在那裡它能自己更新：

   ```sh
   curl -fsSL https://incipit.data.elm.fm/install.sh | sh
   ```

2. **打開 Incipit。** 從啟動器，或執行 `incipit`。
   ::

每次發佈除了指令碼所用的封存檔，還有 Debian 套件、RPM 套件，以及給 Arch Linux 的 PKGBUILD（`makepkg -si`）。
