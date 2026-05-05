export const dictionaries = {
  ru: {
    nav: {
      course: "Курс",
      about: "Об авторе",
      consulting: "Консалтинг",
    },
    hero: {
      badge: "Бесплатный мини-курс",
      title: "Как внедрить ИИ в бизнес-процессы",
      subtitle: "Практическое руководство для предпринимателей. Без технического жаргона и хайпа. Понятные инструменты, которые работают и экономят часы.",
      cta: "Начать обучение",
      ctaSecondary: "Программа курса",
    },
    lessonsList: {
      title: "Программа курса",
      subtitle: "8 уроков, которые переводят ИИ из разовых экспериментов в управляемый бизнес-процесс.",
      lessonPrefix: "Урок",
      play: "Смотреть урок",
    },
    lessons: [
      {
        slug: "ai-process-link-2026",
        title: "ИИ как звено бизнес-процесса в 2026 году",
        duration: "12 мин",
        body: [
          "В 2026 году внедрение ИИ — это уже не эксперимент отдела инноваций и не просто модная «игрушка» для генерации картинок, а вопрос операционной выживаемости компании. Статистика показывает: 60–70% компаний запускают тестовые проекты с нейросетями, но лишь 25–30% доводят их до стабильного промышленного использования.",
          "Проблема в том, что бизнес пытается купить «умный инструмент», вместо того чтобы изменить сам процесс. ИИ работает и приносит деньги только тогда, когда он встроен в конкретную цепочку действий, имеет четкие правила на входе и выходе, измеримые KPI и владельца. На этом уроке мы разберем, как перестать баловаться с чат-ботами и начать системно перестраивать архитектуру бизнес-процессов."
        ],
      },
      {
        slug: "process-audit-bottlenecks",
        title: "Аудит и декомпозиция процессов",
        duration: "18 мин",
        popular: true,
        body: [
          "Прежде чем покупать нейросеть, нужно понять, где именно компания теряет больше всего времени и денег. Аудит процессов — это поиск рутины, которая съедает маржу.",
          "Например, в e-commerce классическая фотосъемка с моделями обходится минимум в 15 000 рублей за одну смену и становится бутылочным горлышком при постоянном обновлении ассортимента. ИИ позволяет сократить эту статью расходов до минимума. Вы научитесь раскладывать процессы на шаги, чтобы точно определить, где автоматизация даст самый быстрый финансовый эффект."
        ],
      },
      {
        slug: "ai-solution-architecture",
        title: "Архитектура решений под процессы",
        duration: "15 мин",
        body: [
          "Самая частая ошибка на старте — раздать сотрудникам десяток разрозненных платных подписок. Это приводит к раздуванию бюджетов, проблемам с оплатой и зоопарку интерфейсов.",
          "Выбор архитектуры зависит от задачи. Для ускорения контент-маркетолога может хватить удобного Telegram-бота за 990 рублей в месяц, который объединяет тексты, картинки и аудио. Для автоматизации документооборота потребуется интеграция через API-шлюз прямо в CRM или 1С. Отдельно разберем, как легально и по безналичному расчету оплачивать передовые модели без VPN и рисков блокировки."
        ],
      },
      {
        slug: "data-preparation-foundation",
        title: "Фундамент процессов: подготовка данных",
        duration: "14 мин",
        body: [
          "Искусственный интеллект не умеет думать — он находит паттерны в данных, которые вы ему даете. Если в базе клиентов хаос, дубликаты и неактуальная информация, даже дорогая языковая модель будет выдавать галлюцинации и ошибочные советы.",
          "Подготовка данных — не мелочь. В реальных проектах аудит, чистка и структурирование данных занимают от 20% до 30% бюджета внедрения ИИ. Игнорирование этого этапа почти гарантирует, что проект останется тестовой песочницей и не выйдет в реальный бизнес."
        ],
      },
      {
        slug: "prompt-to-kpi-regulation",
        title: "Интеграция в регламент: от промпта к KPI",
        duration: "16 мин",
        body: [
          "Написать грамотный промпт для машины — базовый навык. Чем точнее детали в запросе, например стиль, эмоция, формат, 4K или вертикальное видео, тем лучше коммерческий результат. Но внутри бизнес-процесса одного промпта недостаточно.",
          "Нужен регламент: кто контролирует алгоритм, какой SLA у нейросети, что делать при ошибке или нестандартном запросе клиента. Бизнес-регламент маршрутизирует исключения и не дает внедрению технологий обрушить клиентский опыт."
        ],
      },
      {
        slug: "roi-unit-economics",
        title: "Юнит-экономика автоматизированного процесса",
        duration: "19 мин",
        body: [
          "Сколько на самом деле стоит внедрение ИИ? Цены на рынке варьируются колоссально: ИИ-ассистенты могут стоить от 800 тысяч до 20 млн рублей, а корпоративные платформы — до 100 млн рублей.",
          "На этом уроке мы отбросим хайп и вооружимся калькулятором. Посчитаем стоимость процесса «как есть»: ФОТ, налоги, человеческие ошибки, и сравним с процессом «как будет»: подписки, настройка, обслуживание API. Вы научитесь находить точку окупаемости и защищать инвестиции в ИИ перед партнерами или инвесторами."
        ],
      },
      {
        slug: "team-change-management",
        title: "Команда и Change Management",
        duration: "20 мин",
        body: [
          "Технологии не работают без людей. Одна из главных причин провала ИИ-проектов — сопротивление сотрудников, которые боятся потерять рабочие места.",
          "Задача руководителя — показать, что нейросети не заменяют экспертов, а снимают рутину и снижают выгорание. Мы обсудим мягкое внедрение: почему нельзя насаждать инновации сверху за один день, как организовать обучение и почему начинать лучше с изолированных пилотов."
        ],
      },
      {
        slug: "roadmap-to-production",
        title: "Дорожная карта: от песочницы к промышленной эксплуатации",
        duration: "22 мин",
        body: [
          "Пора собрать все знания в единую систему. Внедрение ИИ — это путь, состоящий из последовательных шагов.",
          "На этом уроке мы сформируем дорожную карту: от первой карты бизнес-процесса и наведения порядка в данных до пилота и масштабирования успешного опыта на всю компанию. Вы получите чек-лист действий, который переводит ИИ из разовых экспериментов в надежный контур ежедневной эксплуатации."
        ],
      }
    ],
    consulting: {
      title: "Нужна помощь с внедрением?",
      subtitle: "Опишите ваш бизнес-процесс, и Ильшат лично посмотрит и предложит первые шаги.",
      namePlaceholder: "Ваше имя",
      emailPlaceholder: "Email для связи",
      processPlaceholder: "Опишите задачу или процесс...",
      submit: "Отправить заявку",
      success: "Заявка успешно отправлена. Мы свяжемся с вами в ближайшее время.",
    },
    footer: {
      rights: "© 2026 Ильшат Суяргулов. Все права защищены.",
      contact: "Связь: ai.studio.ufa@mail.ru",
    },
    lessonPage: {
      back: "К списку уроков",
      interactive: "Интерактив урока",
      nextLesson: "Следующий урок",
      prevLesson: "Предыдущий урок",
    }
  },
  en: {
    nav: {
      course: "Course",
      about: "About the author",
      consulting: "Consulting",
    },
    hero: {
      badge: "Free Mini-Course",
      title: "How to implement AI into business processes",
      subtitle: "A practical guide for entrepreneurs. No technical jargon or hype. Clear tools that work and save hours.",
      cta: "Start Learning",
      ctaSecondary: "Curriculum",
    },
    lessonsList: {
      title: "Curriculum",
      subtitle: "8 lessons that turn AI from isolated experiments into a managed business process.",
      lessonPrefix: "Lesson",
      play: "Watch Lesson",
    },
    lessons: [
      {
        slug: "ai-process-link-2026",
        title: "AI as a business-process link in 2026",
        duration: "12 min",
        body: [
          "In 2026, AI implementation is no longer an innovation-department experiment or a fashionable toy for generating pictures. It is becoming a question of operational survival.",
          "AI creates value only when it is built into a concrete chain of actions with clear inputs, outputs, KPIs, and ownership. This lesson shows how to move from playing with chatbots to redesigning the architecture of business processes."
        ],
      },
      {
        slug: "process-audit-bottlenecks",
        title: "Process audit and decomposition",
        duration: "18 min",
        popular: true,
        body: [
          "Before buying an AI tool, you need to know where the company loses the most time and money. Process audit is the search for routine work that eats margin.",
          "You will learn to decompose processes into steps and find the exact point where automation gives the fastest financial effect."
        ],
      },
      {
        slug: "ai-solution-architecture",
        title: "Solution architecture for processes",
        duration: "15 min",
        body: [
          "The most common starting mistake is giving employees a dozen separate paid AI subscriptions. This creates budget creep, payment issues, and a zoo of interfaces.",
          "Architecture depends on the task: a simple aggregator can be enough for content work, while document automation requires API-level integration into CRM or ERP."
        ],
      },
      {
        slug: "data-preparation-foundation",
        title: "Process foundation: data preparation",
        duration: "14 min",
        body: [
          "AI does not think. It finds patterns in the data you give it. If the customer database is chaotic, duplicated, and outdated, even an expensive model will produce bad answers.",
          "In real projects, auditing, cleaning, and structuring data can take 20–30% of the implementation budget. Skipping this stage keeps the project stuck in a sandbox."
        ],
      },
      {
        slug: "prompt-to-kpi-regulation",
        title: "From prompt to KPI-driven regulation",
        duration: "16 min",
        body: [
          "Writing a precise prompt is a basic skill, but business processes need more than prompts.",
          "You need rules: who controls the algorithm, what SLA applies to it, and how exceptions are routed when AI cannot safely answer a customer."
        ],
      },
      {
        slug: "roi-unit-economics",
        title: "Unit economics of an automated process",
        duration: "19 min",
        body: [
          "AI implementation costs vary widely: from small assistants to multimillion-ruble corporate platforms.",
          "This lesson uses a calculator instead of hype. We compare the current process with the automated one and find the break-even point."
        ],
      },
      {
        slug: "team-change-management",
        title: "Team and Change Management",
        duration: "20 min",
        body: [
          "Technology does not work without people. One of the main reasons AI projects fail is employee resistance.",
          "The leader’s task is to show that AI removes routine rather than replacing experts, then introduce it through training and pilot groups."
        ],
      },
      {
        slug: "roadmap-to-production",
        title: "Roadmap: from sandbox to production",
        duration: "22 min",
        body: [
          "It is time to assemble the course into one system. AI implementation is a sequence of steps.",
          "You will build a roadmap from process mapping and data preparation to pilot launch and full production rollout."
        ],
      }
    ],
    consulting: {
      title: "Need help with implementation?",
      subtitle: "Describe your business process, and Ilshat will personally review and suggest the first steps.",
      namePlaceholder: "Your name",
      emailPlaceholder: "Contact email",
      processPlaceholder: "Describe the task or process...",
      submit: "Submit request",
      success: "Request sent successfully. We will contact you shortly.",
    },
    footer: {
      rights: "© 2026 Ilshat Suyargulov. All rights reserved.",
      contact: "Contact: ai.studio.ufa@mail.ru",
    },
    lessonPage: {
      back: "Back to curriculum",
      interactive: "Lesson interactive",
      nextLesson: "Next Lesson",
      prevLesson: "Previous Lesson",
    }
  }
};

export type Language = "ru" | "en";
export type Dictionary = typeof dictionaries.ru;
