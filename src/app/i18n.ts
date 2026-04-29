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
      subtitle: "8 уроков, которые переведут ваше понимание ИИ из абстракции в конкретные бизнес-результаты.",
      lessonPrefix: "Урок",
      play: "Смотреть урок",
    },
    lessons: [
      { slug: "what-is-ai-for-business", title: "Что такое ИИ для бизнеса в 2026", duration: "12 мин" },
      { slug: "where-to-apply-ai", title: "Где в моём бизнесе ИИ применим", duration: "18 мин", popular: true },
      { slug: "types-of-ai-solutions", title: "Типы ИИ-решений", duration: "15 мин" },
      { slug: "weekend-quick-wins", title: "Быстрые победы за выходные", duration: "20 мин" },
      { slug: "how-to-brief-a-task", title: "Как поставить задачу", duration: "14 мин" },
      { slug: "roi-and-risks", title: "ROI и риски", duration: "16 мин" },
      { slug: "team-and-change", title: "Команда и change management", duration: "19 мин" },
      { slug: "roadmap-week-to-month", title: "Дорожная карта: от недели до месяца", duration: "22 мин" }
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
      aboutCourse: "О курсе",
      interactive: "Интерактивная карта процесса",
      interactiveDesc: "Выберите индустрию, чтобы увидеть, на каких этапах применяется ИИ.",
      industries: {
        ecommerce: "E-commerce",
        b2b: "B2B услуги",
        restaurant: "Ресторан",
        marketing: "Маркетинг-агентство",
        realestate: "Недвижимость",
      },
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
      subtitle: "8 lessons that will turn your understanding of AI from abstraction into concrete business results.",
      lessonPrefix: "Lesson",
      play: "Watch Lesson",
    },
    lessons: [
      { slug: "what-is-ai-for-business", title: "What AI for business is in 2026", duration: "12 min" },
      { slug: "where-to-apply-ai", title: "Where AI fits in my business", duration: "18 min", popular: true },
      { slug: "types-of-ai-solutions", title: "Types of AI solutions", duration: "15 min" },
      { slug: "weekend-quick-wins", title: "Weekend quick wins", duration: "20 min" },
      { slug: "how-to-brief-a-task", title: "How to brief a task", duration: "14 min" },
      { slug: "roi-and-risks", title: "ROI and risks", duration: "16 min" },
      { slug: "team-and-change", title: "Team and change management", duration: "19 min" },
      { slug: "roadmap-week-to-month", title: "Roadmap: a week to a month", duration: "22 min" }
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
      aboutCourse: "About course",
      interactive: "Interactive Process Map",
      interactiveDesc: "Select an industry to see at which stages AI can be applied.",
      industries: {
        ecommerce: "E-commerce",
        b2b: "B2B Services",
        restaurant: "Restaurant",
        marketing: "Marketing Agency",
        realestate: "Real Estate",
      },
      nextLesson: "Next Lesson",
      prevLesson: "Previous Lesson",
    }
  }
};

export type Language = "ru" | "en";
export type Dictionary = typeof dictionaries.ru;
