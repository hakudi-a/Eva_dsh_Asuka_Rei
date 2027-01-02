# Тема Evangelion для DeepSeek Harness Desktop

[English](README.md) · [Русский](README.ru.md) · [中文](README.zh.md)

Версия темы 1.3.2 предназначена для DSH Desktop 0.4.0-rc.2. В манифесте также сохранён диапазон совместимости с веткой 0.3, начиная с 0.3.0-rc.4.

Тёмный режим включает Аску и EVA-02 с графитовым фоном, красной кнопкой новой сессии и зелёной отправкой. Светлый режим включает Рей и EVA-00 с фарфоровым фоном и голубыми акцентами. На стартовом экране героиня стоит слева, а за полем ввода справа видны два вида EVA до колен на чертёжной сетке. Контуры героинь и EVA используют цвет кнопки «Новая сессия» в каждой палитре. В переписке портрет героини появляется в нижнем правом углу.

## Windows

1. Установите DeepSeek Harness Desktop и запустите его хотя бы один раз.
2. Зарегистрируйте CLI через «Управление командой dsh…» (Manage dsh Command…). Полностью завершите приложение через меню или значок в трее.
3. Распакуйте ZIP и откройте новое окно PowerShell в папке с файлом `dsh-theme-asuka-1.3.2.tgz`.
4. Проверьте версию CLI и установите пакет.

```powershell
dsh --version
dsh plugin --profile desktop add "./dsh-theme-asuka-1.3.2.tgz" --ignore-scripts
```

Используйте CLI из Desktop. Если установок несколько, команда `Get-Command dsh -All` покажет пути к ним.

## macOS

1. Запустите DeepSeek Harness хотя бы один раз, затем полностью завершите его через меню приложения или ⌘Q.
2. Распакуйте ZIP и откройте «Терминал» в папке с файлом `dsh-theme-asuka-1.3.2.tgz`.
3. Для приложения в папке «Программы» выполните команды ниже. Если приложение сохранено в другом месте, укажите его фактический путь.

```sh
"/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh" --version
"/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh" plugin --profile desktop add "./dsh-theme-asuka-1.3.2.tgz" --ignore-scripts
```

## Выбор темы и удаление

Команда установки также обновляет ранее установленный пакет `dsh-theme-asuka`. Запустите Desktop и откройте **Настройки → Общие → Внешний вид**. «Тёмная» включает Аску, «Светлая» включает Рей, «Система» следует оформлению ОС.

Для удаления полностью завершите Desktop, выполните `dsh plugin --profile desktop remove dsh-theme-asuka` через тот же CLI и снова запустите приложение.

Документация Desktop доступна в [официальном репозитории](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/desktop/README.md).

Авторы рисунков указаны в `NOTICE`. Лицензия кода находится в `LICENSE`.
