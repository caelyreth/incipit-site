# 在 Linux 上

::steps

1. **运行安装脚本。** 它会把 Incipit 装到 `~/.local`，在那里它能自己更新：

   ```sh
   curl -fsSL https://incipit.data.elm.fm/install.sh | sh
   ```

2. **打开 Incipit。** 从启动器，或运行 `incipit`。
   ::

每次发布除了脚本所用的归档，还有 Debian 包、RPM 包，以及给 Arch Linux 的 PKGBUILD（`makepkg -si`）。
