# Генератор форм на Typescript

[![TypeScript CI](https://github.com/pashathelooser/react-urfu-project-81/actions/workflows/ci.yml/badge.svg)](https://github.com/pashathelooser/react-urfu-project-81/actions/workflows/ci.yml)
[![hexlet-check](https://github.com/pashathelooser/react-urfu-project-81/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/pashathelooser/react-urfu-project-81/actions)

Библиотека, с помощью которой удобно создавать формы в шаблонах сайтов. Она заметно сокращает код описания формы за счет автоматической обработки ошибок и различных контролов.

Учебный проект Хекслета: https://ru.hexlet.io/
Как это должно работать: https://files.hexlet.app/a/100lcl

## Стек

- JavaScript (TypeScript)

## Установка

```bash
git clone https://github.com/pashathelooser/react-urfu-project-81.git
cd react-urfu-project-81
make install
```

## Использование

```ts
import HexletCode from "@hexlet/code";

const template = { name: "rob", job: "hexlet", gender: "m" };

const form = HexletCode.formFor(template, { method: "post", url: "/users" }, (f) => {
  f.input("name");
  f.input("job", { as: "textarea" });
  f.submit("Wow");
});

console.log(form);
// <form method="post" action="/users">
// <label for="name">Name</label>
// <input name="name" type="text" value="rob">
// <label for="job">Job</label>
// <textarea cols="20" rows="40" name="job">hexlet</textarea>
// <input type="submit" value="Wow">
// </form>
```

Полю можно передать дополнительные атрибуты, а textarea — переопределить размеры:

```ts
const form = HexletCode.formFor(template, {}, (f) => {
  f.input("name", { class: "user-input" });
  f.input("job", { as: "textarea", rows: 50, cols: 50 });
});
```

Если поля нет в шаблоне, будет ошибка: `Field age does not exist in the template.`

## Команды

- `make install` — установка зависимостей
- `make test` — запуск тестов
- `make lint` — проверка линтером и форматтером
- `make typecheck` — проверка типов
- `make build` — сборка
- `make develop` — запуск в режиме разработки

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.