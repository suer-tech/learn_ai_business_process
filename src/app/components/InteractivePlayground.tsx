import {
  Fragment,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
  type ReactNode,
} from 'react';
import { useDictionary } from '../hooks/useDictionary';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bot,
  Briefcase,
  ChefHat,
  Check,
  ClipboardList,
  Home as HomeIcon,
  Megaphone,
  Pause,
  Phone,
  Play,
  Plus,
  RotateCcw,
  ShoppingBag,
  SkipBack,
  SkipForward,
  Sparkles,
  Star,
  User,
  Users,
  Utensils,
} from 'lucide-react';
import { clsx } from 'clsx';

type IndustryId = 'restaurant' | 'ecommerce' | 'b2b' | 'marketing' | 'realestate';

type LocalizedString = { ru: string; en: string };

interface Step {
  id: string;
  name: LocalizedString;
  lane: LocalizedString;
  icon: React.ComponentType<{ className?: string }>;
  desc: LocalizedString;
  actorBaseline: LocalizedString;
  actorAi: LocalizedString;
  actionBaseline: LocalizedString;
  actionAi: LocalizedString;
  hoursPerWeek: number;
  hoursSavedPerWeek: number;
  monthlySavings: number; // USD-equivalent for display
  aiApplicable: boolean;
  simBaselineMs: number;
  simAiMs: number;
}

const STEPS: Record<IndustryId, Step[]> = {
  restaurant: [
    {
      id: 'rest-booking',
      name: { ru: 'Бронирование', en: 'Reservations' },
      lane: { ru: 'Гостевой контур', en: 'Guest-facing' },
      icon: Phone,
      desc: {
        ru: 'Звонки и сообщения с просьбой забронировать стол.',
        en: 'Calls and messages requesting a table.',
      },
      actorBaseline: { ru: 'Оператор', en: 'Operator' },
      actorAi: { ru: 'Голосовой бот', en: 'Voice bot' },
      actionBaseline: {
        ru: 'Берёт трубку, проверяет таблицу занятых столов, заносит гостя в журнал.',
        en: 'Picks up the phone, checks the table chart, writes the guest down.',
      },
      actionAi: {
        ru: 'Принимает звонок 24/7, мгновенно проверяет систему, бронирует и отправляет подтверждение.',
        en: 'Answers 24/7, checks the system instantly, books and confirms.',
      },
      hoursPerWeek: 16,
      hoursSavedPerWeek: 12,
      monthlySavings: 600,
      aiApplicable: true,
      simBaselineMs: 1600,
      simAiMs: 500,
    },
    {
      id: 'rest-orders',
      name: { ru: 'Приём заказов', en: 'Taking orders' },
      lane: { ru: 'Гостевой контур', en: 'Guest-facing' },
      icon: ClipboardList,
      desc: {
        ru: 'Доставка, самовывоз и телефонные заказы.',
        en: 'Delivery, pickup, and phone orders.',
      },
      actorBaseline: { ru: 'Оператор', en: 'Operator' },
      actorAi: { ru: 'AI-приёмщик', en: 'AI order taker' },
      actionBaseline: {
        ru: 'Принимает заказ голосом, переписывает в систему, передаёт на кухню.',
        en: 'Takes the order by voice, retypes it into the system, sends it to the kitchen.',
      },
      actionAi: {
        ru: 'Распознаёт заказ, сразу заводит в POS, эскалирует только нестандартные кейсы.',
        en: 'Captures the order, files it into POS, escalates only edge cases.',
      },
      hoursPerWeek: 22,
      hoursSavedPerWeek: 14,
      monthlySavings: 900,
      aiApplicable: true,
      simBaselineMs: 1900,
      simAiMs: 700,
    },
    {
      id: 'rest-cooking',
      name: { ru: 'Готовка', en: 'Cooking' },
      lane: { ru: 'Кухня', en: 'Kitchen' },
      icon: ChefHat,
      desc: {
        ru: 'Физический процесс на кухне — ИИ сюда не встаёт.',
        en: 'Physical kitchen work — AI does not fit here.',
      },
      actorBaseline: { ru: 'Повар', en: 'Chef' },
      actorAi: { ru: 'Повар', en: 'Chef' },
      actionBaseline: {
        ru: 'Готовит блюда вручную по технологическим картам.',
        en: 'Cooks each dish by hand following recipes.',
      },
      actionAi: {
        ru: 'Тот же повар. Не каждый шаг подходит под ИИ — и это нормально.',
        en: 'Same chef. AI does not fit every step — and that is fine.',
      },
      hoursPerWeek: 60,
      hoursSavedPerWeek: 0,
      monthlySavings: 0,
      aiApplicable: false,
      simBaselineMs: 2200,
      simAiMs: 2200,
    },
    {
      id: 'rest-service',
      name: { ru: 'Обслуживание', en: 'Floor service' },
      lane: { ru: 'Гостевой контур', en: 'Guest-facing' },
      icon: Utensils,
      desc: {
        ru: 'Контакт официанта с гостем, гостеприимство — это про человека.',
        en: 'Waiter-guest contact and hospitality — this is human work.',
      },
      actorBaseline: { ru: 'Официант', en: 'Waiter' },
      actorAi: { ru: 'Официант + QR-меню', en: 'Waiter + QR menu' },
      actionBaseline: {
        ru: 'Принимает заказ, отвечает на вопросы по меню, относит счёт.',
        en: 'Takes the order, answers menu questions, brings the bill.',
      },
      actionAi: {
        ru: 'QR-меню снимает рутину, официант фокусируется на гостях и допродаже.',
        en: 'QR menu removes routine — the waiter focuses on guests and upselling.',
      },
      hoursPerWeek: 50,
      hoursSavedPerWeek: 2,
      monthlySavings: 150,
      aiApplicable: false,
      simBaselineMs: 1700,
      simAiMs: 1500,
    },
    {
      id: 'rest-marketing',
      name: { ru: 'Маркетинг и контент', en: 'Marketing & content' },
      lane: { ru: 'Бэк-офис', en: 'Back office' },
      icon: Megaphone,
      desc: {
        ru: 'Соцсети, акции, рассылки.',
        en: 'Socials, promos, newsletters.',
      },
      actorBaseline: { ru: 'Маркетолог', en: 'Marketer' },
      actorAi: { ru: 'ChatGPT + Midjourney', en: 'ChatGPT + Midjourney' },
      actionBaseline: {
        ru: 'Сам пишет посты, готовит креативы, придумывает акции.',
        en: 'Writes posts manually, prepares creatives, dreams up promos.',
      },
      actionAi: {
        ru: 'ИИ генерирует 10 вариантов поста и креативов, маркетолог выбирает лучшее.',
        en: 'AI generates 10 post and visual variants, the marketer picks the best.',
      },
      hoursPerWeek: 10,
      hoursSavedPerWeek: 8,
      monthlySavings: 500,
      aiApplicable: true,
      simBaselineMs: 1500,
      simAiMs: 500,
    },
    {
      id: 'rest-reviews',
      name: { ru: 'Отзывы', en: 'Reviews' },
      lane: { ru: 'Бэк-офис', en: 'Back office' },
      icon: Star,
      desc: {
        ru: 'Ответы на отзывы, работа с негативом.',
        en: 'Replying to reviews, handling negativity.',
      },
      actorBaseline: { ru: 'Маркетолог / админ', en: 'Marketer / manager' },
      actorAi: { ru: 'GPT-черновики', en: 'GPT drafts' },
      actionBaseline: {
        ru: 'Читает каждый отзыв, пишет персональный ответ, иногда не успевает.',
        en: 'Reads every review, writes a personal reply, often falls behind.',
      },
      actionAi: {
        ru: 'ИИ готовит черновик ответа, человек проверяет тон и публикует.',
        en: 'AI prepares a reply draft, a human checks tone and publishes.',
      },
      hoursPerWeek: 6,
      hoursSavedPerWeek: 4,
      monthlySavings: 250,
      aiApplicable: true,
      simBaselineMs: 1300,
      simAiMs: 600,
    },
  ],

  ecommerce: [
    {
      id: 'ec-traffic',
      name: { ru: 'Привлечение трафика', en: 'Traffic generation' },
      lane: { ru: 'Маркетинг', en: 'Marketing' },
      icon: Megaphone,
      desc: { ru: 'Реклама, SEO, креативы.', en: 'Ads, SEO, creatives.' },
      actorBaseline: { ru: 'Маркетолог', en: 'Marketer' },
      actorAi: { ru: 'GPT + AI-креативы', en: 'GPT + AI creatives' },
      actionBaseline: {
        ru: 'Вручную пишет тексты, подбирает баннеры.',
        en: 'Writes ad copy and picks banners by hand.',
      },
      actionAi: {
        ru: 'Генерирует 30 вариантов текста и креативов, A/B-тесты идут шире.',
        en: 'Generates 30 ad variants and creatives, runs broader A/B tests.',
      },
      hoursPerWeek: 14,
      hoursSavedPerWeek: 9,
      monthlySavings: 500,
      aiApplicable: true,
      simBaselineMs: 1500,
      simAiMs: 600,
    },
    {
      id: 'ec-presale',
      name: { ru: 'Консультация', en: 'Consultation' },
      lane: { ru: 'Поддержка', en: 'Support' },
      icon: User,
      desc: { ru: 'Вопросы клиентов до покупки.', en: 'Pre-sale questions.' },
      actorBaseline: { ru: 'Менеджер', en: 'Sales rep' },
      actorAi: { ru: 'AI-ассистент', en: 'AI assistant' },
      actionBaseline: {
        ru: 'Отвечает в чате, иногда с задержкой в часы.',
        en: 'Replies in chat — sometimes hours behind.',
      },
      actionAi: {
        ru: 'Бот мгновенно отвечает на 80% вопросов по каталогу.',
        en: 'Bot instantly answers 80% of catalog questions.',
      },
      hoursPerWeek: 18,
      hoursSavedPerWeek: 14,
      monthlySavings: 1200,
      aiApplicable: true,
      simBaselineMs: 1700,
      simAiMs: 500,
    },
    {
      id: 'ec-checkout',
      name: { ru: 'Оформление', en: 'Checkout' },
      lane: { ru: 'Платежи', en: 'Payments' },
      icon: ShoppingBag,
      desc: {
        ru: 'Корзина, оплата — здесь важна надёжность, не ИИ.',
        en: 'Cart and payment — reliability matters, not AI.',
      },
      actorBaseline: { ru: 'Платёжный шлюз', en: 'Payment gateway' },
      actorAi: { ru: 'Платёжный шлюз', en: 'Payment gateway' },
      actionBaseline: {
        ru: 'Стандартный checkout-процесс.',
        en: 'Standard checkout flow.',
      },
      actionAi: {
        ru: 'Не меняется. ИИ здесь избыточен.',
        en: 'No change. AI is redundant here.',
      },
      hoursPerWeek: 4,
      hoursSavedPerWeek: 0,
      monthlySavings: 0,
      aiApplicable: false,
      simBaselineMs: 1200,
      simAiMs: 1200,
    },
    {
      id: 'ec-content',
      name: { ru: 'Описание товаров', en: 'Product copy' },
      lane: { ru: 'Контент', en: 'Content' },
      icon: ClipboardList,
      desc: { ru: 'Тексты карточек, SEO.', en: 'Card copy, SEO.' },
      actorBaseline: { ru: 'Копирайтер', en: 'Copywriter' },
      actorAi: { ru: 'ChatGPT', en: 'ChatGPT' },
      actionBaseline: {
        ru: 'Пишет вручную каждое описание.',
        en: 'Writes every product description by hand.',
      },
      actionAi: {
        ru: 'ИИ заполняет карточки по шаблону за часы вместо недели.',
        en: 'AI fills cards from a template — hours instead of a week.',
      },
      hoursPerWeek: 12,
      hoursSavedPerWeek: 10,
      monthlySavings: 700,
      aiApplicable: true,
      simBaselineMs: 1500,
      simAiMs: 500,
    },
    {
      id: 'ec-logistics',
      name: { ru: 'Логистика', en: 'Logistics' },
      lane: { ru: 'Операции', en: 'Operations' },
      icon: Briefcase,
      desc: {
        ru: 'Сборка и доставка — физический труд + WMS.',
        en: 'Picking and shipping — physical work + WMS.',
      },
      actorBaseline: { ru: 'Склад', en: 'Warehouse' },
      actorAi: { ru: 'Склад + ML-маршрутизация', en: 'Warehouse + ML routing' },
      actionBaseline: {
        ru: 'Курьеры выбирают маршруты сами.',
        en: 'Couriers pick routes manually.',
      },
      actionAi: {
        ru: 'ML-сервис строит оптимальный маршрут с учётом трафика.',
        en: 'ML service builds an optimal route accounting for traffic.',
      },
      hoursPerWeek: 30,
      hoursSavedPerWeek: 4,
      monthlySavings: 300,
      aiApplicable: true,
      simBaselineMs: 1800,
      simAiMs: 1300,
    },
    {
      id: 'ec-returns',
      name: { ru: 'Возвраты', en: 'Returns' },
      lane: { ru: 'Поддержка', en: 'Support' },
      icon: Users,
      desc: { ru: 'Сценарии возврата, споры.', en: 'Return flows, disputes.' },
      actorBaseline: { ru: 'Поддержка', en: 'Support' },
      actorAi: { ru: 'Ассистент с эскалацией', en: 'Assistant with escalation' },
      actionBaseline: {
        ru: 'Каждый возврат разбирает человек.',
        en: 'Every return is handled by a human.',
      },
      actionAi: {
        ru: 'ИИ обрабатывает простые кейсы, эскалирует сложные.',
        en: 'AI handles simple cases, escalates the hard ones.',
      },
      hoursPerWeek: 8,
      hoursSavedPerWeek: 5,
      monthlySavings: 400,
      aiApplicable: true,
      simBaselineMs: 1400,
      simAiMs: 700,
    },
  ],

  b2b: stubSteps('b2b'),
  marketing: stubSteps('marketing'),
  realestate: stubSteps('realestate'),
};

function stubSteps(industry: IndustryId): Step[] {
  const labels: Record<IndustryId, LocalizedString[]> = {
    restaurant: [],
    ecommerce: [],
    b2b: [
      { ru: 'Поиск лидов', en: 'Lead gen' },
      { ru: 'Первое касание', en: 'First touch' },
      { ru: 'Зум-встреча', en: 'Discovery call' },
      { ru: 'Подготовка КП', en: 'Proposal' },
      { ru: 'Сопровождение', en: 'Delivery' },
      { ru: 'Биллинг', en: 'Billing' },
    ],
    marketing: [
      { ru: 'Лиды', en: 'Leads' },
      { ru: 'Бриф', en: 'Brief' },
      { ru: 'Ресерч', en: 'Research' },
      { ru: 'Креатив', en: 'Creative' },
      { ru: 'Контент', en: 'Content' },
      { ru: 'Аналитика', en: 'Analytics' },
    ],
    realestate: [
      { ru: 'Сбор базы', en: 'Listings' },
      { ru: 'Описания', en: 'Copy' },
      { ru: 'Звонки', en: 'Calls' },
      { ru: 'Показы', en: 'Tours' },
      { ru: 'Документы', en: 'Documents' },
      { ru: 'Сделка', en: 'Closing' },
    ],
  };
  const icons = [Briefcase, Phone, Users, ClipboardList, Megaphone, Star];
  return labels[industry].map((label, i) => ({
    id: `${industry}-s${i + 1}`,
    name: label,
    lane: { ru: '—', en: '—' },
    icon: icons[i % icons.length],
    desc: {
      ru: 'Описание шага появится позже — пока используется как заглушка.',
      en: 'Step description coming soon — placeholder for now.',
    },
    actorBaseline: { ru: 'Сотрудник', en: 'Team member' },
    actorAi: { ru: 'AI-ассистент', en: 'AI assistant' },
    actionBaseline: { ru: 'Выполняет шаг вручную.', en: 'Performs the step manually.' },
    actionAi: { ru: 'ИИ помогает или автоматизирует часть работы.', en: 'AI helps or automates part of the work.' },
    hoursPerWeek: 8 + (i % 3) * 4,
    hoursSavedPerWeek: i % 3 === 0 ? 6 : 3,
    monthlySavings: 200 + i * 100,
    aiApplicable: i % 3 !== 1,
    simBaselineMs: 1500,
    simAiMs: 700,
  }));
}

const INDUSTRIES: { id: IndustryId; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'restaurant', icon: Utensils },
  { id: 'ecommerce', icon: ShoppingBag },
  { id: 'b2b', icon: Briefcase },
  { id: 'marketing', icon: Users },
  { id: 'realestate', icon: HomeIcon },
];

interface CardPos {
  cx: number;
  cy: number;
  left: number;
  right: number;
  top: number;
  bottom: number;
}

function useNodePositions(refs: RefObject<(HTMLElement | null)[]>, deps: unknown[]) {
  const [positions, setPositions] = useState<CardPos[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const compute = () => {
      const container = containerRef.current;
      if (!container) return;
      const cBox = container.getBoundingClientRect();
      const list = refs.current ?? [];
      const result = list.map((node) => {
        if (!node) return null;
        const b = node.getBoundingClientRect();
        return {
          cx: (b.left + b.right) / 2 - cBox.left,
          cy: (b.top + b.bottom) / 2 - cBox.top,
          left: b.left - cBox.left,
          right: b.right - cBox.left,
          top: b.top - cBox.top,
          bottom: b.bottom - cBox.top,
        };
      });
      setPositions(result.filter(Boolean) as CardPos[]);
    };

    compute();
    const ro = new ResizeObserver(() => compute());
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener('resize', compute);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', compute);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { containerRef, positions };
}

function buildPath(a: CardPos, b: CardPos): string {
  const sameRow = Math.abs(a.cy - b.cy) < 40;
  if (sameRow) {
    if (b.cx > a.cx) {
      // forward (left → right)
      return `M ${a.right} ${a.cy} L ${b.left - 8} ${b.cy}`;
    }
    // backward (right → left)
    return `M ${a.left} ${a.cy} L ${b.right + 8} ${b.cy}`;
  }
  // different rows — vertical curve
  const downward = b.cy > a.cy;
  const aY = downward ? a.bottom : a.top;
  const bY = downward ? b.top - 8 : b.bottom + 8;
  return `M ${a.cx} ${aY} C ${a.cx} ${a.cy + (downward ? 60 : -60)}, ${b.cx} ${b.cy + (downward ? -60 : 60)}, ${b.cx} ${bY}`;
}

export function InteractivePlayground() {
  const { dict, lang } = useDictionary();

  const [activeInd, setActiveInd] = useState<IndustryId>('restaurant');
  const steps = STEPS[activeInd];

  const [activeIdx, setActiveIdx] = useState(0);
  const [implementedSteps, setImplementedSteps] = useState<Set<string>>(new Set());
  const [isPlaying, setIsPlaying] = useState(false);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());

  const activeStep = steps[activeIdx];

  // Reset on industry change
  useEffect(() => {
    setActiveIdx(0);
    setImplementedSteps(new Set());
    setCompletedIds(new Set());
    setIsPlaying(false);
  }, [activeInd]);

  // Auto-advance during play
  useEffect(() => {
    if (!isPlaying) return;
    const step = steps[activeIdx];
    if (!step) return;
    const dur = implementedSteps.has(step.id) ? step.simAiMs : step.simBaselineMs;
    const t = setTimeout(() => {
      setCompletedIds((prev) => {
        const next = new Set(prev);
        next.add(step.id);
        return next;
      });
      if (activeIdx < steps.length - 1) {
        setActiveIdx((i) => i + 1);
      } else {
        setIsPlaying(false);
      }
    }, dur);
    return () => clearTimeout(t);
  }, [isPlaying, activeIdx, steps, implementedSteps]);

  // Layout — positions of node refs (start, 6 cards, end) on a single canvas
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { containerRef, positions } = useNodePositions(nodeRefs, [activeInd, steps.length]);
  const isWide = positions.length === steps.length + 2;

  const totalHours = steps
    .filter((s) => implementedSteps.has(s.id))
    .reduce((acc, s) => acc + s.hoursSavedPerWeek, 0);
  const totalCost = steps
    .filter((s) => implementedSteps.has(s.id))
    .reduce((acc, s) => acc + s.monthlySavings, 0);
  const maxHours = steps.reduce((acc, s) => acc + s.hoursSavedPerWeek, 0);
  const maxCost = steps.reduce((acc, s) => acc + s.monthlySavings, 0);
  const aiCount = steps.filter((s) => s.aiApplicable).length;

  function play() {
    if (activeIdx >= steps.length - 1 && completedIds.size === steps.length) {
      // restart
      setCompletedIds(new Set());
      setActiveIdx(0);
    }
    setIsPlaying(true);
  }
  function stop() {
    setIsPlaying(false);
  }
  function next() {
    setIsPlaying(false);
    if (activeIdx < steps.length - 1) {
      setCompletedIds((prev) => {
        const n = new Set(prev);
        n.add(steps[activeIdx].id);
        return n;
      });
      setActiveIdx((i) => i + 1);
    }
  }
  function prev() {
    setIsPlaying(false);
    if (activeIdx > 0) {
      setActiveIdx((i) => i - 1);
      setCompletedIds((prevIds) => {
        const n = new Set(prevIds);
        n.delete(steps[activeIdx - 1].id);
        return n;
      });
    }
  }
  function reset() {
    setIsPlaying(false);
    setActiveIdx(0);
    setCompletedIds(new Set());
  }

  function toggleImplement(stepId: string) {
    setImplementedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(stepId)) next.delete(stepId);
      else next.add(stepId);
      return next;
    });
  }

  const t = useMemo(
    () => ({
      time: lang === 'ru' ? 'Время' : 'Time',
      cost: lang === 'ru' ? 'Бюджет' : 'Cost',
      perMonth: lang === 'ru' ? '/ мес' : '/ mo',
      hPerWeek: lang === 'ru' ? 'ч/нед' : 'h/wk',
      implementAi: lang === 'ru' ? 'Внедрить ИИ на этом этапе' : 'Implement AI here',
      aiImplemented: lang === 'ru' ? 'ИИ внедрён' : 'AI implemented',
      notApplicable:
        lang === 'ru'
          ? 'Внедрение ИИ не принесёт ценности на этом этапе. Нужен человек.'
          : 'AI is not optimal here. Human work is required.',
      monthlyImpact: lang === 'ru' ? 'Эффект за месяц' : 'Monthly Impact',
      aiSteps: lang === 'ru' ? 'шагов с ИИ' : 'AI steps',
      step: lang === 'ru' ? 'Шаг' : 'Step',
      role: lang === 'ru' ? 'Роль' : 'Role',
      action: lang === 'ru' ? 'Что происходит' : 'What happens',
      withoutAi: lang === 'ru' ? 'Без ИИ' : 'Without AI',
      withAi: lang === 'ru' ? 'С ИИ' : 'With AI',
      start: lang === 'ru' ? 'Старт' : 'Start',
      end: lang === 'ru' ? 'Финиш' : 'End',
      play: lang === 'ru' ? 'Запустить' : 'Play',
      pause: lang === 'ru' ? 'Пауза' : 'Pause',
      reset: lang === 'ru' ? 'Сбросить' : 'Reset',
      next: lang === 'ru' ? 'Дальше' : 'Next',
      prev: lang === 'ru' ? 'Назад' : 'Back',
      progress: lang === 'ru' ? 'Прогресс' : 'Progress',
      lane: lang === 'ru' ? 'Зона' : 'Lane',
    }),
    [lang],
  );

  const indCount = steps.length;

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm flex flex-col lg:flex-row transition-colors">
      {/* Left: schema */}
      <div className="flex-1 flex flex-col bg-zinc-50/50 dark:bg-zinc-950/40">
        {/* Header & tabs */}
        <div className="p-6 md:p-8 lg:p-10 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 transition-colors">
          <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">
            {dict.lessonPage.interactive}
          </h3>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-8 max-w-lg leading-relaxed">
            {dict.lessonPage.interactiveDesc}
          </p>

          <div className="flex flex-wrap gap-2">
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              const isSelected = activeInd === ind.id;
              return (
                <button
                  key={ind.id}
                  onClick={() => setActiveInd(ind.id)}
                  className={clsx(
                    'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-50',
                    isSelected
                      ? 'bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 shadow-md'
                      : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700',
                  )}
                >
                  <Icon
                    className={clsx(
                      'w-4 h-4',
                      isSelected
                        ? 'text-zinc-300 dark:text-zinc-500'
                        : 'text-zinc-400 dark:text-zinc-500',
                    )}
                  />
                  {dict.lessonPage.industries[ind.id]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Controls */}
        <div className="px-6 md:px-8 lg:px-10 pt-6 flex flex-wrap items-center gap-3 justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              disabled={activeIdx === 0}
              aria-label={t.prev}
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-50"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              onClick={isPlaying ? stop : play}
              className="px-4 h-9 inline-flex items-center gap-2 rounded-lg bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 text-sm font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-50 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4" /> {t.pause}
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" /> {t.play}
                </>
              )}
            </button>
            <button
              onClick={next}
              disabled={activeIdx >= steps.length - 1}
              aria-label={t.next}
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-50"
            >
              <SkipForward className="w-4 h-4" />
            </button>
            <button
              onClick={reset}
              aria-label={t.reset}
              className="w-9 h-9 flex items-center justify-center rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-50"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="font-mono font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
              {t.progress} {String(activeIdx + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
            </span>
            <div className="w-32 h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
              <motion.div
                className="h-full bg-zinc-900 dark:bg-zinc-50 rounded-full"
                initial={false}
                animate={{ width: `${((activeIdx + 1) / steps.length) * 100}%` }}
                transition={{ type: 'spring', stiffness: 200, damping: 28 }}
              />
            </div>
          </div>
        </div>

        {/* Schema canvas */}
        <div className="p-6 md:p-8 lg:p-10 flex-1 flex flex-col justify-center">
          <div ref={containerRef} className="relative">
            {/* SVG connectors */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{ overflow: 'visible' }}
            >
              <defs>
                <marker
                  id="arrow-default"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path
                    d="M 0 0 L 10 5 L 0 10 z"
                    className="fill-zinc-400 dark:fill-zinc-600"
                  />
                </marker>
                <marker
                  id="arrow-active"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path
                    d="M 0 0 L 10 5 L 0 10 z"
                    className="fill-zinc-900 dark:fill-zinc-50"
                  />
                </marker>
              </defs>
              {isWide &&
                positions.slice(0, -1).map((from, i) => {
                  const to = positions[i + 1];
                  // i=0 → start→step0 ; i in 1..6 → step(i-1)→step(i) (skip end-mapping below) ; i=7 → step5→end
                  // positions order: [start, ...steps, end] so connectors flow in source order
                  const isCompleted = i === 0
                    ? completedIds.has(steps[0].id) || activeIdx > 0
                    : i <= steps.length
                    ? completedIds.has(steps[Math.min(i - 1, steps.length - 1)].id)
                    : completedIds.size === steps.length;
                  return (
                    <motion.path
                      key={`edge-${i}`}
                      d={buildPath(from, to)}
                      fill="none"
                      strokeWidth={isCompleted ? 2 : 1.5}
                      className={clsx(
                        'transition-colors',
                        isCompleted
                          ? 'stroke-zinc-900 dark:stroke-zinc-50'
                          : 'stroke-zinc-300 dark:stroke-zinc-700',
                      )}
                      markerEnd={isCompleted ? 'url(#arrow-active)' : 'url(#arrow-default)'}
                      initial={false}
                      animate={{ opacity: 1 }}
                    />
                  );
                })}
            </svg>

            {/* Layout grid: row 1 = start + 3 cards | row 2 = 3 cards (reversed) + end */}
            <div className="grid grid-cols-[auto_repeat(3,minmax(0,1fr))] gap-x-6 gap-y-12 md:gap-x-10 lg:gap-x-12 relative z-10">
              {/* Row 1 */}
              <NodeCircle
                ref={(el: HTMLDivElement | null) => { nodeRefs.current[0] = el; }}
                kind="start"
                label={t.start}
              />
              {steps.slice(0, 3).map((step, i) => (
                <StepNode
                  key={step.id}
                  step={step}
                  index={i}
                  active={activeIdx === i}
                  completed={completedIds.has(step.id)}
                  implemented={implementedSteps.has(step.id)}
                  lang={lang}
                  hoursLabel={t.hPerWeek}
                  withoutAiLabel={t.withoutAi}
                  withAiLabel={t.withAi}
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveIdx(i);
                  }}
                  innerRef={(el) => { nodeRefs.current[i + 1] = el; }}
                />
              ))}

              {/* Row 2 (visual: end on left, then steps 6,5,4 going right) */}
              <NodeCircle
                ref={(el: HTMLDivElement | null) => { nodeRefs.current[indCount + 1] = el; }}
                kind="end"
                label={t.end}
              />
              {[5, 4, 3].map((i) => {
                const step = steps[i];
                if (!step) return null;
                return (
                  <StepNode
                    key={step.id}
                    step={step}
                    index={i}
                    active={activeIdx === i}
                    completed={completedIds.has(step.id)}
                    implemented={implementedSteps.has(step.id)}
                    lang={lang}
                    hoursLabel={t.hPerWeek}
                    withoutAiLabel={t.withoutAi}
                    withAiLabel={t.withAi}
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveIdx(i);
                    }}
                    innerRef={(el) => { nodeRefs.current[i + 1] = el; }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Right: dark sidebar */}
      <div className="w-full lg:w-[420px] shrink-0 bg-zinc-950 text-white flex flex-col relative z-20">
        <div className="p-8 lg:p-10 flex-1 flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col h-full"
            >
              <div className="mb-6">
                <span className="text-zinc-500 font-mono text-xs font-bold tracking-wider uppercase mb-3 block">
                  {t.step} 0{activeIdx + 1}
                  {activeStep.lane[lang] !== '—' && (
                    <span className="ml-3 text-zinc-600">
                      · {activeStep.lane[lang]}
                    </span>
                  )}
                </span>
                <h3 className="text-2xl font-bold mb-3 text-white">{activeStep.name[lang]}</h3>
                <p className="text-zinc-400 leading-relaxed text-sm">{activeStep.desc[lang]}</p>
              </div>

              <div className="space-y-3 mb-6">
                <ActorRow
                  label={t.withoutAi}
                  actor={activeStep.actorBaseline[lang]}
                  action={activeStep.actionBaseline[lang]}
                  variant="baseline"
                  active={!implementedSteps.has(activeStep.id)}
                />
                <ActorRow
                  label={t.withAi}
                  actor={activeStep.actorAi[lang]}
                  action={activeStep.actionAi[lang]}
                  variant="ai"
                  active={implementedSteps.has(activeStep.id)}
                />
              </div>

              <div className="mt-auto pt-4">
                {activeStep.aiApplicable ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <KpiTile
                        label={t.time}
                        value={activeStep.hoursSavedPerWeek}
                        suffix={t.hPerWeek}
                        active={implementedSteps.has(activeStep.id)}
                      />
                      <KpiTile
                        label={t.cost}
                        value={activeStep.monthlySavings}
                        prefix="$"
                        suffix={t.perMonth}
                        active={implementedSteps.has(activeStep.id)}
                      />
                    </div>
                    <button
                      onClick={() => toggleImplement(activeStep.id)}
                      className={clsx(
                        'w-full py-4 px-6 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950',
                        implementedSteps.has(activeStep.id)
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 focus-visible:ring-emerald-500'
                          : 'bg-white text-zinc-950 hover:bg-zinc-200 focus-visible:ring-white',
                      )}
                    >
                      {implementedSteps.has(activeStep.id) ? (
                        <>
                          <Check className="w-5 h-5" /> {t.aiImplemented}
                        </>
                      ) : (
                        <>
                          <Plus className="w-5 h-5" /> {t.implementAi}
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <div className="border border-zinc-800/50 rounded-xl p-5 bg-zinc-900 text-center">
                    <p className="text-zinc-400 text-sm leading-relaxed">{t.notApplicable}</p>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Total KPIs */}
        <div className="bg-zinc-900 p-8 lg:p-10 border-t border-zinc-800/50">
          <div className="flex items-end justify-between mb-6">
            <span className="text-zinc-400 text-sm font-semibold uppercase tracking-wider">
              {t.monthlyImpact}
            </span>
            <span className="text-zinc-500 text-xs font-mono font-medium">
              {implementedSteps.size} / {aiCount} {t.aiSteps}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="flex items-baseline gap-1.5 mb-2">
                <motion.span
                  key={totalHours}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-3xl font-bold text-white transition-all"
                >
                  {totalHours}
                </motion.span>
                <span className="text-zinc-500 text-sm font-medium">{t.hPerWeek}</span>
              </div>
              <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-indigo-500 rounded-full"
                  initial={false}
                  animate={{ width: `${maxHours ? (totalHours / maxHours) * 100 : 0}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                />
              </div>
            </div>
            <div>
              <div className="flex items-baseline gap-1.5 mb-2">
                <span className="text-zinc-500 text-sm font-medium">$</span>
                <motion.span
                  key={totalCost}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-3xl font-bold text-white transition-all"
                >
                  {totalCost}
                </motion.span>
                <span className="text-zinc-500 text-sm font-medium ml-1">{t.perMonth}</span>
              </div>
              <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-emerald-500 rounded-full"
                  initial={false}
                  animate={{ width: `${maxCost ? (totalCost / maxCost) * 100 : 0}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───── helpers ───── */

const NodeCircle = (props: {
  kind: 'start' | 'end';
  label: string;
  ref: (el: HTMLDivElement | null) => void;
}) => {
  return (
    <div className="flex flex-col items-center justify-center self-center">
      <div
        ref={props.ref}
        className={clsx(
          'w-16 h-16 rounded-full bg-white dark:bg-zinc-900 flex items-center justify-center transition-colors',
          props.kind === 'start'
            ? 'border-2 border-zinc-400 dark:border-zinc-600'
            : 'border-[3px] border-zinc-900 dark:border-zinc-50',
        )}
      >
        {props.kind === 'end' ? (
          <div className="w-3 h-3 rounded-full bg-zinc-900 dark:bg-zinc-50" />
        ) : (
          <div className="w-3 h-3 rounded-full border border-zinc-400 dark:border-zinc-500" />
        )}
      </div>
      <span className="mt-2 text-[11px] font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
        {props.label}
      </span>
    </div>
  );
};

function StepNode({
  step,
  index,
  active,
  completed,
  implemented,
  lang,
  hoursLabel,
  withoutAiLabel,
  withAiLabel,
  onClick,
  innerRef,
}: {
  step: Step;
  index: number;
  active: boolean;
  completed: boolean;
  implemented: boolean;
  lang: 'ru' | 'en';
  hoursLabel: string;
  withoutAiLabel: string;
  withAiLabel: string;
  onClick: () => void;
  innerRef: (el: HTMLDivElement | null) => void;
}) {
  const Icon = step.icon;
  const hours = implemented
    ? Math.max(0, step.hoursPerWeek - step.hoursSavedPerWeek)
    : step.hoursPerWeek;

  return (
    <motion.div
      ref={innerRef as React.Ref<HTMLDivElement>}
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      animate={{
        opacity: completed && !active ? 0.92 : 1,
      }}
      transition={{ duration: 0.2 }}
      className={clsx(
        'group relative flex flex-col rounded-2xl border bg-white dark:bg-zinc-900 p-4 lg:p-5 text-left outline-none cursor-pointer transition-colors min-h-[150px]',
        active
          ? 'border-zinc-900 dark:border-zinc-50 shadow-lg dark:shadow-black/40'
          : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700',
        implemented && !active && 'border-emerald-300 dark:border-emerald-500/40 bg-emerald-50/40 dark:bg-emerald-500/5',
        'focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-50',
      )}
    >
      {/* Token */}
      {active && (
        <motion.div
          layoutId="schema-token"
          className="absolute -top-3 left-1/2 -translate-x-1/2 z-30 h-4 w-4 rounded-full bg-zinc-900 dark:bg-zinc-50 ring-4 ring-zinc-50 dark:ring-zinc-950"
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        >
          <span className="absolute inset-0 rounded-full animate-ping bg-zinc-900/40 dark:bg-zinc-50/40" />
        </motion.div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200">
          <Icon className="w-4 h-4" />
        </span>
        <span
          className={clsx(
            'font-mono text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded',
            active
              ? 'bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900'
              : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400',
          )}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Lane label */}
      {step.lane[lang] !== '—' && (
        <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-1">
          {step.lane[lang]}
        </p>
      )}

      {/* Title */}
      <h4 className="text-sm lg:text-base font-semibold text-zinc-900 dark:text-zinc-50 leading-snug">
        {step.name[lang]}
      </h4>

      {/* Footer */}
      <div className="mt-auto pt-3 flex items-center justify-between">
        <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
          {hours} {hoursLabel}
        </span>
        <AnimatePresence mode="popLayout">
          {implemented ? (
            <motion.span
              key="ai-applied"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 dark:bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300"
            >
              <Bot className="w-3 h-3" /> AI
            </motion.span>
          ) : completed ? (
            <motion.span
              key="completed"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="inline-flex w-5 h-5 items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300"
            >
              <Check className="w-3 h-3" />
            </motion.span>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function ActorRow({
  label,
  actor,
  action,
  variant,
  active,
}: {
  label: string;
  actor: string;
  action: string;
  variant: 'baseline' | 'ai';
  active: boolean;
}) {
  return (
    <div
      className={clsx(
        'rounded-xl border p-4 transition-all',
        active
          ? variant === 'ai'
            ? 'border-emerald-500/30 bg-emerald-500/5'
            : 'border-zinc-700 bg-zinc-900'
          : 'border-zinc-800/60 bg-zinc-900/40 opacity-70',
      )}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
          {label}
        </span>
        {variant === 'ai' ? (
          <Bot className={clsx('w-3.5 h-3.5', active ? 'text-emerald-400' : 'text-zinc-600')} />
        ) : (
          <User className={clsx('w-3.5 h-3.5', active ? 'text-zinc-300' : 'text-zinc-600')} />
        )}
      </div>
      <p
        className={clsx(
          'text-sm font-semibold mb-1',
          active ? 'text-white' : 'text-zinc-400',
        )}
      >
        {actor}
      </p>
      <p
        className={clsx(
          'text-xs leading-relaxed',
          active ? 'text-zinc-300' : 'text-zinc-500',
        )}
      >
        {action}
      </p>
    </div>
  );
}

function KpiTile({
  label,
  value,
  prefix,
  suffix,
  active,
}: {
  label: string;
  value: number;
  prefix?: string;
  suffix: string;
  active: boolean;
}) {
  return (
    <div
      className={clsx(
        'border rounded-xl p-4 transition-colors duration-300',
        active ? 'border-emerald-500/30 bg-emerald-500/10' : 'border-zinc-800 bg-zinc-900',
      )}
    >
      <span className="text-zinc-500 text-xs uppercase tracking-wider font-semibold block mb-2">
        {label}
      </span>
      <div className="flex items-baseline gap-1">
        {prefix && <span className="text-zinc-500 text-sm font-medium">{prefix}</span>}
        <span
          className={clsx(
            'text-2xl font-bold transition-colors',
            active ? 'text-emerald-400' : 'text-white',
          )}
        >
          {value}
        </span>
        <span className="text-zinc-500 text-sm font-medium ml-1">{suffix}</span>
      </div>
    </div>
  );
}
