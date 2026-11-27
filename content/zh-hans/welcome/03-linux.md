# 在 Linux 上安装

::steps

1. **运行安装脚本。** 脚本会把 Incipit 安装到 `~/.local` 目录下，方便它日后在用户权限内完成自动更新：

   ```sh
   curl -fsSL https://incipit.data.elm.fm/install.sh | sh
   ```

2. **启动 Incipit。** 从桌面应用启动器打开，或在终端中直接运行 `incipit`。
   ::

每个版本除了上述脚本使用的便携归档包（`.tar.gz` 与 `.tar.zst`）外，还同时提供 Debian/Ubuntu（`.deb`）与 Fedora/RHEL（`.rpm`）安装包。
