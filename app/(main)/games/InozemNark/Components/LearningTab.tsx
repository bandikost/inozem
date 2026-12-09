import VRCourse from "../VRCourse";

export default function LearningTab() {

  return (
    <div className="w-full">
      <div className="mb-7">
        <h2 className="text-2xl font-bold text-gray-900">
          Тематические модули
        </h2>

        <p className="mt-2 text-gray-500">
          Изучайте учебные материалы по каждому тематическому направлению.
        </p>
      </div>

     
        <VRCourse />
     
    </div>
  )
}