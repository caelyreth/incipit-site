# Linux へのインストール

::steps

1. **インストールスクリプトを実行する。** Incipit は `~/.local` 配下に配置されるため、ユーザー権限のまま自動アップデートできます。

   ```sh
   curl -fsSL https://incipit.data.elm.fm/install.sh | sh
   ```

2. **Incipit を起動する。** アプリランチャーから開くか、ターミナルで `incipit` を実行してください。
   ::

各リリースでは、上記のインストールスクリプトが使用するポータブルアーカイブ（`.tar.gz` および `.tar.zst`）のほか、Debian 系向けの `.deb` パッケージと RPM 系向けの `.rpm` パッケージも提供しています。
