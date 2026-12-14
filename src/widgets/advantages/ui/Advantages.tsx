import { useEffect, useRef } from 'react';

import { Title } from '@shared/ui';

import { useAppear } from '@/shared/lib/hooks';
import type { IconName } from '@/shared/ui/Icon';
import Icon from '@/shared/ui/Icon';

import './Advantages.scss';

interface Advantage {
  icon: IconName;
  title: string;
  description: string;
}
const nbsp = '\u00A0';
const advantages: Advantage[] = [
  {
    icon: 'gauge',
    title: `3+${nbsp}года в веб-разработке`,
    description: `Коммерческие проекты для медицины, финтеха и${nbsp}e-commerce: от${nbsp}прототипа и${nbsp}вёрстки до${nbsp}продакшена`
  },
  {
    icon: 'layers',
    title: 'Сборка с нуля и по макету',
    description: `Перенос дизайна из${nbsp}Figma или проектирование лендинга сразу в${nbsp}коде,${nbsp}если макета ещё нет`
  },
  {
    icon: 'code',
    title: 'Современный стек',
    description: `Актуальные инструменты разработки: живые интерфейсы и${nbsp}понятный код,${nbsp}который легко поддерживать`
  },
  {
    icon: 'shield',
    title: 'Аккуратность и скорость',
    description: `Проверка на${nbsp}разных экранах от${nbsp}320${nbsp}px, сжатие графики и${nbsp}оптимизация`
  }
];

function Advantages() {
  const titleRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const noteRef = useRef<HTMLParagraphElement>(null);

  useAppear(titleRef);
  useAppear(noteRef);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;

    list.classList.add('advantages__list--animated');

    const cards = [...list.querySelectorAll<HTMLElement>('.advantages__card')];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const card = entry.target as HTMLElement;
          const index = cards.indexOf(card);
          card.style.transitionDelay = `${index * 120}ms`;
          card.classList.add('advantages__card--visible');

          window.setTimeout(() => {
            card.style.transitionDelay = '';
          }, 1000);

          observer.unobserve(card);
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className='section advantages' id='Почему я'>
      <div className='advantages__inner container'>
        <div className='advantages__title section-appear' ref={titleRef}>
          <Title text='Почему я' />
        </div>

        <ul className='advantages__list' ref={listRef}>
          {advantages.map(({ icon, title, description }) => (
            <li className='advantages__card' key={title}>
              <span className='advantages__icon'>
                <Icon name={icon} />
              </span>

              <h3 className='advantages__card-title'>{title}</h3>
              <p className='advantages__card-description'>{description}</p>
            </li>
          ))}
        </ul>

        <p className='advantages__note section-appear' ref={noteRef}>
          Готова обсудить вашу задачу и&nbsp;предложить план работ с&nbsp;оценкой
          сроков&nbsp;&mdash;&nbsp;напишите, и&nbsp;я&nbsp;отвечу в&nbsp;течение дня
        </p>
      </div>
    </section>
  );
}

export default Advantages;

