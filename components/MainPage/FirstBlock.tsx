import Image from "next/image";
import ImageWithSkeleton from "../ui/LazyLoad/ImageWithSkeleton";
import LoadingLink from "../Load/LoadingLink";

const cards = [
  {
    title: "Мероприятия",
    description: "Семинары, мастер-классы и конференции",
    img: "/Images/main/icons/activity.jpg",
    link: "/activity"
  },
  {
    title: "Образование",
    description: "Подбор программы обучения",
    img: "/Images/main/icons/learn.jpg",
    link: "/programs"
  },
   {
    title: "Акции",
    description: "Специальные предложения",
    img: "/Images/main/icons/sale.jpg",
    link: "/promo"
  },
  {
    title: "Аккредитация",
    description: "Информация и итоги аккредитации",
    img: "/Images/main/icons/accred.jpg",
    link: "/accreditation"
  },
 
];

export default async function FirstBlock() {

    return (
        <section className=" mx-auto px-4 py-8">
  <div className="grid gap-8 grid-cols-1 justify-center items-center lg:grid-cols-[1.5fr_1.4fr]">

   
      <div className="relative w-full max-w-[600px] aspect-square rounded-3xl overflow-hidden">
  <Image
    src="https://storage.yandexcloud.net/inozemstorage/main/banner/%D1%81%20%D0%BD%D0%BE%D0%B2%D1%8B%D0%BC%20%D0%B3%D0%BE%D0%B4%D0%BE%D0%BC%20%D0%B8%20%D1%80%D0%BE%D0%B6%D0%B4%D0%B5%D1%81%D1%82%D0%B2%D0%BE%D0%BC.jpg"
    alt="Изображение академии"
    fill
    sizes="(max-width: 1024px) calc(100vw - 32px), 600px"
    priority
    fetchPriority="high"
    className="object-cover object-[center_10%]"
  />
</div>
   

    <div className="grid gap-3">
      {cards.map((card, index) => (
        <LoadingLink
          key={index}
          href={card.link}
          className="
            group
            rounded-2xl
            border
            border-gray-200
            bg-white
            p-6
            shadow-sm
            hover:shadow-xl
            hover:-translate-y-1
            hover:border-purple-300
            transition-all
            duration-300
          "
        >
          <div className="flex items-center gap-5">

        
              <ImageWithSkeleton
                src={card.img}
                alt={card.title}
                wrapperClassName="w-14 h-14 shrink-0"
                aspect="1/1"
                sizes="56px"
              />
           

            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900">
                {card.title}
              </h3>

              <p className="mt-2 text-gray-500 text-sm leading-6">
                {card.description}
              </p>

              <div className="mt-4 inline-flex items-center gap-2 text-blue font-medium group-hover:gap-3 transition-all">
                Подробнее
                <span>→</span>
              </div>
            </div>

          </div>
        </LoadingLink>
      ))}
    </div>

  </div>
</section>
    )
}