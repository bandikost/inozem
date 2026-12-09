
import LoadingLink from "@/components/Load/LoadingLink"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import jwt from "jsonwebtoken"
import AdminActivityTracker from "../components/AdminActivityTracker"
import AdminActivityStats from "../components/AdminActivityStats"

export const metadata = {
  title:
    "Редактор программ | ЧОУ ДПО «Академия медицинского образования им. Ф.И.Иноземцева»",
}

export default async function ManagerPage() {
  const cookieStore = await cookies()

  const token = cookieStore.get("token")?.value

  if (!token) {
    redirect("/login")
  }

  let userId: number

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as { id: number }

    userId = decoded.id
  } catch {
    redirect("/login")
  }



  return (
     <section className="max-w-6xl mx-auto px-2 mt-30 mb-10">
      <AdminActivityTracker />
  <div className="text-center mb-12">
  
    <h1 className="text-5xl font-bold text-prpl">
      Панель администратора
    </h1>

    <p className="text-gray-500 mt-3 text-lg">
      Управление пользователями, программами и документами
    </p>
  </div>

  <div className="grid md:grid-cols-2 gap-6">
     <LoadingLink
      href="/dashboard/instruction"
      className="group bg-white rounded-2xl border border-gray-200 p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
    >
      <div className="text-4xl mb-4">📚</div>

      <h2 className="text-2xl font-semibold text-prpl">
        Инструкции
      </h2>

      <p className="text-gray-500 mt-2">Все инструкции сайта</p>
    </LoadingLink>
 
   

     <AdminActivityStats />

      <LoadingLink
      href="/dashboard/users"
      className="group bg-white rounded-2xl border border-gray-200 p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
    >
      <div className="text-4xl mb-4">👤</div>

      <h2 className="text-2xl font-semibold text-prpl">
        Пользователи
      </h2>

      <p className="text-gray-500 mt-2">
        Выдача доступа и управление личными кабинетами.
      </p>
    </LoadingLink>

    <LoadingLink
      href="/dashboard/accred/result"
      className="group bg-white rounded-2xl border border-gray-200 p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
    >
      <div className="text-4xl mb-4">📄</div>

      <h2 className="text-2xl font-semibold text-prpl">
        Аккредитация
      </h2>

      <p className="text-gray-500 mt-2">
        Выгрузка протоколов и документов.
      </p>
    </LoadingLink>

    <LoadingLink
      href="/dashboard/programs"
      className="group bg-white rounded-2xl border border-gray-200 p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
    >
      <div className="text-4xl mb-4">🎓</div>

      <h2 className="text-2xl font-semibold text-prpl">
        Программы < br/> <span className="flex items-center mt-2 !text-xl">⚠️ Только создание</span>
      </h2>

      <p className="text-gray-500 mt-2">
        Создание программы обучения.
      </p>
    </LoadingLink>

    <LoadingLink
      href="/dashboard/admin"
      className="group bg-white rounded-2xl border border-gray-200 p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
    >
      <div className="text-4xl mb-4">⚙️</div>

      <h2 className="text-2xl font-semibold text-prpl">
        Редактор программ
      </h2>

      <p className="text-gray-500 mt-2">
        Наполнение и редактирование материалов.
      </p>
    </LoadingLink>

     <LoadingLink href="/dashboard/activity" className="group bg-white rounded-2xl border border-gray-200 p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1">
      <div className="text-4xl mb-4">🗓️</div>

      <h2 className="text-2xl font-semibold text-prpl">
        Мероприятия
      </h2>

      <p className="text-gray-500 mt-2">
        Создание и редактирование мероприятий
      </p>
    </LoadingLink>

     <LoadingLink href="/dashboard/discharge" className="group bg-white rounded-2xl border border-gray-200 p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1">
      <div className="text-4xl mb-4">📊</div>

      <h2 className="text-2xl font-semibold text-prpl">
        Информация с базы данных
      </h2>

      <p className="text-gray-500 mt-2">
        Просмотрите интересующую вас информацию
      </p>
    </LoadingLink>

    <LoadingLink href="/dashboard/test_creator" className="group bg-white rounded-2xl border border-gray-200 p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1">
      <div className="text-4xl mb-4">🧪</div>

      <h2 className="text-2xl font-semibold text-prpl">
        Тестирование
      </h2>

      <p className="text-gray-500 mt-2">
        Создание и редактирование тестов
      </p>
    </LoadingLink>

    <LoadingLink href="/dashboard/notify" className="group bg-white rounded-2xl border border-gray-200 p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1">
      <div className="text-4xl mb-4">📢</div>

      <h2 className="text-2xl font-semibold text-prpl">
        Уведомление на главной странице
      </h2>

      <p className="text-gray-500 mt-2">
        Создание уведомления на главной странице
      </p>
    </LoadingLink>

    
  </div>
   
</section>
  )
}