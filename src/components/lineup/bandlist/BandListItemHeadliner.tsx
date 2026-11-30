import type { BandType } from '../../../AppTypes';

export const BandListItemHeadliner = ({ img, title }: BandType) => {
  return (
    <div className="relative group overflow-visible w-full flex items-center justify-center py-2 md:py-6">
      <img
        src={img}
        alt={title}
        width={800}
        height={600}
        loading="lazy"
        decoding="async"
        className="w-full h-auto object-cover object-center rounded-lg md:group-hover:scale-105 md:transition-transform md:duration-500 shadow-xl"
      />
    </div>
  );
};
