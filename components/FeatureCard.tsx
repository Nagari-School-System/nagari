type FeatureCardProps = {
  title: string;
  description: string;
  icon: string;
};

export default function FeatureCard({
  title,
  description,
  icon,
}: FeatureCardProps) {
  return (
    <div className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A72C]/40 hover:shadow-xl active:scale-[0.99] sm:p-7">
      {/* Icon */}
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#071F1A] text-xl shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-[#123B32] sm:h-12 sm:w-12 sm:text-2xl">
        {icon}
      </div>

      {/* Content */}
      <h3 className="mt-5 text-lg font-bold leading-6 text-[#071F1A] transition-colors duration-300 group-hover:text-[#123B32] sm:mt-6 sm:text-xl">
        {title}
      </h3>

      <p className="mt-2.5 text-sm leading-6 text-gray-600 sm:mt-3 sm:text-base sm:leading-7">
        {description}
      </p>

      {/* Subtle accent */}
      <div className="mt-auto pt-5">
        <div className="h-px w-8 bg-[#D4A72C]/50 transition-all duration-300 group-hover:w-14 group-hover:bg-[#D4A72C]" />
      </div>
    </div>
  );
}