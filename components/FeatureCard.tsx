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
    <div className="group rounded-2xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#D4A72C]/40 hover:shadow-xl">
      {/* Icon */}
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#071F1A] text-2xl">
        {icon}
      </div>

      {/* Content */}
      <h3 className="mt-6 text-xl font-bold text-[#071F1A]">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-gray-600">
        {description}
      </p>
    </div>
  );
}