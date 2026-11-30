import { useEffect, useRef, useState } from 'react';

type Props = {
  src: string;
  className?: string;
  canvasClassName?: string;
  autoplay?: boolean;
  loop?: boolean;
  renderConfig?: Record<string, unknown>;
};

type AnimationProps = Omit<Props, 'className' | 'canvasClassName'> & {
  className?: string;
};

export const DotLottieReact = (props: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const [Component, setComponent] = useState<React.ComponentType<AnimationProps> | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        void import('@lottiefiles/dotlottie-react').then(({ DotLottieReact }) => {
          setComponent(() => DotLottieReact as unknown as React.ComponentType<AnimationProps>);
        });
      },
      { rootMargin: '300px' },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={props.className} aria-hidden="true">
      {Component ? (
        <Component
          src={props.src}
          autoplay={props.autoplay}
          loop={props.loop}
          renderConfig={props.renderConfig}
          className={props.canvasClassName ?? 'h-full w-full'}
        />
      ) : null}
    </div>
  );
};
