# Linux で

::steps

1. **インストールスクリプトを実行する。** Incipit を `~/.local` に入れます。そこなら自分でアップデートできます。

   ```sh
   curl -fsSL https://incipit.data.elm.fm/install.sh | sh
   ```

2. **Incipit を開く。** ランチャーから、または `incipit` を実行。
   ::

各リリースには、スクリプトが使うアーカイブのほか、Debian パッケージ、RPM パッケージ、Arch Linux 向けの PKGBUILD（`makepkg -si`）もあります。
