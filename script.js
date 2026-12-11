"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // ---- 1. Mobile menu ----
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav");
  if (toggle && nav) {
    const setOpen = (open) => {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", () =>
      setOpen(!nav.classList.contains("open")),
    );
    nav
      .querySelectorAll("a")
      .forEach((a) => a.addEventListener("click", () => setOpen(false)));
  }

  // ---- 2. Code explanations ----
  const explanations = {
    using:
      "using System; подключает пространство имён System, где находятся Console, Math и другие базовые типы.",
    namespace:
      "namespace HelloApp { ... } задаёт пространство имён: логическую группу типов проекта, исключающую конфликты имён.",
    class:
      "class Program является контейнером кода. В C# любой код находится внутри класса.",
    main: "static void Main() является точкой входа. Среда выполнения вызывает его первым. static означает, что объект класса создавать не нужно, void означает, что значение не возвращается.",
    write: "Console.WriteLine(...) выводит текст в консоль и переводит строку.",
  };
  const box = document.getElementById("explain-box");
  const buttons = document.querySelectorAll(".explain-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (box) box.textContent = explanations[btn.dataset.key] || "";
    });
  });

  // ---- 3. Self-check quiz ----
  const questions = [
    {
      q: "Что такое объект в ООП?",
      options: [
        "Описание типа",
        "Экземпляр класса со своими данными",
        "Пространство имён",
        "Метод класса",
      ],
      correct: 1,
      why: "Класс описывает тип, а объект является его конкретным экземпляром, созданным через new.",
    },
    {
      q: "Какой тип лучше всего подходит для хранения цены?",
      options: ["double", "int", "decimal", "char"],
      correct: 2,
      why: "decimal точен в десятичных вычислениях, а double даёт ошибки округления в деньгах.",
    },
    {
      q: "Чему равно 17 / 5, если оба числа int?",
      options: ["3.4", "3", "4", "3.5"],
      correct: 1,
      why: "Для двух целых операндов выполняется целочисленное деление, и дробная часть отбрасывается.",
    },
    {
      q: "Что делает модификатор private?",
      options: [
        "Делает член доступным везде",
        "Делает член доступным только внутри класса",
        "Запрещает создавать объекты",
        "Делает член статическим",
      ],
      correct: 1,
      why: "private ограничивает доступ пределами класса. Это основа инкапсуляции.",
    },
    {
      q: "Зачем конструктору проверки входных данных?",
      options: [
        "Чтобы код выполнялся быстрее",
        "Чтобы объект сразу создавался в корректном состоянии",
        "Чтобы заменить методы",
        "Чтобы скрыть класс",
      ],
      correct: 1,
      why: "Конструктор не даёт создать объект с недопустимыми данными, например с отрицательной ценой.",
    },
  ];

  const quiz = document.getElementById("quiz");
  const scoreBox = document.getElementById("score");
  const answered = new Array(questions.length).fill(null);

  const updateScore = () => {
    const score = answered.filter((v, i) => v === questions[i].correct).length;
    if (scoreBox)
      scoreBox.textContent = "Результат: " + score + " из " + questions.length;
  };

  const lock = (card, q, chosen) => {
    const opts = card.querySelectorAll(".opt");
    opts.forEach((o, i) => {
      o.disabled = true;
      if (i === q.correct) o.classList.add("correct");
      else if (i === chosen) o.classList.add("wrong");
    });
    card.querySelector(".expl").classList.add("show");
  };

  if (quiz) {
    questions.forEach((q, qi) => {
      const card = document.createElement("div");
      card.className = "q";

      const title = document.createElement("h4");
      title.textContent = qi + 1 + ". " + q.q;
      card.appendChild(title);

      q.options.forEach((text, oi) => {
        const b = document.createElement("button");
        b.className = "opt";
        b.textContent = text;
        b.addEventListener("click", () => {
          answered[qi] = oi;
          lock(card, q, oi);
          updateScore();
        });
        card.appendChild(b);
      });

      const show = document.createElement("button");
      show.className = "show-btn";
      show.textContent = "Показать ответ";
      show.addEventListener("click", () => {
        if (answered[qi] === null) answered[qi] = -1; // viewed, not counted as correct
        lock(card, q, answered[qi]);
        updateScore();
      });
      card.appendChild(show);

      const expl = document.createElement("div");
      expl.className = "expl";
      expl.textContent = "Пояснение: " + q.why;
      card.appendChild(expl);

      quiz.appendChild(card);
    });
  }
});
